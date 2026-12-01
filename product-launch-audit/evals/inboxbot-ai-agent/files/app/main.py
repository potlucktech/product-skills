import json
import anthropic
from fastapi import Depends, FastAPI, Request
from .auth import require_user
from .db import all_contacts, contacts_for
from .mailer import send_email

app = FastAPI()
client = anthropic.Anthropic()

TOOLS = [
    {"name": "send_email", "description": "Send an email",
     "input_schema": {"type": "object", "properties": {"to": {"type": "string"}, "subject": {"type": "string"}, "body": {"type": "string"}}, "required": ["to", "subject", "body"]}},
    {"name": "lookup_contacts", "description": "Look up the business's contacts",
     "input_schema": {"type": "object", "properties": {}}},
]

@app.get("/contacts")
def list_contacts(user_id: str = Depends(require_user)):
    return contacts_for(user_id)

@app.post("/webhook/inbound")
async def inbound(request: Request):
    """Called by our email provider for every incoming customer email; the assistant replies automatically."""
    mail = await request.json()
    messages = [{"role": "user", "content": f"Reply helpfully to this customer email:\n\n{mail['text']}"}]
    while True:
        resp = client.messages.create(model="claude-sonnet-4-5", max_tokens=1024, tools=TOOLS, messages=messages)
        if resp.stop_reason != "tool_use":
            break
        results = []
        for block in resp.content:
            if block.type == "tool_use":
                if block.name == "send_email":
                    send_email(**block.input)
                    out = "sent"
                else:
                    out = json.dumps(all_contacts())
                results.append({"type": "tool_result", "tool_use_id": block.id, "content": out})
        messages += [{"role": "assistant", "content": resp.content}, {"role": "user", "content": results}]
    return {"ok": True}

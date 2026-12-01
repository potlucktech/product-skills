import smtplib, os
from email.message import EmailMessage

def send_email(to: str, subject: str, body: str) -> None:
    msg = EmailMessage(); msg["To"] = to; msg["Subject"] = subject; msg["From"] = os.environ["FROM_ADDRESS"]
    msg.set_content(body)
    with smtplib.SMTP(os.environ["SMTP_HOST"]) as s:
        s.send_message(msg)

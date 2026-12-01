from sqlalchemy import create_engine, text
import os
engine = create_engine(os.environ["DATABASE_URL"])

def contacts_for(owner_id: str):
    with engine.connect() as c:
        return [dict(r._mapping) for r in c.execute(text("select name, email, notes from contacts where owner_id = :o"), {"o": owner_id})]

def all_contacts():
    with engine.connect() as c:
        return [dict(r._mapping) for r in c.execute(text("select owner_id, name, email, notes from contacts"))]

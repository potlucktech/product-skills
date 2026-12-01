def test_contacts_requires_sign_in(client):
    assert client.get("/contacts").status_code == 401

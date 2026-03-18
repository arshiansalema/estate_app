import frappe
from estate_app.utils import sendmail

def validate(doc, event):
    pass

def on_update(doc, event):
    print(f"\n\n\n\n{doc}, {event}")
    frappe.msgprint(f"{doc.name} has been updated by {doc.owner}")
    # print(f"\n\n\n\n{doc}, {event}")
    # frappe.throw("error occured")

def after_insert(doc, event):
    note = frappe.get_doc({
        "doctype": "Note",
        "title": f"{doc.name} added",
        "public": 1,  # 
        "content": doc.description
    })
    note.insert(ignore_permissions=True)
    frappe.db.commit()
    frappe.msgprint(f"{note.title} has been created")

    agent = frappe.get_doc("Agent", doc.agent)
    msg = f"hello <b>{doc.agent_name}, a property has been created on your behalf</b>"

    attachments = [frappe.attach_print(doc.doctype, doc.name, file_name=doc.name)]

    sendmail(
        recipients=[agent.email, "test@gmail.com"],  
        subject="New Property",
        message=msg,
        attachments=attachments,
        reference_doctype=doc.doctype,
        reference_name=doc.name
    )
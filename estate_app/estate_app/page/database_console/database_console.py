import frappe

@frappe.whitelist()
def query_database(query):
    data = {'reply': 0}

    if frappe.session.user != "Administrator":
        data['content'] = "Unauthorised User"
        return data

    try:
        content = frappe.db.sql(query, as_dict=True)

        data['reply'] = 1
        data['content'] = content

    except Exception as e:
        data['reply'] = 2
        data['content'] = str(e)

    return data
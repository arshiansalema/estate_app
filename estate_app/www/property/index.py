# import frappe
# from estate_app.utils import paginate
# from estate_app.hooks.jinja import property_in_btc

# def get_context(context):
#     page = frappe.form_dict.get("page") or 0

#     ptype = frappe.form_dict.get("type")
#     status = frappe.form_dict.get("status")
#     city = frappe.form_dict.get("city")

#     conditions = ""
#     if ptype and status and city:
#         conditions = f"WHERE property_type='{ptype}' AND city='{city}' AND status='{status}'"
#         context.ptype = ptype
#         context.status = status
#         context.city = city

#     pagination = paginate(doctype="Property", page=page, conditions=conditions)

#     context.cities = frappe.db.sql("SELECT name FROM `tabCity`", as_dict=True)
#     context.types = frappe.db.sql("SELECT name FROM `tabProperty Type`", as_dict=True)

#     context.properties = pagination.get("properties")
#     context.prev = pagination.get("prev")
#     context.next = pagination.get("next")
#     context.search = pagination.get("search")

#     context.property_in_btc = property_in_btc

#     return context

import frappe
from estate_app.utils import paginate
from estate_app.hooks.jinja import property_in_btc

def get_context(context):
    page = frappe.form_dict.get("page") or 0

    ptype = frappe.form_dict.get("type")
    status = frappe.form_dict.get("status")
    city = frappe.form_dict.get("city")

    # ✅ Fix None issue
    ptype = None if ptype in ("None", "", None) else ptype
    status = None if status in ("None", "", None) else status
    city = None if city in ("None", "", None) else city

    # ✅ Always Approved
    conditions = "WHERE workflow_state = 'Approved'"

    if ptype:
        conditions += f" AND property_type='{ptype}'"
        context.ptype = ptype

    if status:
        conditions += f" AND status='{status}'"
        context.status = status

    if city:
        conditions += f" AND city='{city}'"
        context.city = city

    pagination = paginate(
        doctype="Property",
        page=page,
        conditions=conditions
    )

    context.cities = frappe.db.sql("SELECT name FROM `tabCity`", as_dict=True)
    context.types = frappe.db.sql("SELECT name FROM `tabProperty Type`", as_dict=True)

    context.properties = pagination.get("properties")
    context.prev = pagination.get("prev")
    context.next = pagination.get("next")
    context.search = pagination.get("search")

    context.property_in_btc = property_in_btc

    return context

import frappe

def get_context(context):
    docname = frappe.form_dict.get("docname")

    if not docname:
        frappe.throw("Property not specified", frappe.DoesNotExistError)

    try:
        context.property = frappe.get_doc("Property", docname)
        context.agent = frappe.get_doc("Agent", context.property.agent)
        related_properties = frappe.db.sql(f"""
    SELECT 
        creation, name, property_name, status, address, grant_total, image 
    FROM `tabProperty`
    WHERE property_type = '{context.property.property_type}'
    AND name != '{context.property.name}'
    AND workflow_state = 'Approved'
    ORDER BY creation DESC 
    LIMIT 3
""", as_dict=True)
        context.related_properties = related_properties
    except frappe.DoesNotExistError:
        frappe.throw("Property not found", frappe.DoesNotExistError)

    return context
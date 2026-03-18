from frappe import _
import frappe
import json

def execute(filters=None):
    columns = get_columns()
    data = get_data(filters)
    return columns, data


def get_data(filters):
    conditions = []
    values = {}


    if filters.get("from_date") and filters.get("to_date"):
        conditions.append("creation BETWEEN %(from_date)s AND %(to_date)s")
        values["from_date"] = filters.get("from_date")
        values["to_date"] = filters.get("to_date")

    if filters.get("property"):
        conditions.append("name = %(property)s")
        values["property"] = filters.get("property")

    if filters.get("agent"):
        agents = filters.get("agent")

        if isinstance(agents, str):
            try:
                agents = json.loads(agents)
            except:
                agents = [agents]

        if isinstance(agents, list) and agents:
            conditions.append("agent IN %(agents)s")
            values["agents"] = tuple(agents)

    # Status filter
    if filters.get("status"):
        conditions.append("status = %(status)s")
        values["status"] = filters.get("status")
    
    if filters.get("workflow_state"):
        conditions.append("workflow_state = %(workflow_state)s")
        values["workflow_state"] = filters.get("workflow_state")

    where_clause = ""
    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)

    query = f"""
        SELECT
            name,
            property_name,
            address,
            property_type,
            status,
            property_price,
            discount,
            grant_total,
            agent,
            agent_name,
            workflow_state
        FROM `tabProperty`
        {where_clause}
    """

    return frappe.db.sql(query, values, as_dict=True)


def get_columns():
    return [
        {"label": "ID", "fieldname": "name", "fieldtype": "Link", "options": "Property", "width": 120},
        {"label": "Property Name", "fieldname": "property_name", "fieldtype": "Data", "width": 150},
        {"label": "Address", "fieldname": "address", "fieldtype": "Data", "width": 120},
        {"label": "Property Type", "fieldname": "property_type", "fieldtype": "Data", "width": 100},
        {"label": "Status", "fieldname": "status", "fieldtype": "Data", "width": 100},
        {"label": "Price", "fieldname": "property_price", "fieldtype": "Currency", "width": 120},
        {"label": "Discount", "fieldname": "discount", "fieldtype": "Percent", "width": 80},
        {"label": "Grand Total", "fieldname": "grant_total", "fieldtype": "Currency", "width": 120},
        {"label": "Agent", "fieldname": "agent", "fieldtype": "Link", "options": "Agent", "width": 120},
        {"label": "Agent Name", "fieldname": "agent_name", "fieldtype": "Data", "width": 120},
    ]


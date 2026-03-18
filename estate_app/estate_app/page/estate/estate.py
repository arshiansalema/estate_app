import frappe

@frappe.whitelist()
def get_total_price():
    total = frappe.db.sql(
        """SELECT SUM(grant_total) as total FROM `tabProperty`""",
        as_dict=True
    )[0].get("total") or 0

    return total

import frappe

@frappe.whitelist()
def get_sales_by_status():
    rows = frappe.db.sql(
        """
        SELECT status, SUM(grant_total) AS total
        FROM `tabProperty`
        WHERE IFNULL(status, '') != ''
        GROUP BY status
        ORDER BY status ASC
        """,
        as_dict=True
    )

    labels = [r["status"] for r in rows]
    values = [float(r["total"] or 0) for r in rows]

    return {"labels": labels, "values": values}
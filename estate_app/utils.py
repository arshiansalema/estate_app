import frappe

def sendmail(*args, **kwargs):
    """
    Wrapper for frappe.sendmail.
    If mute_emails=1 in site_config.json, it will skip sending (no crash on localhost).
    """
    if frappe.conf.get("mute_emails"):
        frappe.logger().info("Email skipped because mute_emails=1")
        return None

    return frappe.sendmail(*args, **kwargs)


def paginate(doctype, page=0, conditions=" ", paginate_by=6):
    prev, next = 0, 0
    search = bool(conditions and conditions.strip() and conditions.strip() != "")

    query = f"""
        SELECT name, property_name, status, address, grant_total, image
        FROM `tab{doctype}` {conditions}
        ORDER BY name DESC
    """

    if page:
        page = int(page)
        offset = (page * paginate_by) - paginate_by

        properties = frappe.db.sql(query + f" LIMIT {offset}, {paginate_by}", as_dict=True)

        next_set = frappe.db.sql(query + f" LIMIT {offset + paginate_by}, 1", as_dict=True)

        prev = page - 1 if page > 1 else 0
        next = page + 1 if next_set else 0

        return {"properties": properties, "prev": prev, "next": next, "search": search}

    else:
        count = frappe.db.sql(
            f"SELECT COUNT(name) as count FROM `tab{doctype}`",
            as_dict=True
        )[0]["count"]

        if count > paginate_by:
            prev, next = 0, 2

        properties = frappe.db.sql(query + f" LIMIT {paginate_by}", as_dict=True)

        return {"properties": properties, "prev": prev, "next": next, "search": search}
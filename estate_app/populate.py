import requests
import frappe
import random
from faker import Faker

Faker.seed(0)
fake = Faker()

def populate_property(count=10):
    agents = [row["name"] for row in frappe.db.sql("""SELECT name FROM `tabAgent`""", as_dict=True)]
    cities = [row["name"] for row in frappe.db.sql("""SELECT name FROM `tabCity`""", as_dict=True)]

    # ⚠️ Change doctype name if yours is different
    property_types = [row["name"] for row in frappe.db.sql("""SELECT name FROM `tabProperty Type`""", as_dict=True)]

    amenities = frappe.db.sql(
        """SELECT amenity, amenity_price FROM `tabProperty Amenity Item`""",
        as_dict=True
    )

    status = ["Sale", "Lease", "Rent"]

    house_image_url = "https://api.unsplash.com/search/photos"
    params = {
        "client_id": "0GIoV1DDazXHNVC-W7REKZuNKwbEJU1MTtwxdS0TZeg",
        "query": "house",
        "per_page": 30
    }

    img_api = requests.get(house_image_url, params=params, timeout=20)
    results = (img_api.json() or {}).get("results") or []
    if not results:
        frappe.throw("Unsplash returned 0 results.")

    for _ in range(count):
        i = random.choice(results)
        a = random.choice(amenities)

        p = {
            "doctype": "Property",
            "amenities": [{
                "amenity": a["amenity"],
                "amenity_price": a["amenity_price"]
            }],
            "description": fake.paragraph(nb_sentences=5, variable_nb_sentences=False),
            "discount": random.randint(0, 11),
            "property_price": random.randint(40000, 10000000),
            "property_type": random.choice(property_types),  # ⚠️ fieldname must match your doctype
            "status": random.choice(status),
            "city": random.choice(cities),
            "agent": random.choice(agents),
            "address": fake.address().replace("\n", ", "),
            "property_name": (i.get("alt_description") or fake.sentence(nb_words=3)).title(),
            "image": (i.get("urls") or {}).get("small"),
        }

        pr = frappe.get_doc(p)
        pr.insert(ignore_permissions=True)

    frappe.db.commit()
    return {"inserted": count}
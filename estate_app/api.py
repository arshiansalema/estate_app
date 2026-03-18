import frappe
from estate_app.utils import sendmail

@frappe.whitelist(allow_guest=True)  
def contact_agent(**args):
    doc = frappe.get_doc("Property", args.get('property_code'))
    msg = f"From: {args.get('name')} <br> {args.get('email')} <br> {args.get('message')}"
    attachments = [frappe.attach_print(doc.doctype, doc.name, file_name=doc.name),]
    sendmail(doc, [args.get('agent_email')], msg=msg, title="Property Enquiry", attachments=None)

      

    return "Message Sent to Agent You will be reponded to as soon as possible"  


import frappe
from pycoingecko import CoinGeckoAPI

@frappe.whitelist()
def get_crypto_prices(currency="usd"):
    cg = CoinGeckoAPI()

    prices = cg.get_price(
        ids=['bitcoin', 'ethereum'],
        vs_currencies=currency.lower()
    )

    return {
        "bitcoin": prices["bitcoin"][currency.lower()],
        "ethereum": prices["ethereum"][currency.lower()]
    }
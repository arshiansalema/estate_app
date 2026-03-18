from frappe.model.document import Document
import frappe

class Property(Document):
    def after_insert(self):
        frappe.msgprint((f'documnet {self.name} inserted successfully'))


        
from frappe.utils import flt

def validate(self):
    amenity_prices = 0
    for row in (self.amenities or []):
        amenity_prices += flt(row.amenity_price)

    base_price = flt(self.property_price)     
    discount = flt(self.discount)            

    total = base_price + amenity_prices       

    if discount:
        total -= (total * discount / 100)     

    self.grant_total = total                  

       
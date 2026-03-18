# about.py
import frappe

def get_context(context):
 context.name = 'arshian'
 context.car = 'tata'
 print(f"\n\n\n{frappe.form_dict}\n\n\n")
 return context

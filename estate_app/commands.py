import click, frappe
from frappe.commands import pass_context, get_site

@click.command('show-user', help='show user in system')
@click.argument('email')
@pass_context
def show_user(context, email):

    site = get_site(context)

    with frappe.init_site(site):
        frappe.connect()

        users = frappe.db.sql(
            """SELECT name, last_active
               FROM tabUser
               WHERE email=%s""",
            email,
            as_dict=True
        )

        for i in users:
            print(f"{i.name} - {i.last_active}")


commands = [
    show_user
]
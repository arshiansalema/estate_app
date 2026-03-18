document.querySelector("#contact-agent").addEventListener('click', (e) => {

    let agent_email = document.querySelector("#email")?.value;
    let property_code = document.querySelector("#property-name")?.textContent;

    let d = new frappe.ui.Dialog({
        title: 'Enter Details',
        size: 'small', // prevents full height issue
        fields: [
            {
                label: 'Your Name',
                fieldname: 'name',
                fieldtype: 'Data',
                reqd: 1
            },
            {
                label: 'Your Email',
                fieldname: 'email',
                fieldtype: 'Data',
                reqd: 1
            },
            {
                label: 'Message',
                fieldname: 'message',
                fieldtype: 'Small Text'
            }
        ],
        primary_action_label: 'Submit',
        primary_action(values) {

            values.agent_email = agent_email;
            values.property_code = property_code;

            frappe.call({
                method: "estate_app.api.contact_agent",
                args: values,
                callback: function(r) {

                    frappe.msgprint({
                        title: __('Notification'),
                        indicator: 'green',
                        message: __(r.message || "Message Sent Successfully")
                    });

                    d.hide();
                }
            });
        }
    });

    d.show();
});
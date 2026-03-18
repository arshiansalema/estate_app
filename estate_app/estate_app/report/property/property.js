frappe.query_reports["Property"] = {
    filters: [
    {
        fieldname: "property",
        label: __("Property Name"),
        fieldtype: "Data",
        width: 100
    },
    {
        fieldname: "from_date",
        label: __("From Date"),
        fieldtype: "Date",
        width: 80,
        reqd: 1,
        default: frappe.datetime.year_start()
    },
    {
        fieldname: "to_date",
        label: __("To Date"),
        fieldtype: "Date",
        width: 80,
        reqd: 1,
        default: frappe.datetime.year_end()
    },
    {
        fieldname: "agent",
        label: __("Agent Name"),
        fieldtype: "MultiSelectList",
        options: "Agent",
        get_data: function(txt) {
            return frappe.db.get_link_options("Agent", txt);
        }
    },
    {
        fieldname: "status",
        label: __("Status"),
        fieldtype: "Select",
        options: ['', 'Sale', 'Rent', 'Lease'],
        width: 120
    },
    {
        fieldname: "workflow_state",
        label: __("Workflow State"),
        fieldtype: "Select",
        options: ["", "Approved", "Pending", "Rejected"],
        width: 120
    }
    ],
    onload: function(report) {

    setTimeout(() => {

        if (!report.clear_button_added) {

            report.page.add_inner_button(__('Clear'), function() {

                report.filters.forEach(f => {
                    f.set_input("");   
                });

                // 🔄 Refresh report
                report.refresh();

            });

            report.clear_button_added = true;
        }

    }, 300);

}
    
    
};
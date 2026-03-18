frappe.ui.form.on('Property', {


    validate: function(frm) {
        let seen = new Set();

        (frm.doc.amenities || []).forEach(row => {
            if (row.amenity) {
                if (seen.has(row.amenity)) {
                    frappe.throw(
                        __(`Amenity "${row.amenity}" is duplicated in row ${row.idx}`)
                    );
                }
                seen.add(row.amenity);
            }
        });
    },

    onload: function(frm) {
        frm.trigger("compute_total");
    },

    property_price: function(frm) {
        frm.trigger("compute_total");
    },

    discount: function(frm) {
        frm.trigger("compute_total");
    },

 
    compute_total: function(frm) {

        let total_amenities_price = 0;

        (frm.doc.amenities || []).forEach(row => {
            total_amenities_price += flt(row.amenity_price);
        });

        let base_price = flt(frm.doc.property_price);
        let discount = flt(frm.doc.discount);

        let grant_total = base_price + total_amenities_price;

        if (discount > 0) {
            grant_total = grant_total - (grant_total * discount / 100);
        }

        frm.set_value("grant_total", grant_total);
    },

    refresh: function(frm) {

        frm.add_custom_button('Set Address', () => {

            frappe.prompt([
                {
                    label: 'Address',
                    fieldname: 'address',
                    fieldtype: 'Data',
                    reqd: 1
                }
            ], (values) => {

                frm.set_value('address', values.address);
                frappe.msgprint(
                    __(`Address updated to <b>${values.address}</b>`)
                );

            }, 'Enter Address');

        }, "Actions");


        frm.add_custom_button('Check Property Type', () => {

            if (!frm.doc.property_type) {
                frappe.msgprint("Please select Property Type first.");
                return;
            }

            frappe.call({
                method: "estate_app.estate_app.doctype.property.api.check_property_types",
                args: {
                    property_type: frm.doc.property_type
                },
                callback: function(r) {

                    if (r.message && r.message.length) {

                        let content = `<h4>Properties of type ${frm.doc.property_type}</h4>`;

                        r.message.forEach(d => {
                            content += `
                                <p>
                                    ${d.name} - 
                                    <a href="/app/property/${d.name}">
                                        Open
                                    </a>
                                </p>`;
                        });

                        frappe.msgprint(content);

                    } else {
                        frappe.msgprint("No Properties Found");
                    }
                }
            });

        }, "Actions");
    },
    city: function(frm){
        update_map(frm);
    },

    address: function(frm){
        update_map(frm);
    },

});

    function update_map(frm){

    if(!frm.doc.city && !frm.doc.address) return;

    let query = `${frm.doc.address || ""} ${frm.doc.city || ""}`;

    fetch(`https://nominatim.openstreetmap.org/search?q=${query}&format=json`)
    .then(r => r.json())
    .then(data => {

        

        let lat = data[0].lat;
        let lon = data[0].lon;

        frm.set_value("map", JSON.stringify({
            type: "FeatureCollection",
            features: [{
                type: "Feature",
                properties: {},
                geometry: {
                    type: "Point",
                    coordinates: [lon, lat]
                }
            }]
        }));

        frm.refresh_field("map");

    });

}



frappe.ui.form.on("Property Amenity Detail", {

    amenity_price: function(frm) {
        frm.trigger("compute_total");
    },

    amenities_add: function(frm) {
        frm.trigger("compute_total");
    },

    amenities_remove: function(frm) {
        frm.trigger("compute_total");
    }

});


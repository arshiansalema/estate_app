frappe.ready(function() {
	
	document.querySelector('.page-header').innerHTML = `
	<h1 class='text-danger'>Agent New Form</h1>`;

	
		frappe.web_from.on('email', (field, value)=> {
			if(!value.includes('@')){
				frappe.throw(__('Invalid email'))
			}
		});

		frappe.web_from.validate= () => {
			let data = frappe.web_form.get_values();
			if(!data.email.includes("Please enter a valid email"));
			return false;
		}
		return true;



})
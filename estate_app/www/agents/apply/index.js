console.log("INDEX JS LOADED");

const csrf_token = document
    .querySelector('meta[name="csrf-token"]')
    ?.getAttribute('content');

$(document).on('submit', '#agent-form', async function(e){

    e.preventDefault();

    console.log("Form Submitted");

    let formData = $('#agent-form')
        .serializeArray()
        .reduce((obj, item)=>{
            obj[item.name] = item.value;
            return obj;
        }, {});

    console.log("Form Data:", formData);

    try {

        let res = await $.ajax({
            url: '/api/resource/Agent',
            type: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Frappe-CSRF-Token': csrf_token
            },
            data: JSON.stringify(formData)
        });

        console.log("Agent Created:", res);

        let imagedata = $('#image')[0].files[0];

        if(imagedata){

            let imagefile = new FormData();

            imagefile.append('file', imagedata);
            imagefile.append('doctype', 'Agent');
            imagefile.append('docname', res.data.name);

            let upload = await fetch('/api/method/upload_file', {
                method: 'POST',
                headers: {
                    'X-Frappe-CSRF-Token': csrf_token
                },
                body: imagefile
            });

            let result = await upload.json();

            console.log("Image Uploaded:", result);
        }

    } catch(err){
        console.error("Error:", err);
    }

});
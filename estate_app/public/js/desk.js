console.log("hello js");

setTimeout(function () {

    let navbar = document.querySelector(".navbar-collapse");

    if (navbar) {
        let anc = document.createElement("a");
        anc.href = "https://erpnext.com";
        anc.innerText = "Visit ERPNext";

        navbar.prepend(anc);
    }

}, 500);
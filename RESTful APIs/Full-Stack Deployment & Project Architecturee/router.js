function router() {

    const route = window.location.hash || "#home";

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.add("hidden");
    });

    if (route === "#products") {
        document
            .getElementById("products-page")
            .classList.remove("hidden");

        displayProducts();

    } else if (route === "#cart") {

        document
            .getElementById("cart-page")
            .classList.remove("hidden");

        displayCart();

    } else {

        document
            .getElementById("home-page")
            .classList.remove("hidden");
    }
}

window.addEventListener("hashchange", router);
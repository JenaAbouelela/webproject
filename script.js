// Interactive Button

const button = document.getElementById("welcomeBtn");

if (button) {

    button.addEventListener("click", function () {

        document.getElementById("message").innerText =
            "Today's Special: Dragon Roll - $18";
    });
}



// Form Validation

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("messageInput").value;

        const error = document.getElementById("error");

        if (name === "") {

            error.innerText = "Name is required";
            return;
        }

        if (email === "") {

            error.innerText = "Email is required";
            return;
        }

        if (message === "") {

            error.innerText = "Message is required";
            return;
        }

        error.style.color = "green";

        error.innerText = "Message sent successfully!";
    });
}
// Fetch Products From JSON

fetch("products.json")

    .then(function (response) {

        return response.json();
    })

    .then(function (products) {

        const container =
            document.getElementById("products-container");

        if (container) {

            products.forEach(function (product) {

                container.innerHTML += `

                    <div class="product-card">

                        <h3>${product.name}</h3>

                        <p>${product.price}</p>

                        <p>${product.description}</p>

                    </div>

                `;
            });
        }

    })

    .catch(function (error) {

        console.log("Error loading JSON:", error);
    });
    // GET Request From API

fetch("http://localhost:3000/products")

    .then(function (response) {

        return response.json();
    })

    .then(function (data) {

        console.log("API Data:", data);
    });
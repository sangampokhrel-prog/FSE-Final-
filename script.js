const flights = [
    { airline: "Example Air", route: "Kathmandu to Delhi", price: 16500, oldPrice: 20000, rating: 4.2 },
    { airline: "Skyline Air", route: "Kathmandu to Pokhara", price: 4800, oldPrice: 0, rating: 4.5 },
    { airline: "Summit Airways", route: "Kathmandu to Bangkok", price: 32500, oldPrice: 38000, rating: 4.8 },
    { airline: "Valley Air", route: "Kathmandu to Biratnagar", price: 6200, oldPrice: 7500, rating: 4.1 },
    { airline: "Horizon Air", route: "Kathmandu to Dubai", price: 41000, oldPrice: 0, rating: 4.6 }
];

const buttons = document.querySelectorAll("[data-filter]");
const sortMenu = document.getElementById("sort");
const flightList = document.getElementById("flight-list");
const resultCount = document.getElementById("result-count");
let selectedFilter = "all";

function showFlights() {
    let results = flights.slice();

    if (selectedFilter === "affordable") {
        results = results.filter(flight => flight.price < 20000);
    } else if (selectedFilter === "discount") {
        results = results.filter(flight => flight.oldPrice > flight.price);
    }

    if (sortMenu.value === "low") {
        results.sort((a, b) => a.price - b.price);
    } else if (sortMenu.value === "high") {
        results.sort((a, b) => b.price - a.price);
    } else if (sortMenu.value === "rating") {
        results.sort((a, b) => b.rating - a.rating);
    }

    resultCount.textContent = results.length + " flights found";
    if (selectedFilter === "affordable") {
        resultCount.textContent += " under NPR 20,000";
    }
    flightList.innerHTML = "";

    for (const flight of results) {
        const card = document.createElement("article");
        card.className = "card";
        card.innerHTML = `
            <h2>${flight.airline}</h2>
            <p>${flight.route}</p>
            <p>Rating: ${flight.rating.toFixed(1)} / 5</p>
            <p><strong>NPR ${flight.price.toLocaleString("en-US")}</strong></p>
        `;

        if (flight.oldPrice > flight.price) {
            const discount = Math.round((flight.oldPrice - flight.price) / flight.oldPrice * 100);
            card.innerHTML += `
                <p>Was <s>NPR ${flight.oldPrice.toLocaleString("en-US")}</s>
                <span class="discount">(${discount}% off)</span></p>
            `;
        }

        flightList.appendChild(card);
    }
}

for (const button of buttons) {
    button.addEventListener("click", function () {
        selectedFilter = button.dataset.filter;
        for (const filterButton of buttons) {
            filterButton.setAttribute("aria-pressed", filterButton === button);
        }
        showFlights();
    });
}

sortMenu.addEventListener("change", showFlights);
showFlights();

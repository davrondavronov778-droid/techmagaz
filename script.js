console.log("JavaScript подключен");


const cards = document.querySelectorAll(".product-card");
const favoritesCount = document.querySelector("#favorites-count");
const favoritesOnly = document.querySelector("#favorites-only");
const favoritesEmpty = document.querySelector("#favorites-empty");

console.log(cards.length);


function updateCatalog() {
   
    const favoriteCards = document.querySelectorAll(".product-card.is-favorite");
    const count = favoriteCards.length;
    favoritesCount.textContent = count;

    
    const onlyFavorites = favoritesOnly.checked;


    cards.forEach((card) => {
        const isFavorite = card.classList.contains("is-favorite");
        card.hidden = onlyFavorites && !isFavorite;
    });

    
    favoritesEmpty.hidden = !(onlyFavorites && count === 0);
}


cards.forEach((card) => {
    const button = card.querySelector(".favorite-button");
    button.addEventListener("click", () => {
        const isFavorite = card.classList.toggle("is-favorite");
        if (isFavorite) {
            button.textContent = "♥";
        } else {
            button.textContent = "♡";
        }
        button.setAttribute("aria-pressed", String(isFavorite));
        updateCatalog();
    });

  
    const buyBtn = card.querySelector(".buy");
    const detailsBtn = card.querySelector(".details");
    const deliveryBtn = card.querySelector(".delivery");
    const clearBtn = card.querySelector(".clear");

    const messageEl = card.querySelector(".message");
    const infoEl = card.querySelector(".info");
    const deliveryInfoEl = card.querySelector(".delivery-info");

    buyBtn.addEventListener("click", function() {
        const productName = buyBtn.getAttribute("data-name");
        messageEl.textContent = productName + " добавлены в вашу корзину!";
    });

    detailsBtn.addEventListener("click", function() {
        infoEl.textContent = detailsBtn.getAttribute("data-details");
    });

    deliveryBtn.addEventListener("click", function() {
        deliveryInfoEl.textContent = "Доставка по городу - 300 р";
    });

    clearBtn.addEventListener("click", function() {
        messageEl.textContent = "";
        infoEl.textContent = "";
        deliveryInfoEl.textContent = "";
    });
});


favoritesOnly.addEventListener("change", updateCatalog);
updateCatalog();

import { createCard } from "./createCard.js";

/**
 * main.js
 * -------
 * Entry point of the application.
 * Loads product data from a JSON file and renders a card for each element.
 * Reusable: works with any data source that follows the same structure.
 * Dependencies: createCard() handles individual component rendering.
 */
document.addEventListener('DOMContentLoaded', () => {
  
    // --- Data loading (fetch of product list) ---
    fetch('./data/cards.json')
        .then(result => result.json())
        .then(cardList => {
            // --- Component rendering (instantiate cards dynamically) ---
            cardList.forEach(element => createCard(element));
        });
});

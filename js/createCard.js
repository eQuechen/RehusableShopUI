import { setupModal } from "./modalHandler.js";

/**
 * createCard(element)
 * -------------------
 * Generates a complete product card dynamically using data from `element`.
 * Structure: image, title, description, expandable details, and a “Buy” button.
 * Reusable: accepts any product object with the same property schema.
 * Dependencies: Bootstrap (for collapse + layout) and setupModal() for modal behavior.
 */
export function createCard(element) {

    // --- Element creation ---
    const cardSection = document.createElement('section');
    const cardSectionHeader = document.createElement('header');
    const cardSectionFooter = document.createElement('footer');
    const headerImg = document.createElement('img');
    const footerDiv = document.createElement('div');
    const divTitle = document.createElement('h4');
    const divDescription = document.createElement('p');
    const divSeeMoreSection = document.createElement('section');
    const sectionHeader = document.createElement('header');
    const seeMoreLink = document.createElement('a');
    const price = document.createElement('h5');
    const sectionFooter = document.createElement('footer');
    const seeMoreUl = document.createElement('ul');
    const seeMoreLi1 = document.createElement('li');
    const seeMoreLi2 = document.createElement('li');
    const seeMoreLi3 = document.createElement('li');
    const seeMoreLi4 = document.createElement('li');
    const buyButton = document.createElement('button');

    // --- DOM hierarchy ---
    seeMoreUl.append(seeMoreLi1, seeMoreLi2, seeMoreLi3, seeMoreLi4);
    sectionFooter.appendChild(seeMoreUl);
    sectionHeader.append(seeMoreLink, price);

    divSeeMoreSection.append(sectionHeader, sectionFooter);
    footerDiv.append(divTitle, divDescription, divSeeMoreSection, buyButton);
    cardSectionFooter.appendChild(footerDiv);
    cardSectionHeader.appendChild(headerImg);
    cardSection.append(cardSectionHeader, cardSectionFooter);

    // --- Bootstrap classes and attributes ---
    cardSection.classList.add('card', 'flex-md-row', 'mb-3', 'cust-sm-h');
    cardSectionHeader.classList.add('col-md-4', 'd-flex', 'flex-column', 'img-h', 'justify-content-center');
    headerImg.classList.add('img-fluid', 'rounded-start', 'img-h');
    headerImg.setAttribute('src', element['card-url-image'].concat(element['element-id'], '.webp'));
    headerImg.setAttribute('alt', 'Imagen del modelo.');
    cardSectionFooter.classList.add('col-md-8');
    footerDiv.classList.add('card-body');
    divTitle.classList.add('card-title');
    divDescription.classList.add('card-text', 'text-black-50');
    
    // --- Interactive (classes and attributes) section ---
    sectionHeader.classList.add('d-flex', 'justify-content-between');
    seeMoreLink.classList.add('icon-link', 'icon-link-hover');
    seeMoreLink.setAttribute('role', 'button');
    seeMoreLink.setAttribute('data-bs-toggle', 'collapse');
    seeMoreLink.setAttribute('data-bs-target', '#aditional-info'.concat(element['element-id']));
    seeMoreLink.setAttribute('aria-expanded', 'false');
    seeMoreLink.setAttribute('aria-controls', 'aditional-info'.concat(element['element-id']));
    sectionFooter.classList.add('collapse');
    sectionFooter.setAttribute('id', 'aditional-info'.concat(element['element-id']));
    sectionFooter.setAttribute('data-bs-parent', '#cards-container');
    buyButton.classList.add('btn', 'btn-warning', 'w-100');

    // --- Content population ---
    divTitle.innerText = element['card-title'];
    divDescription.innerText = element['card-description'];
    seeMoreLink.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" class="bi" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z" />
            <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3z" />
        </svg>
        Ver más
        `;
    seeMoreLi1.innerText = 'Color Cristal: ' + element['aditional-info']['glass-color'];
    seeMoreLi2.innerText = 'Color Espejado: ' + element['aditional-info']['mirror-color'];
    seeMoreLi3.innerText = 'Graduable: ' + element['aditional-info']['prescription-lenses'];
    seeMoreLi4.innerText = 'Filtro solar: ' + element['aditional-info']['filter'];
    price.innerText = element['card-price'] + '€';
    buyButton.innerText = 'Comprar';

    // --- Modal setup (delegated behavior) ---
    setupModal(buyButton, element);

    // --- Insert into DOM ---
    document.getElementById('cards-container').appendChild(cardSection);
}

// JavaScript Document
// Add functionality to add items to the cart

const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
const cartItemsList = document.getElementById('cart-items');

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const artworkId = button.getAttribute('data-artwork-id');
        const artworkName = `Artwork ${artworkId}`;

        const cartItem = document.createElement('li');
        cartItem.textContent = artworkName;
        cartItemsList.appendChild(cartItem);
    });
});

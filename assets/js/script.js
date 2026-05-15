// JavaScript Document
// Get all thumbnail images
const thumbnails = document.querySelectorAll('.thumbnail');

// Get the main image element
const mainImage = document.getElementById('main-image');

// Function to remove active class from all thumbnails
function removeActiveClass() {
    thumbnails.forEach(thumbnail => {
        thumbnail.classList.remove('active-thumbnail');
    });
}

// Add click event listeners to each thumbnail
thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
        // Remove active class from all thumbnails
        removeActiveClass();

        // Get the data-src attribute of the clicked thumbnail
        const newImageSrc = thumbnail.getAttribute('data-src');

        // Set the main image source to the clicked thumbnail's data-src
        mainImage.src = newImageSrc;

        // Add active class to the clicked thumbnail
        thumbnail.classList.add('active-thumbnail');
    });
});
	document.getElementById('favorite-button').addEventListener('click', function () {
    this.classList.toggle('favorited');
    if (this.classList.contains('favorited')) {
        this.innerHTML = '<i class="fas fa fa-heart-o"></i>';
    } else {
        this.innerHTML = '<i class="far fa fa-heart"></i>';
    }
});
	$(document).ready(function() {
  $('.panel-heading a').on('click', function() {
    var $arrow = $(this).find('.toggle-arrow');
    if ($(this).attr('aria-expanded') === "true") {
      $arrow.css('transform', 'rotate(0deg)');
    } else {
      $arrow.css('transform', 'rotate(180deg)');
    }
  });
});
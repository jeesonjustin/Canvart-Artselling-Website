// JavaScript Document

$(document).ready(function () {
    var slider = $('#image-slider');

    // Initialize Owl Carousel for the slider
    slider.owlCarousel({
        items: 1, // Number of items to show at a time
        loop: true,
        margin: 10, // Spacing between items
        nav: false, // Hide navigation arrows
        dots: false, // Hide navigation dots
    });

    // Handle image changes when the slider moves
    slider.on('changed.owl.carousel', function (event) {
        var currentItem = event.item.index;
        updateMainImage(currentItem);
    });

    // Handle image changes when clicking on the thumbnails
    $('#image-slider .item').on('click', function () {
        var index = $(this).index();
        slider.trigger('to.owl.carousel', [index, 300]);
    });

    function updateMainImage(index) {
        var mainImage = $('#main-image');
        var imageSrc = $('#image-slider .item').eq(index).find('img').attr('src');
        mainImage.attr('src', imageSrc);
    }
});


	
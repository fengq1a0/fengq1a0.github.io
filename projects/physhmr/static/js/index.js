$(document).ready(function() {
  // Initialize carousels/sliders if any are present on the page.
  if (typeof bulmaCarousel !== 'undefined') {
    bulmaCarousel.attach('.carousel', {
      slidesToScroll: 1,
      slidesToShow: 3,
      loop: true,
      infinite: true,
      autoplay: false,
    });
  }
  if (typeof bulmaSlider !== 'undefined') {
    bulmaSlider.attach();
  }
});

var $ = jQuery.noConflict();

jQuery(document).ready(function ($) {

  /*==========================*/
  /* Scroll on animate */
  /*==========================*/
  function onScrollInit(items, trigger) {
    items.each(function () {
      var osElement = $(this),
        osAnimationClass = osElement.attr('data-os-animation'),
        osAnimationDelay = osElement.attr('data-os-animation-delay');
      osElement.css({
        '-webkit-animation-delay': osAnimationDelay,
        '-moz-animation-delay': osAnimationDelay,
        'animation-delay': osAnimationDelay
      });
      var osTrigger = (trigger) ? trigger : osElement;
      osTrigger.waypoint(function () {
        osElement.addClass('animated').addClass(osAnimationClass);
      }, {
        triggerOnce: true,
        offset: '95%',
      });
      // osElement.removeClass('fadeInUp');
    });
  }
  onScrollInit($('.os-animation'));
  onScrollInit($('.staggered-animation'), $('.staggered-animation-container'));


  /*==========================*/
  /* Header fix */
  /*==========================*/
  var scroll = $(window).scrollTop();
  if (scroll >= 10) {
    $("body").addClass("fixed");
  } else {
    $("body").removeClass("fixed");
  }


});


$(window).scroll(function () {
  var scroll = $(window).scrollTop();
  if (scroll >= 10) {
    $("body").addClass("fixed");
  } else {
    $("body").removeClass("fixed");
  }
});


/************** Mentors List Slider Start **************/
if ($('.mentors-list-slider').length > 0) {
  var mentorsSwiper = new Swiper(".mentors-list-slider", {
    speed: 500,
    slidesPerView: 'auto',
    spaceBetween: 16,
    watchSlidesProgress: true,
    navigation: {
      nextEl: ".mentors-arrow-next",
      prevEl: ".mentors-arrow-prev",
    }
  });
}
/************** Mentors List Slider End **************/

/************** Available Jobs Slider Start **************/
if ($('.available-jobs-list-slider').length > 0) {
  var mentorsSwiper = new Swiper(".available-jobs-list-slider", {
    speed: 500,
    slidesPerView: 'auto',
    spaceBetween: 12,
    watchSlidesProgress: true,
    navigation: {
      nextEl: ".available-jobs-arrow-next",
      prevEl: ".available-jobs-arrow-prev",
    }
  });
}
/************** Available Jobs Slider End **************/

/************** Students List Slider Start **************/
if ($('.students-list-slider').length > 0) {
  var mentorsSwiper = new Swiper(".students-list-slider", {
    speed: 500,
    slidesPerView: 'auto',
    spaceBetween: 16,
    watchSlidesProgress: true,
    navigation: {
      nextEl: ".students-arrow-next",
      prevEl: ".students-arrow-prev",
    }
  });
}
/************** Students List Slider End **************/

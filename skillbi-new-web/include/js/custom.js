
var $ = jQuery.noConflict();
jQuery(document).ready(function($){


  var ww = window.matchMedia("(min-width: 1048.99px)");
  if (ww.matches) {
    /*==========================*/
    /* Full_page Plugin */
    /*==========================*/
    new fullpage("#full_page", {
      licenseKey: "EECF092A-E1734B9E-8276A495-EA51D885",
      sectionsColor: ["#F2F7F9", "#FFF8F5", "#FDFFF5", "#F5FFFD", "#FFF5FF"],
      navigation: false,
      slidesNavigation: true,
      controlArrows: false,
      scrollingSpeed: 1000,
      loopHorizontal: false,
      // anchors: ['firstSection', 'secondSection', 'thirdSection', 'fourthSection', 'fifthSection'],
      scrollHorizontally: true,
      scrollHorizontallyKey:
        "c2tpbGJpLmNvbV9uUUFjMk55YjJ4c1NHOXlhWHB2Ym5SaGJHeDVwOU8=",

      afterRender: function () {
        var pluginContainer = this;
        //alert("The resulting DOM structure is ready");

        $(".section-1").removeClass("active");
        setTimeout(function () {
          $("body").addClass("loaded");
          $(".section-1").addClass("active");
        }, 0);

        var myarray = $(".section .slide")
          .map(function () {
            return $(this).attr("data-title");
          })
          .get(); //.val() does not work
        $.each(myarray, function (index, value) {
          $(".fp-slidesNav ul li").eq(index).find(".fp-sr-only").html(value);
        });
      },
    });

    $(document).on("click", ".moveRight", function () {
      fullpage_api.moveSlideRight();
    });
  } else {
    setTimeout(function () {
      $("body").addClass("loaded");
    }, 0);
  }






$('.text-card-item').mouseenter(function(){
  $(".text-card-item").removeClass('active');
  $(this).addClass('active');
  var image_id = $(this).data('id');
  var newImage = "#" + image_id;
  $('.ssc-img').hide();
  $(newImage).show();
});

$('.connect-card-item').mouseenter(function(){
  $(".connect-card-item").removeClass('active');
  $(this).addClass('active');
  var image_id = $(this).data('id');
  var newImage = "#" + image_id;
  $('.connect-img').hide();
  $(newImage).show();
});



/*==========================*/ 
/* sliders */ 
/*==========================*/
if($('.student-slider').length > 0){
  jQuery('.student-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    arrows: false, 
    infinite: true, 
    centerMode: false, 
    fade: true,
    speed: 1000,
    cssEase: 'linear',
    autoplay: true,
    autoplaySpeed: 3000, 
    pauseOnHover:false,
     
  });
  }
 
/*==========================*/ 
/* sliders */ 
/*==========================*/
if($('.ehc-slider').length > 0){
  jQuery('.ehc-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    arrows: false, 
    infinite: true, 
    fade: true,
    speed: 1000,
    cssEase: 'linear',
    autoplay: true,
    autoplaySpeed: 3000, 
    adaptiveHeight: true,
    pauseOnHover:false,
  });
  }
   
/*==========================*/ 
/* sliders */ 
/*==========================*/
if($('.ecb-slider-list').length > 0){
  jQuery('.ecb-slider-list').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    arrows: false, 
    infinite: true, 
    centerMode: false, 
    fade: true,
    speed: 1000,
    cssEase: 'linear',
    autoplay: true,
    autoplaySpeed: 1200, 
    pauseOnHover:false,
     
  });
  }
  
  if($('.connect-card-slider').length > 0){
    jQuery('.connect-card-slider').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      dots: true,
      arrows: false, 
      infinite: true, 
      centerMode: false, 
      pauseOnHover:false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
        {
          breakpoint: 768,
          settings: {
            arrows: false,
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,  
            adaptiveHeight: true
          }
        }
      ]
    });
    }



/*==========================*/  
/* Scroll on animate */  
/*==========================*/
function onScrollInit( items, trigger ) {
  items.each( function() {
    var osElement = $(this),
        osAnimationClass = osElement.attr('data-os-animation'),
        osAnimationDelay = osElement.attr('data-os-animation-delay');
        osElement.css({
          '-webkit-animation-delay':  osAnimationDelay,
          '-moz-animation-delay':     osAnimationDelay,
          'animation-delay':          osAnimationDelay
        });
        var osTrigger = ( trigger ) ? trigger : osElement;
        osTrigger.waypoint(function() {
          osElement.addClass('animated').addClass(osAnimationClass);
          },{
              triggerOnce: true,
              offset: '95%',
        });
// osElement.removeClass('fadeInUp');
  });
}
onScrollInit( $('.os-animation') );
onScrollInit( $('.staggered-animation'), $('.staggered-animation-container'));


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


$(window).scroll(function() {
    var scroll = $(window).scrollTop();
    if (scroll >= 10) {
        $("body").addClass("fixed");
    } else {
        $("body").removeClass("fixed");
    }
});








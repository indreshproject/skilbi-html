
jQuery(document).ready(function($){


  $(".has-side-nav").click(function(){
    $("body").toggleClass("nav-menu-open");
  });
  
  $(".o-close-btn").click(function(){
    $("body").toggleClass("close-popover");
  });
  
  $(".lb-close-icon").click(function(){
    $("body").removeClass("nav-menu-open");
  });


  $(".chat-area,.close-leftbar ").click(function(){
    $("body").toggleClass("open-side-wapper");
  });

  $('#collapseMember').click(function(){ 
    $(this).parent().toggleClass('collapse-pannel');
 });
 $('.collapse-close').click(function(){ 
  $('.chat27-main-head-left').removeClass('collapse-pannel');
});

$(".sgmr-arrow-icon,.smart-goal-overlay,.chevron-white-down").click(function(){
  $("body").toggleClass("open-pannel");
});

$(".sn-toggler-btn").click(function(){
   $("body").toggleClass("slide-nav-open");
 });

$('#list-tabs').waypoint(function(direction) {
  $('#scrollspy-list').toggleClass('tabs-fixed');
},{ 
  offset: '100'
});

$('#list-tabs > li > a').click(function(){
    var id = $(this).attr('href');
    $(id).slideDown();
    $('html, body').animate({scrollTop: $(id).offset().top - 120}, 300);
    return false;
});
 

$('.close-dropdown-icon').click(function() {
  $(this).parents('.dropdown').find('.dropdown-toggle').dropdown('toggle')
});

// Global Avoid dropdown menu close on click inside.
$(document).on('click', '.avoid-auto-close-outside .dropdown-menu', function (e) {
   e.stopPropagation();
 });

// Notification Toggler 
const $menu = $('.notify-dropdrown-menu');
  $(document).mouseup(e =>{
      if (!$menu.is(e.target) 
       && $menu.has(e.target).length === 0){$menu.removeClass('is-active');
    }
  }
);

$('.dropdown-toggle-icon').on('click',() =>
  {
    $menu.toggleClass('is-active');
  }
);

$("#viewMoreBtn").click(function(){
  $('#benefitsList li').removeClass("hide");  
  $('#viewMoreBtn').addClass("d-none");
});

$('#editBasicInfo').click(function(){
      $('.profile-status-block').show()
  })

  $('.close-basic-info').click(function(){
      $('.profile-status-block').hide()
  })  

/*==========================*/  
/* Countdown */ 
/*==========================*/

 $(".clock").countdown('2022/12/01', function(event) {
    $(this).html(event.strftime('<span>%D <b>days</b></span> <span>%H<b>hrs</b></span> <span>%M<b>mins</b></span> <span>%S<b>sec</b></span>'));
  });

$("#togglemenu,.sidebar-menu-head .navbar-toggler").click(function(){
  $('body').toggleClass("open-sidebar");
});

$("#mainMenu").click(function(){
  $('body').toggleClass("menu-open");  
});


$(".prl-dots-icon-box").click(function(){
  $('.add-overlay').toggleClass("show");  
});

$(".add-overlay,.prl-custom-dropdown .dropdown-item").click(function(){
  $(this).removeClass("show");  
});
$(".prl-custom-dropdown .dropdown-item").click(function(){
  $('.add-overlay').removeClass("show");  
});
// $(".add-overlay").click(function(){
//   $('body').toggleClass("add-overlay");  
// });
$(".cmm-show-btn").click(function(){
  $("body").addClass("membership-modal-show");
});
$(".cmm-close-btn").click(function(){
  $("body").removeClass("membership-modal-show");
});


 // PREVENT INSIDE MEGA DROPDOWN
 $('.custom-dropdown .dropdown-menu,.admin-dropdown .dropdown-menu,.nfrc-share-btn-outer .dropdown-menu').on("click.bs.dropdown", function (e) {
     e.stopPropagation();
     e.preventDefault();                
 });


$(".custom-dropdown .dropdown-toggle").click(function () {
     $('body').toggleClass('modal-open');
 });

  $('.overlay, #closeDropdown').on('click', function(e) {
    if ($('body').hasClass('modal-open')) {
       $('body').removeClass('modal-open')
    }
 });
 $('#closeDropdown').on('click', function(e) {
    $('.custom-dropdown .dropdown-menu').removeClass('show')
 });

// Show Hide DIV with TextBox based on RadioButton selection (checked unchecked).
$("input[name$='haveMentor']").click(function() {
     var test = $(this).val();
     $(".desc").hide();
     $("#haveMentor" + test).show();
 });

// Change button text 
$('.viewmore-btn[data-toggle="collapse"]').click(function() {
  $(this).toggleClass( "active" );
  if ($(this).hasClass("active")) {
    $(this).text("View less");
  } else {
    $(this).text("View more");
  }
});

// Change button text2 
$('.viewmore-button[data-toggle="collapse"]').click(function() {
  $(this).toggleClass( "active" );
  if ($(this).hasClass("active")) {
    $(this).text("View more");
  } else {
    $(this).text("View less");
  }
});

// password hide and show
$(".toggle-password").click(function() {
  $(this).toggleClass('toggle');
  var input = $($(this).attr("toggle"));
  if (input.attr("type") == "password") {
      input.attr("type", "text");
  } else {
      input.attr("type", "password");
  }
});

$('#multiselect').multiselect({
  // buttonWidth : '160px',
  // includeSelectAllOption : true,
  nonSelectedText: 'Not happy with user experience'
});


// nice select init
$('select:not(.ignore)').niceSelect();


if($('.pathways-slider').length > 0){
  jQuery('.pathways-slider').slick({
  infinite: true,
  autoplay: true,
  autoplaySpeed: 2000,
  slidesToShow: 3,
  slidesToScroll: 1,
  dots:true,
  arrows:false,
  centerMode: true,
  centerPadding: '0px',
  initialSlide:1,
  variableWidth: true,
  cssEase: 'linear',

});
}

// Mentor slider
if($('.tags-slider').length > 0){
  jQuery('.tags-slider').slick({
  dots: true,
  infinite: false,
  speed: 300,
  slidesToShow: 9,
  slidesToScroll: 1,
  dots:false,
  variableWidth: true,
  responsive: [
    {
      breakpoint: 990,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      }
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
});
}
if($('.july21-member-slider').length > 0){

  $('.july21-member-slider').slick({
    arrows: false,
    infinite: false,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 1,
    dots:false,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      },{
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  });
      
}

if($('.july21-category-slider').length > 0){
  jQuery('.july21-category-slider').slick({
    dots: false,
    arrows:false,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
    {
      breakpoint: 1440,
      settings: {
        slidesToShow: 3,
        infinite: true,
      }
    },
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 2,
      }
    },
    {
      breakpoint: 575,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
  }); 
}

if($('.new-testimonial-slider').length > 0){
  jQuery('.new-testimonial-slider').slick({
  dots: true,
  infinite: false,
  speed: 300,
  slidesToShow: 3,
  slidesToScroll: 1,
  dots:true,
  responsive: [
    {
      breakpoint: 990,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true
      }
    }, 
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      }
    }, 
  ]
});
}

if($('.marketing-slider-list').length > 0){
  jQuery('.marketing-slider-list').slick({
  dots: true,
  infinite: false,
  speed: 300,
  slidesToShow: 4,
  slidesToScroll: 1,
  dots:false,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true
      }
    },
    {
      breakpoint: 575,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true
      }
    },  
  ]
});  
}

if($('.student-details-slider').length > 0){
  jQuery('.student-details-slider').slick({
  dots: true,
  infinite: false,
  speed: 300,
  slidesToShow: 2,
  slidesToScroll: 1,
  dots:false,
  responsive: [
    {
      breakpoint: 990,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true
      }
    },
    {
      breakpoint: 575,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true
      }
    },  
  ]
});  
}

if($('.default-screen-slider').length > 0){
  jQuery('.default-screen-slider').slick({
    dots: true,
    arrows:false,
    infinite: false,
    responsive: [
      {
        breakpoint: 991.98,
        settings: {
          adaptiveHeight:true
        }
      }  
    ]
  });  
}
if($('.student-profile-post-slider').length > 0){
  jQuery('.student-profile-post-slider').slick({               
     slidesToShow: 2,
     slidesToScroll: 1,
     dots: false,
    //  speed: 300,
     arrows:false,
     infinite: false,
     responsive: [
        {
           breakpoint: 575,
           settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
           }
        }
     ]
  });
  }
  if($('.mentor-slider').length > 0){
    jQuery('.mentor-slider').slick({               
       slidesToShow: 1,
       slidesToScroll: 1,
       dots: true,
       speed: 300,
       fade:true,
       arrows:false,
       infinite: false,
    });
    }

    $('#mentorHubModal').on('shown.bs.modal', () => {
         
      const imageSlider = $('.msr-image-slider');
      const textSlider = $('.msr-text-slider');
      if (imageSlider.length > 0) {
         imageSlider.slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            fade: true,
            asNavFor: textSlider
         });
      }
      if (textSlider.length > 0) {
         textSlider.slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            asNavFor: imageSlider,
            arrows: false,
            dots: true,
            focusOnSelect: true
         });
      }
   });
    if($('.bmr-text-slider').length > 0){
      $('.bmr-text-slider').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        dots: true,
        // centerMode: true,
        focusOnSelect: true
      });
    } 



  if($('.page27-text-slider').length > 0){
    jQuery('.page27-text-slider').slick({
      dots: true,
      arrows:false,
      infinite: false,
      fade: true,
      autoplay:true,
      cssEase: 'linear'    
    });  
  }

  $('[data-toggle="collapse"]').click(function() {
    $(this).toggleClass( "active" );
    if ($(this).hasClass("active")) {
      $(this).text("Show less");
    } else {
      $(this).text("Show more");
    }
  });

  if ($('.dashboard-pathway-slider').length > 0) {
    jQuery('.dashboard-pathway-slider').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      dots: false,
      arrows: false,
      infinite: false,
      centerMode: false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
            dots: false,
            adaptiveHeight: false
          }
        },
        {
          breakpoint: 992,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 575,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          }
        }
      ]
    });
  }


  if ($('.dashboard-insight-slider').length > 0) {
    jQuery('.dashboard-insight-slider').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      dots: false,
      arrows: false,
      infinite: false,
      centerMode: false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
            dots: false,
            adaptiveHeight: false
          }
        },
        {
          breakpoint: 992,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 575,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          }
        }
      ]
    });
  }

  if ($('.nd-mentor-slider').length > 0) {
    jQuery('.nd-mentor-slider').slick({
      dots: false,
      arrows: false,
      infinite: false,
      centerMode: false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
            dots: false,
            adaptiveHeight: false
          }
        },
        {
          breakpoint: 992,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 575,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          }
        }
      ]
    });
  }

  if ($('.career-pathway-slider .career-pathway-item').length > 1) {
    jQuery('.career-pathway-slider').slick({
      dots: false,
      arrows: false,
      infinite: false,
      centerMode: false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 575,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          }
        }
      ]
    });
  }

  if ($('.nd-challenges-slider').length > 0) {
    jQuery('.nd-challenges-slider').slick({
      dots: false,
      arrows: false,
      infinite: false,
      centerMode: false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 575,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          }
        }
      ]
    });
  }
  if ($('.job-recommend-slider').length > 0) {
    jQuery('.job-recommend-slider').slick({
      dots: false,
      arrows: false,
      infinite: false,
      centerMode: false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 575,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          }
        }
      ]
    });
  }
  if ($('.resources-card-slider').length > 0) {
    jQuery('.resources-card-slider').slick({
      dots: false,
      arrows: false,
      infinite: false,
      centerMode: false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 575,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          }
        }
      ]
    });
  }
 


  if($('.sp-slider-mob').length > 0){
    jQuery('.sp-slider-mob').slick({
      dots: false,
      prevArrow: false,
      nextArrow: false, 
      infinite: false,
      responsive: [
        {
          breakpoint: 5000,
          settings: "unslick"
        },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      }, 
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
    });
  }


  

  if($('.new-student-portfolio-slider').length > 0){
    jQuery('.new-student-portfolio-slider').slick({
      dots: false,
      prevArrow: false,
      nextArrow: false,
      speed: 300,
      slidesToShow: 3,
      slidesToScroll: 1,
      infinite: false,
      responsive: [
        {
          breakpoint: 1440,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      } 
    ]
    });
  }

  
if($('.new-skilbi-portfolio-slider').length > 0){
  jQuery('.new-skilbi-portfolio-slider').slick({
    dots: false,
    prevArrow: false,
    nextArrow: false,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: false, 
  });
}
if($('.achievements-card-slider').length > 0){
  jQuery('.achievements-card-slider').slick({
    dots: false,
    prevArrow: false,
    nextArrow: false,
    speed: 300,
    slidesToShow: 2,
    slidesToScroll: 1,
    infinite: true, 
    responsive: [ 
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    } 
  ]
  });
}

$(".new-dashboard-menu-mob").click(function(){
  $("body").toggleClass("sidenav-open");
}); 

$(".new-dashboard-close-mob").click(function(){
  $("body").toggleClass("sidenav-open");
});
/*==========================*/  
/* Mobile Slider */  
/*==========================*/ 
if($('.profile-nav-slider').length > 0){
jQuery('.profile-nav-slider').slick({
  dots: false,
  arrows: true, 
  infinite:false, 
  responsive: [
    {
      breakpoint: 5000,
      settings: "unslick"
    },
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 8,
        slidesToScroll: 1,
        variableWidth: true
      }
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 6,
        slidesToScroll: 1,
        variableWidth: true
      }
    },
    {
      breakpoint: 550,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
        variableWidth: true
      }
    },
    {
      breakpoint: 400,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        variableWidth: true
      }
    }
  ]
});
}


// Mentor slider
if($('.featured-mentor-slider').length > 0){
  jQuery('.featured-mentor-slider').slick({
  dots: true,
  infinite: false,
  speed: 300,
  slidesToShow: 6,
  slidesToScroll: 1,
  dots:false,
  responsive: [
    {
      breakpoint: 1600,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 1,
        infinite: true
      }
    },
    {
      breakpoint: 1400,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: true
      }
    },
    {
      breakpoint: 990,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      }
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
});
}


/*==========================*/ 
/* sliders */ 
/*==========================*/
if($('.card-block-slider').length > 0){
  jQuery('.card-block-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    arrows: false, 
    infinite: true, 
    fade:true,
    adaptiveHeight:true,
    centerMode: false,
    autoplay: true,
    autoplaySpeed: 2000,
     
  });
}

if($('.image-slider').length > 0){
  jQuery('.image-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    arrows: true, 
    adaptiveHeight:true,
    infinite: true, 
    centerMode: false,
    autoplay:false,
    autoplaySpeed: 2000,
    adaptiveHeight:true,
     
  });
}

 $('.sgl-text-slider').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  adaptiveHeight:true,
  infinite:false,
  adaptiveHeight:true,
  asNavFor: '.sgb-slider'
});
$('.sgb-slider').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  asNavFor: '.sgl-text-slider',
  adaptiveHeight:true,
  infinite:false,
  adaptiveHeight:true,
  prevArrow: $('.prev'),
     nextArrow: $('.next')
});

 /* ==============================================================================================*/
 /*==========================*/ 
/* smart goals slider for new Dashboard page */ 
/*==========================*/


$('.thumbnail-slider').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  draggable:false,
  // fade: true,
  adaptiveHeight:true,
  asNavFor: '.text-slick-slider'
});


var helpers = {
    addZeros: function (n) {
        return (n < 10) ? '0' + n : '' + n;
    }
};

function sliderInit1() {
  var $slider = $('.text-slick-slider');
  $slider.each(function() {
    var $sliderParent = $(this).parent();
    $(this).slick({
      slidesToShow: 1,
  slidesToScroll: 1,
  asNavFor: '.thumbnail-slider',
  infinite:false,
  adaptiveHeight:true,
  draggable:false,
  prevArrow: $('.prev'),
  nextArrow: $('.next')
      
    });

    if ($(this).find('.wsb-slider-item').length > 1) {
      $('.custom-paginator-slick').siblings('.slides-numbers.new').show();
    }

    $(this).on('afterChange', function(event, slick, currentSlide){
      $('.custom-paginator-outer').find('.slides-numbers.new .active').html(helpers.addZeros(currentSlide + 1));
    });

    var sliderItemsNum = $(this).find('.slick-slide').not('.slick-cloned').length;
    $('.custom-paginator-outer').find('.slides-numbers.new .total').html(helpers.addZeros(sliderItemsNum));

  });

};

sliderInit1();



 /*==========================*/ 
/* smart goals slider for new Dashboard page*/ 
/*==========================*/
var helpers = {
    addZeros: function (n) {
        return (n < 10) ? '0' + n : '' + n;
    }
};

function sliderInit() {
  var $slider = $('.new-past-membership-slider');
  $slider.each(function() {
    var $sliderParent = $(this).parent();
    $(this).slick({
      slidesToShow: 1,
  slidesToScroll: 1,
  dots:false,
  arrows: true, 
  infinite:false, 
   fade: true,
  centerMode: false, 
   prevArrow: $('.prev1'),
  nextArrow: $('.next1')
      
    });

    if ($(this).find('.npwidget-slider-item').length > 1) {
      $(this).siblings('.slides-numbers.first').show();
    }

    $(this).on('afterChange', function(event, slick, currentSlide){
      $('.custom-paginator-outer').find('.slides-numbers.first .active').html(helpers.addZeros(currentSlide + 1));
    });

    var sliderItemsNum = $(this).find('.slick-slide').not('.slick-cloned').length;
    $('.custom-paginator-outer').find('.slides-numbers.first .total').html(helpers.addZeros(sliderItemsNum));

  });

};

sliderInit();


 $('.apmr-image-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    infinite:false,
    asNavFor: '.apmr-text-slider'
  });
  $('.apmr-text-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    asNavFor: '.apmr-image-slider',
    focusOnSelect: true,
    infinite:false,
    prevArrow: $('.prev-arrow'),
    nextArrow: $('.next-arrow')
  });

  $('.apmr-text-slider').on('afterChange', function(event, slick, currentSlide){
    $('.slick-page-count-outer').find('.slick-page-count .active').html(helpers.addZeros(currentSlide + 1));
  });

  var sliderItemsNum = $('.apmr-text-slider').find('.slick-slide').not('.slick-cloned').length;
  $('.slick-page-count-outer').find('.slick-page-count .total').html(helpers.addZeros(sliderItemsNum));

 


/*==========================*/ 
/* smart goals slider for new Profile page */ 
/*==========================*/
var $status = $('.slider-counter');
var $slickElement = $('.fwb-text-slider');

$slickElement.on('init reInit afterChange', function(event, slick, currentSlide, nextSlide){
    var i = (currentSlide ? currentSlide : 0) + 1;
    $status.text
    $status.text('0' + i + '/' + '0' + slick.slideCount);
});

$slickElement.slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  infinite:false,
  dots: false,
  draggable:false,
  adaptiveHeight:true,
  prevArrow: $('.prev'),
  nextArrow: $('.next'),
  focusOnSelect: true
});



// var $status = $('.slider-counter');
var $slickElement = $('.past-mentorship-slider');
// $slickElement.on('init reInit afterChange', function(event, slick, currentSlide, nextSlide){
//     var i = (currentSlide ? currentSlide : 0) + 1;
//     $status.text
//     $status.text('0' + i + '/' + '0' + slick.slideCount);
// });
$slickElement.slick({
  slidesToShow: 1,
  slidesToScroll: 1,  
  infinite:false,
  dots: false,
  draggable:false,
  adaptiveHeight:true,
  prevArrow: $('.prev1'),
  nextArrow: $('.next1'),
  focusOnSelect: true
});





$('#viewmoreAward').click(function () {
      $('#awardDatalist li:hidden').slice(0, 2).show();
      if ($('#awardDatalist li').length == $('#awardDatalist li:visible').length) {
          $('#viewmoreAward').hide();
      }
  });

$('#viewmore').click(function () {
      $('#experienceDatalist li:hidden').slice(0, 2).show();
      if ($('#experienceDatalist li').length == $('#experienceDatalist li:visible').length) {
          $('#viewmore').hide();
      }
  });
$('#eduViewmore').click(function () {
      $('#eduDatalist li:hidden').slice(0, 2).show();
      if ($('#eduDatalist li').length == $('#eduDatalist li:visible').length) {
          $('#eduViewmore').hide();
      }
  });

$('#coreskillmore').click(function () {
      $('#coreskillTags li:hidden').slice(0, 4).show();
      if ($('#coreskillTags li').length == $('#coreskillTags li:visible').length) {
          $('#coreskillmore').hide();
      }
  });

$('#moreProjects').click(function () {
      $('#newProjectData li:hidden').slice(0, 3).show();
      if ($('#newProjectData li').length == $('#newProjectData li:visible').length) {
          $('#moreProjects').hide();
      }
  });

$('#moreEvents').click(function () {
      $('#eventsData li:hidden').slice(0, 3).show();
      if ($('#eventsData li').length == $('#eventsData li:visible').length) {
          $('#moreEvents').hide();
      }
  });

$(".change-input-action").click (function(){
    var $this = $(this);
    $this.addClass('active');
    var target = $this.data('id');
    $('.change-input-action').not($this).each(function(){
       var $other = $(this);
       var otherTarget = $other.data('id');
       $(otherTarget).hide();        
    });    
    $(target).show();    
});


$('.single-check-action').on('change', function(e) {
  $('#institution').toggleClass("collapsed");
  // e.preventDefault();
})
 /* ==============================================================================================*/

/*==========================*/  
/* Change Text on Collapse div */  
/*==========================*/
$('.btn-expand').click(function () {
   $(this).text(function (i, old) {
      return old == 'View More' ? 'View Less' : 'View More';
   });
 });

/*==========================*/  
/* Mobile Slider */  
/*==========================*/ 
if($('.mobile-slider').length > 0){
jQuery('.mobile-slider').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  dots: true,
  arrows: false, 
  infinite: true, 
  centerMode: false, 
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
        adaptiveHeight: false
      }
    }
  ]
});
}
 

/*==========================*/  
  /* Event Listing Slider */  
/*==========================*/ 

 $('.banner-text-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    autoplay:true,
    asNavFor: '.banner-image-slider'
  });
  
  $('.banner-image-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    asNavFor: '.banner-text-slider',
    arrows: false,
    dots: true,
    autoplay:true,
    focusOnSelect: true
  });

 
  if($('.p-w-cards-slider').length > 0){
    jQuery('.p-w-cards-slider').slick({
      slidesPerRow: 4,
      rows: 6,
      dots: false,
      arrows: true, 
      infinite:false, 
      autoplaySpeed: 2000,
      prevArrow:'.btn-prev',
      nextArrow:'.btn-next',       
    });
  }

  if($('.p-w-cate-slider').length > 0){
    jQuery('.p-w-cate-slider').slick({
      slidesPerRow: 4,
      rows: 3,
      dots: false,
      arrows: true, 
      infinite:false, 
      autoplaySpeed: 2000,
      prevArrow:'.btn-prev1',
      nextArrow:'.btn-next1',       
    });
  }
  if($('.add-upload-slider').length > 0){
    jQuery('.add-upload-slider').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows:false,
      dots:true,
      fade:true,
      autoplay:true,      
    });
  }
  if($('.wireframe-widget-slider').length > 0){
    jQuery('.wireframe-widget-slider').slick({
      slidesToShow: 2,
      slidesToScroll: 1,
      arrows:false,
      dots:true,
      infinite:false, 
      variableWidth: true,
      // fade:true,
      // autoplay:true,      
    });
  }
  if($('.row-wireframe-slider').length > 0){
    jQuery('.row-wireframe-slider').slick({
      slidesPerRow: 2,
      rows: 2,
      dots: false,
      arrows: true, 
      infinite:false, 
      autoplaySpeed: 2000,
      prevArrow:'.wireframe-arrow-prev',
      nextArrow:'.wireframe-arrow-next',       
    });
  }
  if($('.row-wireframe-figma-slider').length > 0){
    jQuery('.row-wireframe-figma-slider').slick({
      slidesPerRow: 2,
      rows: 2,
      dots: false,
      arrows: true, 
      infinite:false, 
      autoplaySpeed: 2000,
      prevArrow:'.wireframe-arrow-prev1',
      nextArrow:'.wireframe-arrow-next1',       
    });
  }
  if($('.page-slider-row-slider').length > 0){
    jQuery('.page-slider-row-slider').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      dots: false,
      arrows: true, 
      fade:true,
      infinite:false, 
      autoplaySpeed: 2000,
      prevArrow:'.row-prev',
      nextArrow:'.row-next',       
    });
  }
  if($('.page-slider-row-slider1').length > 0){
    jQuery('.page-slider-row-slider1').slick({
      slidesPerRow: 1,
      rows: 5,
      fade:true,
      dots: false,
      arrows: true, 
      infinite:false, 
      autoplaySpeed: 2000,
      prevArrow:'.row-prev-1',
      nextArrow:'.row-next-1',       
    });
  }
  if($('.page-slider-row-slider2').length > 0){
    jQuery('.page-slider-row-slider2').slick({
      slidesPerRow: 1,
      rows: 4,
      fade:true,
      dots: false,
      arrows: true, 
      infinite:false, 
      autoplaySpeed: 2000,
      prevArrow:'.row-prev-2',
      nextArrow:'.row-next-2',       
    });
  }

  if($('.pp-htw-slider').length > 0){
    jQuery('.pp-htw-slider').slick({
      slidesPerRow: 1,
      variableWidth: true,
      dots: true,
      arrows: true, 
      infinite:false, 
      prevArrow:'.pp-arrow-prev',
      nextArrow:'.pp-arrow-next',       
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

// Lottie animations and hovers/
var lottiePlayer = document.getElementsByTagName("lottie-player");
$(lottiePlayer).on('mouseenter', function(event) {
    console.log(this);
    this.setDirection(1)
    this.play()
}).on('mouseleave', function(event) {
    this.setDirection(-1)
    this.play()
});


// ===================== popover js start =========================
$('[data-toggless="popover"]')
// .addClass('popover-custom')
.popover({
  //  customClass:'popover-custom',
   html: true,
   content: function() {
     var id = $(this).attr('id')
     return $('#po' + id).html();
   }
 });

$('body').on('click', function (e) {
  $('[data-toggle=popover]').each(function () {
      // hide any open popovers when the anywhere else in the body is clicked
      if (!$(this).is(e.target) && $(this).has(e.target).length === 0 && $('.popover').has(e.target).length === 0) {
          $(this).popover('hide');
      }
  });
});
$(".popover-block-container button[data-toggle=popover]").popover({
    html : true,
    // trigger: 'focus',
    content: function() {
        var content = $(this).attr("data-popover-content");
        return $(content).children(".popover-body").html();
    }
});
// Tooltip init
$('[data-toggle="popover"]').popover();  

$("button[data-toggle=emoji-popover]")
.popover({
    html : true,  
    trigger: 'focus',  
    content: function() {
        var content = $(this).attr("data-popover-content");
        return $(content).children(".popover-body").html();
            },

    template: '<div class="popover my-popover" role="tooltip"><div class="arrow"></div><div class="popover-body"></div></div>'
    }).click(function() {
      $('.emoji-slider').slick({
          arrows:true,
          slidesToShow: 6,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: '25px'
      })
});
$("[data-toggle=chat-popover]").popover({
    html : true,   
    sanitize: false,
    content: function() {
        var content = $(this).attr("data-popover-content");
        return $(content).children(".popover-body").html();
    },
    template: '<div class="popover custom-popover" role="tooltip"><div class="arrow"></div><div class="popover-body"></div></div>'  
});

$("[data-toggle=blue-popover]").popover({
  html : true,   
  sanitize: false,
  content: function() {
      var content = $(this).attr("data-popover-content");
      return $(content).children(".popover-body").html();
  },
  template: '<div class="popover custom-blue-popover" role="tooltip"><div class="arrow"></div><div class="popover-body"></div></div>'  
});



/* ===================== PREP PRO POPOVER START =========================*/
$("[data-toggle=__blue-popover]").popover({
  html : true,   
  sanitize: false,
  content: function() {
      var content = $(this).attr("data-popover-content");
      return $(content).children(".popover-body").html();
  },
  template: '<div class="popover __custom-blue-popover" role="tooltip"><div class="arrow"></div><div class="popover-body"></div></div>'  
});

$("[data-toggle=__dark-social-icon-popover]").popover({
  html : true,   
  sanitize: false,
  content: function() {
      var content = $(this).attr("data-popover-content");
      return $(content).children(".popover-body").html();
  },
  template: '<div class="popover __custom-dark-popover" role="tooltip"><div class="arrow"></div><div class="popover-body"></div></div>'  
});


$("[data-toggle=__blue-sm-popover]").popover({
  html : true,   
  sanitize: false,
  content: function() {
      var content = $(this).attr("data-popover-content");
      return $(content).children(".popover-body").html();
  },
  template: '<div class="popover __custom-blue-popover __popover-sm" role="tooltip"><div class="arrow"></div><div class="popover-body"></div></div>'  
});
/* ===================== PREP PRO POPOVER END =========================*/

$("[data-toggle=blue-sm-popover]").popover({
  html : true,   
  sanitize: false,
  content: function() {
      var content = $(this).attr("data-popover-content");
      return $(content).children(".popover-body").html();
  },
  template: '<div class="popover custom-blue-popover popover-sm" role="tooltip"><div class="arrow"></div><div class="popover-body"></div></div>'  
});




// 

$("[data-toggle=blue-thread-popover]").popover({
  html : true,   
  sanitize: false,
  content: function() {
      var content = $(this).attr("data-popover-content");
      return $(content).children(".popover-body").html();
  },
  template: '<div class="popover custom-blue-popover thread-blue-popover" role="tooltip"><div class="arrow"></div><div class="popover-body"></div></div>'  
});



$("[data-toggle=smiley-popover]").popover({
  html : true,   
  sanitize: false,
  content: function() {
      var content = $(this).attr("data-popover-content");
      return $(content).children(".popover-body").html();
  },
  template: '<div class="popover custom-smiley-popover" role="tooltip"><div class="arrow"></div><div class="popover-body"></div></div>'  
});


var sliderDiv = document.querySelector(".form-range-slider");
if (sliderDiv) {
  var slider = new Slider('#customRange');
  // slider.on("change", function(sliderValue) {
  //     document.getElementById("sliderValue").textContent = sliderValue.newValue;
  // });
}

var customMultiRange = document.getElementById("customMultiRange");
if(customMultiRange){
  $('#customMultiRange').slider();
}



var sliderDiv2 = document.querySelector(".range-slider");
if (sliderDiv2) {
  var slider2 = new Slider('#customRange2',{
    tooltip: 'always',
  });
  // slider.on("change", function(sliderValue) {
  //     document.getElementById("sliderValue").textContent = sliderValue.newValue;
  // });
}


// ===================== popover js end ========================
$('.ccf-img-box').click(function(e){
  e.preventDefault();
  $(this).parent().toggleClass('open-popover');
  return false;
});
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


// Show/Hide password through javascript
function showPwd(id, el) {
  let x = document.getElementById(id);
  if (x.type === "password") {
      x.type = "text";
      el.src = "include/images/eye-off.svg";
  } else {
      x.type = "password";
      el.src = "include/images/eye.svg";
  }
  }

  var widgetRow = document.querySelector('.w__s__widget__row');    
    if (widgetRow) {
      function calculateItemWidth() {
        var containerWidth = document.querySelector('.w__grid').offsetWidth;
        var gutter = 32; // Adjust as needed
        var columns = 3; // 3 columns
        var totalGutterWidth = (columns - 1) * gutter;
        var itemWidth = (containerWidth - totalGutterWidth) / columns;
        return itemWidth;
      }
      var grid = document.querySelector('.w__grid');
      const masonry = new Masonry(grid, {
        itemSelector: '.w__grid-item',
        columnWidth: calculateItemWidth(),
        gutter: 32,
      });
      window.addEventListener('resize', function() {
        masonry.layout();
      });
  }


  var widgetRow2 = document.querySelector('.p-w-grid');    
  if (widgetRow2) {
    function calculateItemWidth() {
      var containerWidth = document.querySelector('.p-w-grid').offsetWidth;
      var gutter = 48; // Adjust as needed
      var columns = 4; // 3 columns
      var totalGutterWidth = (columns - 1) * gutter;
      var itemWidth = (containerWidth - totalGutterWidth) / columns;
      return itemWidth;
    }
    var grid = document.querySelector('.p-w-grid');
    const masonry = new Masonry(grid, {
      itemSelector: '.p-w-grid-item',
      columnWidth: calculateItemWidth(),
      gutter: 48,
    });
    window.addEventListener('resize', function() {
      masonry.layout();
    });
}


const elementsToType = document.querySelectorAll('.add-typewriter');
function applyTypewriter(index) {
  if (index < elementsToType.length) {
    const currentElement = elementsToType[index];
    currentElement.style.opacity = 0;
    new TypeIt(currentElement, {
            speed: 30,
            waitUntilVisible: true,
            afterStep: (step, instance) => {
            if (currentElement.style.opacity === '0') {
            currentElement.style.opacity = 1;
          }
        },
      }).go();
  }
}
if(elementsToType.length >= 0){applyTypewriter(0);}






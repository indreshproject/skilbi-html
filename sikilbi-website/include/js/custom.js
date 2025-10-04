var $ = jQuery.noConflict();
jQuery(document).ready(function ($) {
  $('[data-toggle="tooltip"]').tooltip();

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

  /*==========================*/
  /* Scroll on animate */
  /*==========================*/
  function onScrollInit(items, trigger) {
    items.each(function () {
      var osElement = $(this),
        osAnimationClass = osElement.attr("data-os-animation"),
        osAnimationDelay = osElement.attr("data-os-animation-delay");
      osElement.css({
        "-webkit-animation-delay": osAnimationDelay,
        "-moz-animation-delay": osAnimationDelay,
        "animation-delay": osAnimationDelay,
      });
      var osTrigger = trigger ? trigger : osElement;
      osTrigger.waypoint(
        function () {
          osElement.addClass("animated").addClass(osAnimationClass);
        },
        {
          triggerOnce: true,
          offset: "95%",
        }
      );
      // osElement.removeClass('fadeInUp');
    });
  }
  onScrollInit($(".os-animation"));
  onScrollInit($(".staggered-animation"), $(".staggered-animation-container"));

  /*==========================*/
  /* Form Validation */
  /*==========================*/

  $("#messageForm").validate({
    submitHandler: function (form) {
      console.log($(form).serialize());
      //alert(apiUrl);
      $(".contact-modal-form").addClass("faded");
      $(form).ajaxSubmit({
        headers: { Authorization: "LnG72fofSW77mEwl03fxxOpNOrCaM70S" },
        type: "POST",
        url: apiUrl,
        success: function () {
          $(".contact-modal-intro").slideUp();
          $("#success").slideDown();
          $("#messageForm")[0].reset();
          $(".contact-modal-form").removeClass("faded");
        },
        error: function () {
          $(".contact-modal-intro").slideUp();
          $("#error").slideDown();
          $(".contact-modal-form").removeClass("faded");
        },
      });
    },
  });

  /*==========================*/
  /* Submitting text show */
  /*==========================*/
  jQuery(document)
    .ajaxStart(function () {
      $(".loading").show();
    })
    .ajaxStop(function () {
      $(".loading").hide();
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

$(window).scroll(function () {
  var scroll = $(window).scrollTop();
  if (scroll >= 10) {
    $("body").addClass("fixed");
  } else {
    $("body").removeClass("fixed");
  }
});

/*==========================*/
/* Custom add  class on body*/
/*==========================*/
$.fn.visible = function (partial) {
  var $t = $(this),
    $w = $(window),
    viewTop = $w.scrollTop(),
    viewBottom = viewTop + $w.height(),
    _top = $t.offset().top + $w.height(),
    _bottom = _top + $t.height(),
    compareTop = partial === true ? _bottom : _top,
    compareBottom = partial === true ? _top : _bottom;

  return compareBottom <= viewBottom;
};

$(window).scroll(function (event) {
  $(".slide").each(function (i, el) {
    var el = $(el);
    if (el.visible(true)) {
      $("body").removeClass(function (index, css) {
        return (
          css.match(/(^|\s)fp-viewing-firstSection-slide\S+/g) || []
        ).join(" ");
      });
      $("body").addClass(el.data("mob-class"));
    } else {
      $("body").removeClass(el.data("mob-class"));
    }
  });
});

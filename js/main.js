(function($, sr) {
  var debounce = function(func, threshold, execAsap) {
    var timeout;
    return function debounced() {
      var obj = this, args = arguments;
      function delayed() {
        if (!execAsap) func.apply(obj, args);
        timeout = null;
      }
      if (timeout) clearTimeout(timeout);
      else if (execAsap) func.apply(obj, args);
      timeout = setTimeout(delayed, threshold || 100);
    };
  };
  jQuery.fn[sr] = function(fn) {
    return fn ? this.bind('resize', debounce(fn)) : this.trigger(sr);
  };
})(jQuery,'smartresize');

$(function() {
  function setHomeBannerHeight() {
    var windowHeight = $(window).height();
    $('#header').height(windowHeight);
  }
  function centerHomeBannerText() {
    var bannerText = $('#header > .center');
    var bannerTextTop = (
      ($('#header').actual('height') - $('#header .bottom').actual('height')) / 2
      - bannerText.actual('height') / 2
      + $('#menu').actual('height')
    );
    bannerText.css('padding-top', bannerTextTop + 'px').show();
  }
  setHomeBannerHeight();
  centerHomeBannerText();
  $(window).smartresize(function() {
    setHomeBannerHeight();
    centerHomeBannerText();
  });

$(function () {
  $('a[href^="#"]').on('click', function (e) {
    const href = $(this).attr('href');
    const target = $(href);
    if (target.length) {
      e.preventDefault();
      $('html, body').stop().animate({
        scrollTop: target.offset().top - $('#menu').outerHeight()
      }, {
        duration: 100,
        queue: false
      });
    }
  });
});

  const $scrollDownArrow = $('#scrollDownArrow');
  if ($scrollDownArrow.length) {
    (function animateArrow() {
      $scrollDownArrow.animate({ top: 5 }, 400, "linear", function() {
        $scrollDownArrow.animate({ top: -5 }, 400, "linear", animateArrow);
      });
    })();
  }

  $('[data-toggle="tooltip"]').tooltip();

  $('#subscription-form').submit(function(e) {
    e.preventDefault();
    const $form = $(this);
    const submit = $('#subscribe-button');
    const ajaxResponse = $('#subscription-response');
    const email = $('#subscriber-email').val();

    $.ajax({
      type: 'POST',
      url: 'php/subscribe.php',
      dataType: 'json',
      data: { email },
      cache: false,
      beforeSend: function() {
        submit.val("Joining...");
      },
      success: function(result) {
        ajaxResponse.html(result.message);
        if (result.sendstatus == 1) {
          $form.fadeOut(500);
        } else {
          submit.val("Get it!");
        }
      }
    });
  });
});
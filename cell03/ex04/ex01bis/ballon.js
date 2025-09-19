$(function () {
    const $ballon = $(".ballon");
  
    function cycleColorForward($el) {
      if ($el.hasClass("red")) {
        $el.removeClass("red").addClass("green");
      } else if ($el.hasClass("green")) {
        $el.removeClass("green").addClass("blue");
      } else {
        $el.removeClass("blue").addClass("red");
      }
    }
  
    function cycleColorBackward($el) {
      if ($el.hasClass("green")) {
        $el.removeClass("green").addClass("blue");
      } else if ($el.hasClass("blue")) {
        $el.removeClass("blue").addClass("red");
      } else {
        $el.removeClass("red").addClass("green");
      }
    }
  
    function getSize($el) {
      return { w: $el.outerWidth(), h: $el.outerHeight() };
    }
    $ballon.on("click", function () {
      const $el = $(this);
      cycleColorForward($el);
  
      const { w, h } = getSize($el);
      if (w < 420) {
        $el.css({ width: w + 10, height: h + 10 });
      } else {
        $el.css({ width: 200, height: 200 });
      }
    });
    $ballon.on("mouseleave", function () {
      const $el = $(this);
      cycleColorBackward($el);
  
      const { w, h } = getSize($el);
      const newW = Math.max(200, w - 5);
      const newH = Math.max(200, h - 5);
      $el.css({ width: newW, height: newH });
    });
  });
  
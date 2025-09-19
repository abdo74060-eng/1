$(function () {
    const $first = $("#firstNum");
    const $second = $("#secNum");
    const $op = $("#fallDown");
    const $result = $("#result");
  
    function calc() {
      const x = parseInt($first.val(), 10);
      const y = parseInt($second.val(), 10);
      const op = $op.val();
  
      if (isNaN(x) || isNaN(y) || x < 0 || y < 0) {
        alert("Error :(");
        return;
      }
  
      let z;
  
      if (op === "add") {
        z = x + y;
      }
      if (op === "less") {
        z = x - y;
      }
      if (op === "multi") {
        z = x * y;
      }
      if (op === "divi") {
        if (y === 0) {
          alert("It’s over 9000!");
          return;
        }
        z = x / y;
        if (z === 0) {
          alert("It’s over 9000!");
          return;
        }
      }
      if (op === "modul") {
        if (y === 0) {
          alert("It’s over 9000!");
          return;
        }
        z = x % y;
        if (z === 0) {
          alert("It’s over 9000!");
          return;
        }
      }
  
      const msg = "The result is " + z + ".";
      $result.text(msg);
      alert(msg);
    }
    $("#tryBtn").on("click", function (e) {
      e.preventDefault();
      calc();
    });
    $("#firstNum, #secNum").on("keypress", function (e) {
      if ((e.which || e.keyCode) === 13) {
        e.preventDefault();
        calc();
      }
    });
    setTimeout(function () {
      alert("Please, use me");
    }, 30000);
  });
  
    // Parameter: a, b — placeholders defined here
    function multiply(a, b) {
        return a * b;  // return sends result back
      }
  
      function calculate() {
        let a = Number(document.getElementById("n1").value);
        let b = Number(document.getElementById("n2").value);
  
        if (!document.getElementById("n1").value ||
            !document.getElementById("n2").value) {
          document.getElementById("output").innerHTML =
            "<b style='color:red'>Please enter both numbers.</b>";
          return;
        }
  
        // Argument: a, b — actual values passed here
        let result = multiply(a, b);
  
        document.getElementById("output").innerHTML =
          "<b>multiply(" + a + ", " + b + ")</b> returned: " +
          "<b style='color:#e07b00'>" + result + "</b>";
      }
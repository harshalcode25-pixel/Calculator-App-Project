let Buttons = document.querySelectorAll(".box");
let Input = document.querySelector("#calc-bar");

let String = "";

Buttons.forEach((key) => {
  key.addEventListener("click", (e) => {
    if (key.classList.contains("Equal")) {
      try {
        String = eval(String).toString();
        Input.value = String;
      } catch {
        Input.value = "Error";
        String = "";
      }
    }

    // AC
    else if (key.classList.contains("AC")) {
      String = "";
      Input.value = "";
    }

    // Bracket
    else if (e.target.innerText == "( )") {
      let open = (String.match(/\(/g) || []).length;
      let close = (String.match(/\)/g) || []).length;

      if (open === close) {
        String += "(";
      } else {
        String += ")";
      }

      Input.value = String;
    }

    // DEL
    else if (key.classList.contains("Del")) {
      String = String.slice(0, -1);
      Input.value = String;
    }

    // Icons (+, -, ×, ÷)
    else if (key.dataset.value) {
      String += key.dataset.value;
      Input.value = String;
    }

    // Numbers, %, (), .
    else {
      String += key.innerText;
      Input.value = String;
    }
  });
});

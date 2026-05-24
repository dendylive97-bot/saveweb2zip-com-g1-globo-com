(function() {
  var form = document.querySelector(".form");
  var phoneInput = document.querySelector("#phone");
  var phoneApi = phoneInput && window.intlTelInput ? window.intlTelInput(phoneInput) : null;

  document.querySelectorAll("a[href]").forEach(function(link) {
    var href = link.getAttribute("href");
    if (href && href !== "thank-you.html" && href !== "index.html") {
      link.addEventListener("click", function(event) {
        var target = document.querySelector("#lead-form");
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  });

  if (!form) return;

  var markInvalid = function(input, invalid) {
    var label = input.closest("label");
    if (label) label.classList.toggle("is-invalid", invalid);
  };

  var validateInput = function(input) {
    var value = input.value.trim();
    var valid = true;

    if (input.required && !value) valid = false;
    if (valid && input.name === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (valid && (input.name === "first_name" || input.name === "last_name")) valid = value.length >= 2;
    if (valid && input.name === "phone") valid = phoneApi ? phoneApi.isValidNumber() : value.replace(/[^\d]/g, "").length >= 10;

    markInvalid(input, !valid);
    return valid;
  };

  form.querySelectorAll("input").forEach(function(input) {
    input.addEventListener("blur", function() {
      validateInput(input);
    });
  });

  form.addEventListener("submit", function(event) {
    var inputs = Array.prototype.slice.call(form.querySelectorAll("input"));
    var valid = inputs.every(validateInput);

    if (!valid) {
      event.preventDefault();
      var firstInvalid = form.querySelector(".is-invalid input");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (phoneApi) {
      phoneInput.value = phoneApi.getNumber();
    }
  });
})();

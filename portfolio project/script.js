// jQuery smooth scrolling
$(document).ready(function () {
  $(".nav-link").on("click", function (e) {
    if (this.hash !== "") {
      e.preventDefault();
      const hash = this.hash;
      $("html, body").animate(
        {
          scrollTop: $(hash).offset().top - 70,
        },
        800
      );
    }
  });

  // Contact Form Validation
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let message = $("#message").val().trim();
    let alertBox = $("#formAlert");


// Contact Form with EmailJS
$("#contactForm").on("submit", function (e) {
  e.preventDefault();

  let alertBox = $("#formAlert");

  emailjs.sendForm("service_k9sjvcj", "template_ievdbjw", this)
    .then(function () {
      alertBox
        .removeClass("d-none alert-danger")
        .addClass("alert-success")
        .text("Message sent successfully!");
      $("#contactForm")[0].reset();
    }, function (error) {
      alertBox
        .removeClass("d-none alert-success")
        .addClass("alert-danger")
        .text("Failed to send message: " + error.text);
    });
});


    if (name === "" || email === "" || message === "") {
      alertBox
        .removeClass("d-none alert-success")
        .addClass("alert-danger")
        .text("All fields are required!");
      return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      alertBox
        .removeClass("d-none alert-success")
        .addClass("alert-danger")
        .text("Please enter a valid email!");
      return;
    }

    alertBox
      .removeClass("d-none alert-danger")
      .addClass("alert-success")
      .text("Message sent successfully!");
      
    $("#contactForm")[0].reset();
  });
});
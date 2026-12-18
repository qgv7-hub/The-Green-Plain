var navToggle = document.getElementById("navToggle");
var mainNav = document.getElementById("mainNav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", function () {
    mainNav.classList.toggle("open");

    if (mainNav.classList.contains("open")) {
      navToggle.innerHTML = "✕";
    } else {
      navToggle.innerHTML = "☰";
    }
  });

  var navLinks = mainNav.getElementsByTagName("a");
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function () {
      mainNav.classList.remove("open");
      navToggle.innerHTML = "☰";
    });
  }
}

var showMoreBtn = document.getElementById("showMoreBtn");
var moreText = document.getElementById("moreText");

if (showMoreBtn && moreText) {
  showMoreBtn.addEventListener("click", function () {
    moreText.classList.toggle("visible");

    if (moreText.classList.contains("visible")) {
      showMoreBtn.innerHTML = "عرض أقل";
    } else {
      showMoreBtn.innerHTML = "عرض المزيد";
    }
  });
}

var toTop = document.getElementById("toTop");

if (toTop) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      toTop.classList.add("show");
    } else {
      toTop.classList.remove("show");
    }
  });

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

var contactForm = document.getElementById("contactForm");

if (contactForm) {
  var formMessage = document.getElementById("formMessage");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var name    = document.getElementById("name").value.trim();
    var email   = document.getElementById("email").value.trim();
    var subject = document.getElementById("subject").value.trim();
    var message = document.getElementById("message").value.trim();

    var isValid = true;

    formMessage.textContent = "";
    formMessage.className = "";

    if (name === "") {
      isValid = false;
    }

    var atIndex = email.indexOf("@");
    var dotIndex = email.lastIndexOf(".");
    if (atIndex < 1 || dotIndex < atIndex + 2 || dotIndex === email.length - 1) {
      isValid = false;
    }

    if (subject === "") {
      isValid = false;
    }

    if (message === "") {
      isValid = false;
    }

    if (isValid === false) {
      formMessage.textContent = "الرجاء تعبئة جميع الحقول بشكل صحيح!";
      formMessage.className = "error";
      return;
    }

    formMessage.textContent = "شكراً لك " + name + "! هذا موقع تجريبي ولم تُرسل الرسالة فعلياً، يرجى الاتصال بنا على الهاتف.";
    formMessage.className = "success";

    contactForm.reset();
  });
}
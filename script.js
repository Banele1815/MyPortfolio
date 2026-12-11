function scrollToSection(id) {
  var el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// Load EmailJS only when someone actually submits the contact form.
// This keeps the third-party script off the initial page-load path.
function loadEmailJs() {
  if (window.emailjs) return Promise.resolve(window.emailjs);

  if (window.emailJsLoadPromise) return window.emailJsLoadPromise;

  window.emailJsLoadPromise = new Promise(function (resolve, reject) {
    var script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@5/dist/email.min.js";
    script.async = true;
    script.onload = function () {
      if (!window.emailjs) {
        reject(new Error("EmailJS did not initialise."));
        return;
      }
      window.emailjs.init({ publicKey: "JuEpC78YyZ6fuwxy2" });
      resolve(window.emailjs);
    };
    script.onerror = function () {
      reject(new Error("Could not load the email service."));
    };
    document.head.appendChild(script);
  }).catch(function (error) {
    window.emailJsLoadPromise = null; // Allow a later submission to retry loading the SDK.
    throw error;
  });

  return window.emailJsLoadPromise;
}

var contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    var submitButton = contactForm.querySelector('button[type="submit"]');
    var originalButtonText = submitButton ? submitButton.textContent : "";

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }

    try {
      var emailjs = await loadEmailJs();
      await emailjs.sendForm(
        "service_hcpaq39",
        "template_71pimun",
        contactForm
      );
      alert("Message sent successfully 🚀");
      contactForm.reset();
    } catch (error) {
      console.error("Contact form error:", error);
      alert("Message could not be sent. Please try again or email me directly.");
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      }
    }
  });
}

// Newsletter form

  const form = document.getElementById("newsletter-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/YOUR-FORM-ID", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (response.ok) {
        showMessage("Thanks for subscribing!", "success");
        form.reset();
      } else {
        showMessage("Oops! Something went wrong.", "danger");
      }
    } catch (error) {
      showMessage("An error occurred. Please try again.", "danger");
    }
  });

  function showMessage(msg, type) {
    status.innerHTML = `<div class="alert alert-${type}" role="alert">${msg}</div>`;
    setTimeout(() => {
      status.innerHTML = "";
    }, 5000); // 5 seconds
  }








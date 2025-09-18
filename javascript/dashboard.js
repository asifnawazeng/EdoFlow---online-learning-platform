
  // 👋 Time-based greeting
  const greetingElement = document.getElementById("greeting");
  const currentHour = new Date().getHours();

  let greetingText = "Welcome back";
  if (currentHour < 12) {
    greetingText = "Good Morning";
  } else if (currentHour < 18) {
    greetingText = "Good Afternoon";
  } else {
    greetingText = "Good Evening";
  }

  greetingElement.textContent = `${greetingText}, Asif 👋`;



  // 🔍 Course search filter
  const searchInput = document.getElementById("courseSearch");
  const courseCards = document.querySelectorAll(".course-card");

  searchInput.addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();

    courseCards.forEach(card => {
      const title = card.querySelector(".card-title").textContent.toLowerCase();
      const matches = title.includes(searchValue);
      card.style.display = matches ? "block" : "none";
    });
  });

  // 🎯 Show alert if any progress hits 100%
  const alertBox = document.getElementById("progressAlert");
  const progressBars = document.querySelectorAll(".progress-bar");

  let completed = false;

  progressBars.forEach(bar => {
    const value = parseInt(bar.style.width);

    if (value === 100 && !completed) {
      completed = true;
      alertBox.classList.remove("d-none");

      // ⏱️ Auto-hide after 4 seconds
      setTimeout(() => {
        alertBox.classList.add("d-none");
      }, 4000);
    }
  });

  
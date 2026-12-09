(() => {
  "use strict";

  // Mobile navigation: toggle the menu and keep aria-expanded in sync.
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    // Close the menu after a link is chosen.
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Resource topics shown in the dialog. General education only.
  const resources = {
    hydration: {
      title: "Hydration basics",
      text: "Water supports many everyday body functions. Many people find that sipping water regularly through the day is easier than drinking a lot at once. Needs differ from person to person, so ask a qualified professional about your own situation."
    },
    sleep: {
      title: "Building a sleep routine",
      text: "A regular bedtime and wake-up time, a calm wind-down period and a dark, quiet room can support better sleep. If sleep problems continue, speak with a qualified professional."
    },
    visit: {
      title: "Preparing for a visit",
      text: "Before meeting a professional, write down your questions, the things you want to mention and any papers you need to bring. This helps you use the time well. This is general guidance, not medical advice."
    }
  };

  const dialog = document.getElementById("resourceDialog");
  const dialogTitle = document.getElementById("dialogTitle");
  const dialogText = document.getElementById("dialogText");

  // Open the dialog that matches the button's data-resource value.
  document.querySelectorAll("[data-resource]").forEach((button) => {
    button.addEventListener("click", () => {
      const resource = resources[button.dataset.resource];
      if (!resource || !dialog || !dialogTitle || !dialogText) return;
      dialogTitle.textContent = resource.title;
      dialogText.textContent = resource.text;
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        // Fallback for older browsers that do not support <dialog>.
        window.alert(`${resource.title}\n\n${resource.text}`);
      }
    });
  });

  // Close buttons.
  ["dialogClose", "dialogDone"].forEach((id) => {
    const button = document.getElementById(id);
    if (button && dialog) button.addEventListener("click", () => dialog.close());
  });

  // Resource search: filter cards as the visitor types.
  const searchBox = document.getElementById("resourceSearch");
  const cards = document.querySelectorAll(".resource");
  const noResults = document.getElementById("noResults");
  if (searchBox && cards.length) {
    searchBox.addEventListener("input", () => {
      const term = searchBox.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const text = (card.textContent + " " + (card.dataset.keywords || "")).toLowerCase();
        const match = term === "" || text.includes(term);
        card.hidden = !match;
        if (match) visible += 1;
      });
      if (noResults) noResults.hidden = visible !== 0;
    });
  }

  // Body mass index calculator (calculation, conditional and function use).
  const bmiForm = document.getElementById("bmiForm");
  const bmiResult = document.getElementById("bmiResult");
  function calculateBmi(kg, cm) {
    const m = cm / 100;
    return kg / (m * m);
  }
  if (bmiForm && bmiResult) {
    bmiForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const kg = parseFloat(document.getElementById("bmiWeight").value);
      const cm = parseFloat(document.getElementById("bmiHeight").value);
      if (!(kg > 0) || !(cm > 0)) {
        bmiResult.textContent = "Please enter a weight and a height greater than zero.";
        return;
      }
      bmiResult.textContent = "Calculated value: " + calculateBmi(kg, cm).toFixed(1) +
        ". This is an educational number only, not a diagnosis. Ask a qualified professional what it means for you.";
    });
  }


  // Healthy habit of the moment: cycle through general habits (array, loop-free index, function).
  const habits = [
    "Take a short walk after a meal if it suits you.",
    "Keep a water bottle where you can see it.",
    "Try to wind down screens a little before bed.",
    "Write your questions down before a visit.",
    "Stand up and stretch between long study sessions."
  ];
  const tipText = document.getElementById("tipText");
  const tipNext = document.getElementById("tipNext");
  let tipIndex = 0;
  function showNextHabit() {
    tipIndex = (tipIndex + 1) % habits.length;
    tipText.textContent = habits[tipIndex];
  }
  if (tipText && tipNext) tipNext.addEventListener("click", showNextHabit);

  // Enquiry form validation (browser side only; nothing is sent or stored).
  const form = document.getElementById("enquiryForm");
  const formMessage = document.getElementById("formMessage");
  function setError(id, message) {
    const el = document.getElementById(id + "Error");
    if (el) el.textContent = message;
  }
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const topic = document.getElementById("topic").value;
      const message = document.getElementById("message").value.trim();
      let valid = true;

      const rules = [
        ["name", name.length >= 3, "Enter your full name (at least 3 characters)."],
        ["email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Enter a valid email address, for example name@example.com."],
        ["topic", topic !== "", "Choose a topic from the list."],
        ["message", message.length >= 10, "Write at least 10 characters so we can understand your enquiry."]
      ];
      for (let i = 0; i < rules.length; i++) {
        const [id, ok, text] = rules[i];
        setError(id, ok ? "" : text);
        if (!ok) valid = false;
      }

      if (formMessage) {
        formMessage.textContent = valid
          ? "Thank you. This is a demonstration only, so nothing was sent or stored."
          : "";
      }
      if (valid) form.reset();
    });
  }
})();

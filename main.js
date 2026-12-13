(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      menuButton.textContent = open ? "×" : "☰";
    });
  }
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Add approved form endpoints here after choosing and configuring a form provider.
  // Example: window.LOH_FORM_ENDPOINTS = { contact: "https://...", volunteer: "https://...", donation: "https://..." };
  const endpoints = window.LOH_FORM_ENDPOINTS || {};
  document.querySelectorAll("form[data-config-form]").forEach(form => {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const type = form.dataset.configForm;
      const status = form.querySelector(".form-status");
      const endpoint = endpoints[type];
      if (!endpoint) {
        status.textContent = "This form is not connected yet. Your information has NOT been sent. Please contact the organisation through its verified contact channel.";
        status.classList.add("notice");
        return;
      }
      const button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      button.textContent = "Sending…";
      status.textContent = "";
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
        });
        if (!response.ok) throw new Error("Submission failed");
        status.textContent = "Thank you. Your message has been submitted.";
        form.reset();
      } catch (error) {
        status.textContent = "We could not submit your message. Please try again later or use the organisation's verified contact channel.";
      } finally {
        button.disabled = false;
        button.textContent = type === "volunteer" ? "Send volunteer interest" : type === "donation" ? "Send enquiry" : "Send message";
      }
    });
  });
})();

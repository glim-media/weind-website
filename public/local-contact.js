(() => {
  for (const form of document.querySelectorAll("form.wpcf7-form")) {
    form.removeAttribute("novalidate");
    form.addEventListener("submit", event => {
      event.preventDefault();
      event.stopImmediatePropagation();

      const fields = [...new FormData(form)].filter(([name, value]) =>
        !name.startsWith("_") && typeof value === "string" && value.trim());
      const file = [...new FormData(form)].find(([, value]) => value instanceof File && value.size);
      const lines = fields.map(([name, value]) => name.replace(/[-_]/g, " ") + ": " + value);
      const message = form.querySelector(".wpcf7-response-output");
      if (message) {
        message.removeAttribute("aria-hidden");
        message.setAttribute("role", "status");
        message.style.display = "block";
        message.textContent = file
          ? "Your email app will open. Attach your file before sending."
          : "Your email app will open. Review the draft and send it there.";
      }
      window.location.href = "mailto:info@weind.in?subject=" +
        encodeURIComponent("Website enquiry") + "&body=" + encodeURIComponent(lines.join("\r\n"));
    }, true);
  }
})();

// Google Apps Script Web App URL: replace the placeholder after deployment.
const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxoA1RYrhm-zjrICHexGhPgLx_fv8n3brtDEtaCA3IjbCoqiMe3xIo4tocu85695cKFIQ/exec";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("rsvpForm");
  const submitButton = document.getElementById("submitButton");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    status.classList.remove("error");

    const name = form.elements.name.value.trim();
    const response = form.elements.response.value;
    const message = form.elements.message.value.trim();

    if (!name || !response) {
      status.textContent = "Please enter your name and select your response.";
      status.classList.add("error");
      return;
    }
    if (GOOGLE_APPS_SCRIPT_URL.includes("PASTE_YOUR")) {
      status.textContent = "The RSVP form is not connected yet. Please ask the organizer to finish the Google Sheets setup.";
      status.classList.add("error");
      return;
    }

    submitButton.disabled = true;
    submitButton.querySelector("span").textContent = "…";
    submitButton.firstChild.textContent = "SENDING ";

    try {
      const payload = { name, response, message };
      // Apps Script accepts a text/plain JSON body, avoiding a preflight request.
      const result = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        redirect: "follow"
      });

      if (!result.ok) throw new Error(`Server returned ${result.status}`);
      const resultText = await result.text();
      let parsed;
      try { parsed = JSON.parse(resultText); } catch (_) { parsed = null; }
      if (parsed && parsed.success === false) throw new Error(parsed.message || "The response could not be saved.");

      status.textContent = "Thank you! Your response has been submitted.";
      form.reset();
    } catch (error) {
      console.error("RSVP submission failed:", error);
      status.textContent = "We couldn’t confirm your submission. Please check your connection and try again, or contact the organizer.";
      status.classList.add("error");
    } finally {
      submitButton.disabled = false;
      submitButton.firstChild.textContent = "SUBMIT RESPONSE ";
      submitButton.querySelector("span").textContent = "↗";
    }
  });
});

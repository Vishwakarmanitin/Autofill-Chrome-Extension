// Fixed details
const AUTO_NAME = "john";
const AUTO_EMAIL = "john@gmail.com";

function autoFill() {
  const inputs = document.querySelectorAll("input");

  inputs.forEach((input) => {
    const type = (input.type || "").toLowerCase();
    const nameAttr = (input.name || "").toLowerCase();
    const placeholder = (input.placeholder || "").toLowerCase();

    // Fill NAME fields
    if (
      !input.value &&
      (nameAttr.includes("name") ||
        placeholder.includes("name") ||
        type === "text")
    ) {
      input.value = AUTO_NAME;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }

    // Fill EMAIL fields
    if (
      !input.value &&
      (nameAttr.includes("email") ||
        placeholder.includes("email") ||
        type === "email")
    ) {
      input.value = AUTO_EMAIL;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
  });
}

// Run when page loads
window.addEventListener("load", autoFill);

// Run again after 2s (for popups or dynamic forms)
setTimeout(autoFill, 2000);

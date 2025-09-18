document.getElementById("fillBtn").addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const AUTO_NAME = "john";
        const AUTO_EMAIL = "john@gmail.com";
        const inputs = document.querySelectorAll("input");
  
        inputs.forEach((input) => {
          const type = (input.type || "").toLowerCase();
          const nameAttr = (input.name || "").toLowerCase();
          const placeholder = (input.placeholder || "").toLowerCase();
  
          if (
            !input.value &&
            (nameAttr.includes("name") || placeholder.includes("name") || type === "text")
          ) {
            input.value = AUTO_NAME;
            input.dispatchEvent(new Event("input", { bubbles: true }));
          }
  
          if (
            !input.value &&
            (nameAttr.includes("email") || placeholder.includes("email") || type === "email")
          ) {
            input.value = AUTO_EMAIL;
            input.dispatchEvent(new Event("input", { bubbles: true }));
          }
        });
      },
    });
  });
  
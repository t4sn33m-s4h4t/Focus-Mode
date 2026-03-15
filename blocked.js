// blocked.js

const quotes = [
  '"The successful warrior is the average man, with laser-like focus." — Bruce Lee',
  '"It\'s not that I\'m so smart, it\'s just that I stay with problems longer." — Einstein',
  '"Deep work is the ability to focus without distraction on a cognitively demanding task." — Cal Newport',
  '"You can do anything, but not everything." — David Allen',
  '"Focus on being productive instead of busy." — Tim Ferriss',
  '"The key is not to prioritize what\'s on your schedule, but to schedule your priorities." — Covey',
];

// Show random quote
document.getElementById("motivationQuote").textContent =
  quotes[Math.floor(Math.random() * quotes.length)];

// Show blocked domain from URL param if present
const params = new URLSearchParams(window.location.search);
const site = params.get("site");
if (site) {
  document.getElementById("blockedDomain").textContent = "🚫 " + site + " is blocked";
}

// Go Back button
document.getElementById("goBackBtn").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs && tabs[0]) {
      chrome.tabs.goBack(tabs[0].id, () => {
        if (chrome.runtime.lastError) {
          chrome.tabs.update(tabs[0].id, { url: "chrome://newtab" });
        }
      });
    }
  });
});

// Manage Blocklist button
document.getElementById("manageBtn").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});

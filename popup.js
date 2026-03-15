// popup.js

const POPULAR_SITES = [
  { domain: "youtube.com",   label: "YouTube",   favicon: "https://www.google.com/s2/favicons?sz=32&domain=youtube.com" },
  { domain: "facebook.com",  label: "Facebook",  favicon: "https://www.google.com/s2/favicons?sz=32&domain=facebook.com" },
  { domain: "instagram.com", label: "Instagram", favicon: "https://www.google.com/s2/favicons?sz=32&domain=instagram.com" },
  { domain: "twitter.com",   label: "Twitter/X", favicon: "https://www.google.com/s2/favicons?sz=32&domain=twitter.com" },
  { domain: "reddit.com",    label: "Reddit",    favicon: "https://www.google.com/s2/favicons?sz=32&domain=reddit.com" },
  { domain: "tiktok.com",    label: "TikTok",    favicon: "https://www.google.com/s2/favicons?sz=32&domain=tiktok.com" },
  { domain: "netflix.com",   label: "Netflix",   favicon: "https://www.google.com/s2/favicons?sz=32&domain=netflix.com" },
  { domain: "twitch.tv",     label: "Twitch",    favicon: "https://www.google.com/s2/favicons?sz=32&domain=twitch.tv" },
  { domain: "linkedin.com",  label: "LinkedIn",  favicon: "https://www.google.com/s2/favicons?sz=32&domain=linkedin.com" },
  { domain: "pinterest.com", label: "Pinterest", favicon: "https://www.google.com/s2/favicons?sz=32&domain=pinterest.com" },
];

let state = { enabled: false, blockList: [] };

async function loadState() {
  return new Promise(resolve => {
    chrome.runtime.sendMessage({ type: "GET_STATE" }, (res) => {
      state = res;
      resolve();
    });
  });
}

function updateUI() {
  const card = document.getElementById("toggleCard");
  const toggle = document.getElementById("focusToggle");
  const label = document.getElementById("statusLabel");
  const sub = document.getElementById("statusSub");
  const icon = document.getElementById("statusIcon");
  const count = document.getElementById("blockedCount");

  toggle.checked = state.enabled;
  count.textContent = state.blockList.length;

  if (state.enabled) {
    card.classList.add("active");
    label.textContent = "Focus Mode ON";
    sub.textContent = "Blocking " + state.blockList.length + " site(s)";
    icon.textContent = "🟢";
  } else {
    card.classList.remove("active");
    label.textContent = "Focus Mode Off";
    sub.textContent = "Click to start focusing";
    icon.textContent = "⏸";
  }

  renderQuickSites();
}

function renderQuickSites() {
  const container = document.getElementById("quickSites");
  container.innerHTML = "";

  POPULAR_SITES.forEach(site => {
    const isBlocked = state.blockList.includes(site.domain);
    const chip = document.createElement("div");
    chip.className = "site-chip" + (isBlocked ? " blocked" : "");
    chip.innerHTML = `<img src="${site.favicon}" alt="" onerror="this.style.display='none'"><span>${site.label}</span>`;
    chip.title = isBlocked ? "Click to unblock" : "Click to block";
    chip.addEventListener("click", () => toggleSite(site.domain));
    container.appendChild(chip);
  });
}

async function toggleSite(domain) {
  let list = [...state.blockList];
  if (list.includes(domain)) {
    list = list.filter(d => d !== domain);
  } else {
    list.push(domain);
  }
  state.blockList = list;
  await new Promise(resolve => {
    chrome.runtime.sendMessage({ type: "UPDATE_BLOCKLIST", list }, resolve);
  });
  updateUI();
}

document.getElementById("focusToggle").addEventListener("change", async (e) => {
  state.enabled = e.target.checked;
  await new Promise(resolve => {
    chrome.runtime.sendMessage({ type: "TOGGLE_FOCUS", enabled: state.enabled }, resolve);
  });
  updateUI();
});

document.getElementById("optionsBtn").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});

document.getElementById("addCurrentBtn").addEventListener("click", async () => {
  const btn = document.getElementById("addCurrentBtn");
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.url) {
    btn.textContent = "✗ No active tab";
    setTimeout(() => { btn.textContent = "+ Block This Site"; }, 1500);
    return;
  }
  try {
    const url = new URL(tab.url);
    const domain = url.hostname.replace(/^www\./, "");
    if (!domain || tab.url.startsWith("chrome://") || tab.url.startsWith("chrome-extension://")) {
      btn.textContent = "✗ Can't block this page";
      setTimeout(() => { btn.textContent = "+ Block This Site"; }, 1500);
      return;
    }
    if (state.blockList.includes(domain)) {
      btn.textContent = "✓ Already blocked";
      setTimeout(() => { btn.textContent = "+ Block This Site"; }, 1500);
      return;
    }

    // Add domain to blocklist
    await toggleSite(domain);

    // Auto-enable Focus Mode if it's currently OFF
    if (!state.enabled) {
      state.enabled = true;
      await new Promise(resolve => {
        chrome.runtime.sendMessage({ type: "TOGGLE_FOCUS", enabled: true }, resolve);
      });
      updateUI();
    }

    btn.textContent = "✓ Blocked!";
    btn.style.background = "var(--green)";
    btn.style.borderColor = "var(--green)";
    setTimeout(() => {
      btn.textContent = "+ Block This Site";
      btn.style.background = "";
      btn.style.borderColor = "";
    }, 1800);
  } catch (e) {
    btn.textContent = "✗ Error";
    setTimeout(() => { btn.textContent = "+ Block This Site"; }, 1500);
  }
});

// Init
loadState().then(updateUI);

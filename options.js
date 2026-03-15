// options.js

const POPULAR_SITES = [
  { domain: "youtube.com",    label: "YouTube" },
  { domain: "facebook.com",   label: "Facebook" },
  { domain: "instagram.com",  label: "Instagram" },
  { domain: "twitter.com",    label: "Twitter/X" },
  { domain: "reddit.com",     label: "Reddit" },
  { domain: "tiktok.com",     label: "TikTok" },
  { domain: "netflix.com",    label: "Netflix" },
  { domain: "twitch.tv",      label: "Twitch" },
  { domain: "linkedin.com",   label: "LinkedIn" },
  { domain: "pinterest.com",  label: "Pinterest" },
  { domain: "snapchat.com",   label: "Snapchat" },
  { domain: "discord.com",    label: "Discord" },
  { domain: "whatsapp.com",   label: "WhatsApp" },
  { domain: "amazon.com",     label: "Amazon" },
  { domain: "9gag.com",       label: "9GAG" },
];

let blockList = [];

function favicon(domain) {
  return `https://www.google.com/s2/favicons?sz=32&domain=${domain}`;
}

async function loadList() {
  return new Promise(resolve => {
    chrome.storage.local.get("blockList", (data) => {
      blockList = data.blockList || [];
      resolve();
    });
  });
}

async function saveList() {
  return new Promise(resolve => {
    chrome.storage.local.set({ blockList }, () => {
      chrome.runtime.sendMessage({ type: "UPDATE_BLOCKLIST", list: blockList }, resolve);
    });
  });
}

function renderPopular() {
  const grid = document.getElementById("popularGrid");
  grid.innerHTML = "";
  POPULAR_SITES.forEach(site => {
    const isBlocked = blockList.includes(site.domain);
    const chip = document.createElement("div");
    chip.className = "pop-chip" + (isBlocked ? " blocked" : "");
    chip.innerHTML = `<img src="${favicon(site.domain)}" alt="" onerror="this.style.display='none'"><span>${site.label}</span>`;
    chip.title = isBlocked ? "Click to unblock" : "Click to block";
    chip.addEventListener("click", async () => {
      if (blockList.includes(site.domain)) {
        blockList = blockList.filter(d => d !== site.domain);
        showToast(`Unblocked ${site.domain}`);
      } else {
        blockList.push(site.domain);
        showToast(`Blocked ${site.domain}`);
      }
      await saveList();
      renderAll();
    });
    grid.appendChild(chip);
  });
}

function renderBlocklist() {
  const container = document.getElementById("blocklistContainer");
  const count = document.getElementById("listCount");
  count.textContent = blockList.length;

  if (blockList.length === 0) {
    container.innerHTML = '<div class="list-empty">🎉 No sites blocked yet. Add some above!</div>';
    return;
  }

  container.innerHTML = "";
  [...blockList].reverse().forEach(domain => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <img src="${favicon(domain)}" alt="" onerror="this.style.display='none'">
      <span class="domain">${domain}</span>
      <button class="remove-btn" title="Remove">✕</button>
    `;
    item.querySelector(".remove-btn").addEventListener("click", async () => {
      blockList = blockList.filter(d => d !== domain);
      await saveList();
      showToast(`Removed ${domain}`);
      renderAll();
    });
    container.appendChild(item);
  });
}

function renderAll() {
  renderPopular();
  renderBlocklist();
}

function normalizeDomain(input) {
  let d = input.trim().toLowerCase();
  d = d.replace(/^https?:\/\//i, "").replace(/^www\./i, "").split("/")[0];
  return d;
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

document.getElementById("addBtn").addEventListener("click", async () => {
  const input = document.getElementById("domainInput");
  const domain = normalizeDomain(input.value);
  if (!domain) return;
  if (blockList.includes(domain)) {
    showToast(`${domain} is already in your list`);
    return;
  }
  blockList.push(domain);
  await saveList();
  showToast(`Blocked ${domain}`);
  input.value = "";
  renderAll();
});

document.getElementById("domainInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") document.getElementById("addBtn").click();
});

// Init
loadList().then(renderAll);

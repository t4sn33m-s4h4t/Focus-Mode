// background.js - Focus Mode Service Worker

const STORAGE_KEY_ENABLED = "focusEnabled";
const STORAGE_KEY_BLOCKLIST = "blockList";

// Initialize storage on install
chrome.runtime.onInstalled.addListener(async () => {
  const data = await chrome.storage.local.get([STORAGE_KEY_ENABLED, STORAGE_KEY_BLOCKLIST]);
  if (data[STORAGE_KEY_ENABLED] === undefined) {
    await chrome.storage.local.set({ [STORAGE_KEY_ENABLED]: false });
  }
  if (!data[STORAGE_KEY_BLOCKLIST]) {
    await chrome.storage.local.set({ [STORAGE_KEY_BLOCKLIST]: [] });
  }
  await updateRules();
});

// Listen for messages from popup/options
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "TOGGLE_FOCUS") {
    chrome.storage.local.set({ [STORAGE_KEY_ENABLED]: message.enabled }, async () => {
      await updateRules();
      sendResponse({ success: true });
    });
    return true;
  }
  if (message.type === "UPDATE_BLOCKLIST") {
    chrome.storage.local.set({ [STORAGE_KEY_BLOCKLIST]: message.list }, async () => {
      await updateRules();
      sendResponse({ success: true });
    });
    return true;
  }
  if (message.type === "GET_STATE") {
    chrome.storage.local.get([STORAGE_KEY_ENABLED, STORAGE_KEY_BLOCKLIST], (data) => {
      sendResponse({
        enabled: data[STORAGE_KEY_ENABLED] || false,
        blockList: data[STORAGE_KEY_BLOCKLIST] || []
      });
    });
    return true;
  }
});

async function updateRules() {
  const data = await chrome.storage.local.get([STORAGE_KEY_ENABLED, STORAGE_KEY_BLOCKLIST]);
  const enabled = data[STORAGE_KEY_ENABLED] || false;
  const blockList = data[STORAGE_KEY_BLOCKLIST] || [];

  // Remove all existing dynamic rules
  const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
  const removeIds = existingRules.map(r => r.id);

  if (!enabled || blockList.length === 0) {
    if (removeIds.length > 0) {
      await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: removeIds });
    }
    return;
  }

  const blockedPageURL = chrome.runtime.getURL("blocked.html");

  const newRules = blockList.map((domain, index) => ({
    id: index + 1,
    priority: 1,
    action: {
      type: "redirect",
      redirect: { url: blockedPageURL }
    },
    condition: {
      urlFilter: `||${domain}^`,
      resourceTypes: ["main_frame"]
    }
  }));

  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: removeIds,
    addRules: newRules
  });
}

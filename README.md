# Focus Mode — Chrome Extension

> **Block distracting websites and stay focused. Instantly.**
 
## ⬇️ Download & Install

### Method 1 — Manual Install (Recommended)

1. **[⬇️ Download the latest release (focus-mode-extension.zip)](hhttps://github.com/t4sn33m-s4h4t/Focus-Mode/raw/refs/heads/main/Focus-Mode.zip)**
2. Unzip the downloaded file
3. Open Chrome and go to `chrome://extensions/`
4. Enable **Developer Mode** (toggle in top-right corner)
5. Click **"Load unpacked"**
6. Select the unzipped `focus-mode-extension` folder
7. Done! The 🎯 icon will appear in your Chrome toolbar

### Method 2 — Chrome Web Store *(coming soon)*

> The extension will be published to the Chrome Web Store shortly.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔁 **One-Click Toggle** | Turn blocking ON/OFF instantly from the popup |
| 🚫 **Custom Blocklist** | Add any domain you want to block |
| ⚡ **Quick Block Shortcuts** | One-tap buttons for YouTube, Facebook, Instagram, TikTok & more |
| 🛡️ **Clean Blocked Page** | Friendly "Stay Focused!" reminder with motivational quotes |
| 🔒 **Privacy First** | Zero data collection — everything stays on your device |
| 🌙 **Dark Mode UI** | Sleek, modern dark interface |
| 🪶 **Lightweight** | Uses Chrome's native `declarativeNetRequest` API — zero performance impact |

---
 

### Popup
A clean dark popup with a one-click toggle, live stats, and quick-block chips for the most popular distracting sites.

### Options Page
Manage your full blocklist — add custom domains, toggle popular sites, and remove entries instantly.

### Blocked Page
When you visit a blocked site, you see a calm, focused reminder with a random motivational quote and a button to go back.

---

## 🚀 How to Use

1. Click the **🎯 Focus Mode** icon in your Chrome toolbar
2. Toggle **Focus Mode ON**
3. Tap any site chip (YouTube, Instagram, etc.) to block it instantly
4. Or go to **⚙ Manage List** to add custom domains
5. Visit a blocked site — you'll see the "Stay Focused!" page instead

---

## 🗂️ File Structure

```
focus-mode-extension/
├── manifest.json        ← Extension config (Manifest V3)
├── background.js        ← Service worker — handles blocking rules
├── rules.json           ← Initial declarativeNetRequest rules (empty)
├── popup.html           ← Toolbar popup UI
├── popup.js             ← Popup logic
├── options.html         ← Full settings / blocklist manager
├── options.js           ← Options page logic
├── blocked.html         ← Page shown when a site is blocked
├── icon16.png           ← Extension icon (16×16)
├── icon48.png           ← Extension icon (48×48)
└── icon128.png          ← Extension icon (128×128)
```

---

## 🔐 Permissions Explained

| Permission | Why it's needed |
|---|---|
| `storage` | Save your blocklist and on/off state locally on your device |
| `declarativeNetRequest` | Efficiently redirect blocked sites using Chrome's built-in API |
| `tabs` | Detect the current tab's domain for the "Block This Site" button |

> **Focus Mode does NOT collect, transmit, or store any personal data. Ever.**

---

## 🛠️ Development

### Prerequisites
- Google Chrome (or any Chromium-based browser)
- No build tools required — pure HTML, CSS, and JavaScript

### Load in Developer Mode
```bash
# Clone the repo
git clone https://github.com/yourusername/focus-mode-extension.git

# Open Chrome
# Go to: chrome://extensions/
# Enable Developer Mode
# Click "Load unpacked" and select the cloned folder
```

### Making Changes
- Edit any `.html`, `.js`, or `.json` file
- Go to `chrome://extensions/` and click the 🔄 refresh icon on the extension card
- Changes take effect immediately

---

## 🙋 FAQ

**Q: Does this work in Incognito mode?**  
A: By default, no. To enable it, go to `chrome://extensions/` → Focus Mode → Details → Allow in Incognito.

**Q: Will it block mobile Chrome?**  
A: This extension is for desktop Chrome only.

**Q: Can I sync my blocklist across devices?**  
A: Not yet — it's currently stored locally. Cloud sync is planned for a future version.

**Q: Does it slow down my browser?**  
A: No. It uses Chrome's native `declarativeNetRequest` API which runs at the browser level with no noticeable overhead.

---

## 🗺️ Roadmap

- [ ] Chrome Web Store listing
- [ ] Schedule-based blocking (e.g. block only during work hours)
- [ ] Block categories (Social, News, Entertainment)
- [ ] Chrome sync support
- [ ] Statistics dashboard (how many blocked attempts)
 
 

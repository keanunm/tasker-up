<div align="center">

# ✨ Tasker Up!
### The Smart, Conversational Task & Project Manager

Turn your thoughts and messages into organized tasks with zero friction.  
Organize by project folders, color-code with custom categories, and get things done.

[![Live Demo](https://img.shields.io/badge/Live%20App-keanunm.github.io%2Ftasker--up-6366f1?style=for-the-badge&logo=google-chrome&logoColor=white)](https://keanunm.github.io/tasker-up/)
[![Status](https://img.shields.io/badge/Status-Active%20%26%20Ready-10b981?style=for-the-badge)](https://keanunm.github.io/tasker-up/)
[![License](https://img.shields.io/badge/License-MIT-8b5cf6?style=for-the-badge)](LICENSE)

[**👉 Click Here to Open Tasker Up in Your Browser**](https://keanunm.github.io/tasker-up/)

---

</div>

## 🌟 Why Tasker Up?

Most to-do apps make you click through five different dropdown menus just to write down a single thought. **Tasker Up!** gets out of your way:

- **Type Like You Talk**: Just write a quick message or note, hit `Enter`, and it's on your list.
- **Smart Natural Shortcuts**: Want to file it right away? Just type `#Design`, `@Website`, or `!urgent` in your message. Tasker Up organizes it automatically.
- **Dedicated Project Folders**: Keep work projects, client tasks, and personal errands neatly separated.
- **Custom Color Categories**: Create your own vibrant categories with custom icons and accent colors.
- **Instant & Private**: Works directly in your browser. No account required, zero tracking, and your data stays safely stored on your device.

---

## ⚡ How to Use: Fast Message Entry

The quickest way to add any task is the **Fast Message Add** bar at the top of your screen:

```
Review landing page wireframes with Sarah #Design @"Website Redesign" !urgent ^tomorrow
```

### 🏷️ Magic Shortcuts Cheatsheet

You can use any of these shortcuts right in your message, or pick them with the clickable chips below the text box:

| Shortcut | What It Does | Example | Result |
| :--- | :--- | :--- | :--- |
| **`#category`** | Sets or creates a Category | `#Work`, `#Design`, `#Finance` | Color-coded category badge added |
| **`@folder`** | Files into a Project Folder | `@Marketing`, `@"App Launch"` | Filed directly into that project |
| **`!priority`** | Sets urgency level | `!urgent`, `!high`, `!med`, `!low` | Highlighted priority status dot |
| **`^date`** | Sets due date | `^today`, `^tomorrow`, `^2026-11-01` | Schedules calendar due date |

> **💡 Pro Tip:** If you type a `#category` or `@folder` that doesn't exist yet, Tasker Up **automatically creates it for you**!

---

## 📁 Organizing with Project Folders

Keep your workspace clean and organized by project:

1. Click **+ New** next to **Projects / Folders** in the left sidebar.
2. Choose a project name (e.g., *Client Alpha*, *Mobile Redesign*, *Personal Errands*).
3. Pick your favorite icon and color theme.
4. Click on any folder to instantly view only tasks belonging to that project!

---

## 🎨 Creating Custom Categories

Categories let you group related types of work across all your folders:

1. Click **+ New** next to **Categories** in the sidebar (or click the **+ New Category** chip in the entry bar).
2. Type your category name (e.g. *Security*, *Social Media*, *Fitness*).
3. Select an accent color from the glowing palette and pick a fun icon.
4. Watch the **Live Badge Preview** update in real-time, then click **Save Category**!

---

## 🤖 Connecting AI (Gemini, Claude & Antigravity) — Step-by-Step Guide

Tasker Up! lets you connect **Google Gemini**, **Anthropic Claude**, or **Google Antigravity** so AI can automatically do tasks when you write them and chat with you inside personal & collaborative projects.

### Option 1: Quick Browser Setup (Takes 30 Seconds — Recommended)

No terminal, Python, or config files needed — works right on [keanunm.github.io/tasker-up](https://keanunm.github.io/tasker-up/)!

1. **Open Settings & Pick Your AI**: Click **⚙️ Settings → AI Assistant** and select **`✨ Gemini`** *(Free)*, **`🚀 Antigravity`** *(Free, runs directly in your browser)*, or **`🧠 Claude`**.
2. **Get Your API Key**:
   - **For Gemini or Antigravity**: Click **`Get Free Key ↗`** at [aistudio.google.com/apikey](https://aistudio.google.com/apikey) → click **Create API key** → copy your `AIza...` key. *(Gemini & Antigravity automatically share the same key — paste it once!)*
   - **For Claude**: Click **`Get API Key ↗`** at [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys) → create and copy your `sk-ant-...` key.
   - *🔒 Privacy*: Your API key stays **100% locally in your browser** (`localStorage`). It is never uploaded to Firebase, GitHub, or shared with collaborators.
3. **Click `Connect`**: Tasker Up! verifies the connection and automatically flips **Enable AI Interaction** **ON**.
   - **Auto-Do Tasks**: Write any task (even with attached images or files!) and AI generates a deliverable & checklist automatically — or click the **🤖** icon on any task.
   - **Team Projects & AI Chat**: Open any collaborative project folder and click **`Add AI`** in the top bar so AI works on project tasks and chats with everyone in **Project Chat**!

> **🌍 Country / Region Availability Note:** If Google AI Studio or Antigravity says *"Country or region not supported"*, availability depends on local regulations and the country tied to your Google Account (you can check it at [policies.google.com/terms](https://policies.google.com/terms)). If Gemini's free tier isn't supported in your country yet, switch to **🧠 Claude** in Settings.

---

### Option 2 (Optional): Connect External Desktop & CLI Agents via MCP

Lets external **Antigravity App/CLI**, **Gemini CLI**, or **Claude Desktop / Claude Code** read, add, and complete your Tasker Up! tasks directly:

1. Click **Cloud Sync** (top right in Tasker Up!) and sign in so your workspace syncs with Firestore.
2. Open **⚙️ Settings → AI Assistant → `Advanced: Connect External Desktop / CLI Agents`** and click **`Generate Key`** (`tu_live_...`).
3. Pick the tab for **`Antigravity`**, **`Gemini CLI`**, or **`Claude`** and click **`Copy MCP Config`**.
4. Clone the repo (`git clone https://github.com/keanunm/tasker-up.git`), replace `<path-to-tasker-up>/mcp/tasker-up-mcp.mjs` with your local path (requires Node.js 18+), and paste the JSON block into:
   - **Antigravity**: `~/.gemini/config/mcp_config.json`
   - **Gemini CLI**: `~/.gemini/settings.json`
   - **Claude Desktop / Claude Code**: `claude_desktop_config.json` or `.mcp.json`
5. *(Only if hosting your own Firebase project)* In **Firebase Console → Firestore Database → Rules**, allow hashed-key access on `mcp_workspaces` alongside your normal authenticated rules:
   ```javascript
   match /mcp_workspaces/{keyHash} {
     allow read, write: if keyHash.size() == 64;
   }
   ```

#### ✨ One-Paste Auto-Setup Prompts (Antigravity, Gemini CLI & Claude)

Prefer letting your AI hook itself up? Generate your key in **Settings → AI Assistant → Advanced**, replace `YOUR_TASKER_UP_API_KEY`, and paste the matching prompt straight into your AI *(also available with 1-click **Copy AI Setup Prompt** buttons inside Tasker Up!)*:

<details>
<summary><b>🚀 Antigravity (App / CLI / IDE Extension)</b></summary>

```text
Please hook up my Tasker Up! MCP server for Antigravity automatically:
1. Find my local "tasker-up" repo (or clone https://github.com/keanunm/tasker-up.git if I do not have it yet) and confirm Node.js 18+ and the absolute path to mcp/tasker-up-mcp.mjs.
2. Safely merge this entry into ~/.gemini/config/mcp_config.json (and ~/.gemini/antigravity-ide/mcp_config.json if it exists), keeping any existing mcpServers intact:
   {
     "mcpServers": {
       "tasker-up": {
         "command": "node",
         "args": ["<ABSOLUTE_PATH_TO>/mcp/tasker-up-mcp.mjs"],
         "env": {
           "TASKER_UP_API_KEY": "YOUR_TASKER_UP_API_KEY",
           "TASKER_UP_PROJECT_ID": "tasker-up"
         }
       }
     }
   }
3. Verify the stdio MCP handshake (initialize + tools/list should show all 12 tools) and call list_tasks to confirm Firestore access (if 403, guide me to publish match /mcp_workspaces/{keyHash} { allow read, write: if keyHash.size() == 64; } in Firebase Rules).
4. Start node "<ABSOLUTE_PATH_TO>/tools/watch_mcp_chat.mjs" watch --timeout 86400 in the background so you can reply live to my Tasker Up! Chat messages and complete tasks automatically.
```

</details>

<details>
<summary><b>✨ Gemini CLI</b></summary>

```text
Please configure the Tasker Up! MCP server for Gemini CLI automatically:
1. Find my local "tasker-up" repo (or clone https://github.com/keanunm/tasker-up.git if missing) and verify Node.js 18+ plus the absolute path to mcp/tasker-up-mcp.mjs.
2. Safely merge this "tasker-up" server into ~/.gemini/settings.json under "mcpServers" without overwriting existing settings or servers:
   {
     "mcpServers": {
       "tasker-up": {
         "command": "node",
         "args": ["<ABSOLUTE_PATH_TO>/mcp/tasker-up-mcp.mjs"],
         "env": {
           "TASKER_UP_API_KEY": "YOUR_TASKER_UP_API_KEY",
           "TASKER_UP_PROJECT_ID": "tasker-up"
         }
       }
     }
   }
3. Verify mcp/tasker-up-mcp.mjs responds over stdio to initialize and tools/list (all 12 tools) and remind me to run /mcp or restart Gemini CLI to load tasker-up.
4. Test list_tasks (if Firestore returns 403, tell me to allow match /mcp_workspaces/{keyHash} { allow read, write: if keyHash.size() == 64; } in Firebase Console project tasker-up).
```

</details>

<details>
<summary><b>🧠 Claude (Claude Code / Claude Desktop)</b></summary>

```text
Please connect the Tasker Up! MCP server for Claude (Claude Code / Claude Desktop) automatically:
1. Find my local "tasker-up" repo (or clone https://github.com/keanunm/tasker-up.git if missing) and verify Node.js 18+ plus the absolute path to mcp/tasker-up-mcp.mjs.
2. Register "tasker-up" with my existing servers intact:
   - In Claude Code: add via claude mcp add-json or .mcp.json at the project root.
   - In Claude Desktop: merge into %APPDATA%/Claude/claude_desktop_config.json (Windows) or ~/Library/Application Support/Claude/claude_desktop_config.json (macOS):
   {
     "mcpServers": {
       "tasker-up": {
         "command": "node",
         "args": ["<ABSOLUTE_PATH_TO>/mcp/tasker-up-mcp.mjs"],
         "env": {
           "TASKER_UP_API_KEY": "YOUR_TASKER_UP_API_KEY",
           "TASKER_UP_PROJECT_ID": "tasker-up"
         }
       }
     }
   }
3. Verify mcp/tasker-up-mcp.mjs responds to initialize and tools/list (all 12 tools) and test list_tasks.
4. If Firestore returns 403, remind me to publish match /mcp_workspaces/{keyHash} { allow read, write: if keyHash.size() == 64; } in Firebase project tasker-up, then restart Claude Desktop / Claude Code.
```

</details>

---

### Option 3 (Optional): Local Antigravity Python SDK Bridge

> *Note: On the GitHub Pages web version, **`🚀 Antigravity`** already runs directly in your browser using a Gemini API key. Only use this Python script if you are developing locally and specifically want to route through the `google-antigravity` Python SDK.*

1. Install the SDK once:
   ```bash
   pip install google-antigravity
   ```
2. Set your Gemini key and start the local bridge:
   ```bash
   GEMINI_API_KEY="AIza..."
   python tools/antigravity_bridge.py
   ```
3. In **⚙️ Settings → Antigravity → `Optional: Local Python SDK Bridge`**, verify URL `http://127.0.0.1:8765` and click **`Test Bridge`**.

---

## 💎 Extra Features You'll Love

- **☁️ Cloud Login & Multi-Device Sync**: Sign in with Google or Email/Password. Your tasks, project folders, and categories automatically sync in real-time across your phone, tablet, and computer with offline support.
- **📎 Image & File Attachments with Lightbox Preview**: Attach images, PDFs, code, or documents via paperclip, drag-and-drop, or paste. View them full-screen with keyboard navigation (`←`/`→`/`Esc`) and download anytime.
- **🤝 Whitelist Collaborative Projects & Real-Time Chat**: Invite teammates by email whitelist with Member/Visitor roles, share compact invite links, collaborate with live project chat, and click **Add AI** to bring an AI teammate into the project.
- **🕒 Full Workspace Activity History**: Track tasks added/completed, folders and categories created/moved/removed, and collaborators joining/leaving/removed — filterable by category or project.
- **🎙️ Voice Dictation**: Click the microphone icon to speak your tasks aloud (Speech-to-Text).
- **🔊 Satisfying Audio Feedback**: Enjoy rewarding sound chimes when you check off items or create tasks (includes a quick mute toggle in the sidebar).
- **⭐ Star & Priority Pinning**: Star your most important items to pin them to the top of your workspace.
- **🔍 Instant Search & Multi-Sort**: Search across task names, notes, projects, and categories instantly. Sort by Newest, Oldest, Priority, Due Date, or Alphabetical.
- **💾 Backup & Portability**: Export your entire workspace to a JSON file anytime, or restore previous backups with one click.

---

## 📱 Works Everywhere

Tasker Up! is fully responsive. Use it seamlessly on:
- 💻 **Desktop & Laptops** (full multi-pane sidebar layout)
- 📱 **Mobile Phones & Tablets** (smooth sliding navigation drawer)

---

<details>
<summary><b>🛠️ Developer Details & Local Setup (Click to expand)</b></summary>

<br>

### Technology Stack
- **Structure**: Semantic HTML5 with accessibility attributes
- **Styling**: Vanilla CSS3 (Custom properties, glassmorphism, responsive grid & flexbox)
- **Logic**: Vanilla ES6+ JavaScript (State management, Web Audio API, Web Speech API, LocalStorage)
- **Zero Dependencies**: No heavy npm builds or frameworks required.

### Running Locally
To test or edit locally on your machine:
```bash
# Clone the repository
git clone https://github.com/keanunm/tasker-up.git

# Navigate into the folder
cd tasker-up

# Start any simple HTTP server (e.g., Python)
python -m http.server 5173
```
Then open `http://localhost:5173` in your browser.

</details>

---

<div align="center">

Made with ❤️ for focused productivity.  
**[Launch Tasker Up!](https://keanunm.github.io/tasker-up/)**

</div>

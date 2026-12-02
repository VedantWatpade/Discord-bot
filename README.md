# 🤖 Discord Moderation & Welcome Bot

A simple, easy-to-use Discord bot built in **Node.js** using `discord.js` (v14). Designed to automate server moderation and streamline member onboarding.

## ✨ Features

1. **Automated Welcome & Onboarding (`guildMemberAdd`)**
   - Automatically sends a Direct Message (DM) to new members containing server rules and guidelines.
   - Instantly assigns a default/welcome role to newcomers upon joining.

2. **Real-Time Chat Moderation (`messageCreate`)**
   - Monitors chat messages across server channels.
   - Automatically deletes messages containing blacklisted/prohibited words (abuse, explicit content, etc.).
   - Sends an ephemeral warning notice that auto-deletes after a few seconds.

---

## 🚀 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (v16.9.0 or higher recommended)
* A Discord Bot Token from the [Discord Developer Portal](https://discord.com/developers/applications)

### Privileged Gateway Intents Required
Make sure these are enabled under your Bot settings in the Developer Portal:
* **Server Members Intent** (Required for welcome events & role assignment)
* **Message Content Intent** (Required for reading and moderating messages)

### Installation

1. Clone the repository or download the files.
2. Install dependencies:
   ```bash
   npm install discord.js dotenv

const { Client, GatewayIntentBits, Partials } = require('discord.js');
require('dotenv').config();

// Create a new client instance with all required intents
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,          // Required for detecting when users join
        GatewayIntentBits.GuildMessages,         // Required for reading messages
        GatewayIntentBits.MessageContent,        // Required for checking message text content
    ],
    partials: [Partials.Channel, Partials.Message]
});

// ================= CONFIGURATION =================
// Replace these values with your actual Role ID and blacklisted words
const CONFIG = {
    WELCOME_ROLE_ID: 'YOUR_DEFAULT_ROLE_ID_HERE', 
    BAD_WORDS: ['abuseword1', 'abuseword2', 'explicitword1', 'badword']
};
// =================================================

client.once('ready', () => {
    console.log(`Bot is online and logged in as ${client.user.tag}!`);
});

// 1. WELCOME EVENT: Triggers when a new user joins the server
client.on('guildMemberAdd', async (member) => {
    // Try to send a Direct Message about the rules
    try {
        await member.send(
            `Welcome to **${member.guild.name}**!\n\n` +
            `Please make sure to review our server guidelines:\n` +
            `1. Be respectful to all members.\n` +
            `2. No abuse, hate speech, or sexual content.\n` +
            `3. Enjoy your stay!`
        );
        console.log(`Sent welcome DM to ${member.user.tag}`);
    } catch (error) {
        console.log(`Could not send DM to ${member.user.tag} (their DMs are likely closed).`);
    }

    // Try to assign the default role
    try {
        await member.roles.add(CONFIG.WELCOME_ROLE_ID);
        console.log(`Successfully assigned role to ${member.user.tag}`);
    } catch (error) {
        console.error(`Failed to assign role to ${member.user.tag}. Check bot role hierarchy permissions!`, error);
    }
});

// 2. MODERATION EVENT: Triggers on every new message sent
client.on('messageCreate', async (message) => {
    // Ignore messages sent by bots or messages outside of servers (DMs)
    if (message.author.bot || !message.guild) return;

    const contentLower = message.content.toLowerCase();

    // Check if the message contains any blacklisted words
    const containsBadWord = CONFIG.BAD_WORDS.some(word => contentLower.includes(word));

    if (containsBadWord) {
        try {
            // Delete the inappropriate message
            await message.delete();
            
            // Send a temporary warning message in the channel (auto-deletes after 5 seconds)
            const warning = await message.channel.send(
                `${message.author}, your message was removed because it contained prohibited language.`
            );
            setTimeout(() => warning.delete().catch(() => {}), 5000);

            console.log(`Deleted inappropriate message from ${message.author.tag}: "${message.content}"`);
        } catch (error) {
            console.error('Failed to moderate/delete message (check bot permissions):', error);
        }
    }
});

// Log in the bot using your token from the .env file
client.login(process.env.DISCORD_TOKEN);
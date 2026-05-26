require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
const { Client, GatewayIntentBits, ActivityType } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

client.once('clientReady', () => {

    console.log(`Bot online: ${client.user.tag}`);

    client.user.setPresence({
        activities: [
            {
                name: 'ph.lynh💖',
                type: ActivityType.Watching
            }
        ],
        status: 'online'
    });

});

client.on('messageCreate', async message => {

    if (message.author.bot) return;

    if (message.content === '!ping') {
        message.reply('Pong!');
    }

    if (
        message.content === '!hello' ||
        message.content === '!xinchao' ||
        message.content === '!hi'
    ) {
        message.reply(`hé lu ${message.author} 💖`);
    }

    if (message.content === '!xucxac') {

        const number = Math.floor(Math.random() * 100) + 1;

        message.reply(`🎲 ${message.author} roll ra ${number}`);
    }

    if (message.content === '!samping') {

        message.reply(`🏓 ${client.ws.ping}ms`);
    }

    if (message.content === '!server') {

        message.reply(`Máy chủ này có ${message.guild.memberCount} thành viên.`);
    }

    if (message.content === '!coin') {

        const result = Math.random() < 0.5 ? 'Ngửa' : 'Sấp';

        message.reply(`🪙 ${message.author} tung ra: ${result}`);
    }

    if (message.content === '!dogay') {

        const rate = Math.floor(Math.random() * 101);

        message.reply(`🏳️‍🌈 Độ gay của ${message.author} là: ${rate}%`);
    }

    if (message.content.startsWith('!avatar')) {

        const user = message.mentions.users.first();

        if (!user) {
            return message.reply('Hãy tag một người 😄');
        }

        message.reply(
            user.displayAvatarURL({
                dynamic: true,
                size: 1024
            })
        );
    }
if (
    message.content.toLowerCase().includes('sam') &&
    message.content.toLowerCase().includes('skin')
) {

    const vandals = [
        'Prime Vandal',
        'Cyrax Vandal',
        'Champion 2025 Vandal',
        'Neptune Vandal',
    ];

    const phantoms = [
        'Mystbloom Phantom',
    ];

    const knives = [
        'Kogitsune',
        'RGX 11z Pro Firefly',
        'Champions 2025 Butterfly Knife',
    ];

    const vandal = vandals[Math.floor(Math.random() * vandals.length)];
    const phantom = phantoms[Math.floor(Math.random() * phantoms.length)];
    const knife = knives[Math.floor(Math.random() * knives.length)];

    message.reply(
        `🎮 Loadout hôm nay:\n\n🔫 Vandal: ${vandal}\n👻 Phantom: ${phantom}\n🔪 Dao: ${knife}`
    );
}
if (
    message.content.toLowerCase().startsWith('sam') &&
    !message.content.toLowerCase().includes('skin')
) {

    try {

        const result = await model.generateContent(
            `Bạn là Sam, một bot Discord vui vẻ, thân thiện, nói tiếng Việt tự nhiên, trả lời ngắn gọn. Người dùng nói: ${message.content}`
        );

        const response = result.response.text();

        if (response.length > 1900) {
            return message.reply(response.slice(0, 1900));
        }

        message.reply(response);

    } catch (error) {

        console.error(error);

        message.reply('😢 Sam đang gặp lỗi AI.');

    }

}
});

client.login(process.env.TOKEN);
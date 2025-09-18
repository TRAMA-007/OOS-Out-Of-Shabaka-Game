// Bra El Shabka Game - Improved Version

const { Telegraf, Markup, Context } = require('telegraf');
const fs = require('fs'); // Required for file system operations
//const { nextTick } = require('process'); // Not used, can be removed

// Initialize Bot with Token
const bot = new Telegraf('8145605632:AAHSb-4ZXzX-XDYkWo09qmtLtvRRu3i3eo8');

// Game Data (Consider using a database for persistence)
let users = []; // Array to store registered user IDs
//let players = []; // Array to store player IDs in the current game
//let namesPlusIds = []; // Array to store player names and IDs ({name: string, id: number})
//let names = []; // Array to store player names


let players = [412504520 , 677184899 , 7376123378 , 856159388 , 729616579] ; 
//let players = [] ;

 namesPlusIds = [{name: 'TRAMA' , id: '412504520'} , {name: 'MADARA' , id: '677184899'} , {name: 'RYDER' , id: '7376123378'} , {name: 'HJHJ' , id: '856159388'} , {name: 'S7LOOL' , id: '729616579'} ] ; 
//let namesPlusIds = [] ; 

let names = ['TRAMA' , 'MADARA' , 'RYDER' , 'HJHJ' , 'S7LOOL'] ; 


let winners = []; // Array to store names of winning players
let loosers = []; // Array to store names of losing players
let outOfShabka = null; // ID of the "out of network" player
let count = 0; // counter for votes
let len = 0 ; // required length of players to start a game.

// Game Configuration
const words = ['ود أبرق', 'قرينتية', 'أم سيسي', 'دباسة', 'أســد', 'نـمـر', 'فـهـد', 'فـيـل', 'أرنب', 'حصان', 'حـمـار', 'جـقـر', 'مرفعين', 'تمساح', 'أصـلـة', 'قرد', 'ورل']; // Array of secret words
const hints = [
    'الأسئلة الغبية تجعل اللاعبين يشكون فيك برا الشبكة !',
    'الأفضل ان تكون الأسئلة إجابتها ب نعم أو لا',
    'الفلسفة و التفكير الزائد في الأسئلة يضيع الزمن !',
    'البوت ما يزال في النسخة التجريبية',
    'أسئلة مباشرة = إجابات مباشرة',
    'الطاقة لا تفنى ولا تستحدث من العدم !'
]; // Array of hints
const winStickers = [
    'CAACAgQAAyEFAASXbnPFAAIGxmghAAFKuA9kV7TeaNX2e2n3wHjsNQAC-hkAAsUrMVD41T516t4_0DYE',
    'CAACAgQAAyEFAASXbnPFAAIGyWghAAF7LCbRsNFhFWHSjCeSRLglZAACkR8AApV8MFCpLSBtAzy4ETYE',
    'CAACAgQAAyEFAASXbnPFAAIGzGghAAGK2DXmyL2tcQ2PHA1QqF4goQAC0RcAAshU0FEGYNDcMKUmTTYE',
    'CAACAgQAAyEFAASXbnPFAAIGz2ghAAGbwfjSlR5xm3X2hhOHwcL99wACaRQAAl68aVFdPHFpsg06pTYE',
    'CAACAgQAAyEFAASXbnPFAAIG0mghAAHV4kQYRvPCHcywz95qi7LRAwAC1RMAAqqlqFGIXudsrD03-DYE'
]; // Array of winning stickers
const looseStickers = [
    'CAACAgQAAyEFAASXbnPFAAIGwGghAAEKentHn2M2UrBcuZKq1Y6BYwACMxMAAoxj2FLfiCeopdgKaDYE',
    'CAACAgQAAyEFAASXbnPFAAIGqWgg_peU2jn3IC_q1LMjGmkX3YPFAAIXGwACcojoUagQNr__h8oKNgQ',
    'CAACAgQAAyEFAASXbnPFAAIG2WghA3v6Ip-mKrezo6-MC6Jg_EvzAAIXFQACoxCoUaidBQEamUZiNgQ',
    'CAACAgQAAyEFAASXbnPFAAIG22ghA43quK4VNEIWQIrMaMrylXNbAAI8EgACwk6hUd9KWD_-D7KcNgQ',
    'CAACAgQAAyEFAASXbnPFAAIG3WghA-rBtljroZdKL7K2oUlsSd0FAAKuFgACULx4UCU2mfRJSBo4NgQ'
]; // Array of losing stickers

// Helper Functions
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Function to escape MarkdownV2 characters
function escapeMarkdownV2(text) {
    return text.replace(/[_*[\]()~`>#+\-=|{}.!]/g, '\\$&');
}

// Function to get player data
function getPlayerData(index) {
    return {
        nick: namesPlusIds[index].name,
        uid: namesPlusIds[index].id
    };
}

// Function to shuffle an array (Fisher-Yates shuffle)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Command Handlers
bot.command('start', (ctx) => {
    try {
        const userId = ctx.chat.id;
        const isGroup = String(userId).startsWith('-'); // Check if it's a group chat

        if (!users.includes(userId)) {
            users.push(userId);
            //fs.writeFileSync(`./Yuki_Data_Users.json`, JSON.stringify(users, 2, null)); // Consider using a database
        }

        ctx.reply('بـرا الشبكة 🎯\n\nDone By TRAMA ✅');
    } catch (error) {
        console.error('Error handling /start command:', error);
        ctx.reply('An error occurred. Please try again.');
    }
});

bot.command('pjoin', (ctx) => {
    try {
        const userId = ctx.from.id;
        const userName = ctx.from.first_name;

        if (!users.includes(userId)) {
            return ctx.reply('أنت غير مسجل في بيانات البوت!\nارسل /start في الخاص\n\n(الخاص للرخاص tho)', { reply_to_message_id: ctx.message.message_id });
        }

        if (players.length >= 5) {
            return ctx.reply('الحد الأعلى للاعبين هو 5 يا مكتب.', { reply_to_message_id: ctx.message.message_id });
        }

        if (players.includes(userId)) {
            return ctx.reply('زهايمر تقيل لول ، قبيل عملت join و سجلناك يا مكتب 😆', { reply_to_message_id: ctx.message.message_id });
        }

        players.push(userId);
        names.push(userName);
        namesPlusIds.push({ name: userName, id: userId });
        len = players.length
        ctx.reply('تم تسجيل دخولك للعبة بنجاح ✅', { reply_to_message_id: ctx.message.message_id });

        if (players.length === 5) {
            ctx.reply('اكتمل العدد (5 لاعبين)! يمكنكم البدء الآن.');
        }
    } catch (error) {
        console.error('Error handling /pjoin command:', error);
        ctx.reply('An error occurred. Please try again.');
    }
});

bot.command('startgame', async (ctx) => {
    try {
        if (players.length < 5) {
            return ctx.reply('الحد الأدنى للاعبين هو 5 يا مكتب.');
        }

        const chatId = ctx.chat.id;
        const isGroup = String(chatId).startsWith('-');
        if (!isGroup) {
            return ctx.reply('انت مستهبل ولا شنو؟ دا ما قروب يا زول 😑', { reply_to_message_id: ctx.message.message_id });
        }

        ctx.reply('جــارٍ بدء اللعبة و توزيع الأدوار...⏳');

        // Select the word and the imposter
        const randomWord = words[Math.floor(Math.random() * words.length)];
        outOfShabka = players[Math.floor(Math.random() * players.length)];
        const outIndex = namesPlusIds.find((x) => x.id == outOfShabka);
        const outName = outIndex.name;

        // Send messages to players
        const tempPlayers = [...players]; // Create a copy to avoid modifying the original array during iteration
        const outOfShabkaIndex = tempPlayers.indexOf(outOfShabka); //Get the correct index
        tempPlayers.splice(outOfShabkaIndex, 1); //Remove outOfShabka using the correct index

        for (const player of tempPlayers) {
            await bot.telegram.sendMessage(
                player,
                `مـبـروووك ، انت جوا الشبكة ✅\nأهدافك:\n1- معرفة البرا الشبكة 📴\n2-اخفاء الكلمة السرية عن البرا الشبكة 🔐\n\nالـكـلـمـة الـسـريـة: ${randomWord}`
            );
        }

        await bot.telegram.sendMessage(
            outOfShabka,
            `أخـبـار سـيـئـة ☠️، انت البرا الشبكة يا زولي \nأهدافك:\n1- ما تخلي الجوا الشبكة يعرفوك 🚨\n2- معرفة الكلمة السرية 🔐`
        );

        // QUIZ STAGES - Refactored into separate functions for readability
        await startQuizStages(ctx, chatId, outName, randomWord);
    } catch (error) {
        console.error('Error handling /startgame command:', error);
        ctx.reply('An error occurred while starting the game. Please try again.');
    }
});

bot.command('players', (ctx) => {
    try {
        const playerList = namesPlusIds
            .map((x) => {
                const namex = x.name;
                const idx = x.id;
                return `[${escapeMarkdownV2(namex)}](tg://user?id=${idx})`;
            })
            .join('\n\n');

        const ptxt = `${playerList}`;
        ctx.replyWithMarkdownV2(ptxt);
    } catch (error) {
        console.error('Error handling /players command:', error);
        ctx.reply('An error occurred. Please try again.');
    }
});

// Message Handler (for logging and sticker handling)
bot.on('message', (ctx, next) => {
    try {
        console.log(`Message: ${ctx.message.text || '[Media]'}\nFrom: ${ctx.from.first_name}`);

        if (ctx.message.sticker) {
            const stickerFileId = ctx.message.sticker.file_id;
            // console.log(`Sticker File ID: ${stickerFileId}`);
        }

        next(); // Pass control to the next middleware
    } catch (error) {
        console.error('Error handling message:', error);
    }
});

// Quiz Stages (Refactored)
async function startQuizStages(ctx, chatId, outName, randomWord) {
    try {
        // Wait 10 seconds
        await sleep(10000);
        const hint = hints[Math.floor(Math.random() * hints.length)];
        await bot.telegram.sendMessage(chatId, '📝 وقـت الأسـئـلـة! 📝\n\nتلميح:  ' + hint);

        // Get player data
        const { nick: ft, uid: ftID } = getPlayerData(0); // Player 1
        const { nick: nd, uid: ndID } = getPlayerData(1); // Player 2
        const { nick: rd, uid: rdID } = getPlayerData(2); // Player 3
        const { nick: th, uid: thID } = getPlayerData(3); // Player 4
        const { nick: fv, uid: fvID } = getPlayerData(4); // Player 5

        // STAGE Q1
        let txt1 = `يا [${escapeMarkdownV2(ft)}](tg://user?id=${ftID})  اســأل  [${escapeMarkdownV2(nd)}](tg://user?id=${ndID})\nسؤال عن الكلمة السرية بدون ما تكشفها 🔰`;
        let button1 = [[{ text: 'تــم', callback_data: `q1` }]];
        await ctx.replyWithMarkdownV2(txt1, { reply_markup: { inline_keyboard: button1 } });

        // Define subsequent quiz stages as asynchronous functions
        async function stageQ2(ctx) {
            // STAGE Q2
            let txt2 = `يا [${escapeMarkdownV2(nd)}](tg://user?id=${ndID})  اســأل  [${escapeMarkdownV2(rd)}](tg://user?id=${rdID})\nسؤال عن الكلمة السرية بدون ما تكشفها 🔰`;
            let button2 = [[{ text: 'تــم', callback_data: 'q2' }]];
            await ctx.replyWithMarkdownV2(txt2, { reply_markup: { inline_keyboard: button2 } });
        }

        async function stageQ3(ctx) {
            // STAGE Q3
            let txt3 = `يا [${escapeMarkdownV2(rd)}](tg://user?id=${rdID})  اســأل  [${escapeMarkdownV2(th)}](tg://user?id=${thID})\nسؤال عن الكلمة السرية بدون ما تكشفها 🔰`;
            let button3 = [[{ text: 'تــم', callback_data: 'q3' }]];
            await ctx.replyWithMarkdownV2(txt3, { reply_markup: { inline_keyboard: button3 } });
        }

        async function stageQ4(ctx) {
            // STAGE Q4
            let txt4 = `يا [${escapeMarkdownV2(th)}](tg://user?id=${thID})  اســأل  [${escapeMarkdownV2(fv)}](tg://user?id=${fvID})\nسؤال عن الكلمة السرية بدون ما تكشفها 🔰`;
            let button4 = [[{ text: 'تــم', callback_data: 'q4' }]];
            await ctx.replyWithMarkdownV2(txt4, { reply_markup: { inline_keyboard: button4 } });
        }

        async function stageV1(ctx) {
            // STAGE V1
            let txt5 = `يا [${escapeMarkdownV2(fv)}](tg://user?id=${fvID})  اســأل  [${escapeMarkdownV2(ft)}](tg://user?id=${ftID})\nسؤال عن الكلمة السرية بدون ما تكشفها 🔰`;
            let button5 = [[{ text: 'تــم', callback_data: 'v1' }]];
            await ctx.replyWithMarkdownV2(txt5, { reply_markup: { inline_keyboard: button5 } });
        }

        // Action Handlers for Quiz Stages
        bot.action('q1', async (ctx) => {
            try {
                const pusher = ctx.from.id;
                if (pusher == Number(players[0]) || pusher == Number(players[1])) {
                    await ctx.answerCbQuery('تم استلام ردك بنجاح!');
                    await stageQ2(ctx); // Move to the next stage
                } else {
                    await ctx.answerCbQuery('دا ما دورك يا  🤨', { show_alert: true });
                }
            } catch (error) {
                console.error('Error handling q1 action:', error);
                ctx.reply('An error occurred. Please try again.');
            }
        });

        bot.action('q2', async (ctx) => {
            try {
                const pusher = ctx.from.id;
                if (pusher == Number(players[1]) || pusher == Number(players[2])) {
                    await ctx.answerCbQuery('تم استلام ردك بنجاح!');
                    await stageQ3(ctx); // Move to the next stage
                } else {
                    await ctx.answerCbQuery('دا ما دورك يا  🤨', { show_alert: true });
                }
            } catch (error) {
                console.error('Error handling q2 action:', error);
                ctx.reply('An error occurred. Please try again.');
            }
        });

        bot.action('q3', async (ctx) => {
            try {
                const pusher = ctx.from.id;
                if (pusher == Number(players[2]) || pusher == Number(players[3])) {
                    await ctx.answerCbQuery('تم استلام ردك بنجاح!');
                    await stageQ4(ctx); // Move to the next stage
                } else {
                    await ctx.answerCbQuery('دا ما دورك يا  🤨', { show_alert: true });
                }
            } catch (error) {
                console.error('Error handling q3 action:', error);
                ctx.reply('An error occurred. Please try again.');
            }
        });

        bot.action('q4', async (ctx) => {
            try {
                const pusher = ctx.from.id;
                if (pusher == Number(players[3]) || pusher == Number(players[4])) {
                    await ctx.answerCbQuery('تم استلام ردك بنجاح!');
                    await stageV1(ctx); // Move to the next stage
                } else {
                    await ctx.answerCbQuery('دا ما دورك يا  🤨', { show_alert: true });
                }
            } catch (error) {
                console.error('Error handling q4 action:', error);
                ctx.reply('An error occurred. Please try again.');
            }
        });

        bot.action('v1', async (ctx) => {
            try {
                const pusher = ctx.from.id;
                if (pusher == Number(players[4]) || pusher == Number(players[0])) {
                    await ctx.answerCbQuery('تم استلام ردك بنجاح!');
                    ctx.reply('انـتـهـت فـقـرة الأسـئـلـة ، استعدوا للتصويت! 📊');

                    // Voting FOR INSIDE OF SHABAKA
                    setTimeout(() => {
                        bot.telegram.sendMessage(chatId, '🗳️ فــقــرة الـتـصـويـت! 🗳️\n\nصوت على الزول الشاكي فيه برا الشبكة في الخاص 🔰');
                    }, 5000);

                    const votingNames = [...names];

                    for (const p of players) {
                        let vote = [
                            [{ text: names[0], callback_data: 'i1' }],
                            [{ text: names[1], callback_data: 'i2' }],
                            [{ text: names[2], callback_data: 'i3' }],
                            [{ text: names[3], callback_data: 'i4' }],
                            [{ text: names[4], callback_data: 'i5' }]
                        ];
                        await bot.telegram.sendMessage(p, 'صـوت على الـزول الـشـاكـي فـيـه \"برا الشبكة\" 🚨', { reply_markup: { inline_keyboard: vote } });
                    }

                    //// VOTING FOR OUT OF SHABAKA
                    let out_button = [
                        [{ text: names[0], callback_data: 's1' }],
                        [{ text: names[1], callback_data: 's1' }],
                        [{ text: names[2], callback_data: 's1' }],
                        [{ text: names[3], callback_data: 's1' }],
                        [{ text: names[4], callback_data: 's1' }]
                    ];

                    var randomMess = await bot.telegram.sendMessage(outOfShabka, ' 😆انت برا الشبكة ، دي قائمة عشوائية ساي اختار أي شي', {
                        reply_markup: { inline_keyboard: out_button }
                    });

                    bot.action('s1', async (ctx) => {
                        try {
                            count++;
                            let r = Math.floor(Math.random() * 2);
                            if (r == 0) {
                                await bot.telegram.sendMessage(chatId, `ـ ${ctx.from.first_name} صوت على الزول الغلط 🤡`);
                                await bot.telegram.sendSticker(chatId, looseStickers[Math.floor(Math.random() * looseStickers.length)]);
                                setTimeout(() => {
                                    bot.telegram.sendMessage(chatId, `تم تصويت ${count} من أصل ${len} 🗳️`);
                                }, 1000);

                                await ctx.reply(' 😉 انت اعمل فيها انك صوت و انا بعمل فيها اني استلمت صوتك دسيس؟');
                                await ctx.deleteMessage(randomMess.message_id);
                            } else {
                                await bot.telegram.sendMessage(chatId, `ـ ${ctx.from.first_name} صوت على الزول الصاح ⭐`);
                                await bot.telegram.sendSticker(chatId, winStickers[Math.floor(Math.random() * winStickers.length)]);

                                setTimeout(() => {
                                    bot.telegram.sendMessage(chatId, `تم تصويت ${count} من أصل ${len} 🗳️`);
                                }, 1000);

                                await ctx.reply(' 😉 انت اعمل فيها انك صوت و انا بعمل فيها اني استلمت صوتك دسيس؟');
                                await ctx.deleteMessage();
                            }

                            let isDone = count == len;

                           // ctx.reply(isDone);

                            if (isDone) {
                                setTimeout(() => {
                                    bot.telegram.sendMessage(chatId, `🚨 انتهت فترة التصويت 🚨\n\nالبرا الشبكة كان: ${outName} 💀`);
                                }, 5000);

                                const readyKeyboard = [[{ text: 'جـــاهــز', callback_data: 'rdy' }]];

                                setTimeout(() => {
                                    bot.telegram.sendMessage(chatId, '🗳️ وقت تصويت الكلمة السرية! 🗳️\n\nالـبـرا الـشـبـكـة جـاهـز؟ 🔥', {
                                        reply_markup: { inline_keyboard: readyKeyboard }
                                    });
                                }, 9000);
                            }
                        } catch (error) {
                            console.error('Error handling s1 action:', error);
                            ctx.reply('An error occurred. Please try again.');
                        }
                    });
                } else {
                    await ctx.answerCbQuery('دا ما دورك يا  🤨', { show_alert: true });
                }
            } catch (error) {
                console.error('Error handling v1 action:', error);
                ctx.reply('An error occurred. Please try again.');
            }
        });

        // Function to handle voting logic
        async function handleVote(index, ctx) {
            try {
                count++;
                await ctx.reply(`لقد اخترت : ${names[index]}`);
                await sleep(2000);

                if (names[index] == outName) {
                    await ctx.reply('إجابة صحيحة ✅\nمكنة ماف كلام ⭐');
                    winners.push(ctx.from.first_name);
                    await bot.telegram.sendMessage(chatId, `ـ ${ctx.from.first_name} صوت على الزول الصاح ⭐`);
                    setTimeout(() => {
                        bot.telegram.sendSticker(chatId, winStickers[Math.floor(Math.random() * winStickers.length)]);
                    }, 1000);

                    setTimeout(() => {
                        bot.telegram.sendMessage(chatId, `تم تصويت ${count} من أصل ${len} 🗳️`);
                    }, 2000);
                    await ctx.deleteMessage();
                } else {
                    await sleep(2000);
                    await ctx.reply('اجابة خاطئة ❌\nالمرة الجاية ركز أكتر');
                    loosers.push(ctx.from.first_name);
                    await bot.telegram.sendMessage(chatId, `ـ ${ctx.from.first_name} صوت على الزول الغلط 🤡`);
                    setTimeout(() => {
                        bot.telegram.sendSticker(chatId, looseStickers[Math.floor(Math.random() * looseStickers.length)]);
                    }, 1000);

                    setTimeout(() => {
                        bot.telegram.sendMessage(chatId, `تم تصويت ${count} من أصل ${len} 🗳️`);
                    }, 2000);
                    await ctx.deleteMessage();
                }

                let isDone = count == len;

                //ctx.reply(isDone);

                if (isDone) {
                    setTimeout(() => {
                        bot.telegram.sendMessage(chatId, `🚨انـتـهـت فـتـرة الـتـصـويـت🚨\n\الـبـرا الـشـبـكـة كان: ${outName}`);
                    }, 5000);

                    const readyKeyboard = [[{ text: 'جـــاهــز', callback_data: 'rdy' }]];

                    setTimeout(() => {
                        bot.telegram.sendMessage(chatId, '🚨وقت تصويت الكلمة السرية🚨\nالبرا الشبكة جـاهـز؟', { reply_markup: { inline_keyboard: readyKeyboard } });
                    }, 9000);
                }
            } catch (error) {
                console.error('Error handling handleVote:', error);
                ctx.reply('An error occurred. Please try again.');
            }
        }

        // Handle vote actions
        bot.action('i1', (ctx) => handleVote(0, ctx));
        bot.action('i2', (ctx) => handleVote(1, ctx));
        bot.action('i3', (ctx) => handleVote(2, ctx));
        bot.action('i4', (ctx) => handleVote(3, ctx));
        bot.action('i5', (ctx) => handleVote(4, ctx));

        // Function to handle word guessing by "out of shabka" player
        async function handleVote2(index, ctx, randomWord) {
            try {
                if (ctx.from.id != outOfShabka) {
                    await ctx.answerCbQuery(`انت جوا الشبكة بتهبش مالك؟ 🤡`);
                } else {
                    await ctx.reply(`تم اختيار الكلمة : ${shuffWords2[index]}`);
                    await sleep(2000);

                    if (shuffWords2[index] == randomWord) {
                        setTimeout(() => {
                            ctx.reply(`إجـابـة صـحـيـحـة ✅\nالكلمة كانت:/t ${randomWord}`);
                        }, 2000);
                        await bot.telegram.sendSticker(chatId, winStickers[Math.floor(Math.random() * winStickers.length)]);
                        let uuid = ctx.from.id;
                        let na = ctx.from.first_name;
                        winners.push(na);

                        await ctx.deleteMessage();

                        let finish = [[{ text: `انـهـاء الـقـيـم`, callback_data: 'f1' }]];

                        setTimeout(() => {
                            bot.telegram.sendMessage(chatId, 'قيم جميل و ممتع ، اضغط على الزر أدناه لإنهاء القيم و عرض النتائج 🔰', {
                                reply_markup: { inline_keyboard: finish }
                            });
                        }, 7000);
                    } else {
                        setTimeout(() => {
                            ctx.reply(`إجابة خاطئة ❌\nالكلمة كانت: ${randomWord}\nانا ذكاء اصطناعي لكن انت غباء اصطناعي يا زولي 🤡`);
                        }, 2000);
                        await bot.telegram.sendSticker(chatId, looseStickers[Math.floor(Math.random() * looseStickers.length)]);
                        let uuid = ctx.from.id;
                        let na = ctx.from.first_name;
                        loosers.push(na);

                        await ctx.deleteMessage();

                        let finish = [[{ text: `انـهـاء الـقـيـم`, callback_data: 'f1' }]];

                        setTimeout(() => {
                            bot.telegram.sendMessage(chatId, 'قيم جميل و ممتع ، اضغط على الزر أدناه لإنهاء القيم و عرض النتائج 🔰', {
                                reply_markup: { inline_keyboard: finish }
                            });
                        }, 7000);
                    }
                }
            } catch (error) {
                console.error('Error handling handleVote2:', error);
                ctx.reply('An error occurred. Please try again.');
            }
        }

        let shuffWords = shuffleArray(words);
        let shuffWords2 = shuffWords.slice(0, 7);
        let rWordInsert = Math.floor(Math.random() * shuffWords2.length + 1);
        shuffWords2.splice(rWordInsert, 0, randomWord);

        bot.action('o1', (ctx) => handleVote2(0, ctx, randomWord));
        bot.action('o2', (ctx) => handleVote2(1, ctx, randomWord));
        bot.action('o3', (ctx) => handleVote2(2, ctx, randomWord));
        bot.action('o4', (ctx) => handleVote2(3, ctx, randomWord));
        bot.action('o5', (ctx) => handleVote2(4, ctx, randomWord));
        bot.action('o6', (ctx) => handleVote2(5, ctx, randomWord));
        bot.action('o7', (ctx) => handleVote2(6, ctx, randomWord));

        bot.action('rdy', async (ctx) => {
            try {
                if (ctx.from.id != outOfShabka) {
                    await ctx.answerCbQuery(`انت جوا الشبكة بتهبش مالك؟ 🤡`);
                } else {
                    await ctx.answerCbQuery(`ارح يا شرلوك هولمز فكنا `);

                    /// test for the out of shabka to guess
                    let outMenu = [
                        [{ text: shuffWords2[0], callback_data: 'o1' }],
                        [{ text: shuffWords2[1], callback_data: 'o2' }],
                        [{ text: shuffWords2[2], callback_data: 'o3' }],
                        [{ text: shuffWords2[3], callback_data: 'o4' }],
                        [{ text: shuffWords2[4], callback_data: 'o5' }],
                        [{ text: shuffWords2[5], callback_data: 'o6' }],
                        [{ text: shuffWords2[6], callback_data: 'o7' }]
                    ];

                    await bot.telegram.sendMessage(chatId, 'من تحليلك للنقاش الفات ، استخدم الحنكة و العقل الكبير و اختار الكلمة السرية: ', {
                        reply_markup: { inline_keyboard: outMenu }
                    });
                }
            } catch (error) {
                console.error('Error handling rdy action:', error);
                ctx.reply('An error occurred. Please try again.');
            }
        });

        bot.action('f1', (ctx) => {
            try {
                const winList = winners.join(`\n`);
                const looseList = loosers.join(`\n`);
                if (winList.length > 0) {
                    bot.telegram.sendMessage(chatId, `⭐ قـائـمـة الـمـكـنـات ⭐:\n\n${winList}`);
                } else {
                    bot.telegram.sendMessage(chatId, `⭐ قـائـمـة الـمـكـنـات ⭐:\n\nالبلد دي كلها طير ماف مكنات 😂`);
                }

                if (looseList.length > 0) {
                    bot.telegram.sendMessage(chatId, `🤡 قـائـمـة الـكـلاونـات 🤡:\n\n${looseList}`);
                } else {
                    bot.telegram.sendMessage(chatId, `🤡 قـائـمـة الـكـلاونـات 🤡:\n\nالبلد دي كلها مكنات ماف كلاونات 🔥`);
                }
            } catch (error) {
                console.error('Error handling f1 action:', error);
                ctx.reply('An error occurred. Please try again.');
            }
        });
    } catch (error) {
        console.error('Error in startQuizStages:', error);
        ctx.reply('An error occurred during the quiz stages. Please try again.');
    }
}

// Launch the bot
bot.launch();
console.log('Bra El Shabka bot is running!');
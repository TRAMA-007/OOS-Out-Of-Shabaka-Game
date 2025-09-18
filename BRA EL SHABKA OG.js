//bra el shabka game 

let users = [] ; 



const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const fs = require('fs');
const { nextTick } = require('process');
const { Telegraf, Markup, Context } = require('telegraf')
const bot = new Telegraf('8145605632:AAHSb-4ZXzX-XDYkWo09qmtLtvRRu3i3eo8')

let words = ['ود أبرق', 'قرينتية', 'أم سيسي', 'دباسة', 'أســد', 'نـمـر', 'فـهـد', 'فـيـل', 'أرنب', 'حصان', 'حـمـار' , 'جـقـر' , 'مرفعين' , 'تمساح' , 'أصـلـة' , 'قرد' , 'ورل' ]

let players = [412504520 , 677184899 , 7376123378 , 856159388 , 729616579] ; 
//let players = [] ;

 namesPlusIds = [{name: 'TRAMA' , id: '412504520'} , {name: 'MADARA' , id: '677184899'} , {name: 'RYDER' , id: '7376123378'} , {name: 'HJHJ' , id: '856159388'} , {name: 'S7LOOL' , id: '729616579'} ] ; 
//let namesPlusIds = [] ; 

let names = ['TRAMA' , 'MADARA' , 'RYDER' , 'HJHJ' , 'S7LOOL'] ; 
//let names = [] ;


let winners = [] ; 
let loosers = [] ; 
let count = 0 ;
let len = players.length ; 


let outOfShabka = null ;


let hints = ['الأسئلة الغبية تجعل اللاعبين يشكون فيك برا الشبكة !',
            'الأفضل ان تكون الأسئلة إجابتها ب نعم أو لا',
            'الفلسفة و التفكير الزائد في الأسئلة يضيع الزمن !',
            'البوت ما يزال في النسخة التجريبية',
            'أسئلة مباشرة = إجابات مباشرة',
            'الطاقة لا تفنى ولا تستحدث من العدم !']  ; 

var hint = hints[Math.floor(Math.random() * hints.length)] ;


const winStickers = ['CAACAgQAAyEFAASXbnPFAAIGxmghAAFKuA9kV7TeaNX2e2n3wHjsNQAC-hkAAsUrMVD41T516t4_0DYE',
              'CAACAgQAAyEFAASXbnPFAAIGyWghAAF7LCbRsNFhFWHSjCeSRLglZAACkR8AApV8MFCpLSBtAzy4ETYE',
              'CAACAgQAAyEFAASXbnPFAAIGzGghAAGK2DXmyL2tcQ2PHA1QqF4goQAC0RcAAshU0FEGYNDcMKUmTTYE',
              'CAACAgQAAyEFAASXbnPFAAIGz2ghAAGbwfjSlR5xm3X2hhOHwcL99wACaRQAAl68aVFdPHFpsg06pTYE',
              'CAACAgQAAyEFAASXbnPFAAIG0mghAAHV4kQYRvPCHcywz95qi7LRAwAC1RMAAqqlqFGIXudsrD03-DYE'] 

var wSticker = winStickers[Math.floor(Math.random() * winStickers.length)] ;

const looseStickers = ['CAACAgQAAyEFAASXbnPFAAIGwGghAAEKentHn2M2UrBcuZKq1Y6BYwACMxMAAoxj2FLfiCeopdgKaDYE',
                'CAACAgQAAyEFAASXbnPFAAIGqWgg_peU2jn3IC_q1LMjGmkX3YPFAAIXGwACcojoUagQNr__h8oKNgQ',
                'CAACAgQAAyEFAASXbnPFAAIG2WghA3v6Ip-mKrezo6-MC6Jg_EvzAAIXFQACoxCoUaidBQEamUZiNgQ',
                'CAACAgQAAyEFAASXbnPFAAIG22ghA43quK4VNEIWQIrMaMrylXNbAAI8EgACwk6hUd9KWD_-D7KcNgQ',
                'CAACAgQAAyEFAASXbnPFAAIG3WghA-rBtljroZdKL7K2oUlsSd0FAAKuFgACULx4UCU2mfRJSBo4NgQ']

var lSticker = looseStickers[Math.floor(Math.random() * looseStickers.length)] ; 

bot.command('start' , (ctx) => {
ctx.reply('بـرا الشبكة 🎯\n\nDone By TRAMA ✅') ; 
//let users = JSON.parse(fs.readFileSync(`./Yuki_Data_Users.json`)) ; 
  
  var user1 = ctx.chat.id
  let isOG = users.includes(user1)
  
let isGroup = String(user1).startsWith(`-`) ; 
if (!isOG) {
  users.push(user1) ; 
 // fs.writeFileSync(`./Yuki_Data_Users.json` , JSON.stringify(users , 2 , null)) ;
}


})



bot.on('message', (ctx , next) => {
  console.log(`Message: ${ctx.message.text || '[Media]'}\nFrom: ${ctx.from.first_name}`);

  if (ctx.message.sticker) {
    const stickerFileId = ctx.message.sticker.file_id;
   // console.log(`Sticker File ID: ${stickerFileId}`);
  //  ctx.reply(`Sticker File ID: ${stickerFileId}`);

   // ctx.replyWithSticker(`CAACAgQAAyEFAASXbnPFAAIGqWgg_peU2jn3IC_q1LMjGmkX3YPFAAIXGwACcojoUagQNr__h8oKNgQ`) rheen sticker id
   // ctx.replyWithSticker(`CAACAgQAAyEFAASXbnPFAAIGwGghAAEKentHn2M2UrBcuZKq1Y6BYwACMxMAAoxj2FLfiCeopdgKaDYE`)
  }

  next() ;
});




bot.command('pjoin', (ctx) => {
  // Check if user is registered (isOG)
  //let users = JSON.parse(fs.readFileSync(`./Yuki_Data_Users.json`)) ; 
  
  var user1 = ctx.from.id
  let isOG = users.includes(user1)
  
  if (!isOG) {
    return ctx.reply(`أنت غير مسجل في بيانات البوت!\nارسل /start في الخاص\n\n(الخاص للرخاص tho)` , {reply_to_message_id: ctx.message.message_id});
  }

  else {
  const name = ctx.from.first_name;
  const id = ctx.from.id;
  const gc = ctx.chat.id;

  // Check player limits (5 required)
  if (players.length >= 5) {
    return ctx.reply('الحد الأعلى للاعبين هو 5 يا مكتب.' , {reply_to_message_id: ctx.message.message_id});
  }

  // Check if player already joined
  if (players.includes(id)) {
    return ctx.reply('زهايمر تقيل لول ، قبيل عملت join و سجلناك يا مكتب 😆' , {reply_to_message_id: ctx.message.message_id} );
  }

  // Register player
  players.push(id);
  names.push(name);
  namesPlusIds.push({ name, id });

  ctx.reply('تم تسجيل دخولك للعبة بنجاح ✅' , {reply_to_message_id: ctx.message.message_id} );

  // Notify when 5 players join
  if (players.length === 5) {
    ctx.reply('اكتمل العدد (5 لاعبين)! يمكنكم البدء الآن.');
  }
      }
   
  }  );


/// start the game
bot.command('startgame' , async (ctx) => {

  if (players.length < 5) {
    return ctx.reply('الحد الأدنى للاعبين هو 5 يا مكتب.');
  }
  
  var user1 = ctx.chat.id
  let isGroup = String(user1).startsWith('-'); // check if the chat is a group
if (!isGroup) return ctx.reply(`انت مستهبل ولا شنو؟ دا ما قروب يا زول 😑` , {reply_to_message_id: ctx.message.message_id} )
  ctx.reply(`جــارٍ بدء اللعبة و توزيع الأدوار...⏳`)
  let gc = ctx.chat.id


  // select the word and the imposter
  let rWord = words[Math.floor(Math.random() * words.length)]
 outOfShabka = players[Math.floor(Math.random() * players.length)] ;
let outIndex = namesPlusIds.find(x => x.id == outOfShabka)
  let outName = outIndex.name

  // send messages to players

  players.splice(players.indexOf(outOfShabka) , 1) ;
  players.forEach(async (player) => {
    bot.telegram.sendMessage(player , `مـبـروووك ، انت جوا الشبكة ✅\nأهدافك:\n1- معرفة البرا الشبكة 📴\n2-اخفاء الكلمة السرية عن البرا الشبكة 🔐\n\nالـكـلـمـة الـسـريـة: ${rWord}`) ;
  })
  bot.telegram.sendMessage(outOfShabka, '.أخـبـار سـيـئـة ☠️، انت البرا الشبكة يا زولي \nأهدافك:\n1- ما تخلي الجوا الشبكة يعرفوك 🚨\n2- معرفة الكلمة السرية 🔐')


  //// QUIZZES Logic Code



  function mV2(text) {
    return text.replace(/[_*[\]()~`>#+\-=|{}.!]/g, '\\$&');
  }

  function getData(index) {
    return {
      nick: namesPlusIds[index].name,
      uid: namesPlusIds[index].id
    };
  }




  

  // Wait 10 seconds
  await sleep(10000);
  await bot.telegram.sendMessage(ctx.chat.id, '📝 وقـت الأسـئـلـة! 📝\n\nتلميح:  ' + hint);

  // Get player data
  const { nick: ft, uid: ftID } = getData(0); // Player 1
  const { nick: nd, uid: ndID } = getData(1); // Player 2
  const { nick: rd, uid: rdID } = getData(2); // Player 3
  const { nick: th, uid: thID } = getData(3); // Player 4
  const { nick: fv, uid: fvID } = getData(4); // Player 5

  /// STAGE Q1
  let txt1 = `يا [${mV2(ft)}](tg://user?id=${ftID})  اســأل  [${mV2(nd)}](tg://user?id=${ndID})
سؤال عن الكلمة السرية بدون ما تكشفها 🔰` ;


  let button = [
    [ {text: 'تــم' , callback_data: `q1`}]
  ]
  ctx.replyWithMarkdownV2(txt1 , {reply_markup: {inline_keyboard: button}}) ;







  /// STAGE Q2
bot.action( 'q1' , async (ctx) => {

  /// whos pushing the button?
  let pusher = ctx.from.id ;

  if (pusher === Number(players[0]) || pusher === Number(players[1] ) ) {
     await ctx.answerCbQuery('تم استلام ردك بنجاح!');

      let txt2 = `يا [${mV2(nd)}](tg://user?id=${ndID})  اســأل  [${mV2(rd)}](tg://user?id=${rdID})
    سؤال عن الكلمة السرية بدون ما تكشفها 🔰` ;

      let button = [
        [ {text: 'تــم' , callback_data: 'q2'}]
      ]
      ctx.replyWithMarkdownV2(txt2 , {reply_markup: {inline_keyboard: button}}) ;
  }
  else {
    await ctx.answerCbQuery('دا ما دورك يا  🤨', { show_alert: true });
    return;

}  
  } ) ;


  /// STAGE Q3
  bot.action( 'q2' , async (ctx) => {

    let pusher = ctx.from.id ;

    if (pusher == Number(players[1]) || pusher == Number(players[2] )) {


       await ctx.answerCbQuery('تم استلام ردك بنجاح!');

           let txt3 = `يا [${mV2(rd)}](tg://user?id=${rdID})  اســأل  [${mV2(th)}](tg://user?id=${thID})
      سؤال عن الكلمة السرية بدون ما تكشفها 🔰`;

          let button = [
            [ {text: 'تــم' , callback_data: 'q3'}]
          ]
          ctx.replyWithMarkdownV2(txt3 , {reply_markup: {inline_keyboard: button}}) ;
      
    }

    else {
      await ctx.answerCbQuery('دا ما دورك يا  🤨', { show_alert: true });
      return;
    }
      
    }  ) ;

  bot.action( 'q3' , async (ctx) => {

    let pusher = ctx.from.id ;

    if (pusher == Number(players[2]) || pusher == Number(players[3] )) {
      await ctx.answerCbQuery('تم استلام ردك بنجاح!');

          let txt4 = `يا [${mV2(th)}](tg://user?id=${thID})  اســأل  [${mV2(fv)}](tg://user?id=${fvID})
      سؤال عن الكلمة السرية بدون ما تكشفها 🔰` ;

          let button = [
            [ {text: 'تــم' , callback_data: 'q4'}]
          ]
          ctx.replyWithMarkdownV2(txt4 , {reply_markup: {inline_keyboard: button}}) ;
    }

    else {
      await ctx.answerCbQuery('دا ما دورك يا  🤨', { show_alert: true });
      return;
    }

    
    }  )

  bot.action( 'q4' , async (ctx) => {

    let pusher = ctx.from.id ;

    if (pusher == Number(players[3]) || pusher == Number(players[4] )) {
      await ctx.answerCbQuery('تم استلام ردك بنجاح!');

           let txt5 = `يا [${mV2(fv)}](tg://user?id=${fvID})  اســأل  [${mV2(ft)}](tg://user?id=${ftID})
      سؤال عن الكلمة السرية بدون ما تكشفها 🔰` ;

          let button = [
            [ {text: 'تــم' , callback_data: 'v1'}]
          ]
          ctx.replyWithMarkdownV2(txt5 , {reply_markup: {inline_keyboard: button}}) ;
      
    }

    else {
      
      await ctx.answerCbQuery('دا ما دورك يا  🤨', { show_alert: true });
      return;
      
         }
    
    }   )


bot.action('v1' , async (ctx) => {

  let pusher = ctx.from.id ;

  if (pusher == Number(players[4]) || pusher == Number(players[1] )) {

    await ctx.answerCbQuery('تم استلام ردك بنجاح!');

      ctx.reply(`انـتـهـت فـقـرة الأسـئـلـة ، استعدوا للتصويت! 📊`)

    /// Voting FOR INSIDE OF SHABAKA

      setTimeout( () => {

        bot.telegram.sendMessage(gc , '🗳️ فــقــرة الـتـصـويـت! 🗳️\n\nصوت على الزول الشاكي فيه برا الشبكة في الخاص 🔰')
      }, 5000)



      const votingNames = [...names]; 

      players.forEach ( (p) => {

      //  let me  = namesPlusIds.find( x => x.id == p) ; 
    //let meName = me.name ;
       // let oth = votingNames.filter(x => x !== meName)


        let vote = [
            [{text: names[0], callback_data: 'i1'}],
            [{text: names[1], callback_data: 'i2'}],
            [{text: names[2], callback_data: 'i3'}],
            [{text: names[3], callback_data: 'i4'}],
            [{text: names[4], callback_data: 'i5'}]

        ]
      bot.telegram.sendMessage(p , 'صـوت على الـزول الـشـاكـي فـيـه \"برا الشبكة\" 🚨' , {reply_markup: {inline_keyboard: vote}})
      })




      //// VOTING FOR OUT OF SHABAKA
    let out_button = [

      [{text: names[0], callback_data: 's1'}],
      [{text: names[1], callback_data: 's1'}],
      [{text: names[2], callback_data: 's1'}],
      [{text: names[3], callback_data: 's1'}],
      [{text: names[4], callback_data: 's1'}]

    ]

      var randomMess = bot.telegram.sendMessage(outOfShabka , ' 😆انت برا الشبكة ، دي قائمة عشوائية ساي اختار أي شي' , {reply_markup: {inline_keyboard: out_button}})




    bot.action('s1' , async (ctx) => {
      count = count ++ ; 
      let r = Math.floor(Math.random() * 2) ;
      if (r == 0) {
         bot.telegram.sendMessage(gc, `ـ ${ctx.from.first_name} صوت على الزول الغلط 🤡`);
        bot.telegram.sendSticker(gc , lSticker) ;
         setTimeout (() => {
          bot.telegram.sendMessage(gc, `تم تصويت ${count} من أصل ${len} 🗳️`);
         }, 1000)


        ctx.reply(' 😉 انت اعمل فيها انك صوت و انا بعمل فيها اني استلمت صوتك دسيس؟') ;
         ctx.deleteMessage(randomMess.message_id)
      }

      else {
         bot.telegram.sendMessage(gc, `ـ ${ctx.from.first_name} صوت على الزول الصاح ⭐`);
        bot.telegram.sendSticker(gc , wSticker)

         setTimeout (() => {
          bot.telegram.sendMessage(gc, `تم تصويت ${count} من أصل ${len} 🗳️`);
         }, 1000)

      ctx.reply(' 😉 انت اعمل فيها انك صوت و انا بعمل فيها اني استلمت صوتك دسيس؟') ;
         ctx.deleteMessage()
      }


      let isDone = count == len ; 

      ctx.reply(isDone) ; 

      if (isDone){


        setTimeout( () => {
           bot.telegram.sendMessage(gc , `🚨 انتهت فترة التصويت 🚨\n\nالبرا الشبكة كان: ${outName} 💀`) 
        } , 5000)



        const readyKeyboard = 
           [
              [{ text: 'جـــاهــز', callback_data: 'rdy' }]
            ]



        setTimeout( () => {
           bot.telegram.sendMessage(gc ,    '🗳️ وقت تصويت الكلمة السرية! 🗳️\n\nالـبـرا الـشـبـكـة جـاهـز؟ 🔥' , {reply_markup: {inline_keyboard: readyKeyboard}})
         } , 9000)


      } ;

    }) ; 









    
  } // end of if state

  else {
    
    await ctx.answerCbQuery('دا ما دورك يا  🤨', { show_alert: true });
    return;
 
  } 
  // end of else atatement

  
  }) ; ///end of v1 statement 


 

  

  // Function to handle voting logic
 async function handleVote(index, ctx) {
    count ++ ;
    ctx.reply(`لقد اخترت : ${names[index]}`);
   await sleep(2000)

   
    if (names[index] == outName) {
      ctx.reply('إجابة صحيحة ✅\nمكنة ماف كلام ⭐');
      winners.push(ctx.from.first_name);
      bot.telegram.sendMessage(gc, `ـ ${ctx.from.first_name} صوت على الزول الصاح ⭐`);
      setTimeout( () => {
        bot.telegram.sendSticker(gc , wSticker)
      }, 1000)

      setTimeout (() => {
        bot.telegram.sendMessage(gc, `تم تصويت ${count} من أصل ${len} 🗳️`);
       }, 2000)
      ctx.deleteMessage()
      
    }

    else {
      await sleep(2000) ;
      ctx.reply('اجابة خاطئة ❌\nالمرة الجاية ركز أكتر');
      loosers.push(ctx.from.first_name);
      bot.telegram.sendMessage(gc, `ـ ${ctx.from.first_name} صوت على الزول الغلط 🤡`);
      setTimeout( () => {
        bot.telegram.sendSticker(gc , lSticker)
      }, 1000)
    

      setTimeout (() => {
        bot.telegram.sendMessage(gc, `تم تصويت ${count} من أصل ${len} 🗳️`);
       }, 2000)
      ctx.deleteMessage()

      
    }

 
   let isDone = count == len ; 

   ctx.reply(isDone) ; 

   
   if (isDone){


setTimeout( () => {
   bot.telegram.sendMessage(gc , `🚨انـتـهـت فـتـرة الـتـصـويـت🚨\n\الـبـرا الـشـبـكـة كان: ${outName}`)

} , 5000)
     
     
     const readyKeyboard = 
        [
           [{ text: 'جـــاهــز', callback_data: 'rdy' }]
         ]



     setTimeout( () => {
       bot.telegram.sendMessage(gc , '🚨وقت تصويت الكلمة السرية🚨\nالبرا الشبكة جـاهـز؟' , {reply_markup: {inline_keyboard: readyKeyboard}})
     } , 9000)

     
   } ; /// end of isDone statement
  }   // end of handleVote function 



  
  function shuffleArray(array) {
      for (let i = array.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [array[i], array[j]] = [array[j], array[i]];
      }
      return array;
  }


  
  let shuffWords = shuffleArray(words) ;
  let shuffWords2 = shuffWords.slice(0 , 7) ; 
  let rWordInsert = Math.floor(Math.random() * shuffWords2.length + 1) ;
   shuffWords2.splice(rWordInsert , 0 , rWord) ;

  

  async function handleVote2(index , ctx) {

  if (ctx.from.id != outOfShabka){
  ctx.answerCbQuery(`انت جوا الشبكة بتهبش مالك؟ 🤡`)
  }
    else {

    ctx.reply(`تم اختيار الكلمة : ${shuffWords2[index]}`)
    await sleep (2000)

    if (shuffWords2[index] == rWord){
      setTimeout(() => {
        ctx.reply(`إجـابـة صـحـيـحـة ✅\nالكلمة كانت:/t ${rWord}`);
      } , 2000)
      await bot.telegram.sendSticker(gc , wSticker)
      let uuid = ctx.from.id
      let na = ctx.from.first_name
     // winners.push({name: na , uidx : uuid})      
winners.push(na) ;
      
      ctx.deleteMessage()


      let finish = [
        [{text: `انـهـاء الـقـيـم` , callback_data: 'f1'}]
      ]




      setTimeout(() => {
        bot.telegram.sendMessage(gc , 'قيم جميل و ممتع ، اضغط على الزر أدناه لإنهاء القيم و عرض النتائج 🔰' , {reply_markup: {inline_keyboard: finish}})
      } , 7000)

      

    }

    else {


      setTimeout(() => {
        ctx.reply(`إجابة خاطئة ❌\nالكلمة كانت: ${rWord}\nانا ذكاء اصطناعي لكن انت غباء اصطناعي يا زولي 🤡`)
      } , 2000) ; 
      await bot.telegram.sendSticker(gc , lSticker)
      let uuid = ctx.from.id
      let na = ctx.from.first_name
     // loosers.push({name: na , uidx : uuid})   
loosers.push(na)
      
      ctx.deleteMessage()

      let finish = [
        [{text: `انـهـاء الـقـيـم` , callback_data: 'f1'}]
      ]



      setTimeout(() => {
        bot.telegram.sendMessage(gc , 'قيم جميل و ممتع ، اضغط على الزر أدناه لإنهاء القيم و عرض النتائج 🔰' , {reply_markup: {inline_keyboard: finish}})
      } , 7000)
     
      
    }

    


  } // end of big else statement 

      }

    
  bot.action('f1' , (ctx) => {
  const winList = winners.join(`\n`)  ; 
    const looseList = loosers.join(`\n`)  ;
if (winList.length > 0 ) {
    bot.telegram.sendMessage(gc , `⭐ قـائـمـة الـمـكـنـات ⭐:\n\n${winList}`)
}
    else {
       bot.telegram.sendMessage(gc , `⭐ قـائـمـة الـمـكـنـات ⭐:\n\nالبلد دي كلها طير ماف مكنات 😂`)
    }

    if (looseList.length > 0) {
    bot.telegram.sendMessage(gc , `🤡 قـائـمـة الـكـلاونـات 🤡:\n\n${looseList}`)
    }

    else {
       bot.telegram.sendMessage(gc , `🤡 قـائـمـة الـكـلاونـات 🤡:\n\nالبلد دي كلها مكنات ماف كلاونات 🔥`)
    }
      
  })


  
  // Handle vote actions
  bot.action('i1', (ctx) => handleVote(0, ctx));
  bot.action('i2', (ctx) => handleVote(1, ctx));
  bot.action('i3', (ctx) => handleVote(2, ctx));
  bot.action('i4', (ctx) => handleVote(3, ctx));
  bot.action('i5', (ctx) => handleVote(4, ctx));

  bot.action('o1', (ctx) => handleVote2(0, ctx));
  bot.action('o2', (ctx) => handleVote2(1, ctx));
  bot.action('o3', (ctx) => handleVote2(2, ctx));
  bot.action('o4', (ctx) => handleVote2(3, ctx));
  bot.action('o5', (ctx) => handleVote2(4, ctx));
  bot.action('o6', (ctx) => handleVote2(5, ctx));
  bot.action('o7', (ctx) => handleVote2(6, ctx));



  
  bot.action('rdy' , async (ctx) => {

    if (ctx.from.id != outOfShabka) {
       ctx.answerCbQuery(`انت جوا الشبكة بتهبش مالك؟ 🤡`)
    }

    else {
  
       ctx.answerCbQuery(`ارح يا شرلوك هولمز فكنا `)


  /// test for the out of shabka to guess
  let outMenu = [

    [{text : shuffWords2[0] , callback_data: 'o1'}],
    [{text : shuffWords2[1] , callback_data: 'o2'}],
    [{text : shuffWords2[2] , callback_data: 'o3'}],
    [{text : shuffWords2[3] , callback_data: 'o4'}],
    [{text : shuffWords2[4] , callback_data: 'o5'}],
    [{text : shuffWords2[5] , callback_data: 'o6'}],
    [{text : shuffWords2[6] , callback_data: 'o7'}]

  ]


     bot.telegram.sendMessage(gc , 'من تحليلك للنقاش الفات ، استخدم الحنكة و العقل الكبير و اختار الكلمة السرية: ' , {reply_markup: {inline_keyboard: outMenu}})

  }


    }) ; /// end of rdy statment
  
  }) ;//// end of go statement

//} ) ;  




//// shows the list of players 
bot.command('players' , (ctx) => {
  const play_list = namesPlusIds.map((x) => {
    namex = x.name ;
    idx = x.id ; 
    return (`[${mV2(namex)}](tg://user?id=${idx})`)
  }).join(`\n\n`)
  function mV2(text) {
    return text.replace(/[_*[\]()~`>#+\-=|{}.!]/g, '\\$&');
  }

   let ptxt = `${play_list}`


    ctx.replyWithMarkdownV2(ptxt);
  }) 


bot.launch() ;
console.log('bot is running') ;



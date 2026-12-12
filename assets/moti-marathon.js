import {r as React} from "./gems-4OlbFnM0.js";

const h = React.createElement;
const totalDays = 7;
const dayMs = 86400000;
const storagePrefix = "liberty:moti-speak:v1:";
const changedEvent = "liberty:moti-speak-change";
const memory = new Map();

const words = {
  ru: {
    title: "Марафон Moti", intro: "Вы ведёте городскую ярмарку. За семь эпизодов попробуйте семь приёмов публичной речи.",
    demo: "Бесплатная демоигра. Покупки и приглашения не нужны.", calendar: "Дни марафона",
    day: "День", completed: "Пройдено", of: "из", ready: "доступен", passed: "пройден", locked: "откроется",
    choose: "Как вы поступите?", reaction: "Реакция публики", tip: "Приём ведущего", retry: "Попробовать ещё",
    next: "Следующий эпизод", tomorrow: "Следующий эпизод откроется", availableFrom: "Этот эпизод откроется",
    previous: "Сначала пройдите день", go: "Перейти к дню", answer: "Ваш выбор",
    doneTitle: "Вы провели ярмарку!", doneBody: "Семь сцен пройдены. Вы можете вернуться к любой из них и перечитать разбор.",
    restartScene: "Переиграть сцену", stored: "Прогресс этого профиля хранится в этом браузере.",
    volatile: "Браузер заблокировал сохранение. Прогресс доступен до закрытия страницы."
  },
  en: {
    title: "Moti Speaking Marathon", intro: "You’re hosting the town fair. Try seven public speaking techniques in seven episodes.",
    demo: "Free demo game. No purchases or invitations needed.", calendar: "Marathon days",
    day: "Day", completed: "Completed", of: "of", ready: "available", passed: "complete", locked: "opens",
    choose: "What do you do?", reaction: "Audience reaction", tip: "Host’s technique", retry: "Try again",
    next: "Next episode", tomorrow: "The next episode opens on", availableFrom: "This episode opens on",
    previous: "First finish day", go: "Go to day", answer: "Your choice",
    doneTitle: "You hosted the fair!", doneBody: "All seven scenes are complete. Revisit any scene to read its feedback.",
    restartScene: "Replay this scene", stored: "This profile’s progress is saved in this browser.",
    volatile: "This browser has blocked saving. Your progress lasts until you close the page."
  },
  hinglish: {
    title: "Moti Speaking Marathon", intro: "Aap shehar ke mele ke host hain. Saat episodes mein public speaking ke saat tareeqe aazmaaiye.",
    demo: "Yeh muft demo game hai. Kharidna ya doston ko bulaana zaroori nahin.", calendar: "Marathon ke din",
    day: "Din", completed: "Poore hue", of: "mein se", ready: "taiyaar", passed: "poora hua", locked: "khulega",
    choose: "Aap kya karenge?", reaction: "Logon ka jawaab", tip: "Host ka tareeqa", retry: "Phir koshish karein",
    next: "Agla episode", tomorrow: "Agla episode khulega", availableFrom: "Yeh episode khulega",
    previous: "Pehle yeh din poora karein:", go: "Is din par jaayein:", answer: "Aapka chunaav",
    doneTitle: "Aapne mela host kar liya!", doneBody: "Saaton scenes poore hue. Kisi bhi din par lautkar uska feedback phir dekh sakte hain.",
    restartScene: "Yeh scene phir khelein", stored: "Is profile ki progress isi browser mein save hoti hai.",
    volatile: "Browser ne save karna band kiya hai. Page band hone tak hi progress rahegi."
  }
};

// Each option has a distinct audience response. The successful choice and its
// position in the list are identical in every language.
const solutions = [1, 2, 0, 2, 1, 0, 2];
const scenes = {
  ru: [
    {title: "Первое слово", setup: "Вы у микрофона на городской ярмарке. У сцены шумят. Рядом гончар Мира держит чашку с неровным краем. У вас одна фраза, чтобы публика подняла глаза.",
      options: [
        ["«Уважаемые гости! Согласно утверждённой программе начнём с вступительного слова».", "У сцены продолжают разговаривать. Вы объявили начало, но не дали повода прислушаться."],
        ["«Видите вмятину на этой чашке? Мира, расскажите, почему вы её оставили».", "Люди наклоняются посмотреть. Мира показывает след большого пальца: так чашку впервые взял её сын."],
        ["«Все готовы? Я вас не слышу! Давайте ещё громче!»", "Первый ряд отвечает, но гости у прилавков снова отворачиваются: они ещё не знают, ради чего собрались."]
      ], tip: "Начните с детали, которую слушатели могут увидеть, и задайте вопрос, ответ на который им захочется услышать."},
    {title: "Трудный вопрос", setup: "После истории Миры из зала спрашивают: «Почему этот ряд дороже прошлогоднего?» Вы не знаете, кто назначил цены. К микрофону уже повернулись и продавцы, и покупатели.",
      options: [
        ["«Наверное, подняли аренду. Сейчас у всех так».", "Продавец качает головой. Теперь вам придётся разбираться ещё и с догадкой, прозвучавшей как факт."],
        ["«Хороший вопрос. А теперь — музыка!»", "Спрашивающий остаётся с поднятой рукой. Смена темы привлекла внимание к тому, что ответа нет."],
        ["«Вы спрашиваете о цене именно в этом ряду? Я не знаю причины. Уточню у координатора и вернусь с ответом после музыки».", "Гость уточняет номер ряда и опускает руку. Теперь он знает, какую информацию и когда ждать."]
      ], tip: "Уточните вопрос, признайте пробел и назовите конкретный следующий шаг. Выполните обещание."},
    {title: "История за полминуты", setup: "Музыканты готовятся. До их выхода полминуты. Петля самодельного барабана порвалась утром, и соседка Нила починила её шнурком. Представьте музыкантов.",
      options: [
        ["«Утром этот барабан молчал: порвалась петля. Видите жёлтый шнурок Нилы? Благодаря ей сейчас услышим первый удар».", "Кто-то замечает шнурок и показывает соседу. Музыкант поднимает барабан, и первый удар завершает вашу историю."],
        ["«Наши музыканты талантливые, замечательные и совершенно особенные».", "Раздаются вежливые хлопки. Ни музыкантов, ни сегодняшний повод слушатели пока не запомнили."],
        ["Перечислить все выступления группы за три года.", "Ударник уже готов начать, а вы дошли только до прошлой зимы. Слушатели переключаются на сцену."]
      ], tip: "Короткой истории достаточно одной помехи, одного поступка и одного видимого результата."},
    {title: "Микрофон замолчал", setup: "Сразу после песни микрофон гаснет. Первый ряд ещё слышит вас, дальний — нет. Рядом стоит звукорежиссёр. Через минуту нужно объявить мастерскую.",
      options: [
        ["Сразу прокричать все детали мастерской.", "Первые гости услышали время, а дальние — только обрывки. В задних рядах начинают переспрашивать."],
        ["Продолжать как обычно, пока кто-нибудь не починит звук.", "Половина площади видит, что вы говорите, и не знает, сколько объявления уже пропустила."],
        ["Поднять ладонь, показать на микрофон, дождаться отмашки звукорежиссёра и повторить короткое объявление целиком.", "Дальний ряд отвечает поднятыми руками: звук вернулся. Время и место мастерской слышат все."]
      ], tip: "Сначала восстановите контакт. После сбоя повторите всё важное коротко, с начала."},
    {title: "Первый вопрос из тишины", setup: "На мастерской Мира показывает, как держать глину. На ваше «Есть вопросы?» никто не откликается. Двое гостей негромко обсуждают чашку между собой.",
      options: [
        ["Указать на самого тихого гостя и попросить ответить первым.", "Гость отступает на шаг. Остальные смотрят в пол: следующий выбор может пасть на них."],
        ["«Обсудите с соседом, что труднее — сделать ручку или ровный край. Через полминуты кто захочет, задаст Мире вопрос».", "В парах начинается разговор. Одна из гостей поднимает руку и просит показать, как крепят ручку."],
        ["Сразу задать ещё пять вопросов подряд.", "Кажется, что ведущий сам собирается на них ответить. Никто не понимает, в какой момент вступать."]
      ], tip: "Дайте конкретный выбор и время подумать. Возможность высказаться работает лучше, когда можно и пропустить ход."},
    {title: "Два голоса у сцены", setup: "Один гость снова спрашивает про цену. Другой перебивает: «Когда мастерская?» Координатор уже подтвердил, что цену называет сам мастер, а на объявлении указано 16:00.",
      options: [
        ["«Я обещал вернуться к ценам: их назначает каждый мастер. Мастерская в 16:00 у синей палатки. Кто хочет уточнить цену — Мира здесь».", "Первый гость идёт к Мире, второй показывает спутнице синюю палатку. Оба услышали ответ."],
        ["Ответить тому, кто говорит громче, и попросить остальных успокоиться.", "У микрофона становится тише, но обещанный ответ о цене снова теряется."],
        ["«По одному, пожалуйста», — и сразу позвать следующего артиста.", "Гости перестают перебивать, но остаются на месте: ни цены, ни времени мастерской они не услышали."]
      ], tip: "Разведите вопросы по порядку и дайте каждому короткий ответ. Вернитесь к своему прежнему обещанию."},
    {title: "Последняя фраза", setup: "Ярмарка заканчивается. Мира держит ту самую чашку, а у сцены стоят музыканты. Гостям надо узнать, где найти расписание мастерских после закрытия.",
      options: [
        ["Долго перечислять фамилии всех организаторов, пока гости расходятся.", "Первые имена встречают аплодисментами, но к расписанию почти никто уже не прислушивается."],
        ["«У нас была лучшая ярмарка в мире! До встречи!»", "Вам хлопают, но несколько человек остаются у сцены искать информацию о мастерских."],
        ["«Мы начали с одной маленькой вмятины на чашке Миры. Сегодня за такими деталями вы увидели людей. Спасибо! Расписание мастерских — на стенде у выхода».", "Мира поднимает чашку. Гости узнают деталь из начала и по дороге к выходу подходят к стенду."]
      ], tip: "Замкните историю знакомой деталью и оставьте слушателям одно понятное действие."}
  ],
  en: [
    {title: "The opening line", setup: "You’re at the microphone at the town fair. People near the stage are chatting. Meera the potter is holding a cup with an uneven rim. You have one line to make people look up.",
      options: [
        ["“Distinguished guests, we will now begin with the opening remarks on our programme.”", "The chatter continues. You’ve announced a start, but given the crowd little reason to listen."],
        ["“See this dent in the cup? Meera, why did you leave it there?”", "People lean in. Meera shows them the thumbprint her son left when he first picked up the cup."],
        ["“Are you ready? I can’t hear you! Louder!”", "The front row answers, then people at the stalls look away. They still don’t know what they’re here for."]
      ], tip: "Start with a detail your audience can see and a question they want answered."},
    {title: "A tough question", setup: "After Meera’s story, someone asks, “Why does this row cost more than last year?” You don’t know who set the prices. Sellers and shoppers are both listening.",
      options: [
        ["“The rent probably went up. It’s the same everywhere.”", "A seller shakes her head. Your guess has just sounded like a fact."],
        ["“Great question! And now for some music!”", "The guest keeps a hand raised. Changing the subject has drawn attention to the missing answer."],
        ["“Do you mean prices in this row? I don’t know the reason. I’ll ask the coordinator and come back to you after the music.”", "The guest gives you the row number and lowers their hand. They know what to expect and when."]
      ], tip: "Check what was asked, say what you don’t know and commit to a specific follow-up. Keep that promise."},
    {title: "A thirty-second story", setup: "The band needs thirty seconds before it can play. A drum strap broke this morning, and their neighbour Neela fixed it with a shoelace. Introduce the band.",
      options: [
        ["“This drum was silent this morning: its strap snapped. See Neela’s yellow shoelace? Thanks to her, we’re about to hear the first beat.”", "Someone spots the lace and points it out. The drummer lifts the drum and finishes your story with a beat."],
        ["“Our musicians are talented, wonderful and truly special.”", "There’s polite applause, but nothing specific about this band or this moment has stuck."],
        ["List every gig the band has played in three years.", "The drummer is ready to play and you’re still on last winter’s shows. The crowd’s attention drifts."]
      ], tip: "A short story needs just one obstacle, one action and one visible result."},
    {title: "The microphone cuts out", setup: "The sound cuts out after the song. The front row can still hear you, but the back can’t. The sound technician is nearby. You need to announce a workshop in a minute.",
      options: [
        ["Shout all the workshop details straight away.", "The front row catches the time, but the back hears fragments. People start asking one another what you said."],
        ["Carry on as usual and hope someone fixes the sound.", "Half the square can see you speaking but has no idea how much of the announcement it’s missed."],
        ["Raise a hand, point to the mic, wait for the technician’s signal and repeat the whole short announcement.", "People at the back wave when they hear you again. Everyone hears the time and the place."]
      ], tip: "Restore contact first. After the interruption, repeat the whole essential message in a few words."},
    {title: "The first question", setup: "Meera shows the workshop how to hold the clay. Nobody answers your “Any questions?” Two guests are quietly discussing the cup between themselves.",
      options: [
        ["Point to the quietest guest and ask them to go first.", "They step back. Other guests look down, wondering who you’ll pick next."],
        ["“Tell your neighbour which seems harder: making the handle or shaping the rim. In half a minute, anyone who wants to can ask Meera about it.”", "Pairs start talking. One guest raises a hand to ask how the handle stays on."],
        ["Ask five more questions in a row.", "It sounds as if you’re about to answer them all yourself. Nobody knows when to join in."]
      ], tip: "Offer a specific choice and time to think. Let people decide whether to speak."},
    {title: "Two voices at once", setup: "One guest asks about prices again. Another interrupts: “When is the workshop?” The coordinator has confirmed that makers set their own prices. The sign says 4 pm.",
      options: [
        ["“I promised an answer about prices: each maker sets theirs. The workshop starts at four, by the blue tent. Meera is here for questions about her prices.”", "One guest goes to Meera. The other points out the blue tent to a friend. Both got an answer."],
        ["Answer whoever is loudest and tell everyone else to calm down.", "It gets quieter, but your promised answer about prices is lost again."],
        ["Say “One at a time, please,” then call the next act.", "The interruptions stop, but both guests wait by the stage. Neither question has been answered."]
      ], tip: "Give each question its turn and a short answer. Follow through on what you promised earlier."},
    {title: "Your last line", setup: "The fair is closing. Meera is holding that same cup, and the band stands beside the stage. Guests need to know where to find the workshop schedule after closing.",
      options: [
        ["Read a long list of organisers’ names as people leave.", "The first names get applause. By the time you mention the schedule, few people are listening."],
        ["“This was the best fair in the world! Goodbye!”", "There’s applause, but a few people stay by the stage, looking for workshop information."],
        ["“We began with one little dent in Meera’s cup. Today those details introduced us to their makers. Thank you! The workshop schedule is on the board by the exit.”", "Meera raises the cup. People recognise your opening detail and stop at the board on their way out."]
      ], tip: "Bring back a familiar detail and leave the audience with one clear next step."}
  ],
  hinglish: [
    {title: "Pehli line", setup: "Shehar ke mele mein mic aapke haath mein hai. Stage ke paas log aapas mein baat kar rahe hain. Meera ne mitti ka cup pakda hai; uski kinaari par ek chhota nishaan hai. Sabka dhyaan kheenchne ke liye aapke paas ek line hai.",
      options: [
        ["“Adarniya mehmaanon, aaj ke programme ki shuruaat udghaatan bhaashan se karte hain.”", "Stage ke paas baatein jaari hain. Aapne shuruaat ka ailaan kiya, par logon ko sunne ki koi khaas wajah nahin mili."],
        ["“Cup par yeh nishaan dikh raha hai? Meera, aapne ise rehne kyun diya?”", "Log paas jhukte hain. Meera apne bete ke angoothe ka nishaan dikhaati hain: usne pehli baar yahin se cup pakda tha."],
        ["“Sab taiyaar hain? Aawaaz nahin aayi! Aur zor se!”", "Pehli line se jawaab aata hai. Stalls ke paas log phir mud jaate hain. Unhe abhi pata nahin ki kya dekhna hai."]
      ], tip: "Aisi cheez se shuru karein jo sab dekh sakein. Phir aisa sawaal poochhein jiska jawaab log sunna chaahein."},
    {title: "Mushkil sawaal", setup: "Meera ki kahaani ke baad ek mehmaan poochhta hai, “Is line ke stalls par daam pichhle saal se zyaada kyun hain?” Aapko wajah pata nahin. Dukandaar aur khareedaar dono sun rahe hain.",
      options: [
        ["“Shaayad kiraaya badh gaya hoga. Har jagah yahi hai.”", "Ek dukandaar sir hilaakar mana karti hai. Aapka andaaza logon ko pakki baat laga."],
        ["“Achha sawaal! Ab suniye sangeet!”", "Mehmaan ka haath ab bhi utha hua hai. Baat badalne se sabka dhyaan adhure jawaab par chala gaya."],
        ["“Aap isi line ke daamon ki baat kar rahe hain? Mujhe wajah pata nahin. Coordinator se pata karte hain. Gaane ke baad iska jawaab yahin milega.”", "Mehmaan line ka number bataata hai aur haath neeche karta hai. Ab use pata hai ki jawaab kab milega."]
      ], tip: "Pehle sawaal samajh lein. Jo pata nahin, saaf kahein. Agla kadam aur waqt bataakar apna vaada nibhaayein."},
    {title: "Aadhe minute ki kahaani", setup: "Band ko taiyaar hone mein tees second lagenge. Subah dhol ki patti toot gayi thi. Pados ki Neela ne joote ki dori se use theek kiya. Ab band ka parichay dijiye.",
      options: [
        ["“Subah yeh dhol khaamosh tha; iski patti toot gayi thi. Neela ki peeli dori dikh rahi hai? Unki wajah se ab pehli thaap sunenge.”", "Ek mehmaan dori dekhkar apne saathi ko dikhaata hai. Dhol ki pehli thaap aapki kahaani poori kar deti hai."],
        ["“Hamaare kalaakaar bade honhaar, laajawaab aur khaas hain.”", "Taaliyaan bajti hain, lekin aaj ke band ke baare mein koi baat yaad nahin rehti."],
        ["Pichhle teen saal mein band ke sabhi shows ke naam padhein.", "Dhol bajaane waala taiyaar hai aur aap abhi pichhli sardi tak pahunche hain. Log stage ki taraf mudne lagte hain."]
      ], tip: "Chhoti kahaani mein ek dikkat, ek kaam aur uska dikhta hua nateeja kaafi hain."},
    {title: "Mic band ho gaya", setup: "Gaana khatam hote hi mic band ho jaata hai. Aage waale aapko sun sakte hain; peechhe waale nahin. Sound technician paas hi hai. Ek minute mein workshop ka elaan karna hai.",
      options: [
        ["Turant zor se workshop ki saari jaankaari bol dein.", "Aage waalon ko waqt sunai deta hai, peechhe sirf kuchh shabd. Log ek doosre se poochhne lagte hain."],
        ["Aise hi bolte rahein aur umeed rakhein ki koi mic theek kar dega.", "Aadhi bheed aapko bolte dekh rahi hai. Unhe nahin pata kitna elaan chhoot gaya."],
        ["Haath uthaakar mic ki taraf ishaara karein. Technician ka signal milne par chhota elaan shuru se dohraayein.", "Aawaaz lautne par peechhe ke log haath dikhaate hain. Is baar jagah aur waqt sabko sunai dete hain."]
      ], tip: "Pehle sabse sampark banaayein. Phir zaroori baat shuru se, kam shabdon mein dohraayein."},
    {title: "Khaamoshi ke baad pehla sawaal", setup: "Workshop mein Meera mitti pakadna sikha rahi hain. Aap poochhte hain, “Koi sawaal?” Sab chup hain. Do mehmaan aapas mein cup par baat kar rahe hain.",
      options: [
        ["Sabse chup mehmaan ko ishaara karke pehle bolne ko kahein.", "Woh ek kadam peechhe hat jaata hai. Baaki log neeche dekhte hain, kahin unki baari na aa jaaye."],
        ["“Saathi se baat kijiye: handle jodna mushkil hai ya kinaari banaana? Aadhe minute baad jo chaahe, Meera se sawaal poochh sakta hai.”", "Log jodiyon mein baat karte hain. Ek mehmaan haath uthaakar poochhti hai ki handle mazboot kaise judta hai."],
        ["Ek saath paanch naye sawaal poochh dein.", "Lagta hai ki aap khud hi sabke jawaab denge. Kisi ko samajh nahin aata ki kab bolna hai."]
      ], tip: "Ek saaf chunaav aur sochne ka waqt dein. Bolne ya chup rehne ka faisla mehmaan par chhodein."},
    {title: "Do aawaazein ek saath", setup: "Ek mehmaan phir daam poochhta hai. Doosra beech mein bolta hai, “Workshop kab hai?” Coordinator ne bataaya hai ki har kalaakaar apne daam khud rakhta hai. Board par shaam chaar baje likha hai.",
      options: [
        ["“Daam ka jawaab reh gaya tha: har kalaakaar apna daam khud rakhta hai. Workshop chaar baje neele tent ke paas hai. Meera apne daamon par yahin baat kar sakti hain.”", "Pehla mehmaan Meera ke paas jaata hai. Doosra apne saathi ko neela tent dikhaata hai. Donon ko jawaab mil gaya."],
        ["Jo zyaada zor se bol raha hai use jawaab dein, baaki sabko shaant hone ko kahein.", "Shor kam ho jaata hai, lekin daam waala jawaab phir chhoot gaya."],
        ["“Ek-ek karke, please,” kehkar agle kalaakaar ko bula lein.", "Log beech mein bolna band karte hain. Donon stage ke paas khade hain: unke sawaalon ka jawaab abhi baaki hai."]
      ], tip: "Donon sawaalon ko baari dein aur chhota jawaab dein. Pehle kiya hua vaada poora karein."},
    {title: "Aakhri line", setup: "Mela khatam ho raha hai. Meera ke haath mein wahi cup hai aur band stage ke paas hai. Mehmaan jaana chaahte hain ki mele ke baad workshops ka schedule kahaan milega.",
      options: [
        ["Logon ke jaate hue sabhi organisers ke naam padhein.", "Shuru ke naamon par taaliyaan bajti hain. Schedule ka zikr aane tak kam hi log sun rahe hain."],
        ["“Yeh duniya ka sabse badhiya mela tha! Phir milenge!”", "Taaliyaan bajti hain, par kuchh log workshop ki khabar ke liye stage ke paas hi ruk jaate hain."],
        ["“Shuruaat Meera ke cup ke chhote se nishaan se hui thi. Aaj aisi hi cheezon ne humein unke banaane waalon se milaaya. Shukriya! Workshop ka schedule baahar nikalte waqt board par dekhein.”", "Meera cup uthaati hain. Sabko shuruaat yaad aati hai aur baahar jaate hue log board par rukte hain."]
      ], tip: "Shuruaat ki ek pehchaani cheez phir yaad dilaayein. Logon ko ek saaf agla kadam dekar vida karein."}
  ]
};

export function motiSceneTitle(lang, day) {
  const locale = lang === "ru" || lang === "en" ? lang : "hinglish";
  return scenes[locale][day - 1]?.title || "";
}

function profileKey(profileId) {
  return storagePrefix + encodeURIComponent(String(profileId || "guest")) + ":";
}

function localDay() {
  const date = new Date();
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / dayMs);
}

function readValue(key) {
  if (memory.has(key)) return memory.get(key);
  try { return window.localStorage.getItem(key); } catch { return null; }
}

function writeValue(key, value) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
    memory.delete(key);
  } catch {
    memory.set(key, value);
  }
}

function isVolatile(base) {
  try {
    if (!window.localStorage) return true;
  } catch { return true; }
  for (const key of memory.keys()) if (key.startsWith(base)) return true;
  return false;
}

// Separate, append-only completion keys let two tabs complete different episodes
// without one overwriting the other. A practice replay never deletes a completion.
function signature(profileId) {
  const base = profileKey(profileId);
  const start = readValue(base + "start");
  let days = "";
  for (let day = 1; day <= totalDays; day++) {
    if (readValue(base + "done:" + day) === "1") days += "y";
    else {
      const answer = readValue(base + "choice:" + day);
      days += answer !== null && /^[0-2]$/.test(answer) ? answer : "-";
    }
  }
  return [localDay(), start && /^\d+$/.test(start) ? start : "", days, isVolatile(base) ? "1" : "0"].join("|");
}

function unpack(signatureValue) {
  const [today, start, days, volatile] = signatureValue.split("|");
  const startDay = start ? Number(start) : null;
  let completedDays = 0;
  while (days[completedDays] === "y") completedDays++;
  const nextDay = completedDays < totalDays ? completedDays + 1 : null;
  const elapsed = startDay === null ? 0 : Math.max(0, Number(today) - startDay);
  const availableDays = Math.min(totalDays, Math.max(1, completedDays, elapsed + 1));
  return {
    started: startDay !== null, completedDays, availableDays, nextDay,
    isAvailable: nextDay !== null && nextDay <= availableDays,
    finished: completedDays === totalDays, startDay, days, volatile: volatile === "1"
  };
}

export function readMotiMarathon(profileId) {
  return unpack(signature(profileId));
}

function subscribe(callback) {
  let timer;
  const schedule = () => {
    window.clearTimeout(timer);
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    timer = window.setTimeout(wake, Math.max(250, midnight.getTime() - now.getTime() + 50));
  };
  function wake() { callback(); schedule(); }
  const storageChanged = event => {
    if (!event.key || event.key.startsWith(storagePrefix)) callback();
  };
  schedule();
  window.addEventListener(changedEvent, callback);
  window.addEventListener("storage", storageChanged);
  window.addEventListener("focus", wake);
  document.addEventListener("visibilitychange", wake);
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener(changedEvent, callback);
    window.removeEventListener("storage", storageChanged);
    window.removeEventListener("focus", wake);
    document.removeEventListener("visibilitychange", wake);
  };
}

export function useMotiMarathon(profileId) {
  const value = React.useSyncExternalStore(subscribe, () => signature(profileId));
  return React.useMemo(() => unpack(value), [value]);
}

function recordChoice(profileId, day, answer) {
  const state = readMotiMarathon(profileId);
  if (!state.isAvailable || state.nextDay !== day) return;
  const base = profileKey(profileId);
  if (!state.started) writeValue(base + "start", String(localDay()));
  if (answer === solutions[day - 1]) writeValue(base + "done:" + day, "1");
  else writeValue(base + "choice:" + day, answer === null ? null : String(answer));
  window.dispatchEvent(new window.Event(changedEvent));
}

function ensureStyles() {
  if (document.getElementById("moti-marathon-styles")) return;
  const link = document.createElement("link");
  link.id = "moti-marathon-styles";
  link.rel = "stylesheet";
  link.href = new URL("./moti-marathon.css", import.meta.url).href;
  document.head.appendChild(link);
}

function formatUnlock(start, day, lang) {
  const date = new Date((start + day - 1) * dayMs);
  const locale = lang === "ru" ? "ru-RU" : lang === "en" ? "en-GB" : "en-IN";
  return new Intl.DateTimeFormat(locale, {day: "numeric", month: "long", timeZone: "UTC"}).format(date);
}

function Episode({profileId, lang}) {
  const copy = words[lang];
  const progress = useMotiMarathon(profileId);
  const [selection, setSelection] = React.useState(null);
  const [replay, setReplay] = React.useState(null);
  const [replayAnswer, setReplayAnswer] = React.useState(null);
  const feedbackRef = React.useRef(null);
  const headingRef = React.useRef(null);
  const firstOptionRef = React.useRef(null);
  const focusAfterAction = React.useRef(null);
  React.useLayoutEffect(ensureStyles, []);
  const suggested = progress.isAvailable ? progress.nextDay : Math.max(1, progress.completedDays);
  const day = selection || suggested;
  const scene = scenes[lang][day - 1];
  const solved = day <= progress.completedDays;
  const accessible = solved || (day === progress.nextDay && progress.isAvailable);
  const practicing = replay === day;
  const saved = progress.days[day - 1];
  const answer = practicing ? replayAnswer : solved ? solutions[day - 1] : /^[0-2]$/.test(saved) ? Number(saved) : null;
  const correct = answer === solutions[day - 1];
  const hasAnswer = answer !== null;
  // Following a deliberate interaction, keep the newly relevant content visible
  // above the cabinet's fixed bottom navigation, including on narrow phones.
  React.useLayoutEffect(() => {
    const target = focusAfterAction.current;
    if (!target) return;
    focusAfterAction.current = null;
    const element = target.current;
    if (!element) return;
    element.focus({preventScroll: true});
    const rect = element.getBoundingClientRect();
    if (rect.height && (rect.top < 70 || rect.bottom > window.innerHeight - 90)) {
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      element.scrollIntoView?.({block: "center", behavior: reduced ? "instant" : "smooth"});
    }
  }, [day, answer, practicing, lang]);
  const changeDay = value => {
    focusAfterAction.current = headingRef;
    setSelection(value); setReplay(null); setReplayAnswer(null);
  };
  const choose = index => {
    focusAfterAction.current = feedbackRef;
    setSelection(day);
    if (practicing) setReplayAnswer(index);
    else recordChoice(profileId, day, index);
  };
  const retry = () => {
    focusAfterAction.current = firstOptionRef;
    if (practicing) setReplayAnswer(null);
    else recordChoice(profileId, day, null);
  };
  const startPractice = () => { focusAfterAction.current = firstOptionRef; setReplay(day); setReplayAnswer(null); };
  const button = (label, action, kind, cb) => h("button", {
    type: "button", className: "moti-action " + kind, "data-moti-action": action, onClick: cb
  }, label);
  const dateFor = target => formatUnlock(progress.startDay === null ? localDay() : progress.startDay, target, lang);
  const progressText = lang === "hinglish" ? totalDays + " " + copy.of + " " + progress.completedDays :
    progress.completedDays + " " + copy.of + " " + totalDays;
  return h("div", {className: "moti-marathon", lang: lang === "hinglish" ? "hi-Latn" : lang},
    h("header", {className: "moti-header"},
      h("div", null, h("h1", null, copy.title), h("p", null, copy.intro)),
      h("span", {className: "moti-progress"}, copy.completed + " · " + progressText)),
    h("nav", {className: "moti-calendar", "aria-label": copy.calendar},
      Array.from({length: totalDays}, (_, index) => {
        const number = index + 1;
        const done = number <= progress.completedDays;
        const ready = number === progress.nextDay && progress.isAvailable;
        let state = done ? copy.passed : ready ? copy.ready : copy.locked + " " + dateFor(number);
        if (!done && !ready && (!progress.started || number <= progress.availableDays)) state = copy.previous + " " + progress.nextDay;
        return h("button", {type: "button", key: number, "data-moti-day": number,
          "aria-current": number === day ? "step" : undefined,
          "aria-label": copy.day + " " + number + " · " + scenes[lang][index].title + " · " + state,
          className: "moti-day" + (done ? " is-done" : "") + (number === day ? " is-selected" : ""),
          onClick: () => changeDay(number)
        }, h("span", {className: "moti-day-label"}, copy.day),
          h("span", {className: "moti-day-number"}, number, done && h("span", {"aria-hidden": "true"}, "✓")));
      })),
    progress.finished && h("section", {className: "moti-finish", "aria-live": "polite"},
      h("h2", null, copy.doneTitle), h("p", null, copy.doneBody)),
    h("section", {className: "moti-card", "aria-labelledby": "moti-episode-heading"},
      h("div", {className: "moti-scene-head"},
        h("span", {className: "moti-scene-day"}, copy.day + " " + day),
        h("h2", {id: "moti-episode-heading", ref: headingRef, tabIndex: -1}, scene.title)),
      accessible ? h(React.Fragment, null,
        h("p", {className: "moti-setup"}, scene.setup),
        h("fieldset", {className: "moti-options"},
          h("legend", null, hasAnswer ? copy.answer : copy.choose),
          scene.options.map(([line], index) => h("button", {type: "button", key: index,
            "data-moti-option": index, ref: index === 0 ? firstOptionRef : undefined, disabled: hasAnswer, "aria-pressed": hasAnswer && answer === index,
            className: "moti-option" + (hasAnswer && answer === index ? " is-chosen" : ""),
            onClick: () => choose(index)
          }, h("span", {className: "moti-letter", "aria-hidden": "true"}, ["A", "B", "C"][index]), h("span", null, line)))),
        h("div", {"aria-live": "polite", "aria-atomic": "true"},
          hasAnswer && h("div", {ref: feedbackRef, role: "group", "aria-labelledby": "moti-reaction", tabIndex: -1, className: "moti-feedback" + (correct ? " is-correct" : ""), "data-moti-feedback": correct ? "success" : "retry"},
            h("h3", {id: "moti-reaction"}, copy.reaction), h("p", null, scene.options[answer][1]),
            correct && h("p", {className: "moti-technique"}, h("strong", null, copy.tip + ". "), scene.tip))),
        hasAnswer && h("div", {className: "moti-actions"},
          !correct && button(copy.retry, "retry", "primary", retry),
          correct && day < totalDays && day + 1 <= progress.availableDays && button(copy.next, "next", "primary", () => changeDay(day + 1)),
          correct && button(copy.restartScene, "replay", "secondary", startPractice)),
        correct && day === progress.completedDays && progress.nextDay !== null && !progress.isAvailable &&
          h("p", {className: "moti-availability"}, copy.tomorrow + " " + dateFor(progress.nextDay) + ".")
      ) : h("div", {className: "moti-locked"},
        h("p", null, progress.started && day > progress.availableDays ? copy.availableFrom + " " + dateFor(day) + "." :
          copy.previous + " " + progress.nextDay + "."),
        button(copy.go + " " + suggested, "return", "secondary", () => changeDay(suggested)))),
    h("footer", {className: "moti-foot"}, h("p", null, copy.demo), h("p", {role: progress.volatile ? "status" : undefined}, progress.volatile ? copy.volatile : copy.stored))
  );
}

export function MotiMarathon({profileId, lang = "hinglish"}) {
  const locale = lang === "ru" || lang === "en" ? lang : "hinglish";
  return h(Episode, {key: profileKey(profileId), profileId, lang: locale});
}

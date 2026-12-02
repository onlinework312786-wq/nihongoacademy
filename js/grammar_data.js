/**
 * NIHONGO ACADEMY - Japanese Grammar & Renshuu Database
 * Developed & Designed By NIHONGO ACADEMY
 */

const GRAMMAR_DATABASE = {
  "JLPT N5": [
    {
      id: "n5_g01",
      lesson: 1,
      pattern: "N1 は N2 です / ではありません",
      romaji: "N1 wa N2 desu / dewa arimasen",
      titleBn: "পরিচয় ও বর্ণনা (আমি ... / আমি ... নই)",
      titleEn: "Identity & Description (is / is not)",
      explanationBn: "জাপানি ভাষায় 'は (wa)' হলো সাবজেক্ট মার্কার পার্টিকেল। এটি বাক্যের মূল বিষয় নির্দেশ করে। 'です (desu)' শব্দের অর্থ 'হয়' এবং এর না-বোধক রূপ হলো 'ではありません (dewa arimasen)' বা 'じゃありません (ja arimasen)'।",
      explanationEn: "The particle 'は (wa)' marks the topic of the sentence. 'です (desu)' acts as the copula 'to be'. Its negative form is 'ではありません (dewa arimasen)'.",
      examples: [
        { jp: "わたしは マウン です。", romaji: "Watashi wa Maun desu.", bn: "আমি মাউন।", en: "I am Maun." },
        { jp: "わたしは がくせい ではありません。", romaji: "Watashi wa gakusei dewa arimasen.", bn: "আমি ছাত্র নই।", en: "I am not a student." }
      ]
    },
    {
      id: "n5_g02",
      lesson: 1,
      pattern: "S + か？ (প্রশ্নবোধক বাক্য)",
      romaji: "Sentence + ka?",
      titleBn: "প্রশ্ন করা (কি?)",
      titleEn: "Asking Questions (Question Particle 'ka')",
      explanationBn: "বাক্যের শেষে 'か (ka)' যুক্ত করলেই বাক্যটি প্রশ্নবোধক হয়ে যায়। জাপানি ভাষায় সাধারণত প্রশ্নচিহ্ন (?) দিতে হয় না, 'か' নিজেই প্রশ্ন নির্দেশ করে।",
      explanationEn: "Placing 'か (ka)' at the end of a sentence turns it into a question. No change in word order is required.",
      examples: [
        { jp: "あなたは エンジニア ですか。", romaji: "Anata wa enjinia desu ka.", bn: "আপনি কি প্রকৌশলী?", en: "Are you an engineer?" },
        { jp: "はい、エンジニア です。", romaji: "Hai, enjinia desu.", bn: "হ্যাঁ, আমি প্রকৌশলী।", en: "Yes, I am an engineer." }
      ]
    },
    {
      id: "n5_g03",
      lesson: 2,
      pattern: "これ / それ / あれ / どれ & この / その / あの / どの + N",
      romaji: "Kore / Sore / Are / Dore & Kono / Sono / Ano / Dono + N",
      titleBn: "কাছের ও দূরের বস্তু নির্দেশক (এটা, ওটা, সেটা)",
      titleEn: "Demonstrative Pronouns (This, That, Which)",
      explanationBn: "বক্তার কাছের বস্তু 'これ (kore)', শ্রোতার কাছের বস্তু 'それ (sore)', এবং উভয়ের থেকে দূরে থাকলে 'あれ (are)' ব্যবহার হয়। যদি নাউনের সাথে যুক্ত করতে চান তবে 'この (kono) + N', 'その (sono) + N', 'あの (ano) + N' ব্যবহৃত হয়।",
      explanationEn: "'これ (this)' is near the speaker, 'それ (that)' is near the listener, and 'あれ (that over there)' is far from both. 'この/その/あの' must be followed directly by a noun.",
      examples: [
        { jp: "これは わたし の ほんです。", romaji: "Kore wa watashi no hon desu.", bn: "এটা আমার বই।", en: "This is my book." },
        { jp: "この くるまは たなかさんの です。", romaji: "Kono kuruma wa Tanaka-san no desu.", bn: "এই গাড়িটি তানাকা সাহেবের।", en: "This car belongs to Mr. Tanaka." }
      ]
    },
    {
      id: "n5_g04",
      lesson: 3,
      pattern: "ここ / そこ / あそこ / どこ (স্থান নির্দেশক)",
      romaji: "Koko / Soko / Asoko / Doko",
      titleBn: "স্থান নির্দেশ করা (এখানে, ওখানে, সেখানে, কোথায়)",
      titleEn: "Location Pronouns (Here, There, Where)",
      explanationBn: "বক্তার অবস্থান নির্দেশ করতে 'ここ (এখানে)', শ্রোতার অবস্থান নির্দেশ করতে 'そこ (ওখানে)', এবং উভয়ের দূরের স্থান নির্দেশ করতে 'あそこ (সেখানে)' ব্যবহৃত হয়। প্রশ্ন করতে 'どこ (কোথায়)' বসে।",
      explanationEn: "Used to indicate location: 'ここ' (here), 'そこ' (there), 'あそこ' (over there), and 'どこ' (where).",
      examples: [
        { jp: "うけつけは ここ です。", romaji: "Uketsuke wa koko desu.", bn: "রিসেপশন এখানে।", en: "The reception is here." },
        { jp: "おてあらいは どこ ですか。", romaji: "Otearai wa doko desu ka.", bn: "টয়লেট কোথায়?", en: "Where is the restroom?" }
      ]
    },
    {
      id: "n5_g05",
      lesson: 5,
      pattern: "N(স্থান) へ 行きます / 来ます / 帰ります",
      romaji: "N(place) e ikimasu / kimasu / kaerimasu",
      titleBn: "গমন ও আগমন নির্দেশক পার্টিকেল 'へ (e)'",
      titleEn: "Direction Particle 'へ (e)' with Movement Verbs",
      explanationBn: "কোনো গন্তব্য বা দিকে যাওয়া, আসা বা ফিরে যাওয়া বোঝাতে স্থানটির পরে 'へ (উচ্চারণ: e)' পার্টিকেল বসে।",
      explanationEn: "The particle 'へ (pronounced e)' indicates the direction of movement toward a destination.",
      examples: [
        { jp: "わたしは にほん へ いきます。", romaji: "Watashi wa Nihon e ikimasu.", bn: "আমি জাপানে যাব।", en: "I will go to Japan." },
        { jp: "うち へ かえります。", romaji: "Uchi e kaerimasu.", bn: "বাড়ি ফিরে যাব।", en: "I am going home." }
      ]
    },
    {
      id: "n5_g06",
      lesson: 6,
      pattern: "N(বস্তু) を V(ক্রিয়া) ます",
      romaji: "N(object) o V(verb)masu",
      titleBn: "সরাসরি কর্ম নির্দেশক পার্টিকেল 'を (o)'",
      titleEn: "Direct Object Particle 'を (o)'",
      explanationBn: "যে বস্তুর ওপর কাজটি সংঘটিত হয় (সকর্মক ক্রিয়ার কর্ম), তার ঠিক পরে 'を (উচ্চারণ: o)' পার্টিকেল বসে।",
      explanationEn: "The particle 'を (pronounced o)' marks the direct object of a transitive verb.",
      examples: [
        { jp: "ごはんを たべます。", romaji: "Gohan o tabemasu.", bn: "ভাত খাচ্ছি।", en: "I eat a meal." },
        { jp: "みずを のみます。", romaji: "Mizu o nomimasu.", bn: "পানি পান করি।", en: "I drink water." }
      ]
    },
    {
      id: "n5_g07",
      lesson: 6,
      pattern: "N(স্থান) で V(ক্রিয়া) ます",
      romaji: "N(place) de V(verb)masu",
      titleBn: "কাজের স্থান নির্দেশক পার্টিকেল 'で (de)'",
      titleEn: "Action Location Particle 'で (de)'",
      explanationBn: "যে স্থানে কোনো সক্রিয় কাজ বা কর্মকাণ্ড সম্পন্ন হয়, সেই স্থানের নামের পরে 'で (de)' পার্টিকেল বসে।",
      explanationEn: "The particle 'で (de)' indicates the place where an action occurs.",
      examples: [
        { jp: "としょかんで ほんを よみます。", romaji: "Toshokan de hon o yomimasu.", bn: "লাইব্রেরিতে বই পড়ি।", en: "I read books at the library." },
        { jp: "レストランで ひるごはんを たべました。", romaji: "Resutoran de hirugohan o tabemashita.", bn: "রেস্তোরাঁয় দুপুরের খাবার খেয়েছি।", en: "I had lunch at a restaurant." }
      ]
    },
    {
      id: "n5_g08",
      lesson: 7,
      pattern: "N(উপকরণ/বাহন) で V ます",
      romaji: "N(tool/vehicle) de V masu",
      titleBn: "মাধ্যম বা উপকরণ নির্দেশক পার্টিকেল 'で (de)'",
      titleEn: "Means / Instrument Particle 'で (de)'",
      explanationBn: "কোনো কাজের মাধ্যম, হাতিয়ার, ভাষা বা যানবাহন নির্দেশ করতে 'で (de)' ব্যবহৃত হয়। যেমন: বাসে করে, কলম দিয়ে, জাপানি ভাষায় ইত্যাদি।",
      explanationEn: "The particle 'で (de)' indicates the instrument, method, or language used to perform an action.",
      examples: [
        { jp: "はしで たべます。", romaji: "Hashi de tabemasu.", bn: "চপস্টিক দিয়ে খাই।", en: "I eat with chopsticks." },
        { jp: "にほんごで レポートを かきます。", romaji: "Nihongo de repooto o kakimasu.", "bn": "জাপানি ভাষায় রিপোর্ট লিখি।", en: "I write a report in Japanese." }
      ]
    },
    {
      id: "n5_g09",
      lesson: 10,
      pattern: "N(স্থান) に N(বস্তু/প্রাণী) が あります / います",
      romaji: "N(place) ni N ga arimasu / imasu",
      titleBn: "অস্তিত্ব প্রকাশ (আছে - জড় বস্তু ও জীবন্ত প্রাণী)",
      titleEn: "Existence: 'あります' (inanimate) and 'います' (animate)",
      explanationBn: "জড় বস্তু, উদ্ভিদ বা অবচেতন জিনিসের ক্ষেত্রে 'あります (arimasu)' এবং মানুষ ও পশু-পাখির মতো জীবন্ত প্রাণীর ক্ষেত্রে 'います (imasu)' ব্যবহৃত হয়। অবস্থানের পরে 'に (ni)' বসে।",
      explanationEn: "'あります' is used for non-living things and plants, while 'います' is used for living things (people and animals).",
      examples: [
        { jp: "へやに つくえが あります。", romaji: "Heya ni tsukue ga arimasu.", bn: "ঘরে টেবিল আছে।", en: "There is a desk in the room." },
        { jp: "こうえんに こどもが います。", romaji: "Kouen ni kodomo ga imasu.", bn: "পার্কে বাচ্চা আছে।", en: "There are children in the park." }
      ]
    },
    {
      id: "n5_g10",
      lesson: 14,
      pattern: "V て-ফর্ম + ください",
      romaji: "V te-form + kudasai",
      titleBn: "অনুরোধ করা (দয়া করে ... করুন)",
      titleEn: "Polite Request: '～てください'",
      explanationBn: "ক্রিয়ার て-ফর্মের সাথে 'ください (kudasai)' যুক্ত করে বিনম্রভাবে কোনো কিছু করার জন্য অনুরোধ করা হয়।",
      explanationEn: "Used to politely ask or instruct someone to do something. Formed with verb te-form + ください.",
      examples: [
        { jp: "ここに なまえを かいてください。", romaji: "Koko ni namae o kaite kudasai.", bn: "এখানে আপনার নাম লিখুন।", en: "Please write your name here." },
        { jp: "ゆっくり はなしてください。", romaji: "Yukkuri hanashite kudasai.", bn: "দয়া করে আস্তে কথা বলুন।", en: "Please speak slowly." }
      ]
    },
    {
      id: "n5_g11",
      lesson: 15,
      pattern: "V てもいいです / V てはいけません",
      romaji: "V te mo ii desu / V te wa ikemasen",
      titleBn: "অনুমতি ও নিষেধাজ্ঞা (করা যাবে / করা যাবে না)",
      titleEn: "Permission ('may do') & Prohibition ('must not do')",
      explanationBn: "'V てもいいです' দিয়ে অনুমতি প্রকাশ করা হয় (যেমন: ছবি তোলা যাবে)। এর বিপরীতে 'V てはいけません' দিয়ে কড়া নিষেধাজ্ঞা বোঝানো হয় (যেমন: ধূমপান নিষেধ)।",
      explanationEn: "'～てもいいです' expresses permission ('you may...'). '～てはいけません' expresses strict prohibition ('you must not...').",
      examples: [
        { jp: "しゃしんを とってもいいですか。", romaji: "Shashin o totte mo ii desu ka.", bn: "ছবি তোলা যাবে কি?", en: "May I take a photo?" },
        { jp: "ここで たばこを すっては いけません。", romaji: "Koko de tabako o sutte wa ikemasen.", bn: "এখানে ধূমপান করা যাবে না।", en: "You must not smoke here." }
      ]
    },
    {
      id: "n5_g12",
      lesson: 18,
      pattern: "V(Dictionary form) ことが できます",
      romaji: "V(dict) koto ga dekimasu",
      titleBn: "সামর্থ্য বা দক্ষতা প্রকাশ (করতে পারা)",
      titleEn: "Ability / Capability ('can do')",
      explanationBn: "কোনো কাজ করতে পারার সামর্থ্য বা যোগ্যতা প্রকাশ করতে ক্রিয়ার অভিধান রূপের (Dictionary form) সাথে 'ことが できます' যুক্ত করা হয়।",
      explanationEn: "Expresses ability or possibility. Formed by Verb dictionary form + ことができます.",
      examples: [
        { jp: "わたしは かんじを よむことが できます。", romaji: "Watashi wa kanji o yomu koto ga dekimasu.", bn: "আমি কাঞ্জি পড়তে পারি।", en: "I can read kanji." },
        { jp: "ピアノを ひくことが できます。", romaji: "Piano o hiku koto ga dekimasu.", bn: "পিয়ানো বাজাতে পারি।", en: "I can play the piano." }
      ]
    }
  ],

  "JLPT N4": [
    {
      id: "n4_g01",
      lesson: 26,
      pattern: "V / Adj / N 普通形 + んです / のです",
      romaji: "Plain form + n desu",
      titleBn: "ব্যাখ্যা, কারণ ও আগ্রহ প্রকাশ ('んです')",
      titleEn: "Expressing Explanation & Reason ('～んです')",
      explanationBn: "কথা বলার সময় কোনো ঘটনার পেছনে কারণ ব্যাখ্যা করতে বা কৌতূহলবশত প্রশ্ন করতে সাধারণ রূপের (Plain form) সাথে 'んです' যুক্ত হয়।",
      explanationEn: "Used in conversational Japanese to explain reasons, ask for clarification, or emphasize emotion.",
      examples: [
        { jp: "どうしたんですか。あたまが いたいんです。", romaji: "Doushitan desu ka. Atama ga itain desu.", bn: "কী হয়েছে? মাথা ব্যথা করছে।", en: "What's the matter? I have a headache." }
      ]
    },
    {
      id: "n4_g02",
      lesson: 30,
      pattern: "V て-ফর্ম + あります",
      romaji: "V te-form + arimasu",
      titleBn: "উদ্দেশ্যমূলকভাবে প্রস্তুত অবস্থা ('～てあります')",
      titleEn: "State resulting from purposeful action ('～てあります')",
      explanationBn: "কোনো ব্যক্তি নির্দিষ্ট উদ্দেশ্যে কোনো কাজ আগেই করে রেখেছেন এবং তার ফলাফল বর্তমানে বিদ্যমান রয়েছে বোঝাতে সকর্মক ক্রিয়ার て-ফর্ম + あります বসে।",
      explanationEn: "Describes a continuous state resulting from a purposeful action taken in advance by someone.",
      examples: [
        { jp: "カレンダーに よていが かいてあります。", romaji: "Karendaa ni yotei ga kaite arimasu.", bn: "ক্যালেন্ডারে পরিকল্পনা লিখে রাখা আছে।", en: "The schedule is written on the calendar." }
      ]
    },
    {
      id: "n4_g03",
      lesson: 32,
      pattern: "V た / V ない + ほうが いいです",
      romaji: "V ta / V nai + hou ga ii desu",
      titleBn: "উপদেশ বা পরামর্শ প্রদান (করা উচিত / না করা ভালো)",
      titleEn: "Giving Advice ('you should / shouldn't')",
      explanationBn: "কাউকে কোনো কাজ করার পরামর্শ দিতে 'V たほうがいいです' এবং বিরত থাকার পরামর্শ দিতে 'V ないほうがいいです' ব্যবহৃত হয়।",
      explanationEn: "Used to give suggestions or advice to someone ('it is better to do / not do').",
      examples: [
        { jp: "くすりを のんだ ほうが いいですよ。", romaji: "Kusuri o nonda hou ga ii desu yo.", bn: "ওষুধ খাওয়া উচিত আপনার জন্য।", en: "You had better take some medicine." }
      ]
    },
    {
      id: "n4_g04",
      lesson: 37,
      pattern: "受身形 (Passive: られる / れる)",
      romaji: "Passive Form",
      titleBn: "কর্মবাচ্য (প্যাসিভ ফর্ম)",
      titleEn: "Passive Voice ('be done by')",
      explanationBn: "অন্য কারও কাজ দ্বারা প্রভাবিত হওয়া বা কারও দ্বারা কোনো কাজ হওয়া বোঝাতে প্যাসিভ ফর্ম ব্যবহৃত হয়। কর্তা 'に' পার্টিকেল গ্রহণ করে।",
      explanationEn: "Used when the subject receives the action performed by someone else (marked with に).",
      examples: [
        { jp: "せんせいに ほめられました。", romaji: "Sensei ni homeraremashita.", bn: "শিক্ষক কর্তৃক প্রশংসিত হয়েছি।", en: "I was praised by the teacher." }
      ]
    }
  ],

  "JFT-A2": [
    {
      id: "jft_g01",
      lesson: 1,
      pattern: "～てもいいですか / ～てもかまいませんか",
      romaji: "~te mo ii desu ka / ~te mo kamaimasen ka",
      titleBn: "কর্মস্থলে ও দৈনন্দিন জীবনে বিনম্র অনুমতি চাওয়া",
      titleEn: "Asking Polite Permission at Workplace & Daily Life",
      explanationBn: "জাপানে কর্মক্ষেত্র ও নাগরিক জীবনে কোনো কাজের অনুমতি চাওয়ার সবচেয়ে আদর্শ ও ভদ্র ভাষা।",
      explanationEn: "The essential polite expression for requesting permission at the workplace and public services.",
      examples: [
        { jp: "エアコンを つけても いいですか。", romaji: "Eakon o tsukete mo ii desu ka.", bn: "এসি চালু করা যাবে কি?", en: "May I turn on the air conditioner?" }
      ]
    },
    {
      id: "jft_g02",
      lesson: 2,
      pattern: "～なければなりません / ～ないといけません",
      romaji: "~nakereba narimasen / ~naito ikemasen",
      titleBn: "বাধ্যবাধকতা প্রকাশ (করতেই হবে)",
      titleEn: "Obligation & Duty ('must do')",
      explanationBn: "কোম্পানির নিয়ম, সরকারি নিয়মাবলী বা স্বাস্থ্যবিধি অনুসরণে যে কাজগুলো অবশ্যই পালনীয়, তা প্রকাশে ব্যবহৃত হয়।",
      explanationEn: "Used to express rules, company protocols, and essential obligations in daily Japanese life.",
      examples: [
        { jp: "ヘルメットを かぶらなければなりません。", romaji: "Herumetto o kaburanakereba narimasen.", bn: "হেলমেট অবশ্যই পরতে হবে।", en: "You must wear a helmet." }
      ]
    }
  ]
};

// Interactive Renshuu (অনুশীলন) Practice Exercises
const RENSHUU_EXERCISES = {
  "JLPT N5": [
    {
      id: "r_n5_01",
      questionJp: "わたし _____ がくせい です。",
      questionBn: "শূন্যস্থানে সঠিক পার্টিকেল নির্বাচন করুন:",
      options: ["は", "を", "で", "に"],
      correct: 0,
      explanationBn: "সাবজেক্ট বা টপিক বোঝাতে 'は (wa)' বসে। অতএব: わたしは がくせい です।"
    },
    {
      id: "r_n5_02",
      questionJp: "あした とうきょう _____ いきます。",
      questionBn: "গন্তব্য নির্দেশ করতে কোন পার্টিকেল বসে?",
      options: ["で", "へ", "を", "が"],
      correct: 1,
      explanationBn: "গন্তব্য বা অভিমুখ বোঝাতে 'へ (e)' বসে। অতএব: とうきょうへ いきます।"
    },
    {
      id: "r_n5_03",
      questionJp: "パン _____ たべます。",
      questionBn: "সরাসরি কর্ম (Object) নির্দেশ করতে কোনটি সঠিক?",
      options: ["に", "と", "を", "で"],
      correct: 2,
      explanationBn: "খাওয়ার বস্তু (Object) বোঝাতে 'を (o)' বসে। অতএব: パンを たべます।"
    },
    {
      id: "r_n5_04",
      questionJp: "バス _____ かいしゃへ いきます。",
      questionBn: "যানবাহন বা মাধ্যম নির্দেশক পার্টিকেল কোনটি?",
      options: ["で", "を", "に", "へ"],
      correct: 0,
      explanationBn: "যানবাহন বোঝাতে 'で (de)' বসে। অতএব: バスで (বাসে করে)।"
    },
    {
      id: "r_n5_05",
      questionJp: "つくえの うえに ほん _____ あります。",
      questionBn: "জড় বস্তুর অস্তিত্বের ক্ষেত্রে কোনটি বসে?",
      options: ["を", "が", "で", "へ"],
      correct: 1,
      explanationBn: "あります / います এর আগে বস্তু বা প্রাণীর সাথে 'が (ga)' বসে।"
    }
  ],

  "JLPT N4": [
    {
      id: "r_n4_01",
      questionJp: "あたまが いたい _____ 、びょういんへ いきます。",
      questionBn: "কারণ বা ব্যাখ্যা বোঝাতে কোনটি বসে?",
      options: ["ながら", "ですが", "ので", "のに"],
      correct: 2,
      explanationBn: "কারণ বোঝাতে 'ので' সবচেয়ে স্বাভাবিক ও প্রমিত রূপ (মাথা ব্যথা করছে বলে হাসপাতালে যাচ্ছি)।"
    },
    {
      id: "r_n4_02",
      questionJp: "くすりを のんだ _____ いいですよ。",
      questionBn: "পরামর্শ দিতে কোনটি ব্যবহৃত হয়?",
      options: ["まえに", "ほうが", "あとで", "ように"],
      correct: 1,
      explanationBn: "পরামর্শ দিতে 'V たほうがいいです' বসে।"
    }
  ],

  "JFT-A2": [
    {
      id: "r_jft_01",
      questionJp: "ここに はいって _____ いいですか。",
      questionBn: "অনুমতি চাইতে শূন্যস্থানে কী বসবে?",
      options: ["も", "は", "が", "を"],
      correct: 0,
      explanationBn: "'～てもいいですか' হলো জাপানি ভাষায় ভদ্রভাবে অনুমতি চাওয়ার ব্যাকরণ।"
    }
  ]
};

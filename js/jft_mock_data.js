/**
 * NIHONGO ACADEMY - JFT-Basic A2 Official Mock Test Series
 * Multi-Mock Test Datasets & Series Management
 * Curated & Prepared for NIHONGO ACADEMY
 */

// -----------------------------------------------------------------------------
// 1. MOCK TEST 1
// -----------------------------------------------------------------------------
const JFT_MOCK_TEST_1 = {
  "id": "mock-1",
  "title": "JFT-Basic A2 Mock Test 1",
  "titleBn": "JFT-A2 অফিসিয়াল মক টেস্ট - ১",
  "source": "Irodori ভিত্তিক সিলেবাস ও জেএফটি স্ট্যান্ডার্ড",
  "totalPoints": 250,
  "defaultDurationMinutes": 60,
  "passPoints": 200,
  "sections": [
    {
      "id": "script_vocab",
      "name": "Script and Vocabulary Part",
      "nameJp": "文字・語彙",
      "nameBn": "লিপি ও শব্দভাণ্ডার",
      "points": 66,
      "questionCount": 10
    },
    {
      "id": "expression",
      "name": "Expression and Conversation Part",
      "nameJp": "会話・表現",
      "nameBn": "কথোপকথন ও অভিব্যক্তি",
      "points": 66,
      "questionCount": 10
    },
    {
      "id": "listening",
      "name": "Listening Part",
      "nameJp": "聴解",
      "nameBn": "শ্রবণ দক্ষতা (লিসেনিং)",
      "points": 60,
      "questionCount": 10
    },
    {
      "id": "reading",
      "name": "Reading Part",
      "nameJp": "読解",
      "nameBn": "পঠন বোধগম্যতা (রিডিং)",
      "points": 58,
      "questionCount": 8
    }
  ],
  "questions": [
    {
      "id": "jft1_q1",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "illustration_action",
      "instruction": "絵を見て、（　　）に入れる正しい言葉を選んでください。",
      "instructionBn": "চিত্রটি দেখে শূন্যস্থানের সঠিক শব্দটি বেছে নিন।",
      "sentenceJp": "包丁で野菜を（　　）。",
      "options": [
        "きります (কাটা)",
        "あらいます (ধোয়া)",
        "やきます (ভাজা)"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "সবজি কাটার জন্য '切ります' (きります - Kirimasu) সঠিক ক্রিয়াপদ।"
    },
    {
      "id": "jft1_q2",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "illustration_action",
      "instruction": "絵を見て、（　　）に入れる正しい言葉を選んでください。",
      "instructionBn": "চিত্রটি দেখে সঠিক শব্দটি বাছাই করুন।",
      "sentenceJp": "病院で体温計で熱を（　　）。",
      "options": [
        "のみます (পান করা)",
        "はかります (পরিমাপ করা)",
        "みます (দেখা)"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "থার্মোমিটার দিয়ে শরীরের তাপমাত্রা মাপার ক্ষেত্রে 'はかります' (Hakarimasu) ব্যবহৃত হয়।"
    },
    {
      "id": "jft1_q3",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "illustration_action",
      "instruction": "絵を見て、（　　）に入れる正しい言葉を選んでください。",
      "instructionBn": "চিত্রটি দেখে সঠিক শব্দটি বেছে নিন।",
      "sentenceJp": "駅のホームで電車を（　　）。",
      "options": [
        "まちます (অপেক্ষা করা)",
        "おります (নামা)",
        "のりかえます (বদল করা)"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "প্ল্যাটফর্মে দাঁড়িয়ে ট্রেনের জন্য অপেক্ষা করাকে '待ちます' (まちます - Machimasu) বলা হয়।"
    },
    {
      "id": "jft1_q4",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "kanji_reading",
      "instruction": "【　】の漢字の読み方を１・２・３・４から１つ選んでください。",
      "instructionBn": "ব্র্যাকেটের কাঞ্জির সঠিক উচ্চারণ নির্বাচন করুন।",
      "sentenceJp": "このスープは【熱い】ですから、気をつけてください。",
      "options": [
        "あつい",
        "からい",
        "つめたい",
        "にがい"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "গরম স্যুপ বা খাবারের তাপমাত্রা বোঝাতে '熱い' কাঞ্জির রিডিং 'あつい' (Atsui) ব্যবহৃত হয়।"
    },
    {
      "id": "jft1_q5",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "kanji_reading",
      "instruction": "【　】の漢字の読み方を１・２・３・４から１つ選んでください。",
      "instructionBn": "ব্র্যাকেটের কাঞ্জির সঠিক উচ্চারণ নির্বাচন করুন।",
      "sentenceJp": "あした【空港】へ友達を迎えに行きます。",
      "options": [
        "みなと",
        "くうこう",
        "こうえん",
        "きょうかい"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "'空港' (বিমানবন্দর)-এর সঠিক রিডিং হলো 'くうこう' (Kuukou)।"
    },
    {
      "id": "jft1_q6",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "kanji_reading",
      "instruction": "【　】の漢字の読み方を１・２・３・４から１つ選んでください。",
      "instructionBn": "ব্র্যাকেটের কাঞ্জির সঠিক উচ্চারণ নির্বাচন করুন।",
      "sentenceJp": "先生に日本語の【質問】があります。",
      "options": [
        "しつれい",
        "しつもん",
        "しけん",
        "しゅくだい"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "'質問' (প্রশ্ন)-এর সঠিক রিডিং হলো 'しつもん' (Shitsumon)।"
    },
    {
      "id": "jft1_q7",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "kanji_writing",
      "instruction": "【　】のひらがなの漢字を１・２・３・４から１つ選んでください。",
      "instructionBn": "হিরাগানার সঠিক কাঞ্জি রূপটি বেছে নিন।",
      "sentenceJp": "毎日日本語を【べんきょう】しています。",
      "options": [
        "勉教",
        "勉強",
        "勤強",
        "勉協"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "পড়াশোনা বা অধ্যয়ন বোঝাতে সঠিক কাঞ্জি '勉強' (Benkyou)।"
    },
    {
      "id": "jft1_q8",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "kanji_writing",
      "instruction": "【　】のひらがなの漢字を１・２・３・４から１つ選んでください。",
      "instructionBn": "হিরাগানার সঠিক কাঞ্জি রূপটি বেছে নিন।",
      "sentenceJp": "駅前の新しい【みせ】で買い物をしました。",
      "options": [
        "屋",
        "店",
        "堂",
        "館"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "'みせ' (দোকান)-এর সঠিক কাঞ্জি হলো '店' (Mise)।"
    },
    {
      "id": "jft1_q9",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "vocab_context",
      "instruction": "（　　）に入れるのに最もよいものを１・２・３・４から１つ選んでください。",
      "instructionBn": "বাক্যের অর্থানুযায়ী সবচেয়ে সঠিক শব্দটি বেছে নিন।",
      "sentenceJp": "頭が痛いので、薬を（　　）寝ます。",
      "options": [
        "たべて",
        "のんで",
        "すって",
        "かけて"
      ],
      "correctIndex": 1,
      "points": 9,
      "explanation": "জাপানিতে ওষুধ খাওয়ার ক্ষেত্রে '飲む' (飲んで - Nonde) ক্রিয়াপদ ব্যবহৃত হয়।"
    },
    {
      "id": "jft1_q10",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "vocab_context",
      "instruction": "（　　）に入れるのに最もよいものを１・２・３・４から１つ選んでください。",
      "instructionBn": "বাক্যের অর্থানুযায়ী সবচেয়ে সঠিক শব্দটি বেছে নিন।",
      "sentenceJp": "約束の時間に（　　）ように、急ぎましょう。",
      "options": [
        "まにあう",
        "おくれる",
        "とまる",
        "すむ"
      ],
      "correctIndex": 0,
      "points": 9,
      "explanation": "নির্ধারিত সময়ে পৌঁছানো অর্থে '間に合う' (まにあう - Maniai) ব্যবহৃত হয়।"
    },
    {
      "id": "jft1_q11",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "次の会話の（　　）に最もよいものを１つ選んでください。",
      "instructionBn": "সংলাপটি পড়ে শূন্যস্থানের সবচেয়ে মানানসই বিকল্পটি নির্বাচন করুন।",
      "dialogue": [
        {
          "speaker": "A",
          "text": "すみません、市役所へ行きたいんですが…。"
        },
        {
          "speaker": "B",
          "text": "この道をまっすぐ行くと、（　　）にありますよ。"
        }
      ],
      "options": [
        "左側 (ひだりがわ)",
        "真ん中 (まんなか)",
        "となり",
        "うしろ"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "রাস্তার বামপাশে অবস্থিত বোঝাতে '左側' (Hidari-gawa) সঠিক।"
    },
    {
      "id": "jft1_q12",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "次の会話の（　　）に最もよいものを１つ選んでください。",
      "instructionBn": "দোকানে পণ্য দেখার অনুরোধ করার সঠিক অভিব্যক্তিটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "Customer",
          "text": "すみません、この靴の２６センチを（　　）いただけますか。"
        },
        {
          "speaker": "Clerk",
          "text": "はい、少々お待ちください。"
        }
      ],
      "options": [
        "見せて",
        "履いて",
        "買って",
        "持っていて"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "অনুরোধ করে পণ্য দেখতে চাওয়ার সময় '見せていただけますか' (দয়া করে দেখাবেন কি?) বলা হয়।"
    },
    {
      "id": "jft1_q13",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "次の会話の（　　）に最もよいものを１つ選んでください。",
      "instructionBn": "রেস্তোরাঁর ওয়েটারের বিনম্র প্রশ্নটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "Waiter",
          "text": "いらっしゃいませ。ご注文は（　　）。"
        },
        {
          "speaker": "Customer",
          "text": "ラーメンを一つお願いします。"
        }
      ],
      "options": [
        "お決まりですか",
        "ありますか",
        "いいですか",
        "どうぞ"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "অর্ডার চূড়ান্ত হয়েছে কিনা জিজ্ঞেস করতে 'ご注文はお決まりですか' ব্যবহৃত হয়।"
    },
    {
      "id": "jft1_q14",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "次の会話の（　　）に最もよいものを１つ選んでください。",
      "instructionBn": "অনুমতি চাওয়ার সঠিক ব্যাকরণিক রূপটি নির্বাচন করুন।",
      "dialogue": [
        {
          "speaker": "Passenger",
          "text": "すみません、ここに荷物を（　　）もいいですか。"
        },
        {
          "speaker": "Staff",
          "text": "ええ、どうぞ。"
        }
      ],
      "options": [
        "置いて",
        "置かなくて",
        "置くと",
        "置いたら"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "'〜てもいいですか' (অনুমতি চাওয়া) প্যাটার্নে Te-form '置いて' (Oite) বসে।"
    },
    {
      "id": "jft1_q15",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "次の会話の（　　）に最もよいものを１つ選んでください。",
      "instructionBn": "বন্ধুকে আমন্ত্রণ জানানোর সঠিক অভিব্যক্তিটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "A",
          "text": "今度の日曜日、いっしょにバーベキューに（　　）。"
        },
        {
          "speaker": "B",
          "text": "いいですね！ぜひ行きたいです。"
        }
      ],
      "options": [
        "行きませんか",
        "行きましたか",
        "行っています",
        "行くでしょう"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "একসঙ্গে কোথাও যাওয়ার প্রস্তাব দিতে '〜ませんか' (行きませんか - যাবেন নাকি?) ব্যবহৃত হয়।"
    },
    {
      "id": "jft1_q16",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "次の会話の（　　）に最もよいものを１つ選んでください。",
      "instructionBn": "কাজের নিয়ম শেখানোর বিনীত অনুরোধের রূপটি নির্বাচন করুন।",
      "dialogue": [
        {
          "speaker": "Employee",
          "text": "すみません、コピー機の使い方を（　　）いただけませんか。"
        },
        {
          "speaker": "Senior",
          "text": "いいですよ。こうやって使います。"
        }
      ],
      "options": [
        "教えて",
        "教えないで",
        "教えたら",
        "教える"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "অনুরোধ করার ভদ্র ফর্ম '〜ていただけませんか'-র পূর্বে Te-form '教えて' (Oshiete) ব্যবহৃত হয়।"
    },
    {
      "id": "jft1_q17",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "次の会話の（　　）に最もよいものを１つ選んでください。",
      "instructionBn": "ছুটি নেওয়ার কারণ ব্যাখ্যার সঠিক রূপটি নির্বাচন করুন।",
      "dialogue": [
        {
          "speaker": "Manager",
          "text": "昨日どうして休んだんですか。"
        },
        {
          "speaker": "Worker",
          "text": "お腹が（　　）んです。"
        }
      ],
      "options": [
        "痛かった",
        "痛い",
        "痛くない",
        "痛くて"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "অতীতের অসুস্থতার কারণ ব্যাখ্যার জন্য Past tense '〜かったんです' (痛かったんです) সঠিক।"
    },
    {
      "id": "jft1_q18",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "次の会話の（　　）に最もよいものを１つ選んでください。",
      "instructionBn": "উপদেশ বা পরামর্শ দেওয়ার সঠিক রূপটি নির্বাচন করুন।",
      "dialogue": [
        {
          "speaker": "Doctor",
          "text": "風邪のときは、温かいスープを（　　）ほうがいいですよ。"
        },
        {
          "speaker": "Patient",
          "text": "わかりました。ありがとうございます。"
        }
      ],
      "options": [
        "飲んだ",
        "飲む",
        "飲まない",
        "飲んで"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "'〜たほうがいい' (পরামর্শ প্রকাশে Ta-form) অনুযায়ী '飲んだ' (Nonda) সঠিক।"
    },
    {
      "id": "jft1_q19",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "次の会話の（　　）に最もよいものを１つ選んでください。",
      "instructionBn": "উপহার পাওয়ার পর কৃতজ্ঞতার সুন্দর প্রত্যুত্তরটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "Friend",
          "text": "素敵なお土産をいただき、ありがとうございました！"
        },
        {
          "speaker": "You",
          "text": "いいえ、（　　）。"
        }
      ],
      "options": [
        "喜んでいただけてよかったです",
        "どういたしませんでした",
        "おかげさまで",
        "失礼いたしました"
      ],
      "correctIndex": 0,
      "points": 9,
      "explanation": "উপহার পছন্দ হয়েছে শুনে আনন্দ প্রকাশ করতে ভদ্র জাপানি প্রকাশ: '喜んでいただけてよかったです' (আপনার পছন্দ হয়েছে জেনে ভালো লাগল)।"
    },
    {
      "id": "jft1_q20",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "次の会話の（　　）に最もよいものを１つ選んでください。",
      "instructionBn": "দুঃখপ্রকাশের জবাবে আশ্বস্ত করার অভিব্যক্তিটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "Colleague",
          "text": "遅くなってしまって、本当にすみませんでした！"
        },
        {
          "speaker": "You",
          "text": "いいえ、私も今着いたところですから、（　　）ですよ。"
        }
      ],
      "options": [
        "だいじょうぶ",
        "たいへん",
        "だめ",
        "むずかしい"
      ],
      "correctIndex": 0,
      "points": 9,
      "explanation": "অপরপক্ষের ক্ষমাপ্রার্থনায় অভয় দিয়ে বলতে হয়: 'だいじょうぶですよ' (কোনো সমস্যা নেই/সব ঠিক আছে)।"
    },
    {
      "id": "jft1_q21",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_audio",
      "instruction": "কথোপকথনটি শুনে প্রশ্নের সঠিক উত্তর নির্বাচন করুন।",
      "instructionBn": "সংলাপ অনুযায়ী নারী কোন খাবারটি অর্ডার করেছিলেন তা বেছে নিন।",
      "sentenceJp": "女の人は何を注文しましたか。",
      "options": [
        "カレーライス",
        "ラーメン",
        "天ぷらうどん",
        "牛丼"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "নারী মেনু দেখে গরম স্যুপযুক্ত খাবার হিসেবে '天ぷらうどん' (তেম্পুরা উডন) অর্ডার করেছিলেন।"
    },
    {
      "id": "jft1_q22",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_audio",
      "instruction": "কথোপকথনটি শুনে প্রশ্নের সঠিক উত্তর নির্বাচন করুন।",
      "instructionBn": "দুইজন বন্ধু আগামীকাল কখন এবং কোথায় দেখা করবে?",
      "sentenceJp": "２人は明日、何時にどこで会いますか。",
      "options": [
        "午前１０時に駅の改札前",
        "午後１時に公園の入り口",
        "午後２時に図書館の前",
        "午前１１時にカフェの前"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "কথোপকথনে সকাল ১০টায় স্টেশনের টিকিট কাউন্টারের সামনে দেখা করার সিদ্ধান্ত হয়েছে।"
    },
    {
      "id": "jft1_q23",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_audio",
      "instruction": "অফিসের কাজের নির্দেশ শুনে উত্তর দিন।",
      "instructionBn": "কর্মী প্রথমে কোন কাজটি সম্পন্ন করবেন?",
      "sentenceJp": "男の人はこれからまず何をしますか。",
      "options": [
        "資料をコピーする",
        "会議室を準備する",
        "メールを送信する",
        "電話をかける"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "ম্যানেজার মিটিংয়ের জন্য প্রথমে ফাইল ফটোকপি (資料をコピーする) করার নির্দেশ দেন।"
    },
    {
      "id": "jft1_q24",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_audio",
      "instruction": "রেলস্টেশনের ঘোষণা শুনে উত্তর দিন।",
      "instructionBn": "টোকিওগামী ট্রেনটি কোন নম্বর প্ল্যাটফর্ম থেকে ছাড়বে?",
      "sentenceJp": "東京行きの電車は何番線から発車しますか。",
      "options": [
        "１番線",
        "２番線",
        "３番線",
        "４番線"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "স্টেশনের ঘোষণায় স্পষ্টভাবে ২ নম্বর প্ল্যাটফর্ম (２番線) থেকে ট্রেন ছাড়ার কথা বলা হয়েছে।"
    },
    {
      "id": "jft1_q25",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_audio",
      "instruction": "আবহাওয়া বার্তা শুনে উত্তর দিন।",
      "instructionBn": "আগামীকাল বিকেলের আবহাওয়া কেমন থাকবে?",
      "sentenceJp": "明日の午後の天気はどうなりますか。",
      "options": [
        "雨が降る",
        "晴れる",
        "雪が降る",
        "曇り"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "আবহাওয়ার পূর্বাভাসে বিকেলে বৃষ্টি নামবে (雨が降る) বলে সতর্ক করা হয়েছে।"
    },
    {
      "id": "jft1_q26",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_audio",
      "instruction": "দোকানের কথোপকথন শুনে উত্তর দিন।",
      "instructionBn": "শার্টটির মূল্য কুপন বাদে কত ইয়েন?",
      "sentenceJp": "シャツの元の値段はいくらですか。",
      "options": [
        "２０００円",
        "３０００円",
        "４５００円",
        "５０００円"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "দোকানী জানান শার্টটির আসল মূল্য ৩০০০ ইয়েন (３０００円)।"
    },
    {
      "id": "jft1_q27",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_audio",
      "instruction": "ক্লিনিকের নির্দেশ শুনে উত্তর দিন।",
      "instructionBn": "রোগীকে ওষুধ দিনে কয়বার খেতে বলা হয়েছে?",
      "sentenceJp": "薬は１日に何回飲みますか。",
      "options": [
        "１回",
        "２回",
        "３回",
        "４回"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "প্রতিবার খাবারের পর দিনে ৩ বার (３回) খাওয়ার নির্দেশ দেওয়া হয়েছে।"
    },
    {
      "id": "jft1_q28",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_audio",
      "instruction": "লাইব্রেরির কর্মীর নির্দেশ শুনে উত্তর দিন।",
      "instructionBn": "একবারে সর্বোচ্চ কতটি বই ধার নেওয়া যাবে?",
      "sentenceJp": "一度に本を何冊まで借りることができますか。",
      "options": [
        "３冊",
        "５冊",
        "７冊",
        "１０冊"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "লাইব্রেরি কার্ড দিয়ে একবারে সর্বোচ্চ ৫টি বই (５冊) ধার নেওয়া যায়।"
    },
    {
      "id": "jft1_q29",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_audio",
      "instruction": "সুপারমার্কেটের ঘোষণা শুনে উত্তর দিন।",
      "instructionBn": "আজকে কোন বিভাগে বিশেষ মূল্যছাড় চলছে?",
      "sentenceJp": "今日、特別割引があるコーナーはどこですか。",
      "options": [
        "魚コーナー",
        "肉コーナー",
        "野菜コーナー",
        "果物コーナー"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "ঘোষণায় মাছ বিভাগে ২০% ছাড় দেওয়ার কথা জানানো হয়েছে ('魚コーナー')।"
    },
    {
      "id": "jft1_q30",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_audio",
      "instruction": "ফোনের বার্তা শুনে উত্তর দিন।",
      "instructionBn": "তানাকা-সান কী কারণে কল করেছিলেন?",
      "sentenceJp": "田中さんは何のために電話しましたか。",
      "options": [
        "会議の時間を変更するため",
        "飲み会に誘うため",
        "書類を届けるため",
        "体調を聞くため"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "মিটিংয়ের সময় পরিবর্তন করে বিকেলে নেওয়ার অনুরোধ জানাতে তানাকা কল করেছিলেন।"
    },
    {
      "id": "jft1_q31",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_table",
      "instruction": "নোটিশটি পড়ে সঠিক উত্তর দিন।",
      "instructionBn": "প্লাস্টিকের বোতল ফেলার নির্দিষ্ট দিন কোনটি?",
      "passageJp": "【アパートのゴミ出しカレンダー】：\n・月・木曜日：もえるゴミ（生ゴミ・紙くず）\n・水曜日：ペットボトル・缶・ビン（資源ゴミ）\n・第２土曜日：もえないゴミ（陶器・ガラス）\n※朝８時半までに出してください。",
      "passageBn": "অ্যাপার্টমেন্টের আবর্জনা ফেলার সময়সূচি: বুধবারে পেট বোতল, ক্যান ও বোতল সংগ্রহ করা হয়।",
      "sentenceJp": "ペットボトルは何曜日に出しますか。",
      "options": [
        "月曜日",
        "水曜日",
        "木曜日",
        "土曜日"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "ক্যালেন্ডার অনুযায়ী পেট বোতল ফেলার দিন বুধবার ('水曜日')।"
    },
    {
      "id": "jft1_q32",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_notice",
      "instruction": "নোটিশটি পড়ে সঠিক উত্তর দিন।",
      "instructionBn": "ভূমিকম্প মহড়ার সময় ও জমায়েতের স্থান কোনটি?",
      "passageJp": "【避難訓練（ひなんくんれん）のお知らせ】：\n日時：１０月２０日（金）午前１０時〜\n集合場所：中央小学校の校庭\n持ち物：タオル、飲み物\n※雨天の場合は体育館で行います。",
      "passageBn": "দুর্যোগ মহড়ার নোটিশ: ২০ অক্টোবর সকাল ১০টায় চুও এলিমেন্টারি স্কুলের মাঠে সবাইকে জমায়েত হতে হবে।",
      "sentenceJp": "避難訓練はどこに集まりますか。",
      "options": [
        "市役所の前",
        "中央小学校の校庭",
        "駅前広場",
        "公園のベンチ"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "নোটিশে জমায়েতের স্থান হিসেবে চুও এলিমেন্টারি স্কুলের মাঠ ('中央小学校の校庭') নির্দিষ্ট করা হয়েছে।"
    },
    {
      "id": "jft1_q33",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_memo",
      "instruction": "সহকর্মীর রেখে যাওয়া মেমোটি পড়ে উত্তর দিন।",
      "instructionBn": "তানাকা মেমোতে কী করার অনুরোধ জানিয়েছেন?",
      "passageJp": "山田さんへ：\n先ほど佐藤商事の木村様からお電話がありました。至急折り返しお電話をお願いしたいとのことです。\n電話番号：03-1234-5678\nよろしくお願いいたします。田中",
      "passageBn": "ইয়ামাদা-সান: কিমুরা-সান জরুরি কল করতে অনুরোধ করেছেন। ফোন নম্বর: ০৩-১২৩৪-৫৬৭৮। তানাকা।",
      "sentenceJp": "山田さんはこの後、何をしなければなりませんか。",
      "options": [
        "木村様に電話をかける",
        "佐藤商事へ行く",
        "田中に書類を渡す",
        "会議室を予約する"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "মেমোতে বলা হয়েছে কিমুরা-সানকে দ্রুত ফিরতি কল করতে ('木村様に電話をかける')।"
    },
    {
      "id": "jft1_q34",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_menu",
      "instruction": "রেস্তোরাঁর লাঞ্চ অফার দেখে উত্তর দিন।",
      "instructionBn": "কোন সময়ে ফ্রি কফি পাওয়া যাবে?",
      "passageJp": "【ひまわり食堂 ランチサービス】：\n時間：平日午前１１時半〜午後２時まで\n特典：ランチ定食をご注文のお客様全員に、ホットコーヒーまたはウーロン茶を１杯無料でサービスいたします。\n※土日祝日は対象外です。",
      "passageBn": "হিমাওয়ারি রেস্তোরাঁ: সপ্তাহের কর্মদিবসে সকাল ১১:৩০ থেকে দুপুর ২টা পর্যন্ত লাঞ্চ অর্ডার করলে বিনামূল্যে এক কাপ কফি বা চা দেওয়া হবে।",
      "sentenceJp": "ランチサービスで無料になるものは何ですか。",
      "options": [
        "デザート",
        "コーヒーまたはウーロン茶",
        "ご飯のおかわり",
        "サラダ"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "মেনু অনুযায়ী গরম কফি অথবা উলং চা বিনামূল্যে পাওয়া যাবে ('コーヒーまたはウーロン茶')।"
    },
    {
      "id": "jft1_q35",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_schedule",
      "instruction": "ক্লিনিকের সময়সূচি দেখে উত্তর দিন।",
      "instructionBn": "বৃহস্পতিবার বিকেলে ক্লিনিক খোলা থাকে কি না?",
      "passageJp": "【さくら医院 診療案内】：\n・月・火・水・金：午前 9:00-12:30 / 午後 15:00-18:30\n・木・土：午前のみ（午後休診）\n・日曜日・祝日：休診",
      "passageBn": "সাকুরা ক্লিনিক: বৃহস্পতি ও শনিবারে শুধু সকালে খোলা থাকে, বিকেলে বন্ধ।",
      "sentenceJp": "木曜日の午後は診察を受けることができますか。",
      "options": [
        "受けることができる",
        "休診のため受けられない",
        "予約すれば受けられる",
        "午後５時までなら受けられる"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "বৃহস্পতিবার বিকেলে ক্লিনিক বন্ধ থাকে ('休診のため受けられない')।"
    },
    {
      "id": "jft1_q36",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_travel",
      "instruction": "বাসের সময়সূচি ও নিয়মাবলি পড়ে প্রশ্নের উত্তর দিন।",
      "instructionBn": "স্টেশন থেকে বিমানবন্দরে যেতে কত সময় ও ভাড়া লাগবে?",
      "passageJp": "【空港リムジンバスのご案内】：\n中央駅西口３番乗り場より発車いたします。\n所要時間：約４５分（交通状況により遅れる場合があります）\n運賃：大人１２００円、小人６００円（交通系ICカード利用可）\n荷物はお一人様スーツケース２個までお預かり可能です。",
      "passageBn": "বিমানবন্দর বাস: চুও স্টেশন থেকে সময় লাগবে প্রায় ৪৫ মিনিট, ভাড়া প্রাপ্তবয়স্কদের জন্য ১২০০ ইয়েন।",
      "sentenceJp": "中央駅から空港まで大人の運賃と時間はどれですか。",
      "options": [
        "運賃１２００円・約４５分",
        "運賃６００円・約３０分",
        "運賃１５００円・約１時間",
        "運賃２０００円・約４５分"
      ],
      "correctIndex": 0,
      "points": 8,
      "explanation": "নোটিশে লেখা রয়েছে ভাড়া ১২০০ ইয়েন এবং সময় লাগবে ৪৫ মিনিট ('運賃１２００円・約４５分')।"
    },
    {
      "id": "jft1_q37",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_corporate",
      "instruction": "অফিসের প্রশিক্ষণ সূচি পড়ে সঠিক উত্তর দিন।",
      "instructionBn": "প্রশিক্ষণ শুরু হওয়ার কতক্ষণ আগে উপস্থিত হতে হবে?",
      "passageJp": "【新入社員研修（けんしゅう）のご案内】：\n日時：１１月１日（水）９：３０〜１７：００\n場所：本社ビル７階 大会議室\n当日は受付の混雑が予想されますので、開始１５分前の９時１５分までに必ず着席してください。\n筆記用具および身分証明書をご持参ください。",
      "passageBn": "প্রশিক্ষণ নোটিশ: অনুষ্ঠান ৯:৩০ এ শুরু। ভিড় এড়াতে ১৫ মিনিট পূর্বে ৯:১৫ এর মধ্যে অবশ্যই আসন গ্রহণ করতে হবে।",
      "sentenceJp": "研修の会場には何時までに着席しなければなりませんか。",
      "options": [
        "９時００分",
        "９時１５分",
        "９時３０分",
        "９時４５分"
      ],
      "correctIndex": 1,
      "points": 10,
      "explanation": "নোটিশে পরিষ্কার লেখা আছে শুরু হওয়ার ১৫ মিনিট আগে অর্থাৎ ৯টা ১৫ মিনিটের মধ্যে বসতে হবে ('９時１５分')।"
    },
    {
      "id": "jft1_q38",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_essay",
      "instruction": "জাপানে বসবাসের অভিজ্ঞতা সম্পর্কিত অনুচ্ছেদটি পড়ে প্রশ্নের উত্তর দিন।",
      "instructionBn": "লেখক জাপানে এসে সবচেয়ে কোন বিষয়ে মুগ্ধ হয়েছেন?",
      "passageJp": "私は日本に来て１年になります。最初は言葉や文化の違いに戸惑うこともありましたが、職場の同僚や近所の人たちがとても親切にサポートしてくれたおかげで、今では安心して生活できるようになりました。特に日本の街の清潔さと、人々が時間を正確に守る姿勢には本当に感動しています。これからも日本語の勉強を続け、もっと多くの人々と交流したいです。",
      "passageBn": "আমি জাপানে এসেছি ১ বছর হলো। সহকর্মী ও প্রতিবেশীরা খুব সহানুভূতিশীল। বিশেষ করে জাপানের শহরের পরিচ্ছন্নতা এবং সময়ানুবর্তিতা আমাকে গভীরভাবে মুগ্ধ করেছে।",
      "sentenceJp": "筆者が特に感動している日本の特徴は何ですか。",
      "options": [
        "食べ物のおいしさと物価の安さ",
        "街の清潔さと時間を正確に守る姿勢",
        "電車の速さと自然の豊かさ",
        "気候の暖かさと建物の広さ"
      ],
      "correctIndex": 1,
      "points": 10,
      "explanation": "লেখক বিশেষভাবে উল্লেখ করেছেন শহরের পরিচ্ছন্নতা এবং সময়ানুবর্তিতা ('街の清潔さと時間を正確に守る姿勢')।"
    }
  ]
};

// -----------------------------------------------------------------------------
// 2. MOCK TEST 2
// -----------------------------------------------------------------------------
// Keep original JFT_MOCK_TEST_2
const JFT_MOCK_TEST_2 = {
  id: "jft-mock-2",
  title: "JFT-Basic A2 Mock Test 2",
  titleBn: "জেএফটি বেসিক A2 অফিসিয়াল মক টেস্ট - ২ (Irodori ভিত্তিক)",
  source: "Paid Course by Irodori ভিত্তিক কোর্স",
  totalPoints: 250,
  defaultDurationMinutes: 60, // 60 minutes official JFT duration
  passPoints: 200, // 200 / 250 points (80% standard)
  sections: [
    {
      id: "script_vocab",
      name: "Script and Vocabulary Part",
      nameJp: "文字・語彙",
      nameBn: "লিপি ও শব্দভাণ্ডার",
      points: 66,
      questionCount: 10
    },
    {
      id: "expression",
      name: "Expression and Conversation Part",
      nameJp: "会話・表現",
      nameBn: "কথোপকথন ও অভিব্যক্তি",
      points: 66,
      questionCount: 10
    },
    {
      id: "listening",
      name: "Listening Part",
      nameJp: "聴解",
      nameBn: "শ্রবণ দক্ষতা (লিসেনিং)",
      points: 60,
      questionCount: 10
    },
    {
      id: "reading",
      name: "Reading Part",
      nameJp: "読解",
      nameBn: "পঠন বোধগম্যতা (রিডিং)",
      points: 58,
      questionCount: 8
    }
  ],
  questions: [
    // -------------------------------------------------------------------------
    // PART 1: SCRIPT AND VOCABULARY PART (10 Questions, 66 pts)
    // -------------------------------------------------------------------------
    {
      qNum: 1,
      section: "script_vocab",
      sectionName: "Part 1: Script & Vocabulary",
      sectionNameBn: "পর্ব ১: লিপি ও শব্দভাণ্ডার",
      points: 6,
      type: "illustration",
      typeBadge: "第１部: 文字・語彙 (ছবি দেখে সঠিক শব্দ)",
      instruction: "Look at the illustration and choose the correct word.",
      instructionBn: "ছবিটি পর্যবেক্ষণ করে সঠিক শব্দটি বেছে নিন:",
      mediaImg: "assets/mock2/vocab_q1.jpg",
      sentenceJp: "イラストを見て、正しい言葉を１つ選びなさい。",
      sentenceBn: "পিতা-মাতার কোলে নবজাতক শিশুর ছবিটি দেখুন।",
      options: ["りょうしん", "りょしん", "りょうじん"],
      correctIndex: 0,
      correctText: "りょうしん",
      explanation: "সঠিক উত্তর: <strong>りょうしん</strong> (両親 - পিতা-মাতা / মা-বাবা)। দীর্ঘস্বর 'りょう' এবং 'しん' মিলে りょうしん শব্দটি গঠিত।"
    },
    {
      qNum: 2,
      section: "script_vocab",
      sectionName: "Part 1: Script & Vocabulary",
      sectionNameBn: "পর্ব ১: লিপি ও শব্দভাণ্ডার",
      points: 6,
      type: "illustration",
      typeBadge: "第１部: 文字・語彙 (ছবি দেখে সঠিক শব্দ)",
      instruction: "Look at the illustration and choose the correct word.",
      instructionBn: "ছবিটি পর্যবেক্ষণ করে সঠিক শব্দটি বেছে নিন:",
      mediaImg: "assets/mock2/vocab_q2.jpg",
      sentenceJp: "イラストを見て、正しい言葉を１つ選びなさい。",
      sentenceBn: "দুধের প্যাকেট ও এক গ্লাস দুধের ছবিটি দেখুন।",
      options: ["ジャム", "ミルク", "ライス"],
      correctIndex: 1,
      correctText: "ミルク",
      explanation: "সঠিক উত্তর: <strong>ミルク</strong> (দুধ / Milk)। ジャム = জ্যাম, ライス = চাল/ভাত।"
    },
    {
      qNum: 3,
      section: "script_vocab",
      sectionName: "Part 1: Script & Vocabulary",
      sectionNameBn: "পর্ব ১: লিপি ও শব্দভাণ্ডার",
      points: 6,
      type: "illustration",
      typeBadge: "第１部: 文字・語彙 (ছবি দেখে সঠিক শব্দ)",
      instruction: "Look at the illustration and choose the correct word.",
      instructionBn: "ছবিটি পর্যবেক্ষণ করে সঠিক শব্দটি বেছে নিন:",
      mediaImg: "assets/mock2/vocab_q3.jpg",
      sentenceJp: "イラストを見て、正しい言葉を１つ選びなさい。",
      sentenceBn: "মেকআপ করার ছবিটি দেখুন।",
      options: ["おけしょうをします", "ひげをそります", "ふくをぬぎます"],
      correctIndex: 0,
      correctText: "おけしょうをします",
      explanation: "সঠিক উত্তর: <strong>おけしょうをします</strong> (মেকআপ করা / সাজুগুজু করা)। ひげをそります = দাড়ি কামানো, ふくをぬぎます = কাপড় খোলা।"
    },
    {
      qNum: 4,
      section: "script_vocab",
      sectionName: "Part 1: Script & Vocabulary",
      sectionNameBn: "পর্ব ১: লিপি ও শব্দভাণ্ডার",
      points: 6,
      type: "context",
      typeBadge: "第１部: 文字・語彙 (উপযুক্ত শব্দ নির্বাচন)",
      instruction: "Read the sentence and choose the word that fits in ( ) most.",
      instructionBn: "বাক্যটি পড়ে বন্ধনীর ( ) শূন্যস্থানে সবচেয়ে উপযুক্ত শব্দটি বেছে নিন:",
      sentenceJp: "田中さんはまだ（　　）います。待ちましょう。",
      sentenceBn: "তানাকা সান এখনও পোশাক পরিবর্তন করছেন। অপেক্ষা করি চলুন।",
      options: ["きがえて", "きがえます", "きがえる"],
      correctIndex: 0,
      correctText: "きがえて",
      explanation: "সঠিক উত্তর: <strong>きがえて</strong>। বাক্যটিতে চলমান অবস্থা বোঝাতে '～ています' কাঠামো অনুযায়ী '田中さんはまだ着替えています' হবে।"
    },
    {
      qNum: 5,
      section: "script_vocab",
      sectionName: "Part 1: Script & Vocabulary",
      sectionNameBn: "পর্ব ১: লিপি ও শব্দভাণ্ডার",
      points: 6,
      type: "context",
      typeBadge: "第１部: 文字・語彙 (উপযুক্ত শব্দ নির্বাচন)",
      instruction: "Read the sentence and choose the word that fits in ( ) most.",
      instructionBn: "বাক্যটি পড়ে বন্ধনীর ( ) শূন্যস্থানে সবচেয়ে উপযুক্ত শব্দটি বেছে নিন:",
      sentenceJp: "雨がやんだら、母と（　　）と思っています。",
      sentenceBn: "বৃষ্টি থামলে মায়ের সাথে বাইরে যাওয়ার ইচ্ছে করছি।",
      options: ["出かけよう", "出かけない", "出かけてる"],
      correctIndex: 0,
      correctText: "出かけよう",
      explanation: "সঠিক উত্তর: <strong>出かけよう</strong>। ব্যাকরণ কাঠামো '〜（意向形）と思っています' (ইচ্ছাসূচক রূপ + と思っています) অনুসারে 出かける এর ইচ্ছাসূচক রূপ '出かけよう' বসেছে।"
    },
    {
      qNum: 6,
      section: "script_vocab",
      sectionName: "Part 1: Script & Vocabulary",
      sectionNameBn: "পর্ব ১: লিপি ও শব্দভাণ্ডার",
      points: 6,
      type: "context",
      typeBadge: "第１部: 文字・語彙 (উপযুক্ত শব্দ নির্বাচন)",
      instruction: "Read the sentence and choose the word that fits in ( ) most.",
      instructionBn: "বাক্যটি পড়ে বন্ধনীর ( ) শূন্যস্থানে সবচেয়ে উপযুক্ত শব্দটি বেছে নিন:",
      sentenceJp: "手にけがを（　　）しました。",
      sentenceBn: "হাতে আঘাত পেয়ে বসেছি/আঘাত লেগে গেছে।",
      options: ["しに", "して", "した"],
      correctIndex: 1,
      correctText: "して",
      explanation: "সঠিক উত্তর: <strong>して</strong>। '手にけがをしてしまいました' (て-ফর্ম + しまいました) গঠনে 'して' যুক্ত হয়েছে।"
    },
    {
      qNum: 7,
      section: "script_vocab",
      sectionName: "Part 1: Script & Vocabulary",
      sectionNameBn: "পর্ব ১: লিপি ও শব্দভাণ্ডার",
      points: 6,
      type: "reading",
      typeBadge: "第１部: 文字・語彙 (কাঞ্জির হিরাগানা পঠন)",
      instruction: "How do you write the underlined kanji word in hiragana. choose the correct one.",
      instructionBn: "বন্ধনীবদ্ধ কাঞ্জি শব্দটির সঠিক হিরাগানা উচ্চারণ নির্বাচন করুন:",
      sentenceJp: "このしまには電気も【水道】もなくて、生活はとても不便です。",
      sentenceBn: "এই দ্বীপে বিদ্যুৎ এবং পানির পাইপলাইন সরবরাহও নেই, জীবনযাপন খুবই অসুবিধা।",
      options: ["みずみち", "すいどう", "すいみち"],
      correctIndex: 1,
      correctText: "すいどう",
      explanation: "সঠিক উচ্চারণ: <strong>すいどう</strong> (水道 - খাবার পানির পাইপলাইন / ওয়াটার সাপ্লাই)।"
    },
    {
      qNum: 8,
      section: "script_vocab",
      sectionName: "Part 1: Script & Vocabulary",
      sectionNameBn: "পর্ব ১: লিপি ও শব্দভাণ্ডার",
      points: 6,
      type: "reading",
      typeBadge: "第１部: 文字・語彙 (কাঞ্জির হিরাগানা পঠন)",
      instruction: "How do you write the underlined kanji word in hiragana. choose the correct one.",
      instructionBn: "বন্ধনীবদ্ধ কাঞ্জি শব্দটির সঠিক হিরাগানা উচ্চারণ নির্বাচন করুন:",
      sentenceJp: "【病院】はどこですか。",
      sentenceBn: "হাসপাতালটি কোথায়?",
      options: ["びょういん", "びよういん", "びよいん"],
      correctIndex: 0,
      correctText: "びょういん",
      explanation: "সঠিক উচ্চারণ: <strong>びょういん</strong> (病院 - হাসপাতাল)। উল্লেখ্য, びよういん (美容院) অর্থ হেয়ার স্যালন বা বিউটি পার্লার।"
    },
    {
      qNum: 9,
      section: "script_vocab",
      sectionName: "Part 1: Script & Vocabulary",
      sectionNameBn: "পর্ব ১: লিপি ও শব্দভাণ্ডার",
      points: 9,
      type: "grammar",
      typeBadge: "第１部: 文字・語彙 (বিশেষণ ও ব্যাকরণিক রূপ)",
      instruction: "Read the sentence and choose the kanji word that fits in ( ) most.",
      instructionBn: "বাক্যের শূন্যস্থানে অর্থের সঙ্গতি অনুযায়ী সবচেয়ে সঠিক রূপটি বেছে নিন:",
      sentenceJp: "田中さんは今日とても（　　）そうですね。何かいいことがあったんです。",
      sentenceBn: "তানাকা সানকে আজ খুব উৎফুল্ল/আনন্দিত দেখাচ্ছে। নিশ্চয়ই ভালো কোনো ঘটনা ঘটেছে।",
      options: ["たのしく", "たのしがる", "たのし"],
      correctIndex: 2,
      correctText: "たのし",
      explanation: "সঠিক উত্তর: <strong>たのし</strong>। ই-বিশেষণ 楽しい (আনন্দদায়ক) এর 'い' বাদ দিয়ে '〜そう' যুক্ত হয়ে 楽しそう (আনন্দিত বা উৎফুল্ল মনে হওয়া) গঠিত হয়।"
    },
    {
      qNum: 10,
      section: "script_vocab",
      sectionName: "Part 1: Script & Vocabulary",
      sectionNameBn: "পর্ব ১: লিপি ও শব্দভাণ্ডার",
      points: 9,
      type: "vocabulary",
      typeBadge: "第１部: 文字・語彙 (শব্দার্থ ও সময় অভিব্যক্তি)",
      instruction: "Read the sentence and choose the kanji word that fits in ( ) most.",
      instructionBn: "বাক্যের শূন্যস্থানে সবচেয়ে সঠিক শব্দটি বেছে নিন:",
      sentenceJp: "私の国は（　　）暑いです。",
      sentenceBn: "আমার দেশে সারা বছরই গরম থাকে।",
      options: ["一年中", "一年間", "一年"],
      correctIndex: 0,
      correctText: "一年中",
      explanation: "সঠিক উত্তর: <strong>一年中</strong> (いちねんじゅう - সারা বছর ধরে / বছরজুড়ে)। 'আমার দেশে সারা বছর গরম' বোঝাতে 一年中 ব্যবহৃত হয়।"
    },

    // -------------------------------------------------------------------------
    // PART 2: EXPRESSION AND CONVERSATION PART (10 Questions, 66 pts)
    // -------------------------------------------------------------------------
    {
      qNum: 11,
      section: "expression",
      sectionName: "Part 2: Expression and Conversation",
      sectionNameBn: "পর্ব ২: কথোপকথন ও অভিব্যক্তি",
      points: 6,
      type: "dialogue",
      typeBadge: "第２部: 会話・表現 (কথোপকথন ও প্রশ্নবোধক শব্দ)",
      instruction: "会話を読んで、(　) に入る最もよい表現を選びなさい。",
      instructionBn: "কথোপকথনটি পড়ে শূন্যস্থানে সবচেয়ে মানানসই শব্দটি বেছে নিন:",
      dialogue: [
        { speaker: "A", text: "くつうりばは（　　）ですか。" },
        { speaker: "B", text: "にかいです。" }
      ],
      sentenceJp: "A: くつうりばは（　　）ですか。\nB: にかいです。",
      sentenceBn: "A: জুতার বিক্রয়কেন্দ্রটি কত তলায়?\nB: দুই তলায়।",
      options: ["なんがい", "なにがい", "なにかい"],
      correctIndex: 0,
      correctText: "なんがい",
      explanation: "সঠিক উত্তর: <strong>なんがい</strong> (何階 - কত তলা)। তলা গণনার ক্ষেত্রে 何階 (なんがい) ব্যবহৃত হয়।"
    },
    {
      qNum: 12,
      section: "expression",
      sectionName: "Part 2: Expression and Conversation",
      sectionNameBn: "পর্ব ২: কথোপকথন ও অভিব্যক্তি",
      points: 6,
      type: "dialogue",
      typeBadge: "第２部: 会話・表現 (আদান-প্রদান ক্রিয়ারূপ)",
      instruction: "時計についての会話を読んで、(　) に入る最もよい表現を選びなさい。",
      instructionBn: "ঘড়ি সংক্রান্ত কথোপকথনটি পড়ে শূন্যস্থানের সঠিক ক্রিয়া রূপটি বেছে নিন:",
      dialogue: [
        { speaker: "A", text: "この時計すてきですね。" },
        { speaker: "B", text: "ありがとうございます。" },
        { speaker: "A", text: "どこで買ったんですか。" },
        { speaker: "B", text: "父が誕生日に（　　）。" }
      ],
      sentenceJp: "A: この時計すてきですね。\nB: ありがとうございます。\nA: どこで買ったんですか。\nB: 父が誕生日に（　　）。",
      sentenceBn: "A: এই ঘড়িটা চমৎকার তো!\nB: ধন্যবাদ।\nA: কোথা থেকে কিনেছেন?\nB: জন্মদিনে বাবা আমাকে উপহার দিয়েছেন।",
      options: ["あげました", "くれました", "もらいました"],
      correctIndex: 1,
      correctText: "くれました",
      explanation: "সঠিক উত্তর: <strong>くれました</strong>। অন্য কেউ আমাকে কোনো কিছু দিলে '〜が私にくれました' (父がくれました) ব্যবহৃত হয়। 'あげました' অন্যের বেলায় এবং 'もらいました' ক্ষেত্রে কর্তা '私は' হতো।"
    },
    {
      qNum: 13,
      section: "expression",
      sectionName: "Part 2: Expression and Conversation",
      sectionNameBn: "পর্ব ২: কথোপকথন ও অভিব্যক্তি",
      points: 6,
      type: "dialogue",
      typeBadge: "第２部: 会話・表現 (প্রস্তাব ও আমন্ত্রণ)",
      instruction: "映画についての会話を読んで、（　）に入る最もよい表現を選びなさい。",
      instructionBn: "সিনেমা দেখতে যাওয়ার কথোপকথনটি পড়ে শূন্যস্থানে সঠিক বাক্যটি বেছে নিন:",
      dialogue: [
        { speaker: "田中", text: "リンさん、ちょっといいですか。" },
        { speaker: "リン", text: "はい。" },
        { speaker: "田中", text: "今週の日曜日に映画を見に行きませんか。" },
        { speaker: "リン", text: "はい、いいですね。行きましょう。" },
        { speaker: "田中", text: "では、映画館で（　　）。" },
        { speaker: "リン", text: "10時ですね。分かりました。" }
      ],
      sentenceJp: "田中: では、映画館で（　　）。\nリン: 10時ですね。分かりました。",
      sentenceBn: "তানাকা: তাহলে সিনেমা হলে সকাল ১০টায় দেখা করি চলুন।\nরিন: ১০টায় তো, বুঝতে পেরেছি।",
      options: ["午前10時に会いたいです", "午前10時に会わなければなりません", "午前10時に会いましょう"],
      correctIndex: 2,
      correctText: "午前10時に会いましょう",
      explanation: "সঠিক উত্তর: <strong>午前10時に会いましょう</strong> (সকাল ১০টায় দেখা করি চলুন)। পারস্পরিক সম্মতিতে সময় নির্ধারণের ক্ষেত্রে 〜ましょう ব্যবহৃত হয়।"
    },
    {
      qNum: 14,
      section: "expression",
      sectionName: "Part 2: Expression and Conversation",
      sectionNameBn: "পর্ব ২: কথোপকথন ও অভিব্যক্তি",
      points: 6,
      type: "dialogue",
      typeBadge: "第２部: 会話・表現 (দোকানে দাম জিজ্ঞাসা)",
      instruction: "シャツの買い物についての会話を読んで、(　) に入る最もよいものを選びなさい。",
      instructionBn: "শার্ট কেনার কথোপকথনটি পড়ে লাল বক্সের শূন্যস্থানের সঠিক প্রশ্নটি নির্বাচন করুন:",
      dialogue: [
        { speaker: "A", text: "昨日シャツを買いました。" },
        { speaker: "B", text: "何まい買いましたか。" },
        { speaker: "A", text: "2まい買いました。" },
        { speaker: "B", text: "（　　）" },
        { speaker: "A", text: "2まいで5000円でした。" }
      ],
      sentenceJp: "A: 昨日シャツを買いました。\nB: 何まい買いましたか。\nA: 2まい買いました。\nB: （　　）\nA: 2まいで5000円でした。",
      sentenceBn: "A: গতকাল শার্ট কিনেছি।\nB: কয়টা কিনেছেন?\nA: ২টি কিনেছি।\nB: দাম কত পড়েছে?\nA: ২টির দাম ৫,০০০ ইয়েন ছিল।",
      options: ["いつでしたか", "いくらになりましたか", "なんまいでしたか"],
      correctIndex: 1,
      correctText: "いくらになりましたか",
      explanation: "সঠিক উত্তর: <strong>いくらになりましたか</strong> (দাম কত হয়েছে / কত লেগেছে?)। উত্তরে ২টিতে ৫০০০ ইয়েন বলা হয়েছে, তাই দাম জানতে চাওয়ার প্রশ্নটিই সঠিক।"
    },
    {
      qNum: 15,
      section: "expression",
      sectionName: "Part 2: Expression and Conversation",
      sectionNameBn: "পর্ব ২: কথোপকথন ও অভিব্যক্তি",
      points: 6,
      type: "dialogue",
      typeBadge: "第２部: 会話・表現 (উদ্দেশ্য ও সৌজন্যমূলক ভাব)",
      instruction: "会話を読んで、（　）に入る最もよい組み合わせを選びなさい。",
      instructionBn: "কথোপকথনটি পড়ে শূন্যস্থান দুটির জন্য সবচেয়ে উপযুক্ত জোড়া নির্বাচন করুন:",
      sentenceJp: "A: 山川さんの誕生日にこのさいふをあげる（　１　）。\nB: そうですか。きっとよろこんで使って（　２　）でしょう。",
      sentenceBn: "A: ইয়ামাকাওয়া সানের জন্মদিনে এই মানিব্যাগটি উপহার দেওয়ার ইচ্ছে আছে।\nB: তাই বুঝি! নিশ্চয়ই উনি খুশি হয়ে ব্যবহার করবেন।",
      options: ["ほしいです、あげる", "たいです、つくる", "つもりです、くれる"],
      correctIndex: 2,
      correctText: "つもりです、くれる",
      explanation: "সঠিক উত্তর: <strong>つもりです、くれる</strong> (あげるつもりです = দেওয়ার পরিকল্পনা/ইচ্ছে আছে; 使ってくれるでしょう = খুশি হয়ে ব্যবহার করে দেবেন)।"
    },
    {
      qNum: 16,
      section: "expression",
      sectionName: "Part 2: Expression and Conversation",
      sectionNameBn: "পর্ব ২: কথোপকথন ও অভিব্যক্তি",
      points: 6,
      type: "dialogue",
      typeBadge: "第２部: 会話・表現 (সহানুভূতি ও কুশল বিনিময়)",
      instruction: "Two friends are talking in a restaurant. Read the dialog and choose the expression that fits the most.",
      instructionBn: "রেস্টুরেন্টে দুই বন্ধুর কথোপকথন পড়ে শুরুর সঠিক বাক্যটি নির্বাচন করুন:",
      dialogue: [
        { speaker: "A", text: "（　　）。具合が悪そうですね。" },
        { speaker: "B", text: "ええ、ちょっとあたまがいたくて。" },
        { speaker: "A", text: "大丈夫ですか。" },
        { speaker: "B", text: "すみません、休んでもいいですか。" }
      ],
      sentenceJp: "A: （　　）。具合が悪そうですね。\nB: ええ、ちょっとあたまがいたくて。",
      sentenceBn: "A: কী হয়েছে আপনার? শরীর খারাপ মনে হচ্ছে।\nB: হ্যাঁ, মাথাটা একটু ব্যথা করছে।",
      options: ["どうもありがとう", "はじめまして", "どうしたんですか"],
      correctIndex: 2,
      correctText: "どうしたんですか",
      explanation: "সঠিক উত্তর: <strong>どうしたんですか</strong> (কী হয়েছে আপনার?)। কারো অসুস্থ ভাব দেখে সহানুভূতি নিয়ে জিজ্ঞাসা করতে 'どうしたんですか' বলা হয়।"
    },
    {
      qNum: 17,
      section: "expression",
      sectionName: "Part 2: Expression and Conversation",
      sectionNameBn: "পর্ব ২: কথোপকথন ও অভিব্যক্তি",
      points: 6,
      type: "dialogue",
      typeBadge: "第２部: 会話・表現 (পার্টিকেল ও সময় সামঞ্জস্য)",
      instruction: "Two friends are talking about meeting time. Read the dialog and choose the phrase that fits the most.",
      instructionBn: "সাক্ষাতের সময় নির্ধারণের কথোপকথন পড়ে শূন্যস্থানের সঠিক পার্টিকেল দুটি বেছে নিন:",
      dialogue: [
        { speaker: "A", text: "土曜日、10時（　１　）どうですか。" },
        { speaker: "B", text: "すみません。10時はちょっと...。10時半（　２　）いいですか。" },
        { speaker: "A", text: "ええ、いいですよ。" }
      ],
      sentenceJp: "A: 土曜日、10時（　１　）どうですか。\nB: すみません。10時はちょっと...。10時半（　２　）いいですか。\nA: ええ、いいですよ。",
      sentenceBn: "A: শনিবার ১০টায় হলে কেমন হয়?\nB: মাফ করবেন, ১০টায় একটু সমস্যা... সাড়ে ১০টায় হলে চলবে কি?\nA: হ্যাঁ, কোনো সমস্যা নেই।",
      options: ["が、では", "は、でも", "も、でわ"],
      correctIndex: 1,
      correctText: "は、でも",
      explanation: "সঠিক উত্তর: <strong>は、でも</strong> (10時はどうですか = ১০টায় কেমন হয়? / 10時半でもいいですか = সাড়ে ১০টায় হলেও চলবে কি?)।"
    },
    {
      qNum: 18,
      section: "expression",
      sectionName: "Part 2: Expression and Conversation",
      sectionNameBn: "পর্ব ২: কথোপকথন ও অভিব্যক্তি",
      points: 6,
      type: "dialogue",
      typeBadge: "第２部: 会話・表現 (শর্ত ও নিয়মিত অভ্যাস)",
      instruction: "会話を読んで、(　) に入る最もよいものを選びなさい。",
      instructionBn: "কথোপকথনটি পড়ে শূন্যস্থানে সবচেয়ে সঠিক ব্যাকরণিক রূপটি নির্বাচন করুন:",
      dialogue: [
        { speaker: "A", text: "毎日朝ごはんを食べますか。" },
        { speaker: "B", text: "ええ、どんなに（　　）、きちんと食べます。" }
      ],
      sentenceJp: "A: 毎日朝ごはんを食べますか。\nB: ええ、どんなに（　　）、きちんと食べます。",
      sentenceBn: "A: আপনি কি প্রতিদিন সকালের নাস্তা খান?\nB: হ্যাঁ, যতই ব্যস্ত থাকি না কেন, নিয়ম করে নাস্তা খাই।",
      options: ["いそがしくても", "いそがしいのに", "いそがしいと"],
      correctIndex: 0,
      correctText: "いそがしくても",
      explanation: "সঠিক উত্তর: <strong>いそがしくても</strong>। 'どんなに〜ても' (যতই ... হোক না কেন) ব্যাকরণ কাঠামোতে ই-অ্যাডজেক্টিভ 忙しい পরিবর্তিত হয়ে '忙しくても' হয়।"
    },
    {
      qNum: 19,
      section: "expression",
      sectionName: "Part 2: Expression and Conversation",
      sectionNameBn: "পর্ব ২: কথোপকথন ও অভিব্যক্তি",
      points: 9,
      type: "dialogue",
      typeBadge: "第２部: 会話・表現 (ইচ্ছা ও কারণ ব্যাখ্যা)",
      instruction: "みちこさんとリンさんの会話を読んで、（　）に入る最もよい表現を選びなさい。",
      instructionBn: "মিচিকো ও রিনের কথোপকথন পড়ে শূন্যস্থানে সবচেয়ে উপযুক্ত উক্তিটি বেছে নিন:",
      dialogue: [
        { speaker: "みちこ", text: "リンさんはどこへ行きたいです。" },
        { speaker: "リン", text: "（　　）。" },
        { speaker: "みちこ", text: "あ、京都ですか。きれいな町ですね。" },
        { speaker: "リン", text: "ええ、小さいお寺やじんじゃを見たいです。" }
      ],
      sentenceJp: "みちこ: リンさんはどこへ行きたいです。\nリン: （　　）。\nみちこ: あ、京都ですか。きれいな町ですね。",
      sentenceBn: "মিচিকো: রিন সান কোথায় যেতে চান?\nরিন: কিয়োটো যেতে চাই।\nমিচিকো: ওহ, কিয়োটো? সুন্দর এক শহর তো!",
      options: ["京都へ行きます。", "京都へ行かなければなりません。", "京都へ行きたいんです。"],
      correctIndex: 2,
      correctText: "京都へ行きたいんです。",
      explanation: "সঠিক উত্তর: <strong>京都へ行きたいんです。</strong>। নিজের ইচ্ছা ও কারণ প্রকাশের স্বাভাবিক জাপানি সংলাপে 〜たいんです ব্যবহৃত হয়।"
    },
    {
      qNum: 20,
      section: "expression",
      sectionName: "Part 2: Expression and Conversation",
      sectionNameBn: "পর্ব ২: কথোপকথন ও অভিব্যক্তি",
      points: 9,
      type: "dialogue",
      typeBadge: "第２部: 会話・表現 (নম্র অতীত নেতিবাচক রূপ)",
      instruction: "会話を読んで、（　）に入る最もよい表現を選びなさい。",
      instructionBn: "কথোপকথনটি পড়ে শূন্যস্থানে সবচেয়ে উপযুক্ত উত্তরটি বেছে নিন:",
      dialogue: [
        { speaker: "A", text: "あたらしいかばんね。たかったでしょう。" },
        { speaker: "B", text: "いいえ、（　　）よ。" }
      ],
      sentenceJp: "A: あたらしいかばんね。たかったでしょう。\nB: いいえ、（　　）よ。",
      sentenceBn: "A: নতুন ব্যাগ তো! অনেক দামি ছিল নিশ্চয়ই?\nB: না, অত বেশি দামি ছিল না।",
      options: ["とてもたかからです。", "たいへんたかいです。", "あまりたかくありませんでした"],
      correctIndex: 2,
      correctText: "あまりたかくありませんでした",
      explanation: "সঠিক উত্তর: <strong>あまりたかくありませんでした</strong>। 'いいえ' এবং 'あまり〜ない' এর অতীত নেতিবাচক রূপ হিসেবে 'あまり高くありませんでした' (অত বেশি দামি ছিল না) সঠিক।"
    },

    // -------------------------------------------------------------------------
    // PART 3: LISTENING PART (10 Questions, 60 pts)
    // -------------------------------------------------------------------------
    {
      qNum: 21,
      section: "listening",
      sectionName: "Part 3: Listening Part",
      sectionNameBn: "পর্ব ৩: শ্রবণ দক্ষতা (লিসেনিং)",
      points: 6,
      type: "listening",
      typeBadge: "第３部: 聴解 (লিসেনিং দৃশ্যপট ১)",
      instruction: "問題を聞いて、正しい答えを１つ選びなさい。",
      instructionBn: "১। দুই জন কথা বলছে। তারা কোথায় প্রবেশ করবে?",
      isListening: true,
      script: [
        ["男", "ちょっと疲れましたね。あのカフェに入りましょうか。"],
        ["女", "そうですね。コーヒーを飲みながら休みましょう。"]
      ],
      sentenceJp: "二人が話しています。どこに入りますか。",
      sentenceBn: "লিসেনিং অডিও শুনে সঠিক বিকল্প নির্বাচন করুন।",
      options: ["カフェ・お店 (ক্যাফে/দোকান)", "橋・神社 (সেতু/মন্দির)", "伝統的な家 (ঐতিহ্যবাহী বাড়ি)"],
      correctIndex: 0,
      correctText: "カフェ・お店 (ক্যাফে/দোকান)",
      explanation: "সঠিক উত্তর: <strong>カフェ・お店 (ক্যাফে/দোকান)</strong>। কথোপকথন অনুযায়ী তারা প্রথমে বিশ্রামের জন্য ক্যাফেতে ('カフェに入りましょうか') প্রবেশ করবে।"
    },
    {
      qNum: 22,
      section: "listening",
      sectionName: "Part 3: Listening Part",
      sectionNameBn: "পর্ব ৩: শ্রবণ দক্ষতা (লিসেনিং)",
      points: 6,
      type: "listening",
      typeBadge: "第３部: 聴解 (লিসেনিং দৃশ্যপট ২)",
      instruction: "問題を聞いて、正しい答えを１つ選びなさい。",
      instructionBn: "২। একজন পুরুষ ও একজন মহিলা কথা বলছে। মহিলাটি প্রথমে কি করবে?",
      isListening: true,
      script: [
        ["男", "もうすぐ出かける時間ですよ。その前に銀行へ行きますか。"],
        ["女", "ううん、おなかがすいたから、まず近くのレストランでごはんを食べます。"]
      ],
      sentenceJp: "男の人と女の人が話しています。女の人はまず何をしますか。",
      sentenceBn: "লিসেনিং অডিও শুনে সঠিক বিকল্প নির্বাচন করুন।",
      options: ["レストランで食事する (রেস্টুরেন্টে খাবার খাওয়া)", "すぐに出かける (রাস্তায় বের হওয়া)", "お寺へ行く (মন্দিরে যাওয়া)"],
      correctIndex: 0,
      correctText: "レストランで食事する (রেস্টুরেন্টে খাবার খাওয়া)",
      explanation: "সঠিক উত্তর: <strong>レストランで食事する (রেস্টুরেন্টে খাবার খাওয়া)</strong>। মহিলাটি অন্য কোথাও যাওয়ার পূর্বে প্রথমে খাবার খাওয়ার ('まずごはんを食べます') সিদ্ধান্ত নেয়।"
    },
    {
      qNum: 23,
      section: "listening",
      sectionName: "Part 3: Listening Part",
      sectionNameBn: "পর্ব ৩: শ্রবণ দক্ষতা (লিসেনিং)",
      points: 6,
      type: "listening",
      typeBadge: "第３部: 聴解 (লিসেনিং দৃশ্যপট ৩)",
      instruction: "問題を聞いて、正しい答えを１つ選びなさい。",
      instructionBn: "৩। শিক্ষার্থীরা কথা বলছে। তারা কি সম্পর্কে কথা বলছে?",
      isListening: true,
      script: [
        ["学生A", "日本では先生に会ったとき、頭を下げてあいさつしますね。"],
        ["学生B", "ええ、お辞儀のしかたや丁寧なあいさつはとても大切ですね。"]
      ],
      sentenceJp: "学生たちが話しています。何について話していますか。",
      sentenceBn: "লিসেনিং অডিও শুনে সঠিক বিকল্প নির্বাচন করুন।",
      options: ["あいさつとマナー (অভিবাদন ও আদব-কায়দা)", "食べ物とお茶 (খাবার ও চা)", "伝統的な服 (ঐতিহ্যবাহী পোশাক)", "建物・建築 (ভবন/স্থাপত্য)"],
      correctIndex: 0,
      correctText: "あいさつとマナー (অভিবাদন ও আদব-কায়দা)",
      explanation: "সঠিক উত্তর: <strong>あいさつとマナー (অভিবাদন ও আদব-কায়দা)</strong> (জাপানি অভিবাদন ও আদব-কায়দা সংস্কৃতি সম্পর্কে আলোচনা)।"
    },
    {
      qNum: 24,
      section: "listening",
      sectionName: "Part 3: Listening Part",
      sectionNameBn: "পর্ব ৩: শ্রবণ দক্ষতা (লিসেনিং)",
      points: 6,
      type: "listening",
      typeBadge: "第３部: 聴解 (লিসেনিং দৃশ্যপট ৪)",
      instruction: "問題を聞いて、正しい答えを１つ選びなさい。",
      instructionBn: "৪। একজন পুরুষ ও একজন মহিলা কথা বলছে। পুরুষটি কি করেন?",
      isListening: true,
      script: [
        ["女", "支払いは現金にしますか。"],
        ["男", "いいえ、クレジットカードで払います。ここで使えますか。"],
        ["女", "はい、使えますよ。"]
      ],
      sentenceJp: "男の人と女の人が話しています。男の人は何をしますか。",
      sentenceBn: "লিসেনিং অডিও শুনে সঠিক বিকল্প নির্বাচন করুন।",
      options: ["ノートパソコンを修理する (ল্যাপটপ মেরামত)", "インターネットで注文する (অনলাইন অর্ডার)", "クレジットカードで払う (ক্রেডিট কার্ড দিয়ে পেমেন্ট)", "会社で仕事をする (অফিসে কাজ)"],
      correctIndex: 2,
      correctText: "クレジットカードで払う (ক্রেডিট কার্ড দিয়ে পেমেন্ট)",
      explanation: "সঠিক উত্তর: <strong>クレジットカードで払う (ক্রেডিট কার্ড দিয়ে পেমেন্ট)</strong> (クレジットカード / ক্রেডিট কার্ড দিয়ে বিল পরিশোধ)।"
    },
    {
      qNum: 25,
      section: "listening",
      sectionName: "Part 3: Listening Part",
      sectionNameBn: "পর্ব ৩: শ্রবণ দক্ষতা (লিসেনিং)",
      points: 6,
      type: "listening",
      typeBadge: "第３部: 聴解 (লিসেনিং দৃশ্যপট ৫)",
      instruction: "問題を聞いて、正しい答えを１つ選びなさい。",
      instructionBn: "৫। একজন পুরুষ ও একজন মহিলা কথা বলছে। কি ঘটেছে?",
      isListening: true,
      script: [
        ["女", "すみません、さっきからエアコンから変な音がします。"],
        ["男", "本当ですね。ちょっと見に行きましょう。"]
      ],
      sentenceJp: "男の人と女の人が話しています。何がありましたか。",
      sentenceBn: "লিসেনিং অডিও শুনে সঠিক বিকল্প নির্বাচন করুন।",
      options: ["掃除機が壊れた (ভ্যাকুয়াম ক্লিনার ভেঙে গেছে)", "トイレの調子が悪い (টয়লেটের সমস্যা)", "機械から変な音がする (শব্দ/যন্ত্রপাতি থেকে অদ্ভুত শব্দ হচ্ছে)", "洗濯機が動かない (ওয়াশিং মেশিন চলছে না)"],
      correctIndex: 2,
      correctText: "機械から変な音がする (শব্দ/যন্ত্রপাতি থেকে অদ্ভুত শব্দ হচ্ছে)",
      explanation: "সঠিক উত্তর: <strong>機械から変な音がする (শব্দ/যন্ত্রপাতি থেকে অদ্ভুত শব্দ হচ্ছে)</strong> (おとがします / অদ্ভুত শব্দ বের হচ্ছে)।"
    },
    {
      qNum: 26,
      section: "listening",
      sectionName: "Part 3: Listening Part",
      sectionNameBn: "পর্ব ৩: শ্রবণ দক্ষতা (লিসেনিং)",
      points: 6,
      type: "listening",
      typeBadge: "第３部: 聴解 (লিসেনিং দৃশ্যপট ৬)",
      instruction: "問題を聞いて、正しい答えを１つ選びなさい。",
      instructionBn: "৬। একজন পুরুষ ও একজন মহিলা কথা বলছে। মহিলাটি কি করতে পছন্দ করে?",
      isListening: true,
      script: [
        ["男", "休みの日はいつも何をしていますか。"],
        ["女", "家で好きな音楽を聞くのがいちばん好きです。リラックスできますから。"]
      ],
      sentenceJp: "男の人と女の人が話しています。女の人は何をするのが好きですか。",
      sentenceBn: "লিসেনিং অডিও শুনে সঠিক বিকল্প নির্বাচন করুন।",
      options: ["音楽を聞くこと (গান শোনা/মিউজিক)", "友達と話すこと (বন্ধুদের সাথে আড্ডা)", "パソコンを見ること (কম্পিউটার দেখা)", "買い物をすること (কেনাকাটা করা)"],
      correctIndex: 0,
      correctText: "音楽を聞くこと (গান শোনা/মিউজিক)",
      explanation: "সঠিক উত্তর: <strong>音楽を聞くこと (গান শোনা/মিউজিক)</strong> (গান/মিউজিক শোনা পছন্দ করেন)।"
    },
    {
      qNum: 27,
      section: "listening",
      sectionName: "Part 3: Listening Part",
      sectionNameBn: "পর্ব ৩: শ্রবণ দক্ষতা (লিসেনিং)",
      points: 6,
      type: "listening",
      typeBadge: "第３部: 聴解 (লিসেনিং দৃশ্যপট ৭)",
      instruction: "問題を聞いて、正しい答えを１つ選びなさい。",
      instructionBn: "৭। একজন পুরুষ ও একজন মহিলা কথা বলছে। মহিলাটি কি করছে?",
      isListening: true,
      script: [
        ["男", "あれ、鈴木さんはどこですか。"],
        ["女", "トイレの水が流れにくいそうなので、今、トイレの調子を確認しています。"]
      ],
      sentenceJp: "男の人と女の人が話しています。女の人は何をしていますか。",
      sentenceBn: "লিসেনিং অডিও শুনে সঠিক বিকল্প নির্বাচন করুন।",
      options: ["部屋を掃除している (ঘর পরিষ্কার করছে)", "トイレの調子を確認している (টয়লেটের অবস্থা পরীক্ষা করছে)", "洗濯機に服を入れている (ওয়াশিং মেশিনে কাপড় দিচ্ছে)", "機械を修理している (মেরামত করছে)"],
      correctIndex: 1,
      correctText: "トイレの調子を確認している (টয়লেটের অবস্থা পরীক্ষা করছে)",
      explanation: "সঠিক উত্তর: <strong>トイレの調子を確認している (টয়লেটের অবস্থা পরীক্ষা করছে)</strong> (ちょうしがわるい টয়লেট চেক করা)।"
    },
    {
      qNum: 28,
      section: "listening",
      sectionName: "Part 3: Listening Part",
      sectionNameBn: "পর্ব ৩: শ্রবণ দক্ষতা (লিসেনিং)",
      points: 6,
      type: "listening",
      typeBadge: "第３部: 聴解 (লিসেনিং দৃশ্যপট ৮)",
      instruction: "問題を聞いて、正しい答えを１つ選びなさい。",
      instructionBn: "৮। ডাক্তার কথা বলছেন। অসুস্থ মানুষটি প্রথমে কি করবেন?",
      isListening: true,
      script: [
        ["医者", "薬を出す前に、まず診察室で体の調子をくわしく見ましょう。それから検査をします。"]
      ],
      sentenceJp: "医者が話しています。病気の人はまず何をしますか。",
      sentenceBn: "লিসেনিং অডিও শুনে সঠিক বিকল্প নির্বাচন করুন।",
      options: ["薬を買って飲む (ওষুধ কিনে খাবেন)", "家でゆっくり休む (বিশ্রাম নিবেন)", "医者の診察・相談を受ける (চেকআপ ও পরামর্শ নেওয়া)", "軽い運動をする (ব্যায়াম করা)"],
      correctIndex: 2,
      correctText: "医者の診察・相談を受ける (চেকআপ ও পরামর্শ নেওয়া)",
      explanation: "সঠিক উত্তর: <strong>医者の診察・相談を受ける (চেকআপ ও পরামর্শ নেওয়া)</strong> (চিকিৎসকের নির্দেশ অনুযায়ী প্রথমে ডাক্তারের চেম্বারে পর্যবেক্ষণ ও পরামর্শ নেওয়া)।"
    },
    {
      qNum: 29,
      section: "listening",
      sectionName: "Part 3: Listening Part",
      sectionNameBn: "পর্ব ৩: শ্রবণ দক্ষতা (লিসেনিং)",
      points: 6,
      type: "listening",
      typeBadge: "第３部: 聴解 (লিসেনিং দৃশ্যপট ৯)",
      instruction: "問題を聞いて、正しい答えを１つ選びなさい。",
      instructionBn: "৯। একজন পুরুষ ও একজন মহিলা কথা বলছে। পুরুষ লোকটি কি করবেন?",
      isListening: true,
      script: [
        ["女", "部屋が少し暑いですね。窓を開けてもいいですか。"],
        ["男", "いいですよ。私が開けますね。"]
      ],
      sentenceJp: "男の人と女の人が話しています。男の人は何をしますか。",
      sentenceBn: "লিসেনিং অডিও শুনে সঠিক বিকল্প নির্বাচন করুন।",
      options: ["本を読む (বই পড়া)", "窓を開ける (জানালা খোলা)", "書類を書く (কাগজ লেখালেখি)", "受付で話す (রিসিপশনে কথা বলা)"],
      correctIndex: 1,
      correctText: "窓を開ける (জানালা খোলা)",
      explanation: "সঠিক উত্তর: <strong>窓を開ける (জানালা খোলা)</strong> (ঘরে গরম লাগায় জানালা খুলে দেওয়া)।"
    },
    {
      qNum: 30,
      section: "listening",
      sectionName: "Part 3: Listening Part",
      sectionNameBn: "পর্ব ৩: শ্রবণ দক্ষতা (লিসেনিং)",
      points: 6,
      type: "listening",
      typeBadge: "第３部: 聴解 (লিসেনিং দৃশ্যপট ১০)",
      instruction: "問題を聞いて、正しい答えを１つ選びなさい。",
      instructionBn: "১০। একজন পুরুষ ও একজন মহিলা কথা বলছে। শিক্ষার্থীটি কি করবেন?",
      isListening: true,
      script: [
        ["スタッフ", "申し込みのために、まずこちらの紙に名前と住所を書いて、最後にサインをお願いします。"],
        ["学生", "はい、わかりました。今書きます。"]
      ],
      sentenceJp: "男の人と女の人が話しています。学生は何をしますか。",
      sentenceBn: "লিসেনিং অডিও শুনে সঠিক বিকল্প নির্বাচন করুন।",
      options: ["パスポートを出す (পাসপোর্ট/আইডি জমা দেওয়া)", "ドアを開ける (দরজা খোলা)", "用紙に記入・サインする (ফর্ম পূরণ করা/স্বাক্ষর করা)", "電話をかける (ফোন করা)"],
      correctIndex: 2,
      correctText: "用紙に記入・サインする (ফর্ম পূরণ করা/স্বাক্ষর করা)",
      explanation: "সঠিক উত্তর: <strong>用紙に記入・サインする (ফর্ম পূরণ করা/স্বাক্ষর করা)</strong> (প্রয়োজনীয় ফর্ম লেখা ও স্বাক্ষর করা)।"
    },

    // -------------------------------------------------------------------------
    // PART 4: READING PART (8 Questions, 58 pts)
    // -------------------------------------------------------------------------
    {
      qNum: 31,
      section: "reading",
      sectionName: "Part 4: Reading Part",
      sectionNameBn: "পর্ব ৪: পঠন বোধগম্যতা (রিডিং)",
      points: 6,
      type: "reading_passage",
      typeBadge: "第４部: 読解 (ছোট অনুচ্ছেদ পাঠ ১)",
      instruction: "次の文章を読んで、質問に答えなさい。",
      instructionBn: "নিচের অনুচ্ছেদটি পড়ুন এবং প্রশ্নের সঠিক উত্তর নির্বাচন করুন:",
      passageTitle: "誕生日のパーティー (জন্মদিনের পার্টি)",
      passageJp: "日曜日に誕生日のパーティーをしました。うちに子供の家族が来ました。\n一緒に鶏でバーベキューをしました。まごにプレゼントをもらいました。\nうれしかったです。",
      passageBn: "রবিবারে জন্মদিনের পার্টি করেছিলাম। বাড়িতে সন্তানদের পরিবার এসেছিল। একসাথে মুরগির মাংস দিয়ে বারবিকিউ করেছিলাম। নাতি-নাতনির কাছ থেকে উপহার পেয়েছিলাম। খুব আনন্দিত হয়েছিলাম।",
      sentenceJp: "ここにあっているものはどれか。",
      sentenceBn: "অনুচ্ছেদের বক্তব্যের সাথে নিচের কোন তথ্যটি সঠিক?",
      options: [
        "おじいさんの誕生日のために家族といっしょにパーティーをしました。",
        "まごの誕生日パーティーはおじいさんのうちにしました。",
        "家族といっしょにりょこうをしました。"
      ],
      correctIndex: 0,
      correctText: "おじいさんの誕生日のために家族といっしょにパーティーをしました。",
      explanation: "সঠিক উত্তর: <strong>১</strong>। লেখক (দাদা/নানা) তাঁর জন্মদিনের জন্য সন্তানদের পরিবারকে নিয়ে একসাথে পার্টি ও বারবিকিউ করেছেন এবং নাতি-নাতনির কাছ থেকে উপহার পেয়েছেন।"
    },
    {
      qNum: 32,
      section: "reading",
      sectionName: "Part 4: Reading Part",
      sectionNameBn: "পর্ব ৪: পঠন বোধগম্যতা (রিডিং)",
      points: 6,
      type: "reading_passage",
      typeBadge: "第４部: 読解 (ইমেইল যোগাযোগ ও স্থান)",
      instruction: "次のメールを読んで、質問に答えなさい。",
      instructionBn: "নিচের ইমেইল দুটি পড়ুন এবং প্রশ্নের সঠিক উত্তর নির্বাচন করুন:",
      passageTitle: "パーティーの待ち合わせ (পার্টির সাক্ষাতের স্থান)",
      passageJp: "【はるこさんへのメール】\nはるこさん、来週の土曜日にレストランでパーティーがありますね。みどり駅からレストランまでどうやって行きますか。― リサ\n\n【リサさんへの返事】\nリサさん、メール、ありがとう。土曜日はみどり駅でちかてつにのります。そしてさくら駅でおります。さくら駅からレストランまで歩いていきます。6時にさくら駅の北口で会いましょう。― はるこ",
      passageBn: "【হারুকোকে পাঠানো ইমেইল】 হারুকো সান, আগামী শনিবার রেস্টুরেন্টে পার্টি আছে। মিদোরি স্টেশন থেকে রেস্টুরেন্ট কীভাবে যাওয়া যাবে? - লিসা\n\n【হারুকোর উত্তর】 লিসা সান, ইমেইলের জন্য ধন্যবাদ। শনিবার মিদোরি স্টেশন থেকে সাবওয়েতে উঠব। তারপর সাকুরা স্টেশনে নামব। সাকুরা স্টেশন থেকে রেস্টুরেন্টে হেঁটে যাব। সন্ধ্যা ৬টায় সাকুরা স্টেশনের উত্তর গেটে দেখা করব। - হারুকো",
      sentenceJp: "二人はどこであいますか。",
      sentenceBn: "তারা দুইজন কোথায় দেখা করবে?",
      options: [
        "みどり駅の北口で",
        "さくら駅の北口で",
        "レストランで"
      ],
      correctIndex: 1,
      correctText: "さくら駅の北口で",
      explanation: "সঠিক উত্তর: <strong>さくら駅の北口で</strong>। হারুকোর ফিরতি ইমেইলে স্পষ্টভাবে বলা হয়েছে: '6時にさくら駅の北口で会いましょう' (সন্ধ্যা ৬টায় সাকুরা স্টেশনের উত্তর গেটে দেখা করব)।"
    },
    {
      qNum: 33,
      section: "reading",
      sectionName: "Part 4: Reading Part",
      sectionNameBn: "পর্ব ৪: পঠন বোধগম্যতা (রিডিং)",
      points: 6,
      type: "reading_passage",
      typeBadge: "第４部: 読解 (গল্প ও তথ্য অনুসন্ধান)",
      instruction: "次の文章を読んで、質問に答えなさい。",
      instructionBn: "নিচের অনুচ্ছেদটি পড়ুন এবং প্রশ্নের সঠিক উত্তর নির্বাচন করুন:",
      passageTitle: "走れメロス (দৌড়াও মেলোস)",
      passageJp: "メロスはおこった。悪いおうさまをゆるせないと思いました。メロスはむずかしいことがわかりません。メロスはむらで楽しく生活をしていました。しかし、メロスは悪いことをゆるせません。メロスはむらからシラクサと言う町に来ました。メロスにはお父さんもお母さんもいません。奥さんもいません。16才の妹と二人で生活をしています。妹はもうすぐ結婚します。メロスは結婚式のよういのために買い物をしに町に来たのです。町を歩いていると、メロスは町がおかしいと思いました。前に来た時より、町がとてもしずかなのです。そこで、メロスは町の人に聞きました。「なぜ町がしずかなのですか？」",
      passageBn: "মেলোস ক্ষুব্ধ হলো। সে ভাবল দুশ্চরিত্র রাজাকে ক্ষমা করা যায় না। মেলোস কঠিন বিষয় বোঝে না। মেলোস গ্রামে আনন্দে বসবাস করত। তবে মেলোস অন্যায় সহ্য করতে পারে না। মেলোস গ্রাম থেকে সিরাকুসা নামক শহরে এল। মেলোসের বাবা-মা নেই, স্ত্রীও নেই। ১৬ বছর বয়সী বোনের সাথে দুজনে বাস করে। বোনের শিগগিরই বিয়ে হবে। বিয়ের প্রস্তুতির কেনাকাটা করতে মেলোস শহরে এসেছিল। শহরে হাঁটতে গিয়ে সে বুঝল শহরটা অস্বাভাবিক। আগের চেয়ে শহরটা খুব বেশি শান্ত ও থমথমে। তাই মেলোস এক বাসিন্দাকে জিজ্ঞাসা করল: 'শহর এত শান্ত কেন?'",
      sentenceJp: "メロスはどこですんでいましたか。",
      sentenceBn: "মেলোস কোথায় বসবাস করত?",
      options: ["むら", "町", "シラクサ"],
      correctIndex: 0,
      correctText: "むら",
      explanation: "সঠিক উত্তর: <strong>むら</strong> (গ্রাম)। অনুচ্ছেদে স্পষ্টভাবে বলা হয়েছে: 'メロスはむらで楽しく生活をしていました' (মেলোস গ্রামে আনন্দে বসবাস করত)। সে গ্রাম থেকে সিরাকুসা শহরে এসেছিল।"
    },
    {
      qNum: 34,
      section: "reading",
      sectionName: "Part 4: Reading Part",
      sectionNameBn: "পর্ব ৪: পঠন বোধগম্যতা (রিডিং)",
      points: 6,
      type: "reading_passage",
      typeBadge: "第４部: 読解 (উদ্দেশ্য ও স্বপ্ন)",
      instruction: "次の文章を読んで、質問に答えなさい。",
      instructionBn: "নিচের অনুচ্ছেদটি পড়ুন এবং প্রশ্নের সঠিক উত্তর নির্বাচন করুন:",
      passageTitle: "私の夢 (আমার স্বপ্ন)",
      passageJp: "小学校を卒業する時は、私も山田先生と同じ先生になろうと思います。先生になるのは今も私の夢です。先月私は山田先生に会いに行きました。そして、しょうらい小学校の先生になろうと思っていると言いました。私は子供が好きで、教えるのも好きだと言いました。先生は、とてもよろこんでいました。",
      passageBn: "প্রাইমারি স্কুল পাস করার সময়ে আমি ভাবতাম আমিও ইয়ামাদা শিক্ষকের মতো শিক্ষক হব। শিক্ষক হওয়া এখনও আমার স্বপ্ন। গত মাসে আমি ইয়ামাদা স্যারের সাথে দেখা করতে গিয়েছিলাম। এবং বলেছিলাম যে ভবিষ্যতে প্রাইমারি স্কুলের শিক্ষক হওয়ার ইচ্ছে করছি। আমি বাচ্চাদের ভালোবাসি এবং পড়াতেও পছন্দ করি বলেছিলাম। স্যার অত্যন্ত আনন্দিত হয়েছিলেন।",
      sentenceJp: "この人は先生になりたい一番主な理由は何ですか。",
      sentenceBn: "এই ব্যক্তির শিক্ষক হতে চাওয়ার প্রধান কারণ কী?",
      options: [
        "先生になるのは自分の夢だからです。",
        "山田先生と同じ先生になりたいからです。",
        "子供が好きで、教えることも好きだからです"
      ],
      correctIndex: 2,
      correctText: "子供が好きで、教えることも好きだからです",
      explanation: "সঠিক উত্তর: <strong>子供が好きで、教えることも好きだからです</strong> (বাচ্চাদের ভালোবাসেন এবং পড়াতেও পছন্দ করেন)। এটিই তাঁর শিক্ষক হওয়ার মূল ভিত্তি ও কারণ।"
    },
    {
      qNum: 35,
      section: "reading",
      sectionName: "Part 4: Reading Part",
      sectionNameBn: "পর্ব ৪: পঠন বোধগম্যতা (রিডিং)",
      points: 6,
      type: "reading_passage",
      typeBadge: "第４部: 読解 (পারিবারিক ঘটনা ও কারণ)",
      instruction: "次の文章を読んで、質問に答えなさい。",
      instructionBn: "নিচের অনুচ্ছেদটি পড়ুন এবং প্রশ্নের সঠিক উত্তর নির্বাচন করুন:",
      passageTitle: "新しい家と両親 (নতুন বাড়ি ও মা-বাবা)",
      passageJp: "3か月の前、新しい家に引っこしました。1かいには台所とトイレと私はとつまがいっしょに使う部屋があります。2かいには、子供の部屋が二つありまあす。今子供は1人しかいませんが、来年赤ちゃんが生まれます。子供が少ないので、まだ2かいの部屋は使いません。ひっこす前は、父と母と住んでいまつした。父と母は毎日、子供と一緒に遊びました。子供はよく おじいさん、おばあさん遊びたいと言います。それで休みの日はたいてい、子供と父と母に会いに行きます。明日、つまは仕事に、私は母と父の家に行きます。",
      passageBn: "তিন মাস আগে নতুন বাড়িতে উঠেছি। নিচতলায় রান্নাঘর, বাথরুম এবং আমি ও স্ত্রীর ব্যবহারের ঘর আছে। দোতলায় বাচ্চাদের দুটি ঘর আছে। এখন ১টি সন্তান আছে, তবে আগামী বছর আরেকটি শিশু জন্ম নেবে। সন্তান কম হওয়ায় দোতলার ঘরগুলো এখনও ব্যবহার করছি না। বাড়ি বদলানোর আগে বাবা-মায়ের সাথেই থাকতাম। বাবা-মা প্রতিদিন বাচ্চার সাথে খেলতেন। বাচ্চা প্রায়ই বলে দাদা-দাদীর সাথে খেলব। তাই ছুটির দিনে সন্তানকে নিয়ে বাবা-মায়ের সাথে দেখা করতে যাই। আগামীকাল স্ত্রী কাজে যাবে, আর আমি সন্তানকে নিয়ে বাবা-মায়ের বাড়ি যাব।",
      sentenceJp: "どうして明日父と母の家に行きますか。",
      sentenceBn: "আগামীকাল কেন বাবা-মায়ের বাড়িতে যাবে?",
      options: [
        "子供は父と母に会いたいからです。",
        "つまが仕事に行くからです。",
        "父と母は「明日来てください」と言ったからです。"
      ],
      correctIndex: 0,
      correctText: "子供は父と母に会いたいからです。",
      explanation: "সঠিক উত্তর: <strong>子供は父と母に会いたいからです。</strong> (বাচ্চা দাদা-দাদীর সাথে দেখা করতে চায় ও খেলতে চায়)।"
    },
    {
      qNum: 36,
      section: "reading",
      sectionName: "Part 4: Reading Part",
      sectionNameBn: "পর্ব ৪: পঠন বোধগম্যতা (রিডিং)",
      points: 8,
      type: "reading_passage",
      typeBadge: "第４部: 読解 (ক্লাসের বিবরণ ও সত্যতা যাচাই)",
      instruction: "次の文章を読んで、質問に答えなさい。",
      instructionBn: "নিচের অনুচ্ছেদটি পড়ুন এবং প্রশ্নের সঠিক উত্তর নির্বাচন করুন:",
      passageTitle: "会話クラス (কথোপকথনের ক্লাস)",
      passageJp: "私は水曜日に 日本語で話す に行っています。この会話は日本人と外国人が10人ぐらいいますが、先生はいません。会話の皆さんは英語が上手ですが、もっと上手になりたいと言います。だから、みんなでいろいろなことを英語を使っています。今まで、ニュースは旅行の話、お金の話などをしました。歌を歌ったり、スピーチをしたりしたこともあります。私は英語があまり上手でわありませんが、皆さんがとてもやさしいので、学校で勉強するより、このクラスで英語を話すほうが楽しいです。",
      passageBn: "আমি বুধবারে 'জাপানি ভাষায় কথা বলা' ক্লাসে যাচ্ছি। এই কথোপকথনে জাপানি ও বিদেশি মিলিয়ে প্রায় ১০ জন মানুষ আছেন, কিন্তু কোনো শিক্ষক নেই। ক্লাসের সবাই ইংরেজিতে দক্ষ, তবুও আরও দক্ষ হতে চান। তাই সবাই মিলে নানা বিষয়ে আলোচনা করেন। এ পর্যন্ত খবর, ভ্রমণ, অর্থ ইত্যাদি বিষয়ে কথা বলেছি। গান গেয়েছি, বক্তৃতা দিয়েছি। আমি ইংরেজি খুব বেশি ভালো পারি না, কিন্তু সবাই খুব সদয় হওয়ায় স্কুলে পড়ার চেয়ে এই ক্লাসে ইংরেজি বলাটা অনেক বেশি আনন্দের।",
      sentenceJp: "ここにあっているものはどれか。",
      sentenceBn: "অনুচ্ছেদের সাথে নিচের কোন তথ্যটি সঠিক?",
      options: [
        "私は英語がじょうずで、みんなとじょうずに英語を話しています",
        "このクラスでは先生がおしえています。",
        "人が10人このクラスにいます。"
      ],
      correctIndex: 2,
      correctText: "人が10人このクラスにいます。",
      explanation: "সঠিক উত্তর: <strong>人が10人このクラスにいます。</strong> (এই ক্লাসে প্রায় ১০ জন মানুষ আছেন)। অনুচ্ছেদে পরিষ্কারভাবে লেখা: '日本人と外国人が10人ぐらいいますが' (জাপানি ও বিদেশি মিলে প্রায় ১০ জন মানুষ আছে)।"
    },
    {
      qNum: 37,
      section: "reading",
      sectionName: "Part 4: Reading Part",
      sectionNameBn: "পর্ব ৪: পঠন বোধগম্যতা (রিডিং)",
      points: 10,
      type: "reading_passage",
      typeBadge: "第４部: 読解 (সম্পর্ক ও অদ্ভুত অভিজ্ঞতা)",
      instruction: "次の文章を読んで、質問に答えなさい。",
      instructionBn: "নিচের অনুচ্ছেদটি পড়ুন এবং প্রশ্নের সঠিক উত্তর নির্বাচন করুন:",
      passageTitle: "いとこと私 (আমার খালাতো ভাই ও আমি)",
      passageJp: "私は兄弟がいません。でもいとこがいます。母の妹の子供です。いとこと一緒にいると、知らない人はよく兄弟ですねと言います。母とおばは顔がちがいましたが、わたしといとこは にています。それは面白いです。\n\nおととい、頭がいたかったので、友達と映画に行きませんでした。友達へメールにごめんなさいと書きました。でも、昨日友達からえいがかんに行きませんでしたか と言う電話がありました。友達は少しおこっていました。たぶん、それはわたしにことです。私と友達は二人でわらいました。",
      passageBn: "আমার কোনো ভাই-বোন নেই। তবে খালাতো ভাই আছে। মায়ের ছোট বোনের সন্তান। খালাতো ভাইয়ের সাথে থাকলে অপরিচিত মানুষ প্রায়ই বলে তোমরা দুই ভাই তো! মা ও খালার চেহারা আলাদা ছিল, কিন্তু আমার ও খালাতো ভাইয়ের চেহারা অনেক মিলে যায়। এটা বেশ মজার。\n\nগত পরশু মাথা ব্যথা থাকায় বন্ধুর সাথে সিনেমা দেখতে যাইনি। বন্ধুকে ইমেইলে দুঃখপ্রকাশ করে লিখেছিলাম। কিন্তু গতকাল বন্ধু ফোন করে বলল 'তুমি কি সিনেমা হলে যাওনি?' বন্ধু কিছুটা রেগে ছিল। সম্ভবত সে হলে আমার খালাতো ভাইকে দেখেছিল আর আমাকে ভেবেছিল। পরে আমি ও আমার বন্ধু দুজনই হেসে উঠলাম।",
      sentenceJp: "私は何がおもしろいですか。",
      sentenceBn: "লেখকের কাছে কোন বিষয়টি মজার মনে হয়েছে?",
      options: [
        "自分がきょうだいがいないが、母にはきょうだいがいること",
        "母とおばはにていないが、私といとこはにていること",
        "いとこはおばにはにていないが、自分ににていること"
      ],
      correctIndex: 1,
      correctText: "母とおばはにていないが、私といとこはにていること",
      explanation: "সঠিক উত্তর: <strong>母とおばはにていないが、私といとこはにていること</strong>। অনুচ্ছেদে সরাসরি বলা হয়েছে: '母とおばは顔がちがいましたが、わたしといとこは にています。それは面白いです' (মা ও খালার চেহারা আলাদা কিন্তু আমার ও খালাতো ভাইয়ের চেহারা একই রকম - এটা মজার)।"
    },
    {
      qNum: 38,
      section: "reading",
      sectionName: "Part 4: Reading Part",
      sectionNameBn: "পর্ব ৪: পঠন বোধগম্যতা (রিডিং)",
      points: 10,
      type: "reading_passage",
      typeBadge: "第４部: 読解 (অতীত ও বর্তমানের জীবনযাপন)",
      instruction: "次の文章を読んで、質問に答えなさい。",
      instructionBn: "নিচের অনুচ্ছেদটি পড়ুন এবং প্রশ্নের সঠিক উত্তর নির্বাচন করুন:",
      passageTitle: "田舎と町 (গ্রাম ও শহর)",
      passageJp: "小さいときは、田舎に住んでいました。学校が遠くて大変でしたが、よく学校から帰るとくに、友達との原をはしったり、川で泳いだりしました。家におそく帰って来るので、母はおこりましたが、あのころはとても楽しかったです。\n\n今、大きな町の会社で働いています。のはらや川がありませんが、お店がたくさんあります。買い物は便利です。母が病気になったので、来月からいっしょに住みます。ここは病院は近いですから、母にも便利です。でも、私はまたのはらや川で遊びたいです。",
      passageBn: "ছোটবেলায় গ্রামে থাকতাম। স্কুল অনেক দূরে থাকায় কষ্ট হতো, তবে স্কুল থেকে ফেরার সময় প্রায়ই বন্ধুদের সাথে মাঠে দৌড়াদৌড়ি করতাম, নদীতে সাঁতার কাটতাম। দেরিতে বাড়ি ফেরার কারণে মা রাগ করতেন, কিন্তু সেই দিনগুলো অনেক আনন্দের ছিল।\n\nএখন বড় শহরের একটি কোম্পানিতে চাকরি করি। মাঠ বা নদী নেই, কিন্তু অনেক দোকানপাট আছে। কেনাকাটা সুবিধাজনক। মা অসুস্থ হয়ে পড়েছেন, তাই আগামী মাস থেকে মা আমার সাথে থাকবেন। এখানকার হাসপাতাল কাছে হওয়ায় মায়ের জন্যও সুবিধা হবে। তবুও আমি আবার সেই মাঠ আর নদীতে খেলা করতে ইচ্ছে করি।",
      sentenceJp: "ここにあっているものはどれか。",
      sentenceBn: "অনুচ্ছেদের তথ্যের সাথে নিচের কোন বাক্যটি মিলে যায়?",
      options: [
        "この人は小さいとき、町に住んでいました。",
        "今、この人は小さな田舎の会社で働いています。",
        "小さいとき、学校から家まで帰るとおそくなるので母はおこりました。"
      ],
      correctIndex: 2,
      correctText: "小さいとき、学校から家まで帰るとおそくなるので母はおこりました。",
      explanation: "সঠিক উত্তর: <strong>小さいとき、学校から家まで帰るとおそくなるので母はおこりました。</strong>। অনুচ্ছেদে স্পষ্ট বলা হয়েছে: '家におそく帰って来るので、母はおこりましたが' (দেরিতে বাড়ি ফেরায় মা রাগ করতেন)।"
    }
  ]
};

// Expose globally

// -----------------------------------------------------------------------------
// 3. MOCK TEST 6
// -----------------------------------------------------------------------------
const JFT_MOCK_TEST_6 = {
  "id": "mock-6",
  "title": "JFT-Basic A2 Mock Test 6",
  "titleBn": "JFT-A2 অফিসিয়াল মক টেস্ট - ৬",
  "source": "Paid Course by Irodori ভিত্তিক কোর্স",
  "totalPoints": 250,
  "defaultDurationMinutes": 60,
  "passPoints": 200,
  "sections": [
    {
      "id": "script_vocab",
      "name": "Script and Vocabulary Part",
      "nameJp": "文字・語彙",
      "nameBn": "লিপি ও শব্দভাণ্ডার",
      "points": 66,
      "questionCount": 11
    },
    {
      "id": "expression",
      "name": "Expression and Conversation Part",
      "nameJp": "会話・表現",
      "nameBn": "কথোপকথন ও অভিব্যক্তি",
      "points": 72,
      "questionCount": 12
    },
    {
      "id": "listening",
      "name": "Listening Part",
      "nameJp": "聴解",
      "nameBn": "শ্রবণ দক্ষতা (লিসেনিং)",
      "points": 54,
      "questionCount": 9
    },
    {
      "id": "reading",
      "name": "Reading Part",
      "nameJp": "読解",
      "nameBn": "পঠন বোধগম্যতা (রিডিং)",
      "points": 58,
      "questionCount": 8
    }
  ],
  "questions": [
    {
      "id": "jft6_q1",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "illustration",
      "instruction": "look at the illustration and choose the correct word.",
      "instructionBn": "চিত্রটি দেখে সঠিক শব্দটি বাছাই করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/vocab_q1.jpg"
      },
      "sentenceJp": "フライドポテト",
      "options": [
        "アップルパイ",
        "ハンバーグ",
        "フライドポテト"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "চিত্রে ফ্রেঞ্চ ফ্রাই দেখা যাচ্ছে, যা জাপানিতে 'フライドポテト' (Furaido poteto) বলা হয়। (アップルパイ = আপেল পাই, ハンバーグ = হ্যামবার্গার প্যাটি)।"
    },
    {
      "id": "jft6_q2",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "illustration",
      "instruction": "look at the illustration and choose the correct word.",
      "instructionBn": "চিত্রটি দেখে সঠিক শব্দটি বাছাই করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/vocab_q2.jpg"
      },
      "sentenceJp": "きたない",
      "options": [
        "ひくい",
        "きたない",
        "うみ"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "লাল তীরচিহ্ন দিয়ে অপরিচ্ছন্ন ও নোংরা পানিকে নির্দেশ করা হয়েছে। 'きたない' (Kitanai) অর্থ নোংরা বা অপরিচ্ছন্ন। (ひくい = নিচু, うみ = সমুদ্র)।"
    },
    {
      "id": "jft6_q3",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "illustration",
      "instruction": "look at the illustration and choose the correct word.",
      "instructionBn": "চিত্রটি দেখে সঠিক শব্দটি বাছাই করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/vocab_q3.jpg"
      },
      "sentenceJp": "置きます",
      "options": [
        "置きます",
        "取ります",
        "手伝います"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "চিত্রে ব্যক্তিটি টেবিলের ওপর একটি বাক্স নামিয়ে রাখছেন। '置きます' (Okimasu) অর্থ রাখা বা স্থাপন করা। (取ります = নেওয়া, 手伝います = সাহায্য করা)।"
    },
    {
      "id": "jft6_q4",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "illustration",
      "instruction": "look at the illustration and choose the correct word.",
      "instructionBn": "চিত্রটি দেখে সঠিক শব্দটি বাছাই করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/vocab_q4.jpg"
      },
      "sentenceJp": "改札",
      "options": [
        "まちあいしつ",
        "改札",
        "バス乗り場"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "চিত্রে রেলওয়ে স্টেশনের টিকিট পাঞ্চিং বা অটোমেটিক টিকিট গেট দেখানো হয়েছে, যাকে জাপানিতে '改札' (Kaisatsu - টিকিট গেট) বলা হয়। (まちあいしつ = ওয়েটিং রুম, バス乗り場 = বাস স্টপ)।"
    },
    {
      "id": "jft6_q5",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "kanji_context",
      "instruction": "Read the sentence and choose the kanji word that fits in the underline part the most.",
      "instructionBn": "বাক্যটি পড়ে শূন্যস্থানের জন্য সবচেয়ে উপযুক্ত কাঞ্জিটি নির্বাচন করুন।",
      "sentenceJp": "きらきら ______ イルミネーションを見て、かんどうしました。",
      "options": [
        "光る",
        "泣く",
        "泳ぐ"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "আলোকসজ্জা (イルミネーション) চকচক করে আলো দেয় বা জ্বলে। 'きらきら 光る' (ঝলমল করে আলো দেওয়া) কাঞ্জি হিসেবে '光る' (Hikaru) সঠিক। (泣く = কাঁদা, 泳ぐ = সাঁতার কাটা)।"
    },
    {
      "id": "jft6_q6",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "kanji_reading",
      "instruction": "How do write the underlined kanji word in hiragana? Choose the correct one.",
      "instructionBn": "আন্ডারলাইন করা কাঞ্জির সঠিক হিরাগানা রূপটি বেছে নিন।",
      "sentenceJp": "まずもと公園は 【大きい】 こうえんです。",
      "options": [
        "おきいい",
        "おおきい",
        "だいきい"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "'大きい' কাঞ্জির সঠিক রিডিং হলো 'おおきい' (Ookii - বড়)।"
    },
    {
      "id": "jft6_q7",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "grammar_context",
      "instruction": "Read the sentence and choose the one that fits in the underline part the most.",
      "instructionBn": "বাক্যটি পড়ে সবচেয়ে মানানসই অভিব্যক্তিটি বেছে নিন।",
      "sentenceJp": "午後８時から、はなびたいかいが ______ 。",
      "options": [
        "予定します",
        "よていされています",
        "よていしています"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "কোনো ইভেন্ট বা আতশবাজি উৎসবের সময় নির্ধারিত থাকলে প্যাসিভ ভয়েসে '〜が予定されています' (শিডিউল করা হয়েছে / নির্ধারিত হয়েছে) বলা হয়।"
    },
    {
      "id": "jft6_q8",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "illustration",
      "instruction": "look at the illustration and choose the correct word.",
      "instructionBn": "চিত্রটি দেখে সঠিক শব্দটি বাছাই করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/vocab_q8.jpg"
      },
      "sentenceJp": "セット",
      "options": [
        "セット",
        "デザート",
        "サイズ"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "বার্গার, ফ্রেঞ্চ ফ্রাই ও পানীয় একত্রে থাকা কম্বো খাবারকে 'セット' (Setto - সেট মিল) বলে। (デザート = ডেজার্ট, サイズ = সাইজ)।"
    },
    {
      "id": "jft6_q9",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "dialogue_context",
      "instruction": "Read the sentence and choose the one that fits in the underline part the most.",
      "instructionBn": "কথোপকথনটি পড়ে শূন্যস্থানের সবচেয়ে সঠিক রূপটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "A",
          "text": "アナさんはお祭りに ______ 。"
        },
        {
          "speaker": "B",
          "text": "そうですか。残念ですね。"
        }
      ],
      "options": [
        "来られません",
        "来たばかりです",
        "来ています"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "B এর প্রতিক্রিয়া '残念ですね' (খুবই দুঃখজনক) থেকে স্পষ্ট যে আনা-সান উৎসবে আসতে পারবে না ('来られません' - Potential Negative Form)।"
    },
    {
      "id": "jft6_q10",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "dialogue_context",
      "instruction": "Read the sentence and choose the one that fits in the underline part the most.",
      "instructionBn": "কথোপকথনটি পড়ে শূন্যস্থানের জন্য উপযুক্ত অভিব্যক্তিটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "A",
          "text": "お祭りのときはとくべつな料理をたくさん ______ んです。"
        },
        {
          "speaker": "B",
          "text": "そうなんですか。たいへんですね。"
        }
      ],
      "options": [
        "作らない",
        "作らなきゃ",
        "作らなくてもいい"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "B বলেছেন 'たいへんですね' (অনেক কষ্টকর)। উৎসবের সময় অনেক বিশেষ রান্না বানাতেই হয়, যা প্রকাশে বাধ্যবাধকতার চলতি রূপ '作らなきゃ' (বানাতেই হবে / なければならない) ব্যবহৃত হয়।"
    },
    {
      "id": "jft6_q11",
      "section": "script_vocab",
      "sectionName": "文字・語彙 (লিপি ও শব্দভাণ্ডার)",
      "type": "dialogue_context",
      "instruction": "Read the sentence and choose the one that fits in the underline part the most.",
      "instructionBn": "কথোপকথনটি পড়ে উপযুক্ত প্রত্যুত্তরটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "A",
          "text": "お祭りの場所は、中央公園です。もうすぐ始まりますよ。"
        },
        {
          "speaker": "B",
          "text": "ありがとうございます。______ 。"
        }
      ],
      "options": [
        "お待たせしました",
        "お越しください",
        "行ってみます"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "উৎসবের স্থান ও শুরুর খবর পাওয়ার পর ধন্যবাদ জানিয়ে বলা হয় '行ってみます' (আমি গিয়ে দেখব/যাব)।"
    },
    {
      "id": "jft6_q12",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "Read the dialog and choose the expression that fits the most.",
      "instructionBn": "সংলাপটি পড়ে সবচেয়ে মানানসই অভিব্যক্তি নির্বাচন করুন।",
      "dialogue": [
        {
          "speaker": "A (Man)",
          "text": "すみません。世界のゲーム大会、まだ参加できますか？"
        },
        {
          "speaker": "B (Staff)",
          "text": "すみません、今日の受付はもう終わりました。"
        },
        {
          "speaker": "A (Man)",
          "text": "えっ、そうなんですか。______ ？"
        },
        {
          "speaker": "B (Staff)",
          "text": "はい、すみません。明日もかいさいしますので、ぜひお越しください。"
        }
      ],
      "options": [
        "まだ空いてますか",
        "もう少しどうですか",
        "もう無理ですか"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "রেজিস্ট্রেশন শেষ হয়ে গেছে শুনে গ্রাহক পুনরায় নিশ্চিত হওয়ার জন্য অনুরোধের সুরে জিজ্ঞেস করেন 'もう無理ですか？' (আজকে কি আর কোনোভাবেই সম্ভব নয়?)।"
    },
    {
      "id": "jft6_q13",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "Read the dialog and choose the expression that fits the most.",
      "instructionBn": "সংলাপটি পড়ে সবচেয়ে উপযুক্ত শব্দটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "A",
          "text": "日本では、信号があかいのとき、おうだんほどうを渡らないで ______ 待っていますよね。私の国では、車がいないときはみんな渡りますよ。"
        },
        {
          "speaker": "B",
          "text": "え、そうなんですか。うーん、でも、ルールは守らなくちゃ。危ないですよ。"
        },
        {
          "speaker": "A",
          "text": "そうですか。日本人は、まじめですね…。"
        }
      ],
      "options": [
        "もっと",
        "ちゃんと",
        "ちょっと"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "নিয়ম বা শিষ্টাচার যথাযথভাবে পালন করে জেব্রা ক্রসিংয়ে দাঁড়িয়ে থাকাকে 'ちゃんと' (Chanto - সঠিকভাবে/নিয়মমাফিক) বলা হয়।"
    },
    {
      "id": "jft6_q14",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "Read the dialog and choose the expression that fits the most.",
      "instructionBn": "সংলাপটি পড়ে সঠিক সংযোজক শব্দটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "Neighbor A",
          "text": "台風、だいじょうぶだった？電気とすいどうは、もうもどった？"
        },
        {
          "speaker": "Neighbor B",
          "text": "はい、電気もすいどうもだいじょうぶです。______ 食べるものがなくて、困っています。"
        }
      ],
      "options": [
        "ただ",
        "そう",
        "まず"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "বিদ্যুৎ ও পানি ঠিক থাকলেও খাবার না থাকার সমস্যা তুলে ধরতে বৈপরীত্য প্রকাশে 'ただ' (তবে/কিন্তু) ব্যবহৃত হয়।"
    },
    {
      "id": "jft6_q15",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "Read the dialog and choose the expression that fits the most.",
      "instructionBn": "সংলাপটি পড়ে উপযুক্ত শব্দটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "A",
          "text": "今夜、おおきい台風がきますよ。川が近いから、しんぱいですね。"
        },
        {
          "speaker": "B",
          "text": "そうですね。夜はあぶないから、______ ひなんじょに行きます。"
        }
      ],
      "options": [
        "あわてて",
        "早めに",
        "なるほど"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "রাতে ঝড় শুরু হওয়ার আগেই নিরাপদে আশ্রয়কেন্দ্রে যাওয়ার কথা বলা হচ্ছে, তাই '早めに' (আগেভাগে/যথাসময়ের আগেই) সঠিক।"
    },
    {
      "id": "jft6_q16",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "Read the dialog and choose the expression that fits the most.",
      "instructionBn": "রেস্তোরাঁর কথোপকথনে শূন্যস্থানের বিনম্র রূপটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "Waitress",
          "text": "ご飯のりょは、______ ？"
        },
        {
          "speaker": "Customer",
          "text": "おおもりでおねがいします。"
        }
      ],
      "options": [
        "どう思いますか",
        "どうなさいますか",
        "どうしたんですか"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "রেস্তোরাঁর কর্মী গ্রাহককে ভাতের পরিমাণ জানতে সম্মানসূচক ভাষায় জিজ্ঞেস করছেন: 'ご飯の量は、どうなさいますか？' (ভাতের পরিমাণ কেমন নেবেন?)"
    },
    {
      "id": "jft6_q17",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "Read the dialog and choose the expression that fits the most.",
      "instructionBn": "কথোপকথন অনুযায়ী উপযুক্ত অনুভূতি প্রকাশকারী অভিব্যক্তিটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "A",
          "text": "日本では、バスの中で、だれも電話で話さないですね。どうしてですか？私の国では、みんな電話で話しています。"
        },
        {
          "speaker": "B",
          "text": "______ ……。"
        },
        {
          "speaker": "A",
          "text": "ふしぎですね。"
        }
      ],
      "options": [
        "えらいですね",
        "わかりません",
        "どうしてかなあ"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "সঠিক কারণ জানা না থাকলে চিন্তাভাবনা করে স্বগতোক্তির মতো বলা হয়: 'どうしてかなあ……' (কেন যে এমন কে জানে...)।"
    },
    {
      "id": "jft6_q18",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "Read the dialog and choose the expression that fits the most.",
      "instructionBn": "সংলাপটি পড়ে সঠিক অনুমানসূচক শব্দটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "Toya",
          "text": "あれ？ ……ない？"
        },
        {
          "speaker": "Friend",
          "text": "トヤーさん、どうしたんですか？"
        },
        {
          "speaker": "Toya",
          "text": "家のかぎがないんです。______ 、さっきのレストランにあるかもしれません。"
        },
        {
          "speaker": "Friend",
          "text": "じゃあ、電話してきいてみましょう。"
        }
      ],
      "options": [
        "きっと",
        "たぶん",
        "もしかしたら"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "জাপানি ব্যাকরণে '〜かもしれません' (হতে পারে/সম্ভবত)-এর সঙ্গে স্বাভাবিকভাবে জোড়া শব্দ হিসেবে 'もしかしたら' (সম্ভবত) বসে।"
    },
    {
      "id": "jft6_q19",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "Read the dialog and choose the expression that fits the most.",
      "instructionBn": "সংলাপটি পড়ে আবেদন করার সঠিক ক্রিয়ারূপটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "Applicant",
          "text": "どうやって ______ いいですか？"
        },
        {
          "speaker": "Staff",
          "text": "こちらが申込書です。先着順なので、できるだけ早くお願いします。"
        },
        {
          "speaker": "Applicant",
          "text": "わかりました。ありがとうございます。"
        }
      ],
      "options": [
        "記入したら",
        "申し込んだら",
        "食べたら"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "আবেদন কীভাবে করতে হয় জানতে চাওয়ার জন্য সঠিক রূপ: 'どうやって申し込んだらいいですか？' (কীভাবে আবেদন করলে ভালো হবে?)।"
    },
    {
      "id": "jft6_q20",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "Read the dialog and choose the expression that fits the most.",
      "instructionBn": "সংলাপটি পড়ে উপযুক্ত অভিব্যক্তিটি নির্বাচন করুন।",
      "dialogue": [
        {
          "speaker": "A",
          "text": "おおたさん、前に東京に住んでいたそうですね。どんなところですか？"
        },
        {
          "speaker": "B",
          "text": "うーん、______ 人が多いよね。電車も混んでいて、ラッシュのときはすごく大変だよ。"
        },
        {
          "speaker": "A",
          "text": "そうですか。"
        }
      ],
      "options": [
        "ちゃんと",
        "すくない",
        "やっぱり"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "টোকিও সম্পর্কে পূর্বের ধারণা (অনেক ভিড়) বাস্তবেও সত্যি প্রমাণিত হওয়া বোঝাতে 'やっぱり' (প্রত্যাশিতভাবেই) ব্যবহৃত হয়েছে।"
    },
    {
      "id": "jft6_q21",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "Read the dialog and choose the expression that fits the most.",
      "instructionBn": "সংলাপটি পড়ে সঠিক সম্মতিসূচক অভিব্যক্তিটি নির্বাচন করুন।",
      "dialogue": [
        {
          "speaker": "A",
          "text": "富士山のちかくには何をしますか？"
        },
        {
          "speaker": "B",
          "text": "うどんがおいしいって聞きました。どうですか？"
        },
        {
          "speaker": "A",
          "text": "______ 。"
        }
      ],
      "options": [
        "わかりません。",
        "いいですね。",
        "むずかしいです。"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "উডন খাওয়ার প্রস্তাবে সম্মতি ও আনন্দ প্রকাশ করে বলা হয়: 'いいですね。' (দারুণ প্রস্তাব/খুব ভালো কথা!)।"
    },
    {
      "id": "jft6_q22",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "Read the dialog and choose the expression that fits the most.",
      "instructionBn": "সংলাপটি পড়ে সঠিক নিষেধসূচক রূপটি বেছে নিন।",
      "dialogue": [
        {
          "speaker": "Guest",
          "text": "うどんを入れてもいいですか？"
        },
        {
          "speaker": "Host",
          "text": "うどんは、まだ ______ 。お肉と野菜を食べてから、入れましょう。"
        },
        {
          "speaker": "Guest",
          "text": "そうなんですか。"
        }
      ],
      "options": [
        "いれちゃだめ",
        "食べません",
        "いれましょうか。"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "মাংস ও সবজি শেষ হওয়ার আগে উডন দিতে নিষেধ করে বলা হচ্ছে: 'うどんは、まだいれちゃだめ。' (উডন এখনই দেওয়া চলবে না / ちゃだめ = てはいけない এর চলিত রূপ)।"
    },
    {
      "id": "jft6_q23",
      "section": "expression",
      "sectionName": "会話・表現 (কথোপকথন ও অভিব্যক্তি)",
      "type": "dialogue_bubble",
      "instruction": "Read the dialog and choose the expression that fits the most.",
      "instructionBn": "অতিথির বিদায়কালীন প্রচলিত সামাজিক অভিব্যক্তিটি নির্বাচন করুন।",
      "dialogue": [
        {
          "speaker": "Guest",
          "text": "今日はごちそうさまでした。楽しかったです。"
        },
        {
          "speaker": "Host",
          "text": "いえいえ、いつでも遊びにきてください。"
        },
        {
          "speaker": "Guest",
          "text": "ありがとうございます。______ 。"
        }
      ],
      "options": [
        "おつかれさまです。",
        "おじゃましました。",
        "失礼しました。"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "কারও বাসায় আতিথেয়তা গ্রহণ শেষে বিদায়ের মুহূর্তে ধন্যবাদ জানিয়ে বলা হয়: 'おじゃましました。' (আপনাদের কষ্ট দিলাম/আতিথেয়তার জন্য ধন্যবাদ)।"
    },
    {
      "id": "jft6_q24",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_visual",
      "instruction": "ভিডিও ফ্রেম দেখে ১ ও ২ নং প্রশ্নের উত্তর দিন।",
      "instructionBn": "ভিডিওর দৃশ্যপট দেখে সঠিক উত্তরটি বাছাই করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/lis_thumb_1.jpg"
      },
      "sentenceJp": "১। কি সম্পর্কে কথা বলছে? A, B, C থেকে বাছাই করুন।",
      "options": [
        "A (তাকোয়াকি)",
        "B (রোল-কেক / মিষ্টি খাবার)",
        "C (জুস/পানীয়)"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "লিসেনিং অডিওতে ফুড ফেস্টিভ্যালে রোল-কেক (B) কেনাবেচা নিয়ে কথা হচ্ছিল।"
    },
    {
      "id": "jft6_q25",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_comprehension",
      "instruction": "ভিডিও ফ্রেম দেখে ১ ও ২ নং প্রশ্নের উত্তর দিন।",
      "instructionBn": "অডিও সংলাপ অনুযায়ী সঠিক বিকল্পটি বেছে নিন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/lis_thumb_1.jpg"
      },
      "sentenceJp": "২। এখন রোল-কেক সম্পর্কে কি বলছেন?",
      "options": [
        "買えない (এখন কেনা যাবে না)",
        "買える (এখনই কেনা যাবে)",
        "今日は売ってない (আজ বিক্রি হচ্ছে না)"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "আজকের রোল-কেকের স্টক শেষ হয়ে যাওয়ায় এই মুহূর্তে কেনা সম্ভব নয় ('買えない')।"
    },
    {
      "id": "jft6_q26",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_visual",
      "instruction": "ভিডিও ফ্রেম দেখে ৩ ও ৪ নং প্রশ্নের উত্তর দিন।",
      "instructionBn": "জাপানের সামাজিক শিষ্টাচার বিষয়ে সঠিক চিত্রটি বাছাই করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/lis_thumb_2.jpg"
      },
      "sentenceJp": "৩। জাপানে কোন ধরনের বিষয় আছে? A, B, C থেকে বাছাই করুন।",
      "options": [
        "A",
        "B (বাস/ট্রেনে ফোনে জোরে কথা না বলা)",
        "C"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "জাপানের গণপরিবহনে মোবাইল ফোনে উচ্চস্বরে কথা না বলার সুপরিচিত শিষ্টাচারটি (B) আলোচিত হয়েছে।"
    },
    {
      "id": "jft6_q27",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_comprehension",
      "instruction": "ভিডিও ফ্রেম দেখে ৩ ও ৪ নং প্রশ্নের উত্তর দিন।",
      "instructionBn": "বক্তার অনুভূতি অনুযায়ী সঠিক বিকল্পটি বেছে নিন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/lis_thumb_2.jpg"
      },
      "sentenceJp": "৪। কথা বলা ব্যক্তিটি জাপানের আচরণ সম্পর্কে কি বলেছিল?",
      "options": [
        "ふしぎです (রহস্যময়/অদ্ভুত)",
        "いいです (ভালো/উত্তম)",
        "くさい (বিরক্তিকর)"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "বক্তা জাপানের মানুষের নিয়ম মেনে চলার এই চমৎকার স্বভাবকে 'いいです' (খুব ভালো/ইতিবাচক) বলে মন্তব্য করেন।"
    },
    {
      "id": "jft6_q28",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_visual",
      "instruction": "ভিডিও ফ্রেম দেখে ৫ ও ৬ নং প্রশ্নের উত্তর দিন।",
      "instructionBn": "হারিয়ে যাওয়া ফোনের বিবরণ অনুযায়ী সঠিক বিকল্প নির্বাচন করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/lis_thumb_3.jpg"
      },
      "sentenceJp": "৫। হারানো স্মার্টফোনটি কেমন ছিল?",
      "options": [
        "A (লাল কভারযুক্ত ফোন)",
        "B (নীল কভার)",
        "C (সাদা কভার)"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "জু-সান শপিংমলের তথ্যকেন্দ্রে বর্ণনা দেন যে তাঁর ফোনের পেছনে লাল কভার (A) লাগানো আছে।"
    },
    {
      "id": "jft6_q29",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_comprehension",
      "instruction": "ভিডিও ফ্রেম দেখে ৫ ও ৬ নং প্রশ্নের উত্তর দিন।",
      "instructionBn": "জু-সানের পরবর্তী পদক্ষেপ কী তা বেছে নিন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/lis_thumb_3.jpg"
      },
      "sentenceJp": "৬। জু-সান পরবর্তীতে কি করবেন?",
      "options": [
        "なくしたスマホに、自分で電話します。 (নিজের ফোনে কল করবেন)",
        "連絡を待ちます。 (যোগাযোগের জন্য অপেক্ষা করবেন)",
        "トイレに行ってみます。 (টয়লেটে খুঁজতে যাবেন)"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "কাউন্টারের কর্মী ফোন পাওয়া গেলে কল করে জানাবেন বলায় জু-সান যোগাযোগের অপেক্ষা করবেন ('連絡を待ちます')।"
    },
    {
      "id": "jft6_q30",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_comprehension",
      "instruction": "ভিডিও ফ্রেম দেখে প্রশ্নটির উত্তর দিন।",
      "instructionBn": "ক্রেতা কোন ব্র্যান্ডের ভ্যাকুয়াম ক্লিনার বেছে নিয়েছিলেন তা নির্বাচন করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/lis_thumb_4.jpg"
      },
      "sentenceJp": "৭। কোন পণ্যটি ক্রয় করেছিল?",
      "options": [
        "スギシタ (Sugishita)",
        "セーシバ (Seeshiba)",
        "パイソン (Python)"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "দোকানের কর্মীর সাথে পরামর্শ করে ক্রেতা 'パイソン' (Python) ব্র্যান্ডের ভ্যাকুয়াম ক্লিনারটি কেনার চূড়ান্ত সিদ্ধান্ত নেন।"
    },
    {
      "id": "jft6_q31",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_comprehension",
      "instruction": "ভিডিও ফ্রেম দেখে প্রশ্নটির উত্তর দিন।",
      "instructionBn": "সাইকেলে কে হাওয়া ঢুকিয়েছিল তা নির্বাচন করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/lis_thumb_5.jpg"
      },
      "sentenceJp": "৮। কে সাইকেলে হাওয়া ঢুকিয়েছিলো?",
      "options": [
        "おきゃくさん (গ্রাহক নিজে)",
        "みせの人 (দোকানের লোক)",
        "スタッフ (স্টাফ)"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "সাইকেলের দোকানে পাম্পারের সুবিধা উন্মুক্ত থাকায় গ্রাহক নিজেই নিজের সাইকেলে হাওয়া ঢুকিয়েছেন ('おきゃくさん')।"
    },
    {
      "id": "jft6_q32",
      "section": "listening",
      "sectionName": "聴解 (লিসেনিং পরীক্ষা)",
      "type": "listening_comprehension",
      "instruction": "ভিডিও ফ্রেম দেখে প্রশ্নটির উত্তর দিন।",
      "instructionBn": "ব্রাস ব্যান্ডের কনসার্টের সময়সূচি নির্বাচন করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/lis_thumb_6.jpg"
      },
      "sentenceJp": "৯। বুরাসো-ব্যান্ড পরিবেশন অনুষ্ঠান কখন হবে?",
      "options": [
        "ごご 7:30 から (সন্ধ্যা ৭:৩০)",
        "ごご 1:00 から (দুপুর ১:০০)",
        "ひる 12:30 から (দুপুর ১২:৩০)"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "ঘোষণায় স্পষ্টভাবে বলা হয়েছে ব্রাস ব্যান্ডের সঙ্গীতানুষ্ঠান দুপুর ১:০০ টায় শুরু হবে ('ごご 1:00 から')।"
    },
    {
      "id": "jft6_q33",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_coupon",
      "instruction": "অনুচ্ছেদ ও কুপন কার্ডটি পড়ে প্রশ্নের সঠিক উত্তর দিন।",
      "instructionBn": "কুপন ব্যবহার করলে মোট কত বিল হবে তা নির্ণয় করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/reading_q1.jpg"
      },
      "passageJp": "ロイヤルゲストハウスで、700円のハンバーグ定食と200円のドリンクバーを注文しました。\n【クーポン特典】：ドリンクバー半額 (有効期限 20年12月31日まで)",
      "passageBn": "রয়্যাল গেস্টহাউসে ৭০০ ইয়েনের হ্যামবার্গার মিল এবং ২০০ ইয়েনের ড্রিংক বার অর্ডার করা হলো। কুপনে লেখা আছে: ড্রিংক বার অর্ধেক মূল্য।",
      "sentenceJp": "2. クーポンを使うと、いくらになりますか。",
      "options": [
        "700円",
        "800円",
        "450円"
      ],
      "correctIndex": 1,
      "points": 9,
      "explanation": "খাবারের দাম ৭০০ ইয়েন। ড্রিংক বার অর্ধেক মূল্য (半額) অর্থাৎ ২০০ এর অর্ধেক ১০০ ইয়েন। মোট বিল = ৭০০ + ১০০ = ৮০০ ইয়েন।"
    },
    {
      "id": "jft6_q34",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_newsletter",
      "instruction": "রান্না ক্লাসের সংবাদ বুলেটিনটি পড়ে প্রশ্নের সঠিক উত্তর দিন।",
      "instructionBn": "বুলেটিন পড়ে জোয়ান কী করেছিলেন তা নির্বাচন করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/reading_q2.jpg"
      },
      "passageJp": "くすのき町 国際交流協会 活動報告 (10月)\n9月10日、料理教室が行われました！当日は22名が参加しました。\n今年は、フィリピンのジョアンさんが先生になり、みんなでフィリピン料理を作りました！作り方も、とてもかんたんで、すぐにおいしい料理ができました。",
      "passageBn": "কুসুনোকি শহরের আন্তর্জাতিক বিনিময় ক্লাসে ১০ সেপ্টেম্বর রান্নার ক্লাসে ২২ জন অংশ নেন। এ বছর ফিলিপাইনের জোয়ান শিক্ষক হয়ে সবাইকে ফিলিপিনো রান্না শিখিয়েছেন।",
      "sentenceJp": "10. ジョアンさんは、何をしましたか。",
      "options": [
        "日本語を勉強した",
        "日本料理の作り方を習った",
        "フィリピン料理の作り方を教えた"
      ],
      "correctIndex": 2,
      "points": 9,
      "explanation": "বুলেটিনে বলা হয়েছে জোয়ান শিক্ষক হয়ে সবাইকে ফিলিপিনো রান্না শিখিয়েছেন ('フィリピン料理の作り方を教えた')।"
    },
    {
      "id": "jft6_q35",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_map",
      "instruction": "উৎসবে অন্যান্য দেশের ঐতিহ্যবাহী পোশাক পরতে চাইলে কোথায় যেতে হবে তা ম্যাপ দেখে বের করুন।",
      "instructionBn": "ম্যাপ দেখে সঠিক স্থানটি নির্বাচন করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/reading_q3.jpg"
      },
      "passageJp": "【会場案内 Map】：\n・ステージ：世界のダンス、民族衣装ファッションショー\n・ふれあいコーナー：民族衣装を着てみよう (11月3日・4日)\n・ワールドマーケット屋台：タイ料理、トルコ料理、世界の雑貨",
      "passageBn": "ইভেন্ট ম্যাপ অনুযায়ী: ফুরিয়াই কর্নারে ৩ ও ৪ নভেম্বর ঐতিহ্যবাহী পোশাক পরার অভিজ্ঞতা নেওয়া যাবে।",
      "sentenceJp": "11. ほかの国の服をきたいとき、どこに行ったらいいですか。",
      "options": [
        "1. ステージ",
        "2. ワールドマーケット",
        "3. ふれあいコーナー"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "ম্যাপের 'ふれあいコーナー' (Fureai Corner)-এ '民族衣装を着てみよう' (ঐতিহ্যবাহী পোশাক পরে দেখার সুযোগ) লেখা রয়েছে।"
    },
    {
      "id": "jft6_q36",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_text",
      "instruction": "ওষুধের নির্দেশনাটি পড়ে তানাকা-সানের কী করা উচিত তা নির্বাচন করুন।",
      "instructionBn": "নির্দেশনা পড়ে সঠিক নিয়মটি বাছাই করুন।",
      "passageJp": "田中さんは、びょういんでくすりをもらって家へ帰ってきた。そのくすりのふくろには「きょうから5日間、わすれずに朝晩のんでください。お茶といっしょにのまないでください。」と書いてあった。",
      "passageBn": "তানাকা হাসপাতাল থেকে ওষুধ নিয়ে বাড়ি ফিরল। ওষুধের প্যাকেটে লেখা ছিল: 'আজ থেকে ৫ দিন সকালে ও রাতে ওষুধটি খাবেন। চায়ের সাথে খাবেন না।'",
      "sentenceJp": "1. 田中さんがしなければならないことはつぎのどれですか。",
      "options": [
        "このくすりをびょういんでのむ",
        "このくすりをこれから5回のむ。",
        "このくすりを1日に2回ずつのむ。"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "ওষুধটি '朝晩' (সকাল ও রাত) অর্থাৎ দিনে ২ বার করে খেতে হবে ('1日に2回ずつのむ')।"
    },
    {
      "id": "jft6_q37",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_text",
      "instruction": "অনুচ্ছেদটি পড়ে প্রশ্নের উত্তর দিন।",
      "instructionBn": "কঠোর পরিশ্রম করলে কী ফলাফল হবে তা নির্বাচন করুন।",
      "passageJp": "このごろ少しふとってきた。きょねん買ったズボンをはくことができない。新しいのを買うためにはお金がひつようだ。でもお金のためにいっしょうけんめいはたらけば、つかれてやせるだろう。するときょねんのズボンをはくことができる。新しいのを買うひつようはなくなる。",
      "passageBn": "আজকাল কিছুটা মোটা হয়ে গেছি। গত বছর কেনা প্যান্ট আর আঁটছে না। নতুন প্যান্ট কেনার জন্য টাকা দরকার। কিন্তু টাকার জন্য কঠোর পরিশ্রম করলে ক্লান্ত হয়ে ওজন কমে যাবে, তখন গত বছরের প্যান্টই পরা যাবে। নতুন প্যান্ট কেনার আর কোনো প্রয়োজন থাকবে না।",
      "sentenceJp": "4. いっしょうけんめいはたらくとどうなりますか。",
      "options": [
        "もっとお金がひつようになる",
        "少しふとることになる",
        "新しいズボンはいらなくなる"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "পরিশ্রম করলে ওজন কমে আগের প্যান্টই ঠিক হয়ে যাবে, ফলে নতুন প্যান্টের দরকার হবে না ('新しいズボンはいらなくなる')।"
    },
    {
      "id": "jft6_q38",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_poster",
      "instruction": "পোস্টারটি দেখে রোগের নামটি নির্বাচন করুন।",
      "instructionBn": "পোস্টারের শিরোনাম দেখে রোগটি শনাক্ত করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/reading_q6.jpg"
      },
      "passageJp": "【健康ポスター】：\nインフルエンザに気をつけよう！\nどんな症状？\n・38度以上の発熱\n・全身のだるさ、関節痛\n・せき、のどの痛み\nかからない！うつさない！",
      "passageBn": "ইনফ্লুয়েঞ্জা হতে সাবধান! লক্ষণ: ৩৮ ডিগ্রির বেশি জ্বর, গায়ে ব্যথা, কাশি ও গলা ব্যথা। নিজে আক্রান্ত হবেন না, অন্যকেও ছড়াবেন না!",
      "sentenceJp": "5. びょうきの名前は何ですか。",
      "options": [
        "1. かからない",
        "2. インフルエンザ",
        "3. うつさない"
      ],
      "correctIndex": 1,
      "points": 8,
      "explanation": "পোস্টারের প্রধান শিরোনাম হলো: 'インフルエンザ' (Influenza / ফ্লু রোগ)।"
    },
    {
      "id": "jft6_q39",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_review",
      "instruction": "রেস্তোরাঁর গ্রাহক রিভিউটি পড়ে রেস্তোরাঁটি কেমন তা বাছাই করুন।",
      "instructionBn": "রিভিউ পড়ে সঠিক মতামতটি চিহ্নিত করুন।",
      "media": {
        "type": "image",
        "image": "assets/mock6/reading_q7.jpg"
      },
      "passageJp": "GOURMET 39GYOZA ★★★★☆ 3.58\n餃子とチャーハンの定食を食べました。私には量が多かったですが、味も値段も満足です！夜は混んでいますが、お昼はそんなに混んでいないのでおすすめですよ。",
      "passageBn": "৩৯ গিওজা: গিওজা ও ভাজাভাতের সেট খেয়েছি। পরিমাণ বেশি ছিল, তবে স্বাদ ও দাম উভয় দিক থেকেই সন্তুষ্ট! রাতে ভিড় থাকলেও দুপুরে তেমন ভিড় থাকে না, তাই দারুণ একটি দোকান।",
      "sentenceJp": "6. この店はどうですか。",
      "options": [
        "1. 量が多いけど高い",
        "2. 安くておいしい",
        "3. 昼はお客さんが多い"
      ],
      "correctIndex": 1,
      "points": 8,
      "explanation": "রিভিউতে বলা হয়েছে স্বাদ ও দাম দুটোতেই গ্রাহক সন্তুষ্ট, অর্থাৎ এটি সুলভ ও সুস্বাদু ('安くておいしい')।"
    },
    {
      "id": "jft6_q40",
      "section": "reading",
      "sectionName": "読解 (পঠন বোধগম্যতা / অনুচ্ছেদ পাঠ)",
      "type": "reading_text",
      "instruction": "লাইব্রেরির কর্মীর কাজের বিবরণ পড়ে সঠিক উত্তর দিন।",
      "instructionBn": "ইশিদা-সানের কাজের দায়িত্ব অনুযায়ী সঠিক বিকল্পটি নির্বাচন করুন।",
      "passageJp": "石田さんは、川下図書館で働いています。本について相談を受けたり、どこにどの本を置くのがいいか考えたりします。それから、図書館の新聞によい本の紹介文を書いたり、小さな子供たちに絵本を読んだりします。",
      "passageBn": "ইশিদা কাওয়াশিতা লাইব্রেরিতে কাজ করেন। তিনি বই সম্পর্কিত পরামর্শ দেন, কোন বই কোথায় রাখা ভালো তা ভাবেন। এছাড়া লাইব্রেরি পত্রিকায় বইয়ের পরিচিতি লেখেন ও শিশুদের বই পড়ে শোনান।",
      "sentenceJp": "9. 石田さんは、何をしますか。",
      "options": [
        "1. 相談に来た人に本について紹介します。",
        "2. 新聞にのっている、よい本の紹介文をさがします。",
        "3. 本を置く場所はどこがいいか、考えます。"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "প্যাসেজে স্পষ্টভাবে লেখা আছে: 'どこにどの本を置くのがいいか考えたりします' (কোন বই কোথায় রাখলে ভালো হবে তা বিবেচনা করেন)।"
    }
  ]
};

// -----------------------------------------------------------------------------
// 4. MOCK TEST SERIES REGISTRY & METADATA
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// 4. MOCK TEST 65 (Online Cloudflare Pages: irodorivai3 - Audio & Scripts Included)
// -----------------------------------------------------------------------------
const JFT_MOCK_TEST_65 = {
  "id": "mock-65",
  "title": "JFT-Basic A2 Official Mock Test - 65",
  "titleBn": "JFT-A2 অফিসিয়াল মক টেস্ট - ৬৫ (Irodori ভিত্তিক)",
  "description": "Irodori ভিত্তিক অফিসিয়াল JFT-Basic A2 কমপ্লিট মক টেস্ট ৬৫ — অক্ষর, শব্দভাণ্ডার, কথোপকথন, শ্রবণ ও পঠন দক্ষতার পূর্ণাঙ্গ রিয়েল এক্সাম সিমুলেটর।",
  "level": "JFT-A2",
  "totalQuestions": 49,
  "totalPoints": 250,
  "defaultDurationMinutes": 60,
  "passMark": 200,
  "hasListening": true,
  "questions": [
    {
      "id": "jft65_q1",
      "qNum": 1,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "নিচের ছবি অনুযায়ী সঠিক শব্দটি বেছে নিন।",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "<ruby>割<rp>(</rp><rt>わ</rt><rp>)</rp></ruby>れます",
        "<ruby>折<rp>(</rp><rt>お</rt><rp>)</rp></ruby>ります",
        "<ruby>組<rp>(</rp><rt>く</rt><rp>)</rp></ruby>み<ruby>立<rp>(</rp><rt>た</rt><rp>)</rp></ruby>てます"
      ],
      "correctIndex": 2,
      "points": 5,
      "explanation": "সঠিক উত্তর: <strong><ruby>組<rp>(</rp><rt>く</rt><rp>)</rp></ruby>み<ruby>立<rp>(</rp><rt>た</rt><rp>)</rp></ruby>てます</strong> (C - সঠিক)। <br>💡 ছেলেটি যন্ত্রাংশ জোড়া দিয়ে রোবট বানাচ্ছে — 組み立てます।",
      "tr": {
        "lines": [
          {
            "jp": "নিচের ছবি অনুযায়ী সঠিক শব্দটি বেছে নিন।",
            "rm": "",
            "bn": "ছবিতে যা দেখা যাচ্ছে তার সাথে মিলে এমন শব্দ বেছে নিন।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>割<rp>(</rp><rt>わ</rt><rp>)</rp></ruby>れます",
            "rm": "waremasu",
            "bn": "ভেঙে টুকরো হওয়া"
          },
          {
            "label": "B",
            "jp": "<ruby>折<rp>(</rp><rt>お</rt><rp>)</rp></ruby>ります",
            "rm": "orimasu",
            "bn": "ভাঁজ করা"
          },
          {
            "label": "C",
            "jp": "<ruby>組<rp>(</rp><rt>く</rt><rp>)</rp></ruby>み<ruby>立<rp>(</rp><rt>た</rt><rp>)</rp></ruby>てます",
            "rm": "kumitatemasu",
            "bn": "জোড়া লাগিয়ে বানানো"
          }
        ]
      }
    },
    {
      "id": "jft65_q2",
      "qNum": 2,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "নিচের ছবি অনুযায়ী সঠিক শব্দটি বেছে নিন।",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "お<ruby>金<rp>(</rp><rt>かね</rt><rp>)</rp></ruby>を <ruby>数<rp>(</rp><rt>かぞ</rt><rp>)</rp></ruby>えます",
        "<ruby>人数<rp>(</rp><rt>にんずう</rt><rp>)</rp></ruby>を <ruby>数<rp>(</rp><rt>かぞ</rt><rp>)</rp></ruby>えます",
        "りんごを <ruby>数<rp>(</rp><rt>かぞ</rt><rp>)</rp></ruby>えます"
      ],
      "correctIndex": 1,
      "points": 5,
      "explanation": "সঠিক উত্তর: <strong><ruby>人数<rp>(</rp><rt>にんずう</rt><rp>)</rp></ruby>を <ruby>数<rp>(</rp><rt>かぞ</rt><rp>)</rp></ruby>えます</strong> (B - সঠিক)। <br>💡 আঙুল দিয়ে ০ থেকে ১০ গোনা — উত্তরপত্র অনুযায়ী 人数を数えます। টাকা বা আপেল ছবিতে নেই।",
      "tr": {
        "lines": [
          {
            "jp": "নিচের ছবি অনুযায়ী সঠিক শব্দটি বেছে নিন।",
            "rm": "",
            "bn": "ছবিতে যা দেখা যাচ্ছে তার সাথে মিলে এমন শব্দ বেছে নিন।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "お<ruby>金<rp>(</rp><rt>かね</rt><rp>)</rp></ruby>を <ruby>数<rp>(</rp><rt>かぞ</rt><rp>)</rp></ruby>えます",
            "rm": "okane o kazoemasu",
            "bn": "টাকা গোনা"
          },
          {
            "label": "B",
            "jp": "<ruby>人数<rp>(</rp><rt>にんずう</rt><rp>)</rp></ruby>を <ruby>数<rp>(</rp><rt>かぞ</rt><rp>)</rp></ruby>えます",
            "rm": "ninzuu o kazoemasu",
            "bn": "মানুষের সংখ্যা গোনা"
          },
          {
            "label": "C",
            "jp": "りんごを <ruby>数<rp>(</rp><rt>かぞ</rt><rp>)</rp></ruby>えます",
            "rm": "ringo o kazoemasu",
            "bn": "আপেল গোনা"
          }
        ]
      }
    },
    {
      "id": "jft65_q3",
      "qNum": 3,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "নিচের ছবি অনুযায়ী সঠিক শব্দটি বেছে নিন।",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "<ruby>育<rp>(</rp><rt>そだ</rt><rp>)</rp></ruby>てます",
        "<ruby>並<rp>(</rp><rt>なら</rt><rp>)</rp></ruby>びます",
        "<ruby>調<rp>(</rp><rt>しら</rt><rp>)</rp></ruby>べます"
      ],
      "correctIndex": 1,
      "points": 5,
      "explanation": "সঠিক উত্তর: <strong><ruby>並<rp>(</rp><rt>なら</rt><rp>)</rp></ruby>びます</strong> (B - সঠিক)। <br>💡 প্ল্যাটফর্মে মানুষ লাইনে দাঁড়িয়ে — 並びます।",
      "tr": {
        "lines": [
          {
            "jp": "নিচের ছবি অনুযায়ী সঠিক শব্দটি বেছে নিন।",
            "rm": "",
            "bn": "ছবিতে যা দেখা যাচ্ছে তার সাথে মিলে এমন শব্দ বেছে নিন।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>育<rp>(</rp><rt>そだ</rt><rp>)</rp></ruby>てます",
            "rm": "sodatemasu",
            "bn": "লালন-পালন করা"
          },
          {
            "label": "B",
            "jp": "<ruby>並<rp>(</rp><rt>なら</rt><rp>)</rp></ruby>びます",
            "rm": "narabimasu",
            "bn": "লাইনে দাঁড়ানো"
          },
          {
            "label": "C",
            "jp": "<ruby>調<rp>(</rp><rt>しら</rt><rp>)</rp></ruby>べます",
            "rm": "shirabemasu",
            "bn": "খোঁজ নেওয়া"
          }
        ]
      }
    },
    {
      "id": "jft65_q4",
      "qNum": 4,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "নিচের ছবি অনুযায়ী সঠিক শব্দটি বেছে নিন।",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "<ruby>寝<rp>(</rp><rt>ね</rt><rp>)</rp></ruby>ます",
        "あげます",
        "やります"
      ],
      "correctIndex": 0,
      "points": 5,
      "explanation": "সঠিক উত্তর: <strong><ruby>寝<rp>(</rp><rt>ね</rt><rp>)</rp></ruby>ます</strong> (A - সঠিক)। <br>💡 মেয়েটি বিছানায় ঘুমাচ্ছে — 寝ます।",
      "tr": {
        "lines": [
          {
            "jp": "নিচের ছবি অনুযায়ী সঠিক শব্দটি বেছে নিন।",
            "rm": "",
            "bn": "ছবিতে যা দেখা যাচ্ছে তার সাথে মিলে এমন শব্দ বেছে নিন।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>寝<rp>(</rp><rt>ね</rt><rp>)</rp></ruby>ます",
            "rm": "nemasu",
            "bn": "ঘুমানো"
          },
          {
            "label": "B",
            "jp": "あげます",
            "rm": "agemasu",
            "bn": "দেওয়া"
          },
          {
            "label": "C",
            "jp": "やります",
            "rm": "yarimasu",
            "bn": "করা"
          }
        ]
      }
    },
    {
      "id": "jft65_q5",
      "qNum": 5,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "নিচের ছবি অনুযায়ী সঠিক শব্দটি বেছে নিন।",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "<ruby>雪<rp>(</rp><rt>ゆき</rt><rp>)</rp></ruby>が <ruby>降<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>ります",
        "<ruby>雨<rp>(</rp><rt>あめ</rt><rp>)</rp></ruby>が <ruby>降<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>ります",
        "<ruby>風<rp>(</rp><rt>かぜ</rt><rp>)</rp></ruby>が <ruby>吹<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>きます"
      ],
      "correctIndex": 1,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong><ruby>雨<rp>(</rp><rt>あめ</rt><rp>)</rp></ruby>が <ruby>降<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>ります</strong> (B - সঠিক)। <br>💡 ছাতা মাথায় মেয়েটি, বৃষ্টি পড়ছে — 雨が降ります।",
      "tr": {
        "lines": [
          {
            "jp": "নিচের ছবি অনুযায়ী সঠিক শব্দটি বেছে নিন।",
            "rm": "",
            "bn": "ছবিতে যা দেখা যাচ্ছে তার সাথে মিলে এমন শব্দ বেছে নিন।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>雪<rp>(</rp><rt>ゆき</rt><rp>)</rp></ruby>が <ruby>降<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>ります",
            "rm": "yuki ga furimasu",
            "bn": "তুষার পড়ে"
          },
          {
            "label": "B",
            "jp": "<ruby>雨<rp>(</rp><rt>あめ</rt><rp>)</rp></ruby>が <ruby>降<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>ります",
            "rm": "ame ga furimasu",
            "bn": "বৃষ্টি পড়ে"
          },
          {
            "label": "C",
            "jp": "<ruby>風<rp>(</rp><rt>かぜ</rt><rp>)</rp></ruby>が <ruby>吹<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>きます",
            "rm": "kaze ga fukimasu",
            "bn": "বাতাস বয়"
          }
        ]
      }
    },
    {
      "id": "jft65_q6",
      "qNum": 6,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "নিচের ছবি অনুযায়ী সঠিক শব্দটি বেছে নিন।",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "<ruby>会議<rp>(</rp><rt>かいぎ</rt><rp>)</rp></ruby>に <ruby>参加<rp>(</rp><rt>さんか</rt><rp>)</rp></ruby>する",
        "<ruby>会議<rp>(</rp><rt>かいぎ</rt><rp>)</rp></ruby>を <ruby>準備<rp>(</rp><rt>じゅんび</rt><rp>)</rp></ruby>する",
        "<ruby>会議<rp>(</rp><rt>かいぎ</rt><rp>)</rp></ruby>を <ruby>開<rp>(</rp><rt>ひら</rt><rp>)</rp></ruby>く"
      ],
      "correctIndex": 2,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong><ruby>会議<rp>(</rp><rt>かいぎ</rt><rp>)</rp></ruby>を <ruby>開<rp>(</rp><rt>ひら</rt><rp>)</rp></ruby>く</strong> (C - সঠিক)। <br>💡 সবাই টেবিলে বসে মিটিং করছে — উত্তরপত্র অনুযায়ী 会議を開く। ছবির মানুষেরা মিটিং চালাচ্ছে, তাই 開く সবচেয়ে উপযুক্ত।",
      "tr": {
        "lines": [
          {
            "jp": "নিচের ছবি অনুযায়ী সঠিক শব্দটি বেছে নিন।",
            "rm": "",
            "bn": "ছবিতে যা দেখা যাচ্ছে তার সাথে মিলে এমন শব্দ বেছে নিন।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>会議<rp>(</rp><rt>かいぎ</rt><rp>)</rp></ruby>に <ruby>参加<rp>(</rp><rt>さんか</rt><rp>)</rp></ruby>する",
            "rm": "kaigi ni sanka suru",
            "bn": "মিটিংয়ে অংশ নেওয়া"
          },
          {
            "label": "B",
            "jp": "<ruby>会議<rp>(</rp><rt>かいぎ</rt><rp>)</rp></ruby>を <ruby>準備<rp>(</rp><rt>じゅんび</rt><rp>)</rp></ruby>する",
            "rm": "kaigi o junbi suru",
            "bn": "মিটিংয়ের প্রস্তুতি"
          },
          {
            "label": "C",
            "jp": "<ruby>会議<rp>(</rp><rt>かいぎ</rt><rp>)</rp></ruby>を <ruby>開<rp>(</rp><rt>ひら</rt><rp>)</rp></ruby>く",
            "rm": "kaigi o hiraku",
            "bn": "মিটিং করা/আয়োজন করা"
          }
        ]
      }
    },
    {
      "id": "jft65_q7",
      "qNum": 7,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "すみません。<u>東口</u>は こちらですか。<br>（下線の ことばの 読み方は どれですか。）",
      "instructionBn": "দাগ দেওয়া শব্দ 東口 এর সঠিক উচ্চারণ বেছে নিন।",
      "sentenceJp": "",
      "options": [
        "ひがしぐち",
        "ひがしぐっち",
        "ひがしぐちい"
      ],
      "correctIndex": 0,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>ひがしぐち</strong> (A - সঠিক)। <br>💡 東口 = ひがしぐち।",
      "tr": {
        "lines": [
          {
            "jp": "すみません。東口は こちらですか。",
            "rm": "",
            "bn": "মাফ করবেন, পূর্ব গেট কি এদিকে?"
          },
          {
            "jp": "下線の ことばの 読み方は どれですか。",
            "rm": "",
            "bn": "দাগ দেওয়া শব্দের উচ্চারণ কোনটি?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "ひがしぐち",
            "rm": "",
            "bn": "পূর্ব গেট"
          },
          {
            "label": "B",
            "jp": "ひがしぐっち",
            "rm": "",
            "bn": "ভুল উচ্চারণ"
          },
          {
            "label": "C",
            "jp": "ひがしぐちい",
            "rm": "",
            "bn": "ভুল উচ্চারণ"
          }
        ]
      }
    },
    {
      "id": "jft65_q8",
      "qNum": 8,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "あぶないですから、<u>走らない</u>で ください。<br>（下線の ことばの 読み方は どれですか。）",
      "instructionBn": "দাগ দেওয়া শব্দ 走らない এর সঠিক উচ্চারণ বেছে নিন।",
      "sentenceJp": "",
      "options": [
        "はしらない",
        "はしらぬ",
        "はしらね"
      ],
      "correctIndex": 0,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>はしらない</strong> (A - সঠিক)। <br>💡 走らない = はしらない।",
      "tr": {
        "lines": [
          {
            "jp": "あぶないですから、走らないで ください。",
            "rm": "",
            "bn": "বিপজ্জনক, তাই দৌড়াবেন না।"
          },
          {
            "jp": "下線の ことばの 読み方は どれですか。",
            "rm": "",
            "bn": "দাগ দেওয়া শব্দের উচ্চারণ কোনটি?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "はしらない",
            "rm": "",
            "bn": "না দৌড়ে"
          },
          {
            "label": "B",
            "jp": "はしらぬ",
            "rm": "",
            "bn": "ভুল রূপ"
          },
          {
            "label": "C",
            "jp": "はしらね",
            "rm": "",
            "bn": "ভুল রূপ"
          }
        ]
      }
    },
    {
      "id": "jft65_q9",
      "qNum": 9,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "<ruby>弟<rp>(</rp><rt>おとうと</rt><rp>)</rp></ruby>は（　　）ひいて、<ruby>病院<rp>(</rp><rt>びょういん</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きました。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "いたみを",
        "ねつを",
        "かぜを"
      ],
      "correctIndex": 2,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>かぜを</strong> (C - সঠিক)। <br>💡 風邪をひく একটা নির্দিষ্ট জোড়া — かぜをひいて। জ্বরের সাথে 出る বসে, ひく নয়।",
      "tr": {
        "lines": [
          {
            "jp": "<ruby>弟<rp>(</rp><rt>おとうと</rt><rp>)</rp></ruby>は（　　）ひいて、<ruby>病院<rp>(</rp><rt>びょういん</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きました。",
            "rm": "otouto wa (  ) hiite, byouin e ikimashita.",
            "bn": "ছোট ভাইয়ের (   ) লেগেছে, তাই হাসপাতালে গেছে।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "いたみを",
            "rm": "itami o",
            "bn": "ব্যথা"
          },
          {
            "label": "B",
            "jp": "ねつを",
            "rm": "netsu o",
            "bn": "জ্বর"
          },
          {
            "label": "C",
            "jp": "かぜを",
            "rm": "kaze o",
            "bn": "সর্দি"
          }
        ]
      }
    },
    {
      "id": "jft65_q10",
      "qNum": 10,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "<ruby>強<rp>(</rp><rt>つよ</rt><rp>)</rp></ruby>い <ruby>風<rp>(</rp><rt>かぜ</rt><rp>)</rp></ruby>が（　　）、<ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>が <ruby>止<rp>(</rp><rt>と</rt><rp>)</rp></ruby>まりました。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "<ruby>吹<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>く",
        "<ruby>吹<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>いて",
        "<ruby>吹<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>きます"
      ],
      "correctIndex": 1,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong><ruby>吹<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>いて</strong> (B - সঠিক)। <br>💡 কারণ বোঝাতে て-রূপ — 風が吹いて、電車が止まりました।",
      "tr": {
        "lines": [
          {
            "jp": "<ruby>強<rp>(</rp><rt>つよ</rt><rp>)</rp></ruby>い <ruby>風<rp>(</rp><rt>かぜ</rt><rp>)</rp></ruby>が（　　）、<ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>が <ruby>止<rp>(</rp><rt>と</rt><rp>)</rp></ruby>まりました。",
            "rm": "tsuyoi kaze ga (  ), densha ga tomarimashita.",
            "bn": "জোরে বাতাস (   ), ট্রেন থেমে গেল।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>吹<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>く",
            "rm": "fuku",
            "bn": "বয় (অভিধান রূপ)"
          },
          {
            "label": "B",
            "jp": "<ruby>吹<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>いて",
            "rm": "fuite",
            "bn": "বয়ে (কারণ)"
          },
          {
            "label": "C",
            "jp": "<ruby>吹<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>きます",
            "rm": "fukimasu",
            "bn": "বয়"
          }
        ]
      }
    },
    {
      "id": "jft65_q11",
      "qNum": 11,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "<ruby>学校<rp>(</rp><rt>がっこう</rt><rp>)</rp></ruby>の <u>卒業</u><ruby>式<rp>(</rp><rt>しき</rt><rp>)</rp></ruby>は <ruby>明日<rp>(</rp><rt>あした</rt><rp>)</rp></ruby>です。<br>（下線の ことばの 読み方は どれですか。）",
      "instructionBn": "দাগ দেওয়া শব্দ 卒業 এর সঠিক উচ্চারণ বেছে নিন।",
      "sentenceJp": "",
      "options": [
        "にゅうえん",
        "にゅうがく",
        "そつぎょう"
      ],
      "correctIndex": 2,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>そつぎょう</strong> (C - সঠিক)। <br>💡 卒業 = そつぎょう। 入学 = にゅうがく।",
      "tr": {
        "lines": [
          {
            "jp": "<ruby>学校<rp>(</rp><rt>がっこう</rt><rp>)</rp></ruby>の <ruby>卒業式<rp>(</rp><rt>しき</rt><rp>)</rp></ruby>は <ruby>明日<rp>(</rp><rt>あした</rt><rp>)</rp></ruby>です。",
            "rm": "",
            "bn": "স্কুলের সমাপনী অনুষ্ঠান আগামীকাল।"
          },
          {
            "jp": "下線の ことばの 読み方は どれですか。",
            "rm": "",
            "bn": "দাগ দেওয়া শব্দের উচ্চারণ কোনটি?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "にゅうえん",
            "rm": "",
            "bn": "কিন্ডারগার্টেনে ভর্তি"
          },
          {
            "label": "B",
            "jp": "にゅうがく",
            "rm": "",
            "bn": "ভর্তি"
          },
          {
            "label": "C",
            "jp": "そつぎょう",
            "rm": "",
            "bn": "স্নাতক"
          }
        ]
      }
    },
    {
      "id": "jft65_q12",
      "qNum": 12,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "さいふを <u>なくして</u>、<ruby>困<rp>(</rp><rt>こま</rt><rp>)</rp></ruby>って います。<br>（下線の ことばは どう <ruby>書<rp>(</rp><rt>か</rt><rp>)</rp></ruby>きますか。）",
      "instructionBn": "দাগ দেওয়া শব্দের সঠিক কাঞ্জি বেছে নিন।",
      "sentenceJp": "",
      "options": [
        "失くして",
        "亡くして",
        "泣くして"
      ],
      "correctIndex": 0,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>失くして</strong> (A - সঠিক)। <br>💡 জিনিস হারানো — 失くす। 亡くす মানুষ মারা যাওয়ার ক্ষেত্রে।",
      "tr": {
        "lines": [
          {
            "jp": "さいふを なくして、<ruby>困<rp>(</rp><rt>こま</rt><rp>)</rp></ruby>って います。",
            "rm": "",
            "bn": "মানিব্যাগ হারিয়ে বিপদে পড়েছি।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "失くして",
            "rm": "",
            "bn": "(জিনিস) হারিয়ে"
          },
          {
            "label": "B",
            "jp": "亡くして",
            "rm": "",
            "bn": "(মানুষ) হারিয়ে — মৃত্যু অর্থে"
          },
          {
            "label": "C",
            "jp": "泣くして",
            "rm": "",
            "bn": "ভুল কাঞ্জি (泣く = কাঁদা)"
          }
        ]
      }
    },
    {
      "id": "jft65_q13",
      "qNum": 13,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "ここでは、<ruby>携帯<rp>(</rp><rt>けいたい</rt><rp>)</rp></ruby><ruby>電話<rp>(</rp><rt>でんわ</rt><rp>)</rp></ruby>を <u>使わない</u>で ください。<br>（下線の ことばの 読み方は どれですか。）",
      "instructionBn": "দাগ দেওয়া শব্দ 使わない এর সঠিক উচ্চারণ বেছে নিন।",
      "sentenceJp": "",
      "options": [
        "つかわない",
        "つかない",
        "つかえない"
      ],
      "correctIndex": 0,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>つかわない</strong> (A - সঠিক)। <br>💡 使わない = つかわない।",
      "tr": {
        "lines": [
          {
            "jp": "ここでは、<ruby>携帯<rp>(</rp><rt>けいたい</rt><rp>)</rp></ruby><ruby>電話<rp>(</rp><rt>でんわ</rt><rp>)</rp></ruby>を 使わないで ください。",
            "rm": "",
            "bn": "এখানে মোবাইল ব্যবহার করবেন না।"
          },
          {
            "jp": "下線の ことばの 読み方は どれですか。",
            "rm": "",
            "bn": "দাগ দেওয়া শব্দের উচ্চারণ কোনটি?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "つかわない",
            "rm": "",
            "bn": "ব্যবহার না করে"
          },
          {
            "label": "B",
            "jp": "つかない",
            "rm": "",
            "bn": "ভুল উচ্চারণ"
          },
          {
            "label": "C",
            "jp": "つかえない",
            "rm": "",
            "bn": "ভুল (使えない)"
          }
        ]
      }
    },
    {
      "id": "jft65_q14",
      "qNum": 14,
      "section": "general",
      "sectionName": "Script & Vocabulary",
      "sectionNameBn": "Script & Vocabulary",
      "typeBadge": "Script & Vocabulary",
      "instruction": "まだ <ruby>勉強<rp>(</rp><rt>べんきょう</rt><rp>)</rp></ruby>して いないので、<ruby>明日<rp>(</rp><rt>あした</rt><rp>)</rp></ruby>の <ruby>試験<rp>(</rp><rt>しけん</rt><rp>)</rp></ruby>は <u>しんぱい</u>です。<br>（下線の ことばは どう <ruby>書<rp>(</rp><rt>か</rt><rp>)</rp></ruby>きますか。）",
      "instructionBn": "দাগ দেওয়া শব্দের সঠিক কাঞ্জি বেছে নিন।",
      "sentenceJp": "",
      "options": [
        "親配",
        "心配",
        "新配"
      ],
      "correctIndex": 1,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>心配</strong> (B - সঠিক)। <br>💡 しんぱい = 心配 (心 = মন)।",
      "tr": {
        "lines": [
          {
            "jp": "まだ <ruby>勉強<rp>(</rp><rt>べんきょう</rt><rp>)</rp></ruby>して いないので、<ruby>明日<rp>(</rp><rt>あした</rt><rp>)</rp></ruby>の <ruby>試験<rp>(</rp><rt>しけん</rt><rp>)</rp></ruby>は しんぱいです。",
            "rm": "",
            "bn": "এখনো পড়িনি, তাই কালকের পরীক্ষা নিয়ে দুশ্চিন্তা।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "親配",
            "rm": "",
            "bn": "ভুল কাঞ্জি"
          },
          {
            "label": "B",
            "jp": "心配",
            "rm": "",
            "bn": "দুশ্চিন্তা"
          },
          {
            "label": "C",
            "jp": "新配",
            "rm": "",
            "bn": "ভুল কাঞ্জি"
          }
        ]
      }
    },
    {
      "id": "jft65_q15",
      "qNum": 15,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：<ruby>今度<rp>(</rp><rt>こんど</rt><rp>)</rp></ruby>、<ruby>会社<rp>(</rp><rt>かいしゃ</rt><rp>)</rp></ruby>に ベトナム<ruby>人<rp>(</rp><rt>じん</rt><rp>)</rp></ruby>が <ruby>来<rp>(</rp><rt>き</rt><rp>)</rp></ruby>ますが、ベトナム<ruby>料理<rp>(</rp><rt>りょうり</rt><rp>)</rp></ruby>の おすすめは ありますか。<br>B：バインカンと いう ベトナムの うどんが おいしいですよ。（　　）<ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べて みて ください。<br>A：はい、<ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べて みます。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "よかったら",
        "よかつら",
        "よかつたら"
      ],
      "correctIndex": 0,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>よかったら</strong> (A - সঠিক)। <br>💡 সুপারিশে よかったら — ছোট っ লিখতে হয়।",
      "tr": {
        "lines": [
          {
            "jp": "A：<ruby>今度<rp>(</rp><rt>こんど</rt><rp>)</rp></ruby>、<ruby>会社<rp>(</rp><rt>かいしゃ</rt><rp>)</rp></ruby>に ベトナム<ruby>人<rp>(</rp><rt>じん</rt><rp>)</rp></ruby>が <ruby>来<rp>(</rp><rt>き</rt><rp>)</rp></ruby>ますが、ベトナム<ruby>料理<rp>(</rp><rt>りょうり</rt><rp>)</rp></ruby>の おすすめは ありますか。",
            "rm": "A: kondo, kaisha ni Betonamujin ga kimasu ga, Betonamu ryouri no osusume wa arimasu ka.",
            "bn": "A: অফিসে একজন ভিয়েতনামি আসছেন, ভিয়েতনামি খাবারের সুপারিশ আছে?"
          },
          {
            "jp": "B：バインカンと いう ベトナムの うどんが おいしいですよ。（　　）<ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べて みて ください。",
            "rm": "B: bainkan to iu Betonamu no udon ga oishii desu yo. (  ) tabete mite kudasai.",
            "bn": "B: 'বাইন কান' নামের নুডলস মজার। (   ) খেয়ে দেখুন।"
          },
          {
            "jp": "A：はい、<ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べて みます。",
            "rm": "A: hai, tabete mimasu.",
            "bn": "A: আচ্ছা, খেয়ে দেখব।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "よかったら",
            "rm": "yokattara",
            "bn": "ইচ্ছা হলে"
          },
          {
            "label": "B",
            "jp": "よかつら",
            "rm": "yokatsura",
            "bn": "ভুল বানান"
          },
          {
            "label": "C",
            "jp": "よかつたら",
            "rm": "yokatsutara",
            "bn": "ভুল বানান (বড় つ)"
          }
        ]
      }
    },
    {
      "id": "jft65_q16",
      "qNum": 16,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "（<ruby>美容院<rp>(</rp><rt>びよういん</rt><rp>)</rp></ruby>で）A：<ruby>肩<rp>(</rp><rt>かた</rt><rp>)</rp></ruby>ぐらいまで <ruby>切<rp>(</rp><rt>き</rt><rp>)</rp></ruby>って、<ruby>前髪<rp>(</rp><rt>まえがみ</rt><rp>)</rp></ruby>は（　　）して ください。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "みぢかく",
        "みじかく",
        "みずかく"
      ],
      "correctIndex": 1,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>みじかく</strong> (B - সঠিক)। <br>💡 短い → みじかく します।",
      "tr": {
        "lines": [
          {
            "jp": "（<ruby>美容院<rp>(</rp><rt>びよういん</rt><rp>)</rp></ruby>で）A：<ruby>肩<rp>(</rp><rt>かた</rt><rp>)</rp></ruby>ぐらいまで <ruby>切<rp>(</rp><rt>き</rt><rp>)</rp></ruby>って、<ruby>前髪<rp>(</rp><rt>まえがみ</rt><rp>)</rp></ruby>は（　　）して ください。",
            "rm": "(biyouin de) A: kata gurai made kitte, maegami wa (  ) shite kudasai.",
            "bn": "(পার্লারে) A: কাঁধ পর্যন্ত কাটুন, আর সামনের চুল (   ) দিন।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "みぢかく",
            "rm": "midikaku",
            "bn": "ভুল বানান"
          },
          {
            "label": "B",
            "jp": "みじかく",
            "rm": "mijikaku",
            "bn": "ছোট করে"
          },
          {
            "label": "C",
            "jp": "みずかく",
            "rm": "mizukaku",
            "bn": "ভুল বানান"
          }
        ]
      }
    },
    {
      "id": "jft65_q17",
      "qNum": 17,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：<ruby>今日<rp>(</rp><rt>きょう</rt><rp>)</rp></ruby>は わたしの <ruby>誕生日<rp>(</rp><rt>たんじょうび</rt><rp>)</rp></ruby>なんです。<br>B：（　　）！",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "いつも お<ruby>世話<rp>(</rp><rt>せわ</rt><rp>)</rp></ruby>に なって おります",
        "ごめんね",
        "お<ruby>誕生日<rp>(</rp><rt>たんじょうび</rt><rp>)</rp></ruby> おめでとう"
      ],
      "correctIndex": 2,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>お<ruby>誕生日<rp>(</rp><rt>たんじょうび</rt><rp>)</rp></ruby> おめでとう</strong> (C - সঠিক)। <br>💡 জন্মদিনে — お誕生日おめでとう！",
      "tr": {
        "lines": [
          {
            "jp": "A：<ruby>今日<rp>(</rp><rt>きょう</rt><rp>)</rp></ruby>は わたしの <ruby>誕生日<rp>(</rp><rt>たんじょうび</rt><rp>)</rp></ruby>なんです。",
            "rm": "A: kyou wa watashi no tanjoubi nan desu.",
            "bn": "A: আজ আমার জন্মদিন।"
          },
          {
            "jp": "B：（　　）！",
            "rm": "B: (  )!",
            "bn": "B: (   )!"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "いつも お<ruby>世話<rp>(</rp><rt>せわ</rt><rp>)</rp></ruby>に なって おります",
            "rm": "itsumo osewa ni natte orimasu",
            "bn": "(ব্যবসায়িক সৌজন্য)"
          },
          {
            "label": "B",
            "jp": "ごめんね",
            "rm": "gomen ne",
            "bn": "দুঃখিত"
          },
          {
            "label": "C",
            "jp": "お<ruby>誕生日<rp>(</rp><rt>たんじょうび</rt><rp>)</rp></ruby> おめでとう",
            "rm": "otanjoubi omedetou",
            "bn": "শুভ জন্মদিন"
          }
        ]
      }
    },
    {
      "id": "jft65_q18",
      "qNum": 18,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：すみません。<ruby>朝<rp>(</rp><rt>あさ</rt><rp>)</rp></ruby>から お<ruby>湯<rp>(</rp><rt>ゆ</rt><rp>)</rp></ruby>が <ruby>出<rp>(</rp><rt>で</rt><rp>)</rp></ruby>ません。<br>B：そうですか。まず、お<ruby>湯<rp>(</rp><rt>ゆ</rt><rp>)</rp></ruby>の ボタンを チェックして ください。<br>A：はい。それでも できなかったら、（　　）。<br>B：また <ruby>電話<rp>(</rp><rt>でんわ</rt><rp>)</rp></ruby>して ください。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "どう したら いいですか",
        "<ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>に なれば いいですか",
        "どこへ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>けば いいですか"
      ],
      "correctIndex": 0,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>どう したら いいですか</strong> (A - সঠিক)। <br>💡 সমাধান জিজ্ঞেস — どうしたらいいですか।",
      "tr": {
        "lines": [
          {
            "jp": "A：すみません。<ruby>朝<rp>(</rp><rt>あさ</rt><rp>)</rp></ruby>から お<ruby>湯<rp>(</rp><rt>ゆ</rt><rp>)</rp></ruby>が <ruby>出<rp>(</rp><rt>で</rt><rp>)</rp></ruby>ません。",
            "rm": "A: sumimasen. asa kara oyu ga demasen.",
            "bn": "A: সকাল থেকে গরম পানি আসছে না।"
          },
          {
            "jp": "B：そうですか。まず、お<ruby>湯<rp>(</rp><rt>ゆ</rt><rp>)</rp></ruby>の ボタンを チェックして ください。",
            "rm": "B: sou desu ka. mazu, oyu no botan o chekku shite kudasai.",
            "bn": "B: আগে গরম পানির বোতাম দেখুন।"
          },
          {
            "jp": "A：はい。それでも できなかったら、（　　）。",
            "rm": "A: hai. sore demo dekinakattara, (  ).",
            "bn": "A: আচ্ছা। তাতেও না হলে (   )?"
          },
          {
            "jp": "B：また <ruby>電話<rp>(</rp><rt>でんわ</rt><rp>)</rp></ruby>して ください。",
            "rm": "B: mata denwa shite kudasai.",
            "bn": "B: আবার ফোন করবেন।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "どう したら いいですか",
            "rm": "dou shitara ii desu ka",
            "bn": "কী করব?"
          },
          {
            "label": "B",
            "jp": "<ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>に なれば いいですか",
            "rm": "nanji ni nareba ii desu ka",
            "bn": "কয়টা হলে ভালো?"
          },
          {
            "label": "C",
            "jp": "どこへ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>けば いいですか",
            "rm": "doko e ikeba ii desu ka",
            "bn": "কোথায় গেলে ভালো?"
          }
        ]
      }
    },
    {
      "id": "jft65_q19",
      "qNum": 19,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：これは わたしの <ruby>国<rp>(</rp><rt>くに</rt><rp>)</rp></ruby>の <ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べ<ruby>物<rp>(</rp><rt>もの</rt><rp>)</rp></ruby>です。<br>B：ええ、はじめて <ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べます。<br>A：<ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べる とき、この <ruby>肉<rp>(</rp><rt>にく</rt><rp>)</rp></ruby>と <ruby>野菜<rp>(</rp><rt>やさい</rt><rp>)</rp></ruby>を（　　）<ruby>巻<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>いて <ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べます。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "たとえば",
        "こうやって",
        "そういえば"
      ],
      "correctIndex": 1,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>こうやって</strong> (B - সঠিক)। <br>💡 দেখিয়ে বলা — こうやって (এভাবে)। ফর্মের উত্তরে 'こうやった' টাইপো ছিল।",
      "tr": {
        "lines": [
          {
            "jp": "A：これは わたしの <ruby>国<rp>(</rp><rt>くに</rt><rp>)</rp></ruby>の <ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べ<ruby>物<rp>(</rp><rt>もの</rt><rp>)</rp></ruby>です。",
            "rm": "A: kore wa watashi no kuni no tabemono desu.",
            "bn": "A: এটা আমার দেশের খাবার।"
          },
          {
            "jp": "B：ええ、はじめて <ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べます。",
            "rm": "B: ee, hajimete tabemasu.",
            "bn": "B: প্রথমবার খাচ্ছি।"
          },
          {
            "jp": "A：<ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べる とき、この <ruby>肉<rp>(</rp><rt>にく</rt><rp>)</rp></ruby>と <ruby>野菜<rp>(</rp><rt>やさい</rt><rp>)</rp></ruby>を（　　）<ruby>巻<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>いて <ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べます。",
            "rm": "A: taberu toki, kono niku to yasai o (  ) maite tabemasu.",
            "bn": "A: খাওয়ার সময় মাংস আর সবজি (   ) মুড়িয়ে খাবেন।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "たとえば",
            "rm": "tatoeba",
            "bn": "যেমন"
          },
          {
            "label": "B",
            "jp": "こうやって",
            "rm": "kou yatte",
            "bn": "এভাবে"
          },
          {
            "label": "C",
            "jp": "そういえば",
            "rm": "sou ieba",
            "bn": "ও হ্যাঁ"
          }
        ]
      }
    },
    {
      "id": "jft65_q20",
      "qNum": 20,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：これは わたしが <ruby>書<rp>(</rp><rt>か</rt><rp>)</rp></ruby>いた <ruby>作文<rp>(</rp><rt>さくぶん</rt><rp>)</rp></ruby>ですが、<ruby>日本語<rp>(</rp><rt>にほんご</rt><rp>)</rp></ruby>の チェックを（　　）。<br>B：はい、いいですよ。これから <ruby>読<rp>(</rp><rt>よ</rt><rp>)</rp></ruby>んで みますね。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "<ruby>手伝<rp>(</rp><rt>てつだ</rt><rp>)</rp></ruby>って みませんか",
        "<ruby>教<rp>(</rp><rt>おし</rt><rp>)</rp></ruby>えて くださいませんか",
        "お<ruby>願<rp>(</rp><rt>ねが</rt><rp>)</rp></ruby>いできませんか"
      ],
      "correctIndex": 2,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>お<ruby>願<rp>(</rp><rt>ねが</rt><rp>)</rp></ruby>いできませんか</strong> (C - সঠিক)। <br>💡 Nをお願いできませんか — কাজটা করে দেওয়ার ভদ্র অনুরোধ।",
      "tr": {
        "lines": [
          {
            "jp": "A：これは わたしが <ruby>書<rp>(</rp><rt>か</rt><rp>)</rp></ruby>いた <ruby>作文<rp>(</rp><rt>さくぶん</rt><rp>)</rp></ruby>ですが、<ruby>日本語<rp>(</rp><rt>にほんご</rt><rp>)</rp></ruby>の チェックを（　　）。",
            "rm": "A: kore wa watashi ga kaita sakubun desu ga, nihongo no chekku o (  ).",
            "bn": "A: এটা আমার লেখা রচনা, জাপানিটা চেক (   )?"
          },
          {
            "jp": "B：はい、いいですよ。これから <ruby>読<rp>(</rp><rt>よ</rt><rp>)</rp></ruby>んで みますね。",
            "rm": "B: hai, ii desu yo. korekara yonde mimasu ne.",
            "bn": "B: অবশ্যই, এখনই পড়ছি।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>手伝<rp>(</rp><rt>てつだ</rt><rp>)</rp></ruby>って みませんか",
            "rm": "tetsudatte mimasen ka",
            "bn": "সাহায্য করে দেখবেন?"
          },
          {
            "label": "B",
            "jp": "<ruby>教<rp>(</rp><rt>おし</rt><rp>)</rp></ruby>えて くださいませんか",
            "rm": "oshiete kudasaimasen ka",
            "bn": "শিখিয়ে দেবেন?"
          },
          {
            "label": "C",
            "jp": "お<ruby>願<rp>(</rp><rt>ねが</rt><rp>)</rp></ruby>いできませんか",
            "rm": "onegai dekimasen ka",
            "bn": "অনুরোধ করতে পারি?"
          }
        ]
      }
    },
    {
      "id": "jft65_q21",
      "qNum": 21,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：<ruby>今日<rp>(</rp><rt>きょう</rt><rp>)</rp></ruby>は <ruby>大丈夫<rp>(</rp><rt>だいじょうぶ</rt><rp>)</rp></ruby>ですか。<br>B：はい、<ruby>大丈夫<rp>(</rp><rt>だいじょうぶ</rt><rp>)</rp></ruby>です。（　　）なりました。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "げんきに",
        "おげんき",
        "げんきお"
      ],
      "correctIndex": 0,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>げんきに</strong> (A - সঠিক)। <br>💡 な-বিশেষণ + に なります — 元気になりました।",
      "tr": {
        "lines": [
          {
            "jp": "A：<ruby>今日<rp>(</rp><rt>きょう</rt><rp>)</rp></ruby>は <ruby>大丈夫<rp>(</rp><rt>だいじょうぶ</rt><rp>)</rp></ruby>ですか。",
            "rm": "A: kyou wa daijoubu desu ka.",
            "bn": "A: আজ ঠিক আছেন?"
          },
          {
            "jp": "B：はい、<ruby>大丈夫<rp>(</rp><rt>だいじょうぶ</rt><rp>)</rp></ruby>です。（　　）なりました。",
            "rm": "B: hai, daijoubu desu. (  ) narimashita.",
            "bn": "B: হ্যাঁ, (   ) হয়ে গেছি।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "げんきに",
            "rm": "genki ni",
            "bn": "সুস্থ"
          },
          {
            "label": "B",
            "jp": "おげんき",
            "rm": "ogenki",
            "bn": "ভুল (নিজের ক্ষেত্রে お বসে না)"
          },
          {
            "label": "C",
            "jp": "げんきお",
            "rm": "genki o",
            "bn": "ভুল কণা"
          }
        ]
      }
    },
    {
      "id": "jft65_q22",
      "qNum": 22,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：<ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>の パソコンが <ruby>壊<rp>(</rp><rt>こわ</rt><rp>)</rp></ruby>れたので、ネットショップで <ruby>新<rp>(</rp><rt>あたら</rt><rp>)</rp></ruby>しいのを <ruby>見<rp>(</rp><rt>み</rt><rp>)</rp></ruby>て います。<br>B：（　　）。<ruby>早<rp>(</rp><rt>はや</rt><rp>)</rp></ruby>く <ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>った ほうが いいですよ。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "それは <ruby>楽<rp>(</rp><rt>たの</rt><rp>)</rp></ruby>しみですね",
        "それは <ruby>困<rp>(</rp><rt>こま</rt><rp>)</rp></ruby>りましたね",
        "それは よかったですね"
      ],
      "correctIndex": 1,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>それは <ruby>困<rp>(</rp><rt>こま</rt><rp>)</rp></ruby>りましたね</strong> (B - সঠিক)। <br>💡 নষ্ট হওয়ার খবরে সহানুভূতি — それは困りましたね।",
      "tr": {
        "lines": [
          {
            "jp": "A：<ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>の パソコンが <ruby>壊<rp>(</rp><rt>こわ</rt><rp>)</rp></ruby>れたので、ネットショップで <ruby>新<rp>(</rp><rt>あたら</rt><rp>)</rp></ruby>しいのを <ruby>見<rp>(</rp><rt>み</rt><rp>)</rp></ruby>て います。",
            "rm": "A: mae no pasokon ga kowareta node, netto shoppu de atarashii no o mite imasu.",
            "bn": "A: আগের কম্পিউটার নষ্ট, তাই অনলাইনে নতুন দেখছি।"
          },
          {
            "jp": "B：（　　）。<ruby>早<rp>(</rp><rt>はや</rt><rp>)</rp></ruby>く <ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>った ほうが いいですよ。",
            "rm": "B: (  ). hayaku katta hou ga ii desu yo.",
            "bn": "B: (   )। তাড়াতাড়ি কিনে ফেলুন।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "それは <ruby>楽<rp>(</rp><rt>たの</rt><rp>)</rp></ruby>しみですね",
            "rm": "sore wa tanoshimi desu ne",
            "bn": "অপেক্ষায় আছি"
          },
          {
            "label": "B",
            "jp": "それは <ruby>困<rp>(</rp><rt>こま</rt><rp>)</rp></ruby>りましたね",
            "rm": "sore wa komarimashita ne",
            "bn": "তাহলে তো সমস্যা"
          },
          {
            "label": "C",
            "jp": "それは よかったですね",
            "rm": "sore wa yokatta desu ne",
            "bn": "বাহ, ভালো"
          }
        ]
      }
    },
    {
      "id": "jft65_q23",
      "qNum": 23,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：<ruby>昨日<rp>(</rp><rt>きのう</rt><rp>)</rp></ruby>の <ruby>試合<rp>(</rp><rt>しあい</rt><rp>)</rp></ruby>に <ruby>勝<rp>(</rp><rt>か</rt><rp>)</rp></ruby>ちました。<ruby>社長<rp>(</rp><rt>しゃちょう</rt><rp>)</rp></ruby>に（　　）。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "<ruby>止<rp>(</rp><rt>と</rt><rp>)</rp></ruby>められました",
        "<ruby>読<rp>(</rp><rt>よ</rt><rp>)</rp></ruby>まれました",
        "ほめられました"
      ],
      "correctIndex": 2,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>ほめられました</strong> (C - সঠিক)। <br>💡 জেতার পর প্রশংসা পাওয়া — ほめられました।",
      "tr": {
        "lines": [
          {
            "jp": "A：<ruby>昨日<rp>(</rp><rt>きのう</rt><rp>)</rp></ruby>の <ruby>試合<rp>(</rp><rt>しあい</rt><rp>)</rp></ruby>に <ruby>勝<rp>(</rp><rt>か</rt><rp>)</rp></ruby>ちました。<ruby>社長<rp>(</rp><rt>しゃちょう</rt><rp>)</rp></ruby>に（　　）。",
            "rm": "A: kinou no shiai ni kachimashita. shachou ni (  ).",
            "bn": "A: গতকালের ম্যাচে জিতেছি। প্রেসিডেন্ট (   )।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>止<rp>(</rp><rt>と</rt><rp>)</rp></ruby>められました",
            "rm": "tomeraremashita",
            "bn": "থামিয়েছেন"
          },
          {
            "label": "B",
            "jp": "<ruby>読<rp>(</rp><rt>よ</rt><rp>)</rp></ruby>まれました",
            "rm": "yomaremashita",
            "bn": "পড়া হয়েছে"
          },
          {
            "label": "C",
            "jp": "ほめられました",
            "rm": "homeraremashita",
            "bn": "প্রশংসা করেছেন"
          }
        ]
      }
    },
    {
      "id": "jft65_q24",
      "qNum": 24,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：あ、パンダですね。わたしは <ruby>先週<rp>(</rp><rt>せんしゅう</rt><rp>)</rp></ruby> <ruby>見<rp>(</rp><rt>み</rt><rp>)</rp></ruby>ましたよ。<br>B：パンダは かわいいですよね。<br>A：ええ。でも、<ruby>週末<rp>(</rp><rt>しゅうまつ</rt><rp>)</rp></ruby>は すごく <ruby>混<rp>(</rp><rt>こ</rt><rp>)</rp></ruby>んで いたので、<ruby>平日<rp>(</rp><rt>へいじつ</rt><rp>)</rp></ruby>に（　　）。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "<ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>った ほうが いいです",
        "<ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>った ことが あります",
        "<ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>かない ほうが いいです"
      ],
      "correctIndex": 0,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong><ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>った ほうが いいです</strong> (A - সঠিক)। <br>💡 ভিড় এড়াতে কর্মদিবসে যাওয়ার পরামর্শ — 行ったほうがいいです। ফর্মে ভুল বানান '行きった' ছিল, ঠিক করা হয়েছে।",
      "tr": {
        "lines": [
          {
            "jp": "A：あ、パンダですね。わたしは <ruby>先週<rp>(</rp><rt>せんしゅう</rt><rp>)</rp></ruby> <ruby>見<rp>(</rp><rt>み</rt><rp>)</rp></ruby>ましたよ。",
            "rm": "A: a, panda desu ne. watashi wa senshuu mimashita yo.",
            "bn": "A: পান্ডা! আমি গত সপ্তাহে দেখেছি।"
          },
          {
            "jp": "B：パンダは かわいいですよね。",
            "rm": "B: panda wa kawaii desu yo ne.",
            "bn": "B: পান্ডা খুব মিষ্টি।"
          },
          {
            "jp": "A：ええ。でも、<ruby>週末<rp>(</rp><rt>しゅうまつ</rt><rp>)</rp></ruby>は すごく <ruby>混<rp>(</rp><rt>こ</rt><rp>)</rp></ruby>んで いたので、<ruby>平日<rp>(</rp><rt>へいじつ</rt><rp>)</rp></ruby>に（　　）。",
            "rm": "A: ee. demo, shuumatsu wa sugoku konde ita node, heijitsu ni (  ).",
            "bn": "A: সপ্তাহান্তে খুব ভিড় ছিল, তাই কর্মদিবসে (   )।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>った ほうが いいです",
            "rm": "itta hou ga ii desu",
            "bn": "যাওয়াই ভালো"
          },
          {
            "label": "B",
            "jp": "<ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>った ことが あります",
            "rm": "itta koto ga arimasu",
            "bn": "গিয়েছি কখনো"
          },
          {
            "label": "C",
            "jp": "<ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>かない ほうが いいです",
            "rm": "ikanai hou ga ii desu",
            "bn": "না যাওয়াই ভালো"
          }
        ]
      }
    },
    {
      "id": "jft65_q25",
      "qNum": 25,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：じゃ、また <ruby>来週<rp>(</rp><rt>らいしゅう</rt><rp>)</rp></ruby>。（　　）。<br>B：じゃ、また。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "おやすみなさい",
        "いただきます",
        "さようなら"
      ],
      "correctIndex": 2,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>さようなら</strong> (C - সঠিক)। <br>💡 বিদায়ের সময় — さようなら।",
      "tr": {
        "lines": [
          {
            "jp": "A：じゃ、また <ruby>来週<rp>(</rp><rt>らいしゅう</rt><rp>)</rp></ruby>。（　　）。",
            "rm": "A: ja, mata raishuu. (  ).",
            "bn": "A: আবার আগামী সপ্তাহে। (   )।"
          },
          {
            "jp": "B：じゃ、また。",
            "rm": "B: ja, mata.",
            "bn": "B: আবার দেখা হবে।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "おやすみなさい",
            "rm": "oyasuminasai",
            "bn": "শুভ রাত্রি"
          },
          {
            "label": "B",
            "jp": "いただきます",
            "rm": "itadakimasu",
            "bn": "খাওয়া শুরু"
          },
          {
            "label": "C",
            "jp": "さようなら",
            "rm": "sayounara",
            "bn": "বিদায়"
          }
        ]
      }
    },
    {
      "id": "jft65_q26",
      "qNum": 26,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：カニの <ruby>料理<rp>(</rp><rt>りょうり</rt><rp>)</rp></ruby>が <ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べたいです。この あたりに ありますか。<br>B：（　　）、みどりビルの <ruby>中<rp>(</rp><rt>なか</rt><rp>)</rp></ruby>に <ruby>店<rp>(</rp><rt>みせ</rt><rp>)</rp></ruby>が あると <ruby>思<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>います。<br>A：みどりビルの <ruby>中<rp>(</rp><rt>なか</rt><rp>)</rp></ruby>ですね。<br>B：あ、ちょっと <ruby>待<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>って ください。<ruby>今<rp>(</rp><rt>いま</rt><rp>)</rp></ruby>、<ruby>調<rp>(</rp><rt>しら</rt><rp>)</rp></ruby>べて みます。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "ぜったい",
        "たしか",
        "きっと"
      ],
      "correctIndex": 1,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>たしか</strong> (B - সঠিক)। <br>💡 নিশ্চিত না হয়ে স্মৃতি থেকে — たしか; পরে নিজেই দেখে নিচ্ছে।",
      "tr": {
        "lines": [
          {
            "jp": "A：カニの <ruby>料理<rp>(</rp><rt>りょうり</rt><rp>)</rp></ruby>が <ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べたいです。この あたりに ありますか。",
            "rm": "A: kani no ryouri ga tabetai desu. kono atari ni arimasu ka.",
            "bn": "A: কাঁকড়ার খাবার খেতে চাই। আশপাশে আছে?"
          },
          {
            "jp": "B：（　　）、みどりビルの <ruby>中<rp>(</rp><rt>なか</rt><rp>)</rp></ruby>に <ruby>店<rp>(</rp><rt>みせ</rt><rp>)</rp></ruby>が あると <ruby>思<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>います。",
            "rm": "B: (  ), midori biru no naka ni mise ga aru to omoimasu.",
            "bn": "B: (   ), মিদোরি বিল্ডিংয়ে একটা দোকান আছে মনে হয়।"
          },
          {
            "jp": "A：みどりビルの <ruby>中<rp>(</rp><rt>なか</rt><rp>)</rp></ruby>ですね。",
            "rm": "A: midori biru no naka desu ne.",
            "bn": "A: মিদোরি বিল্ডিংয়ে, তাই তো?"
          },
          {
            "jp": "B：あ、ちょっと <ruby>待<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>って ください。<ruby>今<rp>(</rp><rt>いま</rt><rp>)</rp></ruby>、<ruby>調<rp>(</rp><rt>しら</rt><rp>)</rp></ruby>べて みます。",
            "rm": "B: a, chotto matte kudasai. ima, shirabete mimasu.",
            "bn": "B: একটু দাঁড়ান, দেখে নিচ্ছি।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "ぜったい",
            "rm": "zettai",
            "bn": "একদম নিশ্চিত"
          },
          {
            "label": "B",
            "jp": "たしか",
            "rm": "tashika",
            "bn": "যতদূর মনে পড়ে"
          },
          {
            "label": "C",
            "jp": "きっと",
            "rm": "kitto",
            "bn": "নিশ্চয়ই"
          }
        ]
      }
    },
    {
      "id": "jft65_q27",
      "qNum": 27,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：<ruby>日本語<rp>(</rp><rt>にほんご</rt><rp>)</rp></ruby>では「わたしの（　　）」と <ruby>言<rp>(</rp><rt>い</rt><rp>)</rp></ruby>うと、<ruby>家族<rp>(</rp><rt>かぞく</rt><rp>)</rp></ruby>や <ruby>家<rp>(</rp><rt>いえ</rt><rp>)</rp></ruby>の ことを <ruby>意味<rp>(</rp><rt>いみ</rt><rp>)</rp></ruby>します。<br>B：なるほど。おもしろい <ruby>表現<rp>(</rp><rt>ひょうげん</rt><rp>)</rp></ruby>ですね。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "うち",
        "<ruby>部屋<rp>(</rp><rt>へや</rt><rp>)</rp></ruby>",
        "<ruby>家族<rp>(</rp><rt>かぞく</rt><rp>)</rp></ruby>"
      ],
      "correctIndex": 0,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>うち</strong> (A - সঠিক)। <br>💡 うち = বাড়ি আর নিজের পরিবার দুটোই।",
      "tr": {
        "lines": [
          {
            "jp": "A：<ruby>日本語<rp>(</rp><rt>にほんご</rt><rp>)</rp></ruby>では「わたしの（　　）」と <ruby>言<rp>(</rp><rt>い</rt><rp>)</rp></ruby>うと、<ruby>家族<rp>(</rp><rt>かぞく</rt><rp>)</rp></ruby>や <ruby>家<rp>(</rp><rt>いえ</rt><rp>)</rp></ruby>の ことを <ruby>意味<rp>(</rp><rt>いみ</rt><rp>)</rp></ruby>します。",
            "rm": "A: nihongo de wa 'watashi no (  )' to iu to, kazoku ya ie no koto o imi shimasu.",
            "bn": "A: জাপানিতে 'আমার (   )' বললে পরিবার বা বাড়ি বোঝায়।"
          },
          {
            "jp": "B：なるほど。おもしろい <ruby>表現<rp>(</rp><rt>ひょうげん</rt><rp>)</rp></ruby>ですね。",
            "rm": "B: naruhodo. omoshiroi hyougen desu ne.",
            "bn": "B: বুঝলাম, মজার অভিব্যক্তি।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "うち",
            "rm": "uchi",
            "bn": "বাড়ি/ঘর"
          },
          {
            "label": "B",
            "jp": "<ruby>部屋<rp>(</rp><rt>へや</rt><rp>)</rp></ruby>",
            "rm": "heya",
            "bn": "কক্ষ"
          },
          {
            "label": "C",
            "jp": "<ruby>家族<rp>(</rp><rt>かぞく</rt><rp>)</rp></ruby>",
            "rm": "kazoku",
            "bn": "পরিবার"
          }
        ]
      }
    },
    {
      "id": "jft65_q28",
      "qNum": 28,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：すみません、おすすめの <ruby>料理<rp>(</rp><rt>りょうり</rt><rp>)</rp></ruby>は ありますか。<br>B：<ruby>親子丼<rp>(</rp><rt>おやこどん</rt><rp>)</rp></ruby>などは（　　）。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "いくらですか",
        "いくつですか",
        "いかがですか"
      ],
      "correctIndex": 2,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>いかがですか</strong> (C - সঠিক)। <br>💡 ভদ্র প্রস্তাব — いかがですか।",
      "tr": {
        "lines": [
          {
            "jp": "A：すみません、おすすめの <ruby>料理<rp>(</rp><rt>りょうり</rt><rp>)</rp></ruby>は ありますか。",
            "rm": "A: sumimasen, osusume no ryouri wa arimasu ka.",
            "bn": "A: সুপারিশকৃত কোনো খাবার আছে?"
          },
          {
            "jp": "B：<ruby>親子丼<rp>(</rp><rt>おやこどん</rt><rp>)</rp></ruby>などは（　　）。",
            "rm": "B: oyakodon nado wa (  ).",
            "bn": "B: ওয়াকোদন (   )?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "いくらですか",
            "rm": "ikura desu ka",
            "bn": "দাম কত?"
          },
          {
            "label": "B",
            "jp": "いくつですか",
            "rm": "ikutsu desu ka",
            "bn": "কয়টা?"
          },
          {
            "label": "C",
            "jp": "いかがですか",
            "rm": "ikaga desu ka",
            "bn": "কেমন হয়? (প্রস্তাব)"
          }
        ]
      }
    },
    {
      "id": "jft65_q29",
      "qNum": 29,
      "section": "general",
      "sectionName": "Conversation and Expression part",
      "sectionNameBn": "Conversation and Expression part",
      "typeBadge": "Conversation and Expression part",
      "instruction": "A：うちの <ruby>会社<rp>(</rp><rt>かいしゃ</rt><rp>)</rp></ruby>に <ruby>入<rp>(</rp><rt>はい</rt><rp>)</rp></ruby>って、そろそろ <ruby>半年<rp>(</rp><rt>はんとし</rt><rp>)</rp></ruby>だね。<ruby>仕事<rp>(</rp><rt>しごと</rt><rp>)</rp></ruby>は どう？<br>B：はじめは やり<ruby>方<rp>(</rp><rt>かた</rt><rp>)</rp></ruby>で <ruby>苦労<rp>(</rp><rt>くろう</rt><rp>)</rp></ruby>しましたが、<ruby>今<rp>(</rp><rt>いま</rt><rp>)</rp></ruby>は（　　）わかるように なりました。",
      "instructionBn": "সঠিক বিকল্পটি নির্বাচন করুন:",
      "sentenceJp": "",
      "options": [
        "だいじょぶ",
        "だいぶ",
        "たいふ"
      ],
      "correctIndex": 1,
      "points": 4,
      "explanation": "সঠিক উত্তর: <strong>だいぶ</strong> (B - সঠিক)। <br>💡 উন্নতি বোঝাতে だいぶ।",
      "tr": {
        "lines": [
          {
            "jp": "A：うちの <ruby>会社<rp>(</rp><rt>かいしゃ</rt><rp>)</rp></ruby>に <ruby>入<rp>(</rp><rt>はい</rt><rp>)</rp></ruby>って、そろそろ <ruby>半年<rp>(</rp><rt>はんとし</rt><rp>)</rp></ruby>だね。<ruby>仕事<rp>(</rp><rt>しごと</rt><rp>)</rp></ruby>は どう？",
            "rm": "A: uchi no kaisha ni haitte, sorosoro hantoshi da ne. shigoto wa dou?",
            "bn": "A: ছয় মাস হলো, কাজ কেমন?"
          },
          {
            "jp": "B：はじめは やり<ruby>方<rp>(</rp><rt>かた</rt><rp>)</rp></ruby>で <ruby>苦労<rp>(</rp><rt>くろう</rt><rp>)</rp></ruby>しましたが、<ruby>今<rp>(</rp><rt>いま</rt><rp>)</rp></ruby>は（　　）わかるように なりました。",
            "rm": "B: hajime wa yarikata de kurou shimashita ga, ima wa (  ) wakaru you ni narimashita.",
            "bn": "B: শুরুতে কষ্ট হয়েছিল, এখন (   ) বুঝি।"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "だいじょぶ",
            "rm": "daijobu",
            "bn": "ভুল বানান"
          },
          {
            "label": "B",
            "jp": "だいぶ",
            "rm": "daibu",
            "bn": "অনেকটাই"
          },
          {
            "label": "C",
            "jp": "たいふ",
            "rm": "taifu",
            "bn": "ভুল শব্দ"
          }
        ]
      }
    },
    {
      "id": "jft65_q30",
      "qNum": 30,
      "section": "general",
      "sectionName": "Listening Comprehension",
      "sectionNameBn": "Listening Comprehension",
      "typeBadge": "Listening Comprehension",
      "instruction": "どの <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きますか。",
      "instructionBn": "কোন ভবনে যাবেন?",
      "sentenceJp": "",
      "options": [
        "Aの <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>",
        "Bの <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>",
        "Cの <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "সঠিক উত্তর: <strong>Bの <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby></strong> (B - সঠিক)। <br>💡 コンビニのとなりにある青い建物 — ছবি B (নীল ভবন + KONBINI)। A-তে সুপারমার্কেট, C-র ভবন সবুজ।",
      "tr": {
        "lines": [
          {
            "jp": "どの <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きますか。",
            "rm": "Dono tatemono e ikimasu ka.",
            "bn": "কোন ভবনে যাবেন?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "Aの <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>",
            "rm": "ee no tatemono",
            "bn": "A"
          },
          {
            "label": "B",
            "jp": "Bの <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>",
            "rm": "bii no tatemono",
            "bn": "B"
          },
          {
            "label": "C",
            "jp": "Cの <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>",
            "rm": "shii no tatemono",
            "bn": "C"
          }
        ]
      },
      "isListening": true,
      "audioTrack": "65-01",
      "script": [
        [
          "女",
          "すみません、今日の 仕事は どの 建物ですか。"
        ],
        [
          "男",
          "あ、コンビニの 近くに ある 建物ですよ。"
        ],
        [
          "女",
          "そうですか。でも、建物が いくつか ありますね。"
        ],
        [
          "男",
          "はい、コンビニの となりに ある 青い 建物です。"
        ],
        [
          "女",
          "青い 建物ですね。わかりました。"
        ]
      ],
      "scriptFull": [
        {
          "sp": "女",
          "jp": "すみません、<ruby>今日<rp>(</rp><rt>きょう</rt><rp>)</rp></ruby>の <ruby>仕事<rp>(</rp><rt>しごと</rt><rp>)</rp></ruby>は どの <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>ですか。",
          "romaji": "",
          "bn": "মাফ করবেন, আজকের কাজ কোন ভবনে?"
        },
        {
          "sp": "男",
          "jp": "あ、コンビニの <ruby>近<rp>(</rp><rt>ちか</rt><rp>)</rp></ruby>くに ある <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>ですよ。",
          "romaji": "",
          "bn": "কনবিনির কাছের ভবনে।"
        },
        {
          "sp": "女",
          "jp": "そうですか。でも、<ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>が いくつか ありますね。",
          "romaji": "",
          "bn": "কিন্তু কয়েকটা ভবন আছে তো।"
        },
        {
          "sp": "男",
          "jp": "はい、コンビニの となりに ある <ruby>青<rp>(</rp><rt>あお</rt><rp>)</rp></ruby>い <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>です。",
          "romaji": "",
          "bn": "হ্যাঁ, কনবিনির পাশের নীল ভবন।"
        },
        {
          "sp": "女",
          "jp": "<ruby>青<rp>(</rp><rt>あお</rt><rp>)</rp></ruby>い <ruby>建物<rp>(</rp><rt>たてもの</rt><rp>)</rp></ruby>ですね。わかりました。",
          "romaji": "",
          "bn": "নীল ভবন, বুঝেছি।"
        }
      ]
    },
    {
      "id": "jft65_q31",
      "qNum": 31,
      "section": "general",
      "sectionName": "Listening Comprehension",
      "sectionNameBn": "Listening Comprehension",
      "typeBadge": "Listening Comprehension",
      "instruction": "あの <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>は、<ruby>今<rp>(</rp><rt>いま</rt><rp>)</rp></ruby> <ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>を して いますか。",
      "instructionBn": "ওই ব্যক্তি এখন কী করছেন?",
      "sentenceJp": "",
      "options": [
        "<ruby>料理<rp>(</rp><rt>りょうり</rt><rp>)</rp></ruby>を <ruby>作<rp>(</rp><rt>つく</rt><rp>)</rp></ruby>って いる",
        "お<ruby>茶<rp>(</rp><rt>ちゃ</rt><rp>)</rp></ruby>を <ruby>飲<rp>(</rp><rt>の</rt><rp>)</rp></ruby>んで いる",
        "スープを <ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べて いる"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "সঠিক উত্তর: <strong>お<ruby>茶<rp>(</rp><rt>ちゃ</rt><rp>)</rp></ruby>を <ruby>飲<rp>(</rp><rt>の</rt><rp>)</rp></ruby>んで いる</strong> (B - সঠিক)। <br>💡 お茶を飲んでいる — ছবি B।",
      "tr": {
        "lines": [
          {
            "jp": "あの <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>は、<ruby>今<rp>(</rp><rt>いま</rt><rp>)</rp></ruby> <ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>を して いますか。",
            "rm": "Ano hito wa, ima nani o shite imasu ka.",
            "bn": "ওই ব্যক্তি এখন কী করছেন?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>料理<rp>(</rp><rt>りょうり</rt><rp>)</rp></ruby>を <ruby>作<rp>(</rp><rt>つく</rt><rp>)</rp></ruby>って いる",
            "rm": "ryouri o tsukutte iru",
            "bn": "রান্না করছেন"
          },
          {
            "label": "B",
            "jp": "お<ruby>茶<rp>(</rp><rt>ちゃ</rt><rp>)</rp></ruby>を <ruby>飲<rp>(</rp><rt>の</rt><rp>)</rp></ruby>んで いる",
            "rm": "ocha o nonde iru",
            "bn": "চা খাচ্ছেন"
          },
          {
            "label": "C",
            "jp": "スープを <ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べて いる",
            "rm": "suupu o tabete iru",
            "bn": "স্যুপ খাচ্ছেন"
          }
        ]
      },
      "isListening": true,
      "audioTrack": "65-02",
      "script": [
        [
          "男",
          "あの 人は 今 何を して いますか。"
        ],
        [
          "女",
          "テーブルの 上に お茶が ありますね。"
        ],
        [
          "男",
          "はい、お茶を 飲んで いる みたいですよ。カップに 入れて、ちょっと 休んで います。"
        ]
      ],
      "scriptFull": [
        {
          "sp": "男",
          "jp": "あの <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>は <ruby>今<rp>(</rp><rt>いま</rt><rp>)</rp></ruby> <ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>を して いますか。",
          "romaji": "",
          "bn": "ওই ব্যক্তি এখন কী করছেন?"
        },
        {
          "sp": "女",
          "jp": "テーブルの <ruby>上<rp>(</rp><rt>うえ</rt><rp>)</rp></ruby>に お<ruby>茶<rp>(</rp><rt>ちゃ</rt><rp>)</rp></ruby>が ありますね。",
          "romaji": "",
          "bn": "টেবিলের উপর চা আছে।"
        },
        {
          "sp": "男",
          "jp": "はい、お<ruby>茶<rp>(</rp><rt>ちゃ</rt><rp>)</rp></ruby>を <ruby>飲<rp>(</rp><rt>の</rt><rp>)</rp></ruby>んで いる みたいですよ。カップに <ruby>入<rp>(</rp><rt>い</rt><rp>)</rp></ruby>れて、ちょっと <ruby>休<rp>(</rp><rt>やす</rt><rp>)</rp></ruby>んで います。",
          "romaji": "",
          "bn": "হ্যাঁ, চা খাচ্ছেন মনে হয়। কাপে ঢেলে একটু বিশ্রাম নিচ্ছেন।"
        }
      ]
    },
    {
      "id": "jft65_q32",
      "qNum": 32,
      "section": "general",
      "sectionName": "Listening Comprehension",
      "sectionNameBn": "Listening Comprehension",
      "typeBadge": "Listening Comprehension",
      "instruction": "<ruby>東口<rp>(</rp><rt>ひがしぐち</rt><rp>)</rp></ruby>から <ruby>出<rp>(</rp><rt>で</rt><rp>)</rp></ruby>る <ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>は、<ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>に <ruby>出発<rp>(</rp><rt>しゅっぱつ</rt><rp>)</rp></ruby>しますか。",
      "instructionBn": "পূর্ব গেটের ট্রেন কয়টায় ছাড়ে?",
      "sentenceJp": "",
      "options": [
        "11:00",
        "7:00",
        "7:30"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "সঠিক উত্তর: <strong>7:30</strong> (C - সঠিক)। <br>💡 しちじはん = 7時半।",
      "tr": {
        "lines": [
          {
            "jp": "<ruby>東口<rp>(</rp><rt>ひがしぐち</rt><rp>)</rp></ruby>から <ruby>出<rp>(</rp><rt>で</rt><rp>)</rp></ruby>る <ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>は、<ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>に <ruby>出発<rp>(</rp><rt>しゅっぱつ</rt><rp>)</rp></ruby>しますか。",
            "rm": "Higashiguchi kara deru densha wa, nanji ni shuppatsu shimasu ka.",
            "bn": "পূর্ব গেটের ট্রেন কয়টায় ছাড়ে?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "11:00",
            "rm": "juuichiji",
            "bn": "১১টা"
          },
          {
            "label": "B",
            "jp": "7:00",
            "rm": "shichiji",
            "bn": "৭টা"
          },
          {
            "label": "C",
            "jp": "7:30",
            "rm": "shichiji han",
            "bn": "৭টা ৩০"
          }
        ]
      },
      "isListening": true,
      "audioTrack": "65-03",
      "script": [
        [
          "女",
          "すみません、東口から 出る 電車は 何時に 出発しますか。"
        ],
        [
          "男",
          "えっと、ちょっと 時間を 確認しますね。……あ、ありました。東口の 電車は 7時半に 出発します。"
        ],
        [
          "女",
          "7時半ですね。思ったより 早いですね。"
        ],
        [
          "男",
          "乗り遅れない ように、早めに 行った ほうが いいですよ。"
        ]
      ],
      "scriptFull": [
        {
          "sp": "女",
          "jp": "すみません、<ruby>東口<rp>(</rp><rt>ひがしぐち</rt><rp>)</rp></ruby>から <ruby>出<rp>(</rp><rt>で</rt><rp>)</rp></ruby>る <ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>は <ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>に <ruby>出発<rp>(</rp><rt>しゅっぱつ</rt><rp>)</rp></ruby>しますか。",
          "romaji": "",
          "bn": "মাফ করবেন, পূর্ব গেট থেকে ট্রেন কয়টায় ছাড়ে?"
        },
        {
          "sp": "男",
          "jp": "えっと、ちょっと <ruby>時間<rp>(</rp><rt>じかん</rt><rp>)</rp></ruby>を <ruby>確認<rp>(</rp><rt>かくにん</rt><rp>)</rp></ruby>しますね。……あ、ありました。<ruby>東口<rp>(</rp><rt>ひがしぐち</rt><rp>)</rp></ruby>の <ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>は 7<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby><ruby>半<rp>(</rp><rt>はん</rt><rp>)</rp></ruby>に <ruby>出発<rp>(</rp><rt>しゅっぱつ</rt><rp>)</rp></ruby>します。",
          "romaji": "",
          "bn": "একটু দেখি… পেয়েছি। পূর্ব গেটের ট্রেন সাড়ে ৭টায় ছাড়বে।"
        },
        {
          "sp": "女",
          "jp": "7<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby><ruby>半<rp>(</rp><rt>はん</rt><rp>)</rp></ruby>ですね。<ruby>思<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>ったより <ruby>早<rp>(</rp><rt>はや</rt><rp>)</rp></ruby>いですね。",
          "romaji": "",
          "bn": "সাড়ে ৭টা? ভাবনার চেয়ে আগে।"
        },
        {
          "sp": "男",
          "jp": "<ruby>乗<rp>(</rp><rt>の</rt><rp>)</rp></ruby>り<ruby>遅<rp>(</rp><rt>おく</rt><rp>)</rp></ruby>れない ように、<ruby>早<rp>(</rp><rt>はや</rt><rp>)</rp></ruby>めに <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>った ほうが いいですよ。",
          "romaji": "",
          "bn": "মিস না করতে আগেভাগে যাওয়া ভালো।"
        }
      ]
    },
    {
      "id": "jft65_q33",
      "qNum": 33,
      "section": "general",
      "sectionName": "Listening Comprehension",
      "sectionNameBn": "Listening Comprehension",
      "typeBadge": "Listening Comprehension",
      "instruction": "あの <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>は、<ruby>今<rp>(</rp><rt>いま</rt><rp>)</rp></ruby> <ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>を して いますか。",
      "instructionBn": "ওই ব্যক্তি এখন কী করছেন?",
      "sentenceJp": "",
      "options": [
        "<ruby>湖<rp>(</rp><rt>みずうみ</rt><rp>)</rp></ruby>を <ruby>見<rp>(</rp><rt>み</rt><rp>)</rp></ruby>て いる",
        "<ruby>公園<rp>(</rp><rt>こうえん</rt><rp>)</rp></ruby>で <ruby>本<rp>(</rp><rt>ほん</rt><rp>)</rp></ruby>を <ruby>読<rp>(</rp><rt>よ</rt><rp>)</rp></ruby>んで いる",
        "<ruby>音楽<rp>(</rp><rt>おんがく</rt><rp>)</rp></ruby>を <ruby>聞<rp>(</rp><rt>き</rt><rp>)</rp></ruby>いて いる"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "সঠিক উত্তর: <strong><ruby>湖<rp>(</rp><rt>みずうみ</rt><rp>)</rp></ruby>を <ruby>見<rp>(</rp><rt>み</rt><rp>)</rp></ruby>て いる</strong> (A - সঠিক)। <br>💡 ベンチにすわって、静かな湖を見ています — ছবি A।",
      "tr": {
        "lines": [
          {
            "jp": "あの <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>は、<ruby>今<rp>(</rp><rt>いま</rt><rp>)</rp></ruby> <ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>を して いますか。",
            "rm": "Ano hito wa, ima nani o shite imasu ka.",
            "bn": "ওই ব্যক্তি এখন কী করছেন?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>湖<rp>(</rp><rt>みずうみ</rt><rp>)</rp></ruby>を <ruby>見<rp>(</rp><rt>み</rt><rp>)</rp></ruby>て いる",
            "rm": "mizuumi o mite iru",
            "bn": "হ্রদ দেখছেন"
          },
          {
            "label": "B",
            "jp": "<ruby>公園<rp>(</rp><rt>こうえん</rt><rp>)</rp></ruby>で <ruby>本<rp>(</rp><rt>ほん</rt><rp>)</rp></ruby>を <ruby>読<rp>(</rp><rt>よ</rt><rp>)</rp></ruby>んで いる",
            "rm": "kouen de hon o yonde iru",
            "bn": "পার্কে বই পড়ছেন"
          },
          {
            "label": "C",
            "jp": "<ruby>音楽<rp>(</rp><rt>おんがく</rt><rp>)</rp></ruby>を <ruby>聞<rp>(</rp><rt>き</rt><rp>)</rp></ruby>いて いる",
            "rm": "ongaku o kiite iru",
            "bn": "গান শুনছেন"
          }
        ]
      },
      "isListening": true,
      "audioTrack": "65-04",
      "script": [
        [
          "女",
          "あの 人は 今 何を して いますか。"
        ],
        [
          "男",
          "ベンチに すわって、静かな 湖を 見て います。今日は 天気も いいので、ここで 少し 休んで います。"
        ],
        [
          "女",
          "気持ち よさそうですね。秋の 景色も きれいです。"
        ]
      ],
      "scriptFull": [
        {
          "sp": "女",
          "jp": "あの <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>は <ruby>今<rp>(</rp><rt>いま</rt><rp>)</rp></ruby> <ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>を して いますか。",
          "romaji": "",
          "bn": "ওই ব্যক্তি এখন কী করছেন?"
        },
        {
          "sp": "男",
          "jp": "ベンチに すわって、<ruby>静<rp>(</rp><rt>しず</rt><rp>)</rp></ruby>かな <ruby>湖<rp>(</rp><rt>みずうみ</rt><rp>)</rp></ruby>を <ruby>見<rp>(</rp><rt>み</rt><rp>)</rp></ruby>て います。<ruby>今日<rp>(</rp><rt>きょう</rt><rp>)</rp></ruby>は <ruby>天気<rp>(</rp><rt>てんき</rt><rp>)</rp></ruby>も いいので、ここで <ruby>少<rp>(</rp><rt>すこ</rt><rp>)</rp></ruby>し <ruby>休<rp>(</rp><rt>やす</rt><rp>)</rp></ruby>んで います。",
          "romaji": "",
          "bn": "বেঞ্চে বসে শান্ত হ্রদ দেখছেন। আজ আবহাওয়া ভালো, তাই একটু বিশ্রাম নিচ্ছেন।"
        },
        {
          "sp": "女",
          "jp": "<ruby>気持<rp>(</rp><rt>きも</rt><rp>)</rp></ruby>ち よさそうですね。<ruby>秋<rp>(</rp><rt>あき</rt><rp>)</rp></ruby>の <ruby>景色<rp>(</rp><rt>けしき</rt><rp>)</rp></ruby>も きれいです。",
          "romaji": "",
          "bn": "আরাম লাগছে মনে হয়। শরতের দৃশ্যও সুন্দর।"
        }
      ]
    },
    {
      "id": "jft65_q34",
      "qNum": 34,
      "section": "general",
      "sectionName": "Listening Comprehension",
      "sectionNameBn": "Listening Comprehension",
      "typeBadge": "Listening Comprehension",
      "instruction": "<ruby>自転車<rp>(</rp><rt>じてんしゃ</rt><rp>)</rp></ruby>を <ruby>止<rp>(</rp><rt>と</rt><rp>)</rp></ruby>める ところは、どこですか。",
      "instructionBn": "সাইকেল রাখার জায়গা কোথায়?",
      "sentenceJp": "",
      "options": [
        "<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の <ruby>屋上<rp>(</rp><rt>おくじょう</rt><rp>)</rp></ruby>",
        "<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の <ruby>横<rp>(</rp><rt>よこ</rt><rp>)</rp></ruby>",
        "<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の <ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "সঠিক উত্তর: <strong><ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の <ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby></strong> (C - সঠিক)। <br>💡 駅の前です — ছবি C (স্টেশনের সামনে সাইকেলের সারি)।",
      "tr": {
        "lines": [
          {
            "jp": "<ruby>自転車<rp>(</rp><rt>じてんしゃ</rt><rp>)</rp></ruby>を <ruby>止<rp>(</rp><rt>と</rt><rp>)</rp></ruby>める ところは、どこですか。",
            "rm": "Jitensha o tomeru tokoro wa, doko desu ka.",
            "bn": "সাইকেল রাখার জায়গা কোথায়?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の <ruby>屋上<rp>(</rp><rt>おくじょう</rt><rp>)</rp></ruby>",
            "rm": "eki no okujou",
            "bn": "স্টেশনের ছাদে"
          },
          {
            "label": "B",
            "jp": "<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の <ruby>横<rp>(</rp><rt>よこ</rt><rp>)</rp></ruby>",
            "rm": "eki no yoko",
            "bn": "স্টেশনের পাশে"
          },
          {
            "label": "C",
            "jp": "<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の <ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>",
            "rm": "eki no mae",
            "bn": "স্টেশনের সামনে"
          }
        ]
      },
      "isListening": true,
      "audioTrack": "65-05",
      "script": [
        [
          "女",
          "すみません、自転車を 止めたいんですが、駐輪場は どこですか。"
        ],
        [
          "男",
          "駅の 近くに ありますよ。"
        ],
        [
          "女",
          "駅の どちら側ですか。"
        ],
        [
          "男",
          "駅の 前です。すぐ わかると 思います。"
        ]
      ],
      "scriptFull": [
        {
          "sp": "女",
          "jp": "すみません、<ruby>自転車<rp>(</rp><rt>じてんしゃ</rt><rp>)</rp></ruby>を <ruby>止<rp>(</rp><rt>と</rt><rp>)</rp></ruby>めたいんですが、<ruby>駐輪場<rp>(</rp><rt>ちゅうりんじょう</rt><rp>)</rp></ruby>は どこですか。",
          "romaji": "",
          "bn": "সাইকেল রাখতে চাই, সাইকেল পার্কিং কোথায়?"
        },
        {
          "sp": "男",
          "jp": "<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の <ruby>近<rp>(</rp><rt>ちか</rt><rp>)</rp></ruby>くに ありますよ。",
          "romaji": "",
          "bn": "স্টেশনের কাছে।"
        },
        {
          "sp": "女",
          "jp": "<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の どちら<ruby>側<rp>(</rp><rt>がわ</rt><rp>)</rp></ruby>ですか。",
          "romaji": "",
          "bn": "স্টেশনের কোন দিকে?"
        },
        {
          "sp": "男",
          "jp": "<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の <ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>です。すぐ わかると <ruby>思<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>います。",
          "romaji": "",
          "bn": "স্টেশনের সামনে। সহজেই খুঁজে পাবেন।"
        }
      ]
    },
    {
      "id": "jft65_q35",
      "qNum": 35,
      "section": "general",
      "sectionName": "Listening Comprehension",
      "sectionNameBn": "Listening Comprehension",
      "typeBadge": "Listening Comprehension",
      "instruction": "アミーラさんは、<ruby>公園<rp>(</rp><rt>こうえん</rt><rp>)</rp></ruby>で <ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>を して いますか。",
      "instructionBn": "আমিরা সান পার্কে কী করছেন?",
      "sentenceJp": "",
      "options": [
        "ジョギングを して いる",
        "<ruby>写真<rp>(</rp><rt>しゃしん</rt><rp>)</rp></ruby>を <ruby>撮<rp>(</rp><rt>と</rt><rp>)</rp></ruby>って いる",
        "<ruby>本<rp>(</rp><rt>ほん</rt><rp>)</rp></ruby>を <ruby>読<rp>(</rp><rt>よ</rt><rp>)</rp></ruby>んで いる"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "সঠিক উত্তর: <strong>ジョギングを して いる</strong> (A - সঠিক)। <br>💡 公園を走っています = ジョギング।",
      "tr": {
        "lines": [
          {
            "jp": "アミーラさんは、<ruby>公園<rp>(</rp><rt>こうえん</rt><rp>)</rp></ruby>で <ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>を して いますか。",
            "rm": "Amiira-san wa, kouen de nani o shite imasu ka.",
            "bn": "আমিরা সান পার্কে কী করছেন?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "ジョギングを して いる",
            "rm": "jogingu o shite iru",
            "bn": "জগিং করছেন"
          },
          {
            "label": "B",
            "jp": "<ruby>写真<rp>(</rp><rt>しゃしん</rt><rp>)</rp></ruby>を <ruby>撮<rp>(</rp><rt>と</rt><rp>)</rp></ruby>って いる",
            "rm": "shashin o totte iru",
            "bn": "ছবি তুলছেন"
          },
          {
            "label": "C",
            "jp": "<ruby>本<rp>(</rp><rt>ほん</rt><rp>)</rp></ruby>を <ruby>読<rp>(</rp><rt>よ</rt><rp>)</rp></ruby>んで いる",
            "rm": "hon o yonde iru",
            "bn": "বই পড়ছেন"
          }
        ]
      },
      "isListening": true,
      "audioTrack": "65-06",
      "script": [
        [
          "男",
          "アミーラさんは 今 公園で 何を して いますか。"
        ],
        [
          "女",
          "今 公園を 走って いますよ。最近 毎朝 公園で 走って いる そうです。"
        ]
      ],
      "scriptFull": [
        {
          "sp": "男",
          "jp": "アミーラさんは <ruby>今<rp>(</rp><rt>いま</rt><rp>)</rp></ruby> <ruby>公園<rp>(</rp><rt>こうえん</rt><rp>)</rp></ruby>で <ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>を して いますか。",
          "romaji": "",
          "bn": "আমিরা সান এখন পার্কে কী করছেন?"
        },
        {
          "sp": "女",
          "jp": "<ruby>今<rp>(</rp><rt>いま</rt><rp>)</rp></ruby> <ruby>公園<rp>(</rp><rt>こうえん</rt><rp>)</rp></ruby>を <ruby>走<rp>(</rp><rt>はし</rt><rp>)</rp></ruby>って いますよ。<ruby>最近<rp>(</rp><rt>さいきん</rt><rp>)</rp></ruby> <ruby>毎朝<rp>(</rp><rt>まいあさ</rt><rp>)</rp></ruby> <ruby>公園<rp>(</rp><rt>こうえん</rt><rp>)</rp></ruby>で <ruby>走<rp>(</rp><rt>はし</rt><rp>)</rp></ruby>って いる そうです。",
          "romaji": "",
          "bn": "পার্কে দৌড়াচ্ছেন। ইদানীং প্রতিদিন সকালে দৌড়ান শুনেছি।"
        }
      ]
    },
    {
      "id": "jft65_q36",
      "qNum": 36,
      "section": "general",
      "sectionName": "Listening Comprehension",
      "sectionNameBn": "Listening Comprehension",
      "typeBadge": "Listening Comprehension",
      "instruction": "<ruby>病院<rp>(</rp><rt>びょういん</rt><rp>)</rp></ruby>は どこに ありますか。",
      "instructionBn": "হাসপাতাল কোথায়?",
      "sentenceJp": "",
      "options": [
        "<ruby>郵便局<rp>(</rp><rt>ゆうびんきょく</rt><rp>)</rp></ruby>の <ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>",
        "コンビニの となり",
        "<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の <ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>"
      ],
      "correctIndex": 0,
      "points": 6,
      "explanation": "সঠিক উত্তর: <strong><ruby>郵便局<rp>(</rp><rt>ゆうびんきょく</rt><rp>)</rp></ruby>の <ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby></strong> (A - সঠিক)। <br>💡 郵便局の前にあります।",
      "tr": {
        "lines": [
          {
            "jp": "<ruby>病院<rp>(</rp><rt>びょういん</rt><rp>)</rp></ruby>は どこに ありますか。",
            "rm": "Byouin wa doko ni arimasu ka.",
            "bn": "হাসপাতাল কোথায়?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>郵便局<rp>(</rp><rt>ゆうびんきょく</rt><rp>)</rp></ruby>の <ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>",
            "rm": "yuubinkyoku no mae",
            "bn": "পোস্ট অফিসের সামনে"
          },
          {
            "label": "B",
            "jp": "コンビニの となり",
            "rm": "konbini no tonari",
            "bn": "কনবিনির পাশে"
          },
          {
            "label": "C",
            "jp": "<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の <ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>",
            "rm": "eki no mae",
            "bn": "স্টেশনের সামনে"
          }
        ]
      },
      "isListening": true,
      "audioTrack": "65-07",
      "script": [
        [
          "男",
          "すみません、病院へ 行きたいんですが、どこに ありますか。"
        ],
        [
          "女",
          "病院は 郵便局の 前に ありますよ。ここから ちょっと 遠いので、タクシーで 行くと いいですよ。郵便局の 近くに タクシーが ありますよ。"
        ]
      ],
      "scriptFull": [
        {
          "sp": "男",
          "jp": "すみません、<ruby>病院<rp>(</rp><rt>びょういん</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きたいんですが、どこに ありますか。",
          "romaji": "",
          "bn": "হাসপাতালে যেতে চাই, কোথায়?"
        },
        {
          "sp": "女",
          "jp": "<ruby>病院<rp>(</rp><rt>びょういん</rt><rp>)</rp></ruby>は <ruby>郵便局<rp>(</rp><rt>ゆうびんきょく</rt><rp>)</rp></ruby>の <ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>に ありますよ。ここから ちょっと <ruby>遠<rp>(</rp><rt>とお</rt><rp>)</rp></ruby>いので、タクシーで <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>くと いいですよ。<ruby>郵便局<rp>(</rp><rt>ゆうびんきょく</rt><rp>)</rp></ruby>の <ruby>近<rp>(</rp><rt>ちか</rt><rp>)</rp></ruby>くに タクシーが ありますよ。",
          "romaji": "",
          "bn": "পোস্ট অফিসের সামনে। একটু দূরে, ট্যাক্সিতে যাওয়া ভালো। পোস্ট অফিসের কাছে ট্যাক্সি পাওয়া যায়।"
        }
      ]
    },
    {
      "id": "jft65_q37",
      "qNum": 37,
      "section": "general",
      "sectionName": "Listening Comprehension",
      "sectionNameBn": "Listening Comprehension",
      "typeBadge": "Listening Comprehension",
      "instruction": "<ruby>病院<rp>(</rp><rt>びょういん</rt><rp>)</rp></ruby>へ <ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>で <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きますか。",
      "instructionBn": "হাসপাতালে কীসে যাবেন?",
      "sentenceJp": "",
      "options": [
        "<ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>",
        "タクシー",
        "バス"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "সঠিক উত্তর: <strong>タクシー</strong> (B - সঠিক)। <br>💡 タクシーで行くといい।",
      "tr": {
        "lines": [
          {
            "jp": "<ruby>病院<rp>(</rp><rt>びょういん</rt><rp>)</rp></ruby>へ <ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>で <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きますか。",
            "rm": "Byouin e nani de ikimasu ka.",
            "bn": "হাসপাতালে কীসে যাবেন?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>",
            "rm": "densha",
            "bn": "ট্রেন"
          },
          {
            "label": "B",
            "jp": "タクシー",
            "rm": "takushii",
            "bn": "ট্যাক্সি"
          },
          {
            "label": "C",
            "jp": "バス",
            "rm": "basu",
            "bn": "বাস"
          }
        ]
      },
      "isListening": true,
      "audioTrack": "65-07",
      "script": [
        [
          "男",
          "すみません、病院へ 行きたいんですが、どこに ありますか。"
        ],
        [
          "女",
          "病院は 郵便局の 前に ありますよ。ここから ちょっと 遠いので、タクシーで 行くと いいですよ。郵便局の 近くに タクシーが ありますよ。"
        ]
      ],
      "scriptFull": [
        {
          "sp": "男",
          "jp": "すみません、<ruby>病院<rp>(</rp><rt>びょういん</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きたいんですが、どこに ありますか。",
          "romaji": "",
          "bn": "হাসপাতালে যেতে চাই, কোথায়?"
        },
        {
          "sp": "女",
          "jp": "<ruby>病院<rp>(</rp><rt>びょういん</rt><rp>)</rp></ruby>は <ruby>郵便局<rp>(</rp><rt>ゆうびんきょく</rt><rp>)</rp></ruby>の <ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>に ありますよ。ここから ちょっと <ruby>遠<rp>(</rp><rt>とお</rt><rp>)</rp></ruby>いので、タクシーで <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>くと いいですよ。<ruby>郵便局<rp>(</rp><rt>ゆうびんきょく</rt><rp>)</rp></ruby>の <ruby>近<rp>(</rp><rt>ちか</rt><rp>)</rp></ruby>くに タクシーが ありますよ。",
          "romaji": "",
          "bn": "পোস্ট অফিসের সামনে। একটু দূরে, ট্যাক্সিতে যাওয়া ভালো। পোস্ট অফিসের কাছে ট্যাক্সি পাওয়া যায়।"
        }
      ]
    },
    {
      "id": "jft65_q38",
      "qNum": 38,
      "section": "general",
      "sectionName": "Listening Comprehension",
      "sectionNameBn": "Listening Comprehension",
      "typeBadge": "Listening Comprehension",
      "instruction": "<ruby>日本語<rp>(</rp><rt>にほんご</rt><rp>)</rp></ruby>の <ruby>授業<rp>(</rp><rt>じゅぎょう</rt><rp>)</rp></ruby>は、<ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>から <ruby>始<rp>(</rp><rt>はじ</rt><rp>)</rp></ruby>まりますか。",
      "instructionBn": "জাপানি ক্লাস কয়টা থেকে?",
      "sentenceJp": "",
      "options": [
        "9:30",
        "8:00",
        "9:00"
      ],
      "correctIndex": 2,
      "points": 6,
      "explanation": "সঠিক উত্তর: <strong>9:00</strong> (C - সঠিক)। <br>💡 今日は9時から; সাড়ে ৯টা মহিলার ভুল ধারণা।",
      "tr": {
        "lines": [
          {
            "jp": "<ruby>日本語<rp>(</rp><rt>にほんご</rt><rp>)</rp></ruby>の <ruby>授業<rp>(</rp><rt>じゅぎょう</rt><rp>)</rp></ruby>は、<ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>から <ruby>始<rp>(</rp><rt>はじ</rt><rp>)</rp></ruby>まりますか。",
            "rm": "Nihongo no jugyou wa, nanji kara hajimarimasu ka.",
            "bn": "জাপানি ক্লাস কয়টা থেকে?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "9:30",
            "rm": "kuji han",
            "bn": "৯টা ৩০"
          },
          {
            "label": "B",
            "jp": "8:00",
            "rm": "hachiji",
            "bn": "৮টা"
          },
          {
            "label": "C",
            "jp": "9:00",
            "rm": "kuji",
            "bn": "৯টা"
          }
        ]
      },
      "isListening": true,
      "audioTrack": "65-08",
      "script": [
        [
          "女",
          "すみません、今日の 日本語の 授業は 何時から 始まりますか。"
        ],
        [
          "男",
          "たしか、9時からだったと 思います。"
        ],
        [
          "女",
          "9時ですか。わたしは 9時半からだと 思って いました。"
        ],
        [
          "男",
          "今日は いつもより 早いそうです。先生も 少し 早めに 来て くださいと 言って いました。"
        ],
        [
          "女",
          "わかりました。では、8時40分ごろに 行きます。"
        ],
        [
          "男",
          "それなら 大丈夫だと 思います。いっしょに 行きましょうか。"
        ]
      ],
      "scriptFull": [
        {
          "sp": "女",
          "jp": "すみません、<ruby>今日<rp>(</rp><rt>きょう</rt><rp>)</rp></ruby>の <ruby>日本語<rp>(</rp><rt>にほんご</rt><rp>)</rp></ruby>の <ruby>授業<rp>(</rp><rt>じゅぎょう</rt><rp>)</rp></ruby>は <ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>から <ruby>始<rp>(</rp><rt>はじ</rt><rp>)</rp></ruby>まりますか。",
          "romaji": "",
          "bn": "আজকের জাপানি ক্লাস কয়টা থেকে?"
        },
        {
          "sp": "男",
          "jp": "たしか、9<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>からだったと <ruby>思<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>います。",
          "romaji": "",
          "bn": "যতদূর মনে পড়ে ৯টা থেকে।"
        },
        {
          "sp": "女",
          "jp": "9<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>ですか。わたしは 9<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby><ruby>半<rp>(</rp><rt>はん</rt><rp>)</rp></ruby>からだと <ruby>思<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>って いました。",
          "romaji": "",
          "bn": "৯টা? আমি ভেবেছিলাম সাড়ে ৯টা।"
        },
        {
          "sp": "男",
          "jp": "<ruby>今日<rp>(</rp><rt>きょう</rt><rp>)</rp></ruby>は いつもより <ruby>早<rp>(</rp><rt>はや</rt><rp>)</rp></ruby>いそうです。<ruby>先生<rp>(</rp><rt>せんせい</rt><rp>)</rp></ruby>も <ruby>少<rp>(</rp><rt>すこ</rt><rp>)</rp></ruby>し <ruby>早<rp>(</rp><rt>はや</rt><rp>)</rp></ruby>めに <ruby>来<rp>(</rp><rt>き</rt><rp>)</rp></ruby>て くださいと <ruby>言<rp>(</rp><rt>い</rt><rp>)</rp></ruby>って いました。",
          "romaji": "",
          "bn": "আজ অন্যদিনের চেয়ে আগে। শিক্ষকও একটু আগে আসতে বলেছেন।"
        },
        {
          "sp": "女",
          "jp": "わかりました。では、8<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>40<ruby>分<rp>(</rp><rt>ぷん</rt><rp>)</rp></ruby>ごろに <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きます。",
          "romaji": "",
          "bn": "বুঝেছি, তাহলে ৮টা ৪০-এর দিকে যাব।"
        },
        {
          "sp": "男",
          "jp": "それなら <ruby>大丈夫<rp>(</rp><rt>だいじょうぶ</rt><rp>)</rp></ruby>だと <ruby>思<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>います。いっしょに <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きましょうか。",
          "romaji": "",
          "bn": "তাহলে ঠিক আছে। একসাথে যাব?"
        }
      ]
    },
    {
      "id": "jft65_q39",
      "qNum": 39,
      "section": "general",
      "sectionName": "Listening Comprehension",
      "sectionNameBn": "Listening Comprehension",
      "typeBadge": "Listening Comprehension",
      "instruction": "<ruby>二人<rp>(</rp><rt>ふたり</rt><rp>)</rp></ruby>は、<ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>ごろ <ruby>教室<rp>(</rp><rt>きょうしつ</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きますか。",
      "instructionBn": "দুজন কয়টার দিকে ক্লাসে যাবেন?",
      "sentenceJp": "",
      "options": [
        "8<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>45<ruby>分<rp>(</rp><rt>ふん</rt><rp>)</rp></ruby>ごろ",
        "8<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>40<ruby>分<rp>(</rp><rt>ぷん</rt><rp>)</rp></ruby>ごろ",
        "8<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>50<ruby>分<rp>(</rp><rt>ぷん</rt><rp>)</rp></ruby>ごろ"
      ],
      "correctIndex": 1,
      "points": 6,
      "explanation": "সঠিক উত্তর: <strong>8<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>40<ruby>分<rp>(</rp><rt>ぷん</rt><rp>)</rp></ruby>ごろ</strong> (B - সঠিক)। <br>💡 はちじよんじゅっぷんごろに行きます。",
      "tr": {
        "lines": [
          {
            "jp": "<ruby>二人<rp>(</rp><rt>ふたり</rt><rp>)</rp></ruby>は、<ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>ごろ <ruby>教室<rp>(</rp><rt>きょうしつ</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きますか。",
            "rm": "Futari wa, nanji goro kyoushitsu e ikimasu ka.",
            "bn": "দুজন কয়টার দিকে ক্লাসে যাবেন?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "8<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>45<ruby>分<rp>(</rp><rt>ふん</rt><rp>)</rp></ruby>ごろ",
            "rm": "hachiji yonjuugofun goro",
            "bn": "৮টা ৪৫"
          },
          {
            "label": "B",
            "jp": "8<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>40<ruby>分<rp>(</rp><rt>ぷん</rt><rp>)</rp></ruby>ごろ",
            "rm": "hachiji yonjuppun goro",
            "bn": "৮টা ৪০"
          },
          {
            "label": "C",
            "jp": "8<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>50<ruby>分<rp>(</rp><rt>ぷん</rt><rp>)</rp></ruby>ごろ",
            "rm": "hachiji gojuppun goro",
            "bn": "৮টা ৫০"
          }
        ]
      },
      "isListening": true,
      "audioTrack": "65-08",
      "script": [
        [
          "女",
          "すみません、今日の 日本語の 授業は 何時から 始まりますか。"
        ],
        [
          "男",
          "たしか、9時からだったと 思います。"
        ],
        [
          "女",
          "9時ですか。わたしは 9時半からだと 思って いました。"
        ],
        [
          "男",
          "今日は いつもより 早いそうです。先生も 少し 早めに 来て くださいと 言って いました。"
        ],
        [
          "女",
          "わかりました。では、8時40分ごろに 行きます。"
        ],
        [
          "男",
          "それなら 大丈夫だと 思います。いっしょに 行きましょうか。"
        ]
      ],
      "scriptFull": [
        {
          "sp": "女",
          "jp": "すみません、<ruby>今日<rp>(</rp><rt>きょう</rt><rp>)</rp></ruby>の <ruby>日本語<rp>(</rp><rt>にほんご</rt><rp>)</rp></ruby>の <ruby>授業<rp>(</rp><rt>じゅぎょう</rt><rp>)</rp></ruby>は <ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>から <ruby>始<rp>(</rp><rt>はじ</rt><rp>)</rp></ruby>まりますか。",
          "romaji": "",
          "bn": "আজকের জাপানি ক্লাস কয়টা থেকে?"
        },
        {
          "sp": "男",
          "jp": "たしか、9<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>からだったと <ruby>思<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>います。",
          "romaji": "",
          "bn": "যতদূর মনে পড়ে ৯টা থেকে।"
        },
        {
          "sp": "女",
          "jp": "9<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>ですか。わたしは 9<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby><ruby>半<rp>(</rp><rt>はん</rt><rp>)</rp></ruby>からだと <ruby>思<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>って いました。",
          "romaji": "",
          "bn": "৯টা? আমি ভেবেছিলাম সাড়ে ৯টা।"
        },
        {
          "sp": "男",
          "jp": "<ruby>今日<rp>(</rp><rt>きょう</rt><rp>)</rp></ruby>は いつもより <ruby>早<rp>(</rp><rt>はや</rt><rp>)</rp></ruby>いそうです。<ruby>先生<rp>(</rp><rt>せんせい</rt><rp>)</rp></ruby>も <ruby>少<rp>(</rp><rt>すこ</rt><rp>)</rp></ruby>し <ruby>早<rp>(</rp><rt>はや</rt><rp>)</rp></ruby>めに <ruby>来<rp>(</rp><rt>き</rt><rp>)</rp></ruby>て くださいと <ruby>言<rp>(</rp><rt>い</rt><rp>)</rp></ruby>って いました。",
          "romaji": "",
          "bn": "আজ অন্যদিনের চেয়ে আগে। শিক্ষকও একটু আগে আসতে বলেছেন।"
        },
        {
          "sp": "女",
          "jp": "わかりました。では、8<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>40<ruby>分<rp>(</rp><rt>ぷん</rt><rp>)</rp></ruby>ごろに <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きます。",
          "romaji": "",
          "bn": "বুঝেছি, তাহলে ৮টা ৪০-এর দিকে যাব।"
        },
        {
          "sp": "男",
          "jp": "それなら <ruby>大丈夫<rp>(</rp><rt>だいじょうぶ</rt><rp>)</rp></ruby>だと <ruby>思<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>います。いっしょに <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>きましょうか。",
          "romaji": "",
          "bn": "তাহলে ঠিক আছে। একসাথে যাব?"
        }
      ]
    },
    {
      "id": "jft65_q40",
      "qNum": 40,
      "section": "general",
      "sectionName": "Reading Comprehension",
      "sectionNameBn": "Reading Comprehension",
      "typeBadge": "Reading Comprehension",
      "instruction": "（　①　）に <ruby>入<rp>(</rp><rt>はい</rt><rp>)</rp></ruby>る ことばは どれですか。",
      "instructionBn": "(①) ঘরে কোন শব্দ বসবে?",
      "sentenceJp": "",
      "options": [
        "<ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>の",
        "<ruby>次<rp>(</rp><rt>つぎ</rt><rp>)</rp></ruby>の",
        "<ruby>最後<rp>(</rp><rt>さいご</rt><rp>)</rp></ruby>の"
      ],
      "correctIndex": 1,
      "points": 7,
      "explanation": "সঠিক উত্তর: <strong><ruby>次<rp>(</rp><rt>つぎ</rt><rp>)</rp></ruby>の</strong> (B - সঠিক)। <br>💡 কেনার পরের দিন জিনিস পৌঁছেছে — 次の日。",
      "tr": {
        "lines": [
          {
            "jp": "（　①　）に <ruby>入<rp>(</rp><rt>はい</rt><rp>)</rp></ruby>る ことばは どれですか。",
            "rm": "(1) ni hairu kotoba wa dore desu ka.",
            "bn": "(①) ঘরে কোন শব্দ বসবে?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>前<rp>(</rp><rt>まえ</rt><rp>)</rp></ruby>の",
            "rm": "mae no",
            "bn": "আগের"
          },
          {
            "label": "B",
            "jp": "<ruby>次<rp>(</rp><rt>つぎ</rt><rp>)</rp></ruby>の",
            "rm": "tsugi no",
            "bn": "পরের"
          },
          {
            "label": "C",
            "jp": "<ruby>最後<rp>(</rp><rt>さいご</rt><rp>)</rp></ruby>の",
            "rm": "saigo no",
            "bn": "শেষ"
          }
        ],
        "plines": [
          {
            "jp": "<ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>い<ruby>物<rp>(</rp><rt>もの</rt><rp>)</rp></ruby>の ときの こと",
            "rm": "Kaimono no toki no koto",
            "bn": "কেনাকাটার সময়ের ঘটনা"
          },
          {
            "jp": "<ruby>田中<rp>(</rp><rt>たなか</rt><rp>)</rp></ruby>さんと <ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くんと <ruby>電気屋<rp>(</rp><rt>でんきや</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>った。わたしは テレビを <ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>い、<ruby>田中<rp>(</rp><rt>たなか</rt><rp>)</rp></ruby>さんは <ruby>小<rp>(</rp><rt>ちい</rt><rp>)</rp></ruby>さな ラジオと <ruby>電池<rp>(</rp><rt>でんち</rt><rp>)</rp></ruby>を、<ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くんは ステレオを <ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>った。テレビと ステレオは <ruby>重<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>いので、うちまで <ruby>運<rp>(</rp><rt>はこ</rt><rp>)</rp></ruby>んで もらう ことに した。",
            "rm": "Tanaka-san to Hayashi-kun to denkiya e itta. Watashi wa terebi o kai, Tanaka-san wa chiisana rajio to denchi o, Hayashi-kun wa sutereo o katta. Terebi to sutereo wa omoi node, uchi made hakonde morau koto ni shita.",
            "bn": "তানাকা-সান আর হায়াশি-কুনের সাথে ইলেকট্রনিক্সের দোকানে গেলাম। আমি টিভি কিনলাম, তানাকা-সান ছোট রেডিও আর ব্যাটারি, হায়াশি-কুন স্টেরিও কিনল। টিভি আর স্টেরিও ভারী, তাই বাড়ি পর্যন্ত পৌঁছে দেওয়ার ব্যবস্থা করলাম।"
          },
          {
            "jp": "（ ① ）<ruby>日<rp>(</rp><rt>ひ</rt><rp>)</rp></ruby>、わたしが うちで <ruby>待<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>って いると、<ruby>電気屋<rp>(</rp><rt>でんきや</rt><rp>)</rp></ruby>から ステレオが <ruby>来<rp>(</rp><rt>き</rt><rp>)</rp></ruby>た。<ruby>店<rp>(</rp><rt>みせ</rt><rp>)</rp></ruby>の <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>が <ruby>間違<rp>(</rp><rt>まちが</rt><rp>)</rp></ruby>えたのだ。（ ② ）は <ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くんの ところへ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>って しまった。それから テレビが <ruby>来<rp>(</rp><rt>く</rt><rp>)</rp></ruby>るまで、もう <ruby>三日<rp>(</rp><rt>みっか</rt><rp>)</rp></ruby> <ruby>待<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>たなければ ならない。（ ③ ）は あやまって いた。",
            "rm": "( 1 ) hi, watashi ga uchi de matte iru to, denkiya kara sutereo ga kita. Mise no hito ga machigaeta no da. ( 2 ) wa Hayashi-kun no tokoro e itte shimatta. Sorekara terebi ga kuru made, mou mikka matanakereba naranai. ( 3 ) wa ayamatte ita.",
            "bn": "(①) দিন আমি বাড়িতে অপেক্ষা করছিলাম, দোকান থেকে স্টেরিও এলো। দোকানের লোক ভুল করেছে। (②) হায়াশি-কুনের কাছে চলে গেছে। এখন টিভি আসা পর্যন্ত আরও ৩ দিন অপেক্ষা করতে হবে। (③) ক্ষমা চাইছিল।"
          }
        ]
      }
    },
    {
      "id": "jft65_q41",
      "qNum": 41,
      "section": "general",
      "sectionName": "Reading Comprehension",
      "sectionNameBn": "Reading Comprehension",
      "typeBadge": "Reading Comprehension",
      "instruction": "（　②　）に <ruby>入<rp>(</rp><rt>はい</rt><rp>)</rp></ruby>る ことばは どれですか。",
      "instructionBn": "(②) ঘরে কোন শব্দ বসবে?",
      "sentenceJp": "",
      "options": [
        "ラジオ",
        "ステレオ",
        "テレビ"
      ],
      "correctIndex": 2,
      "points": 7,
      "explanation": "সঠিক উত্তর: <strong>テレビ</strong> (C - সঠিক)। <br>💡 আমার কাছে হায়াশির স্টেরিও এসেছে, তাই আমার テレビ গেছে হায়াশির কাছে। উত্তরপত্রে ✓ ছিল 'ステレオ', যা যুক্তির সাথে মেলে না।",
      "tr": {
        "lines": [
          {
            "jp": "（　②　）に <ruby>入<rp>(</rp><rt>はい</rt><rp>)</rp></ruby>る ことばは どれですか。",
            "rm": "(2) ni hairu kotoba wa dore desu ka.",
            "bn": "(②) ঘরে কোন শব্দ বসবে?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "ラジオ",
            "rm": "rajio",
            "bn": "রেডিও"
          },
          {
            "label": "B",
            "jp": "ステレオ",
            "rm": "sutereo",
            "bn": "স্টেরিও"
          },
          {
            "label": "C",
            "jp": "テレビ",
            "rm": "terebi",
            "bn": "টিভি"
          }
        ],
        "plines": [
          {
            "jp": "<ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>い<ruby>物<rp>(</rp><rt>もの</rt><rp>)</rp></ruby>の ときの こと",
            "rm": "Kaimono no toki no koto",
            "bn": "কেনাকাটার সময়ের ঘটনা"
          },
          {
            "jp": "<ruby>田中<rp>(</rp><rt>たなか</rt><rp>)</rp></ruby>さんと <ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くんと <ruby>電気屋<rp>(</rp><rt>でんきや</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>った。わたしは テレビを <ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>い、<ruby>田中<rp>(</rp><rt>たなか</rt><rp>)</rp></ruby>さんは <ruby>小<rp>(</rp><rt>ちい</rt><rp>)</rp></ruby>さな ラジオと <ruby>電池<rp>(</rp><rt>でんち</rt><rp>)</rp></ruby>を、<ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くんは ステレオを <ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>った。テレビと ステレオは <ruby>重<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>いので、うちまで <ruby>運<rp>(</rp><rt>はこ</rt><rp>)</rp></ruby>んで もらう ことに した。",
            "rm": "Tanaka-san to Hayashi-kun to denkiya e itta. Watashi wa terebi o kai, Tanaka-san wa chiisana rajio to denchi o, Hayashi-kun wa sutereo o katta. Terebi to sutereo wa omoi node, uchi made hakonde morau koto ni shita.",
            "bn": "তানাকা-সান আর হায়াশি-কুনের সাথে ইলেকট্রনিক্সের দোকানে গেলাম। আমি টিভি কিনলাম, তানাকা-সান ছোট রেডিও আর ব্যাটারি, হায়াশি-কুন স্টেরিও কিনল। টিভি আর স্টেরিও ভারী, তাই বাড়ি পর্যন্ত পৌঁছে দেওয়ার ব্যবস্থা করলাম।"
          },
          {
            "jp": "（ ① ）<ruby>日<rp>(</rp><rt>ひ</rt><rp>)</rp></ruby>、わたしが うちで <ruby>待<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>って いると、<ruby>電気屋<rp>(</rp><rt>でんきや</rt><rp>)</rp></ruby>から ステレオが <ruby>来<rp>(</rp><rt>き</rt><rp>)</rp></ruby>た。<ruby>店<rp>(</rp><rt>みせ</rt><rp>)</rp></ruby>の <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>が <ruby>間違<rp>(</rp><rt>まちが</rt><rp>)</rp></ruby>えたのだ。（ ② ）は <ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くんの ところへ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>って しまった。それから テレビが <ruby>来<rp>(</rp><rt>く</rt><rp>)</rp></ruby>るまで、もう <ruby>三日<rp>(</rp><rt>みっか</rt><rp>)</rp></ruby> <ruby>待<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>たなければ ならない。（ ③ ）は あやまって いた。",
            "rm": "( 1 ) hi, watashi ga uchi de matte iru to, denkiya kara sutereo ga kita. Mise no hito ga machigaeta no da. ( 2 ) wa Hayashi-kun no tokoro e itte shimatta. Sorekara terebi ga kuru made, mou mikka matanakereba naranai. ( 3 ) wa ayamatte ita.",
            "bn": "(①) দিন আমি বাড়িতে অপেক্ষা করছিলাম, দোকান থেকে স্টেরিও এলো। দোকানের লোক ভুল করেছে। (②) হায়াশি-কুনের কাছে চলে গেছে। এখন টিভি আসা পর্যন্ত আরও ৩ দিন অপেক্ষা করতে হবে। (③) ক্ষমা চাইছিল।"
          }
        ]
      }
    },
    {
      "id": "jft65_q42",
      "qNum": 42,
      "section": "general",
      "sectionName": "Reading Comprehension",
      "sectionNameBn": "Reading Comprehension",
      "typeBadge": "Reading Comprehension",
      "instruction": "わたしは あと <ruby>何日<rp>(</rp><rt>なんにち</rt><rp>)</rp></ruby> <ruby>待<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>たなければ なりませんか。",
      "instructionBn": "আমাকে আর কত দিন অপেক্ষা করতে হবে?",
      "sentenceJp": "",
      "options": [
        "<ruby>三日<rp>(</rp><rt>みっか</rt><rp>)</rp></ruby>",
        "<ruby>一日<rp>(</rp><rt>いちにち</rt><rp>)</rp></ruby>",
        "<ruby>二日<rp>(</rp><rt>ふつか</rt><rp>)</rp></ruby>"
      ],
      "correctIndex": 0,
      "points": 7,
      "explanation": "সঠিক উত্তর: <strong><ruby>三日<rp>(</rp><rt>みっか</rt><rp>)</rp></ruby></strong> (A - সঠিক)। <br>💡 もう三日待たなければならない।",
      "tr": {
        "lines": [
          {
            "jp": "わたしは あと <ruby>何日<rp>(</rp><rt>なんにち</rt><rp>)</rp></ruby> <ruby>待<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>たなければ なりませんか。",
            "rm": "Watashi wa ato nannichi matanakereba narimasen ka.",
            "bn": "আমাকে আর কত দিন অপেক্ষা করতে হবে?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>三日<rp>(</rp><rt>みっか</rt><rp>)</rp></ruby>",
            "rm": "mikka",
            "bn": "৩ দিন"
          },
          {
            "label": "B",
            "jp": "<ruby>一日<rp>(</rp><rt>いちにち</rt><rp>)</rp></ruby>",
            "rm": "ichinichi",
            "bn": "১ দিন"
          },
          {
            "label": "C",
            "jp": "<ruby>二日<rp>(</rp><rt>ふつか</rt><rp>)</rp></ruby>",
            "rm": "futsuka",
            "bn": "২ দিন"
          }
        ],
        "plines": [
          {
            "jp": "<ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>い<ruby>物<rp>(</rp><rt>もの</rt><rp>)</rp></ruby>の ときの こと",
            "rm": "Kaimono no toki no koto",
            "bn": "কেনাকাটার সময়ের ঘটনা"
          },
          {
            "jp": "<ruby>田中<rp>(</rp><rt>たなか</rt><rp>)</rp></ruby>さんと <ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くんと <ruby>電気屋<rp>(</rp><rt>でんきや</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>った。わたしは テレビを <ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>い、<ruby>田中<rp>(</rp><rt>たなか</rt><rp>)</rp></ruby>さんは <ruby>小<rp>(</rp><rt>ちい</rt><rp>)</rp></ruby>さな ラジオと <ruby>電池<rp>(</rp><rt>でんち</rt><rp>)</rp></ruby>を、<ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くんは ステレオを <ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>った。テレビと ステレオは <ruby>重<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>いので、うちまで <ruby>運<rp>(</rp><rt>はこ</rt><rp>)</rp></ruby>んで もらう ことに した。",
            "rm": "Tanaka-san to Hayashi-kun to denkiya e itta. Watashi wa terebi o kai, Tanaka-san wa chiisana rajio to denchi o, Hayashi-kun wa sutereo o katta. Terebi to sutereo wa omoi node, uchi made hakonde morau koto ni shita.",
            "bn": "তানাকা-সান আর হায়াশি-কুনের সাথে ইলেকট্রনিক্সের দোকানে গেলাম। আমি টিভি কিনলাম, তানাকা-সান ছোট রেডিও আর ব্যাটারি, হায়াশি-কুন স্টেরিও কিনল। টিভি আর স্টেরিও ভারী, তাই বাড়ি পর্যন্ত পৌঁছে দেওয়ার ব্যবস্থা করলাম।"
          },
          {
            "jp": "（ ① ）<ruby>日<rp>(</rp><rt>ひ</rt><rp>)</rp></ruby>、わたしが うちで <ruby>待<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>って いると、<ruby>電気屋<rp>(</rp><rt>でんきや</rt><rp>)</rp></ruby>から ステレオが <ruby>来<rp>(</rp><rt>き</rt><rp>)</rp></ruby>た。<ruby>店<rp>(</rp><rt>みせ</rt><rp>)</rp></ruby>の <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>が <ruby>間違<rp>(</rp><rt>まちが</rt><rp>)</rp></ruby>えたのだ。（ ② ）は <ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くんの ところへ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>って しまった。それから テレビが <ruby>来<rp>(</rp><rt>く</rt><rp>)</rp></ruby>るまで、もう <ruby>三日<rp>(</rp><rt>みっか</rt><rp>)</rp></ruby> <ruby>待<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>たなければ ならない。（ ③ ）は あやまって いた。",
            "rm": "( 1 ) hi, watashi ga uchi de matte iru to, denkiya kara sutereo ga kita. Mise no hito ga machigaeta no da. ( 2 ) wa Hayashi-kun no tokoro e itte shimatta. Sorekara terebi ga kuru made, mou mikka matanakereba naranai. ( 3 ) wa ayamatte ita.",
            "bn": "(①) দিন আমি বাড়িতে অপেক্ষা করছিলাম, দোকান থেকে স্টেরিও এলো। দোকানের লোক ভুল করেছে। (②) হায়াশি-কুনের কাছে চলে গেছে। এখন টিভি আসা পর্যন্ত আরও ৩ দিন অপেক্ষা করতে হবে। (③) ক্ষমা চাইছিল।"
          }
        ]
      }
    },
    {
      "id": "jft65_q43",
      "qNum": 43,
      "section": "general",
      "sectionName": "Reading Comprehension",
      "sectionNameBn": "Reading Comprehension",
      "typeBadge": "Reading Comprehension",
      "instruction": "（　③　）に <ruby>入<rp>(</rp><rt>はい</rt><rp>)</rp></ruby>る ことばは どれですか。",
      "instructionBn": "(③) ঘরে কোন শব্দ বসবে?",
      "sentenceJp": "",
      "options": [
        "<ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くん",
        "<ruby>田中<rp>(</rp><rt>たなか</rt><rp>)</rp></ruby>さん",
        "<ruby>店<rp>(</rp><rt>みせ</rt><rp>)</rp></ruby>の <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>"
      ],
      "correctIndex": 2,
      "points": 7,
      "explanation": "সঠিক উত্তর: <strong><ruby>店<rp>(</rp><rt>みせ</rt><rp>)</rp></ruby>の <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby></strong> (C - সঠিক)। <br>💡 ভুল করেছিল দোকানের লোক, তাই ক্ষমা চেয়েছে 店の人।",
      "tr": {
        "lines": [
          {
            "jp": "（　③　）に <ruby>入<rp>(</rp><rt>はい</rt><rp>)</rp></ruby>る ことばは どれですか。",
            "rm": "(3) ni hairu kotoba wa dore desu ka.",
            "bn": "(③) ঘরে কোন শব্দ বসবে?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くん",
            "rm": "Hayashi-kun",
            "bn": "হায়াশি"
          },
          {
            "label": "B",
            "jp": "<ruby>田中<rp>(</rp><rt>たなか</rt><rp>)</rp></ruby>さん",
            "rm": "Tanaka-san",
            "bn": "তানাকা"
          },
          {
            "label": "C",
            "jp": "<ruby>店<rp>(</rp><rt>みせ</rt><rp>)</rp></ruby>の <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>",
            "rm": "mise no hito",
            "bn": "দোকানের লোক"
          }
        ],
        "plines": [
          {
            "jp": "<ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>い<ruby>物<rp>(</rp><rt>もの</rt><rp>)</rp></ruby>の ときの こと",
            "rm": "Kaimono no toki no koto",
            "bn": "কেনাকাটার সময়ের ঘটনা"
          },
          {
            "jp": "<ruby>田中<rp>(</rp><rt>たなか</rt><rp>)</rp></ruby>さんと <ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くんと <ruby>電気屋<rp>(</rp><rt>でんきや</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>った。わたしは テレビを <ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>い、<ruby>田中<rp>(</rp><rt>たなか</rt><rp>)</rp></ruby>さんは <ruby>小<rp>(</rp><rt>ちい</rt><rp>)</rp></ruby>さな ラジオと <ruby>電池<rp>(</rp><rt>でんち</rt><rp>)</rp></ruby>を、<ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くんは ステレオを <ruby>買<rp>(</rp><rt>か</rt><rp>)</rp></ruby>った。テレビと ステレオは <ruby>重<rp>(</rp><rt>おも</rt><rp>)</rp></ruby>いので、うちまで <ruby>運<rp>(</rp><rt>はこ</rt><rp>)</rp></ruby>んで もらう ことに した。",
            "rm": "Tanaka-san to Hayashi-kun to denkiya e itta. Watashi wa terebi o kai, Tanaka-san wa chiisana rajio to denchi o, Hayashi-kun wa sutereo o katta. Terebi to sutereo wa omoi node, uchi made hakonde morau koto ni shita.",
            "bn": "তানাকা-সান আর হায়াশি-কুনের সাথে ইলেকট্রনিক্সের দোকানে গেলাম। আমি টিভি কিনলাম, তানাকা-সান ছোট রেডিও আর ব্যাটারি, হায়াশি-কুন স্টেরিও কিনল। টিভি আর স্টেরিও ভারী, তাই বাড়ি পর্যন্ত পৌঁছে দেওয়ার ব্যবস্থা করলাম।"
          },
          {
            "jp": "（ ① ）<ruby>日<rp>(</rp><rt>ひ</rt><rp>)</rp></ruby>、わたしが うちで <ruby>待<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>って いると、<ruby>電気屋<rp>(</rp><rt>でんきや</rt><rp>)</rp></ruby>から ステレオが <ruby>来<rp>(</rp><rt>き</rt><rp>)</rp></ruby>た。<ruby>店<rp>(</rp><rt>みせ</rt><rp>)</rp></ruby>の <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>が <ruby>間違<rp>(</rp><rt>まちが</rt><rp>)</rp></ruby>えたのだ。（ ② ）は <ruby>林<rp>(</rp><rt>はやし</rt><rp>)</rp></ruby>くんの ところへ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>って しまった。それから テレビが <ruby>来<rp>(</rp><rt>く</rt><rp>)</rp></ruby>るまで、もう <ruby>三日<rp>(</rp><rt>みっか</rt><rp>)</rp></ruby> <ruby>待<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>たなければ ならない。（ ③ ）は あやまって いた。",
            "rm": "( 1 ) hi, watashi ga uchi de matte iru to, denkiya kara sutereo ga kita. Mise no hito ga machigaeta no da. ( 2 ) wa Hayashi-kun no tokoro e itte shimatta. Sorekara terebi ga kuru made, mou mikka matanakereba naranai. ( 3 ) wa ayamatte ita.",
            "bn": "(①) দিন আমি বাড়িতে অপেক্ষা করছিলাম, দোকান থেকে স্টেরিও এলো। দোকানের লোক ভুল করেছে। (②) হায়াশি-কুনের কাছে চলে গেছে। এখন টিভি আসা পর্যন্ত আরও ৩ দিন অপেক্ষা করতে হবে। (③) ক্ষমা চাইছিল।"
          }
        ]
      }
    },
    {
      "id": "jft65_q44",
      "qNum": 44,
      "section": "general",
      "sectionName": "Reading Comprehension",
      "sectionNameBn": "Reading Comprehension",
      "typeBadge": "Reading Comprehension",
      "instruction": "コンサートは いつですか。",
      "instructionBn": "কনসার্ট কবে?",
      "sentenceJp": "",
      "options": [
        "12<ruby>月<rp>(</rp><rt>がつ</rt><rp>)</rp></ruby>7<ruby>日<rp>(</rp><rt>なのか</rt><rp>)</rp></ruby>",
        "12<ruby>月<rp>(</rp><rt>がつ</rt><rp>)</rp></ruby>17<ruby>日<rp>(</rp><rt>にち</rt><rp>)</rp></ruby>",
        "12<ruby>月<rp>(</rp><rt>がつ</rt><rp>)</rp></ruby>27<ruby>日<rp>(</rp><rt>にち</rt><rp>)</rp></ruby>"
      ],
      "correctIndex": 1,
      "points": 7,
      "explanation": "সঠিক উত্তর: <strong>12<ruby>月<rp>(</rp><rt>がつ</rt><rp>)</rp></ruby>17<ruby>日<rp>(</rp><rt>にち</rt><rp>)</rp></ruby></strong> (B - সঠিক)। <br>💡 日時：12月17日（日）।",
      "tr": {
        "lines": [
          {
            "jp": "コンサートは いつですか。",
            "rm": "Konsaato wa itsu desu ka.",
            "bn": "কনসার্ট কবে?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "12<ruby>月<rp>(</rp><rt>がつ</rt><rp>)</rp></ruby>7<ruby>日<rp>(</rp><rt>なのか</rt><rp>)</rp></ruby>",
            "rm": "juunigatsu nanoka",
            "bn": "৭ ডিসেম্বর"
          },
          {
            "label": "B",
            "jp": "12<ruby>月<rp>(</rp><rt>がつ</rt><rp>)</rp></ruby>17<ruby>日<rp>(</rp><rt>にち</rt><rp>)</rp></ruby>",
            "rm": "juunigatsu juushichinichi",
            "bn": "১৭ ডিসেম্বর"
          },
          {
            "label": "C",
            "jp": "12<ruby>月<rp>(</rp><rt>がつ</rt><rp>)</rp></ruby>27<ruby>日<rp>(</rp><rt>にち</rt><rp>)</rp></ruby>",
            "rm": "juunigatsu nijuushichinichi",
            "bn": "২৭ ডিসেম্বর"
          }
        ],
        "plines": [
          {
            "jp": "🌸 さくらコンサート",
            "rm": "Sakura konsaato",
            "bn": "🌸 সাকুরা কনসার্ট"
          },
          {
            "jp": "きれいな <ruby>桜<rp>(</rp><rt>さくら</rt><rp>)</rp></ruby>の <ruby>下<rp>(</rp><rt>した</rt><rp>)</rp></ruby>で、<ruby>音楽<rp>(</rp><rt>おんがく</rt><rp>)</rp></ruby>を <ruby>楽<rp>(</rp><rt>たの</rt><rp>)</rp></ruby>しみませんか。",
            "rm": "Kirei na sakura no shita de, ongaku o tanoshimimasen ka.",
            "bn": "সুন্দর সাকুরা গাছের নিচে গান উপভোগ করবেন?"
          },
          {
            "jp": "<ruby>日時<rp>(</rp><rt>にちじ</rt><rp>)</rp></ruby>：12<ruby>月<rp>(</rp><rt>がつ</rt><rp>)</rp></ruby>17<ruby>日<rp>(</rp><rt>にち</rt><rp>)</rp></ruby>（<ruby>日<rp>(</rp><rt>にち</rt><rp>)</rp></ruby>）<ruby>午後<rp>(</rp><rt>ごご</rt><rp>)</rp></ruby>2<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>～5<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>（<ruby>開場<rp>(</rp><rt>かいじょう</rt><rp>)</rp></ruby> <ruby>午後<rp>(</rp><rt>ごご</rt><rp>)</rp></ruby>1<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>）",
            "rm": "Nichiji: juunigatsu juushichinichi (nichi) gogo niji ~ goji (kaijou gogo ichiji)",
            "bn": "তারিখ ও সময়: ১৭ ডিসেম্বর (রবি) দুপুর ২টা–৫টা (দরজা খুলবে দুপুর ১টায়)"
          },
          {
            "jp": "<ruby>会場<rp>(</rp><rt>かいじょう</rt><rp>)</rp></ruby>：さくら<ruby>公園<rp>(</rp><rt>こうえん</rt><rp>)</rp></ruby> <ruby>特設<rp>(</rp><rt>とくせつ</rt><rp>)</rp></ruby>ステージ",
            "rm": "Kaijou: Sakura kouen tokusetsu suteeji",
            "bn": "ভেন্যু: সাকুরা পার্কের বিশেষ মঞ্চ"
          },
          {
            "jp": "チケット：<ruby>前売<rp>(</rp><rt>まえう</rt><rp>)</rp></ruby>り<ruby>券<rp>(</rp><rt>けん</rt><rp>)</rp></ruby> 3,000<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>／<ruby>当日券<rp>(</rp><rt>とうじつけん</rt><rp>)</rp></ruby> 3,500<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>（<ruby>中学生<rp>(</rp><rt>ちゅうがくせい</rt><rp>)</rp></ruby><ruby>以下<rp>(</rp><rt>いか</rt><rp>)</rp></ruby>は 1,500<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>）",
            "rm": "Chiketto: maeuriken 3,000 en / toujitsuken 3,500 en (chuugakusei ika wa 1,500 en)",
            "bn": "টিকেট: আগাম ৩,০০০ ইয়েন / অনুষ্ঠানের দিন ৩,৫০০ ইয়েন (জুনিয়র হাইস্কুল ও নিচে ১,৫০০ ইয়েন)"
          },
          {
            "jp": "※<ruby>会場<rp>(</rp><rt>かいじょう</rt><rp>)</rp></ruby>に <ruby>駐車場<rp>(</rp><rt>ちゅうしゃじょう</rt><rp>)</rp></ruby>は ありません。<ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>や バスを <ruby>使<rp>(</rp><rt>つか</rt><rp>)</rp></ruby>って ください。",
            "rm": "Kaijou ni chuushajou wa arimasen. Densha ya basu o tsukatte kudasai.",
            "bn": "※ ভেন্যুতে পার্কিং নেই। ট্রেন বা বাস ব্যবহার করুন।"
          }
        ]
      }
    },
    {
      "id": "jft65_q45",
      "qNum": 45,
      "section": "general",
      "sectionName": "Reading Comprehension",
      "sectionNameBn": "Reading Comprehension",
      "typeBadge": "Reading Comprehension",
      "instruction": "ポスターの <ruby>写真<rp>(</rp><rt>しゃしん</rt><rp>)</rp></ruby>の <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>は、<ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>を して いますか。",
      "instructionBn": "পোস্টারের ছবির ব্যক্তি কী করছেন?",
      "sentenceJp": "",
      "options": [
        "<ruby>桜<rp>(</rp><rt>さくら</rt><rp>)</rp></ruby>の <ruby>写真<rp>(</rp><rt>しゃしん</rt><rp>)</rp></ruby>を <ruby>撮<rp>(</rp><rt>と</rt><rp>)</rp></ruby>って いる",
        "ピアノを ひいて いる",
        "<ruby>山<rp>(</rp><rt>やま</rt><rp>)</rp></ruby>の <ruby>写真<rp>(</rp><rt>しゃしん</rt><rp>)</rp></ruby>を <ruby>撮<rp>(</rp><rt>と</rt><rp>)</rp></ruby>って いる"
      ],
      "correctIndex": 0,
      "points": 7,
      "explanation": "সঠিক উত্তর: <strong><ruby>桜<rp>(</rp><rt>さくら</rt><rp>)</rp></ruby>の <ruby>写真<rp>(</rp><rt>しゃしん</rt><rp>)</rp></ruby>を <ruby>撮<rp>(</rp><rt>と</rt><rp>)</rp></ruby>って いる</strong> (A - সঠিক)। <br>💡 পোস্টারের ছবিতে চেরি ফুলের নিচে ক্যামেরা হাতে একজন — 桜の写真を撮っている।",
      "tr": {
        "lines": [
          {
            "jp": "ポスターの <ruby>写真<rp>(</rp><rt>しゃしん</rt><rp>)</rp></ruby>の <ruby>人<rp>(</rp><rt>ひと</rt><rp>)</rp></ruby>は、<ruby>何<rp>(</rp><rt>なに</rt><rp>)</rp></ruby>を して いますか。",
            "rm": "Posutaa no shashin no hito wa, nani o shite imasu ka.",
            "bn": "পোস্টারের ছবির ব্যক্তি কী করছেন?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "<ruby>桜<rp>(</rp><rt>さくら</rt><rp>)</rp></ruby>の <ruby>写真<rp>(</rp><rt>しゃしん</rt><rp>)</rp></ruby>を <ruby>撮<rp>(</rp><rt>と</rt><rp>)</rp></ruby>って いる",
            "rm": "sakura no shashin o totte iru",
            "bn": "চেরি ফুলের ছবি তুলছেন"
          },
          {
            "label": "B",
            "jp": "ピアノを ひいて いる",
            "rm": "piano o hiite iru",
            "bn": "পিয়ানো বাজাচ্ছেন"
          },
          {
            "label": "C",
            "jp": "<ruby>山<rp>(</rp><rt>やま</rt><rp>)</rp></ruby>の <ruby>写真<rp>(</rp><rt>しゃしん</rt><rp>)</rp></ruby>を <ruby>撮<rp>(</rp><rt>と</rt><rp>)</rp></ruby>って いる",
            "rm": "yama no shashin o totte iru",
            "bn": "পাহাড়ের ছবি তুলছেন"
          }
        ],
        "plines": [
          {
            "jp": "🌸 さくらコンサート",
            "rm": "Sakura konsaato",
            "bn": "🌸 সাকুরা কনসার্ট"
          },
          {
            "jp": "きれいな <ruby>桜<rp>(</rp><rt>さくら</rt><rp>)</rp></ruby>の <ruby>下<rp>(</rp><rt>した</rt><rp>)</rp></ruby>で、<ruby>音楽<rp>(</rp><rt>おんがく</rt><rp>)</rp></ruby>を <ruby>楽<rp>(</rp><rt>たの</rt><rp>)</rp></ruby>しみませんか。",
            "rm": "Kirei na sakura no shita de, ongaku o tanoshimimasen ka.",
            "bn": "সুন্দর সাকুরা গাছের নিচে গান উপভোগ করবেন?"
          },
          {
            "jp": "<ruby>日時<rp>(</rp><rt>にちじ</rt><rp>)</rp></ruby>：12<ruby>月<rp>(</rp><rt>がつ</rt><rp>)</rp></ruby>17<ruby>日<rp>(</rp><rt>にち</rt><rp>)</rp></ruby>（<ruby>日<rp>(</rp><rt>にち</rt><rp>)</rp></ruby>）<ruby>午後<rp>(</rp><rt>ごご</rt><rp>)</rp></ruby>2<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>～5<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>（<ruby>開場<rp>(</rp><rt>かいじょう</rt><rp>)</rp></ruby> <ruby>午後<rp>(</rp><rt>ごご</rt><rp>)</rp></ruby>1<ruby>時<rp>(</rp><rt>じ</rt><rp>)</rp></ruby>）",
            "rm": "Nichiji: juunigatsu juushichinichi (nichi) gogo niji ~ goji (kaijou gogo ichiji)",
            "bn": "তারিখ ও সময়: ১৭ ডিসেম্বর (রবি) দুপুর ২টা–৫টা (দরজা খুলবে দুপুর ১টায়)"
          },
          {
            "jp": "<ruby>会場<rp>(</rp><rt>かいじょう</rt><rp>)</rp></ruby>：さくら<ruby>公園<rp>(</rp><rt>こうえん</rt><rp>)</rp></ruby> <ruby>特設<rp>(</rp><rt>とくせつ</rt><rp>)</rp></ruby>ステージ",
            "rm": "Kaijou: Sakura kouen tokusetsu suteeji",
            "bn": "ভেন্যু: সাকুরা পার্কের বিশেষ মঞ্চ"
          },
          {
            "jp": "チケット：<ruby>前売<rp>(</rp><rt>まえう</rt><rp>)</rp></ruby>り<ruby>券<rp>(</rp><rt>けん</rt><rp>)</rp></ruby> 3,000<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>／<ruby>当日券<rp>(</rp><rt>とうじつけん</rt><rp>)</rp></ruby> 3,500<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>（<ruby>中学生<rp>(</rp><rt>ちゅうがくせい</rt><rp>)</rp></ruby><ruby>以下<rp>(</rp><rt>いか</rt><rp>)</rp></ruby>は 1,500<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>）",
            "rm": "Chiketto: maeuriken 3,000 en / toujitsuken 3,500 en (chuugakusei ika wa 1,500 en)",
            "bn": "টিকেট: আগাম ৩,০০০ ইয়েন / অনুষ্ঠানের দিন ৩,৫০০ ইয়েন (জুনিয়র হাইস্কুল ও নিচে ১,৫০০ ইয়েন)"
          },
          {
            "jp": "※<ruby>会場<rp>(</rp><rt>かいじょう</rt><rp>)</rp></ruby>に <ruby>駐車場<rp>(</rp><rt>ちゅうしゃじょう</rt><rp>)</rp></ruby>は ありません。<ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>や バスを <ruby>使<rp>(</rp><rt>つか</rt><rp>)</rp></ruby>って ください。",
            "rm": "Kaijou ni chuushajou wa arimasen. Densha ya basu o tsukatte kudasai.",
            "bn": "※ ভেন্যুতে পার্কিং নেই। ট্রেন বা বাস ব্যবহার করুন।"
          }
        ]
      }
    },
    {
      "id": "jft65_q46",
      "qNum": 46,
      "section": "general",
      "sectionName": "Reading Comprehension",
      "sectionNameBn": "Reading Comprehension",
      "typeBadge": "Reading Comprehension",
      "instruction": "<ruby>横浜<rp>(</rp><rt>よこはま</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>く <ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>は、<ruby>何番<rp>(</rp><rt>なんばん</rt><rp>)</rp></ruby>のりばから <ruby>出<rp>(</rp><rt>で</rt><rp>)</rp></ruby>ますか。",
      "instructionBn": "ইয়োকোহামার ট্রেন কত নম্বর প্ল্যাটফর্ম থেকে ছাড়ে?",
      "sentenceJp": "",
      "options": [
        "1<ruby>番<rp>(</rp><rt>ばん</rt><rp>)</rp></ruby>",
        "2<ruby>番<rp>(</rp><rt>ばん</rt><rp>)</rp></ruby>",
        "3<ruby>番<rp>(</rp><rt>ばん</rt><rp>)</rp></ruby>"
      ],
      "correctIndex": 1,
      "points": 7,
      "explanation": "সঠিক উত্তর: <strong>2<ruby>番<rp>(</rp><rt>ばん</rt><rp>)</rp></ruby></strong> (B - সঠিক)। <br>💡 2番のりば 9:42 横浜 快速।",
      "tr": {
        "lines": [
          {
            "jp": "<ruby>横浜<rp>(</rp><rt>よこはま</rt><rp>)</rp></ruby>へ <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>く <ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>は、<ruby>何番<rp>(</rp><rt>なんばん</rt><rp>)</rp></ruby>のりばから <ruby>出<rp>(</rp><rt>で</rt><rp>)</rp></ruby>ますか。",
            "rm": "Yokohama e iku densha wa, nanban noriba kara demasu ka.",
            "bn": "ইয়োকোহামার ট্রেন কত নম্বর প্ল্যাটফর্ম থেকে ছাড়ে?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "1<ruby>番<rp>(</rp><rt>ばん</rt><rp>)</rp></ruby>",
            "rm": "ichiban",
            "bn": "১"
          },
          {
            "label": "B",
            "jp": "2<ruby>番<rp>(</rp><rt>ばん</rt><rp>)</rp></ruby>",
            "rm": "niban",
            "bn": "২"
          },
          {
            "label": "C",
            "jp": "3<ruby>番<rp>(</rp><rt>ばん</rt><rp>)</rp></ruby>",
            "rm": "sanban",
            "bn": "৩"
          }
        ],
        "plines": [
          {
            "jp": "🚆 さくら<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby> <ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>の <ruby>時刻表<rp>(</rp><rt>じこくひょう</rt><rp>)</rp></ruby>（<ruby>平日<rp>(</rp><rt>へいじつ</rt><rp>)</rp></ruby>）",
            "rm": "Sakura eki densha no jikokuhyou (heijitsu)",
            "bn": "🚆 সাকুরা স্টেশনের ট্রেনের সময়সূচি (কাজের দিন)"
          },
          {
            "jp": "のりば <ruby>発車<rp>(</rp><rt>はっしゃ</rt><rp>)</rp></ruby> <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>き<ruby>先<rp>(</rp><rt>さき</rt><rp>)</rp></ruby> <ruby>備考<rp>(</rp><rt>びこう</rt><rp>)</rp></ruby>",
            "rm": "Noriba / hassha / ikisaki / bikou",
            "bn": "প্ল্যাটফর্ম / ছাড়ার সময় / গন্তব্য / মন্তব্য"
          },
          {
            "jp": "1 8:20 <ruby>東京<rp>(</rp><rt>とうきょう</rt><rp>)</rp></ruby> <ruby>普通<rp>(</rp><rt>ふつう</rt><rp>)</rp></ruby>",
            "rm": "1 — 8:20 — Toukyou — futsuu",
            "bn": "১ — ৮:২০ — টোকিও — লোকাল"
          },
          {
            "jp": "1 9:15 <ruby>東京<rp>(</rp><rt>とうきょう</rt><rp>)</rp></ruby> <ruby>普通<rp>(</rp><rt>ふつう</rt><rp>)</rp></ruby>",
            "rm": "1 — 9:15 — Toukyou — futsuu",
            "bn": "১ — ৯:১৫ — টোকিও — লোকাল"
          },
          {
            "jp": "2 9:42 <ruby>横浜<rp>(</rp><rt>よこはま</rt><rp>)</rp></ruby> <ruby>快速<rp>(</rp><rt>かいそく</rt><rp>)</rp></ruby>",
            "rm": "2 — 9:42 — Yokohama — kaisoku",
            "bn": "২ — ৯:৪২ — ইয়োকোহামা — র‍্যাপিড"
          },
          {
            "jp": "3 10:45 <ruby>東京<rp>(</rp><rt>とうきょう</rt><rp>)</rp></ruby> <ruby>特急<rp>(</rp><rt>とっきゅう</rt><rp>)</rp></ruby>",
            "rm": "3 — 10:45 — Toukyou — tokkyuu",
            "bn": "৩ — ১০:৪৫ — টোকিও — এক্সপ্রেস"
          },
          {
            "jp": "4 11:20 <ruby>大宮<rp>(</rp><rt>おおみや</rt><rp>)</rp></ruby> <ruby>普通<rp>(</rp><rt>ふつう</rt><rp>)</rp></ruby>",
            "rm": "4 — 11:20 — Oomiya — futsuu",
            "bn": "৪ — ১১:২০ — ওমিয়া — লোকাল"
          },
          {
            "jp": "3 12:05 <ruby>東京<rp>(</rp><rt>とうきょう</rt><rp>)</rp></ruby> <ruby>快速<rp>(</rp><rt>かいそく</rt><rp>)</rp></ruby>",
            "rm": "3 — 12:05 — Toukyou — kaisoku",
            "bn": "৩ — ১২:০৫ — টোকিও — র‍্যাপিড"
          },
          {
            "jp": "※<ruby>特急<rp>(</rp><rt>とっきゅう</rt><rp>)</rp></ruby>は、3<ruby>番<rp>(</rp><rt>ばん</rt><rp>)</rp></ruby>のりばから <ruby>出発<rp>(</rp><rt>しゅっぱつ</rt><rp>)</rp></ruby>します。",
            "rm": "Tokkyuu wa, sanban noriba kara shuppatsu shimasu.",
            "bn": "※ এক্সপ্রেস ট্রেন ৩ নম্বর প্ল্যাটফর্ম থেকে ছাড়ে।"
          }
        ]
      }
    },
    {
      "id": "jft65_q47",
      "qNum": 47,
      "section": "general",
      "sectionName": "Reading Comprehension",
      "sectionNameBn": "Reading Comprehension",
      "typeBadge": "Reading Comprehension",
      "instruction": "<ruby>特急<rp>(</rp><rt>とっきゅう</rt><rp>)</rp></ruby>は <ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>に <ruby>出発<rp>(</rp><rt>しゅっぱつ</rt><rp>)</rp></ruby>しますか。",
      "instructionBn": "এক্সপ্রেস ট্রেন কয়টায় ছাড়ে?",
      "sentenceJp": "",
      "options": [
        "10:45",
        "12:05",
        "9:42"
      ],
      "correctIndex": 0,
      "points": 7,
      "explanation": "সঠিক উত্তর: <strong>10:45</strong> (A - সঠিক)। <br>💡 3番のりば 10:45 特急। ১২:০৫-এর ট্রেনও ৩ নম্বরে, কিন্তু সেটা 快速।",
      "tr": {
        "lines": [
          {
            "jp": "<ruby>特急<rp>(</rp><rt>とっきゅう</rt><rp>)</rp></ruby>は <ruby>何時<rp>(</rp><rt>なんじ</rt><rp>)</rp></ruby>に <ruby>出発<rp>(</rp><rt>しゅっぱつ</rt><rp>)</rp></ruby>しますか。",
            "rm": "Tokkyuu wa nanji ni shuppatsu shimasu ka.",
            "bn": "এক্সপ্রেস ট্রেন কয়টায় ছাড়ে?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "10:45",
            "rm": "juuji yonjuugofun",
            "bn": "১০টা ৪৫"
          },
          {
            "label": "B",
            "jp": "12:05",
            "rm": "juuniji gofun",
            "bn": "১২টা ০৫"
          },
          {
            "label": "C",
            "jp": "9:42",
            "rm": "kuji yonjuunifun",
            "bn": "৯টা ৪২"
          }
        ],
        "plines": [
          {
            "jp": "🚆 さくら<ruby>駅<rp>(</rp><rt>えき</rt><rp>)</rp></ruby> <ruby>電車<rp>(</rp><rt>でんしゃ</rt><rp>)</rp></ruby>の <ruby>時刻表<rp>(</rp><rt>じこくひょう</rt><rp>)</rp></ruby>（<ruby>平日<rp>(</rp><rt>へいじつ</rt><rp>)</rp></ruby>）",
            "rm": "Sakura eki densha no jikokuhyou (heijitsu)",
            "bn": "🚆 সাকুরা স্টেশনের ট্রেনের সময়সূচি (কাজের দিন)"
          },
          {
            "jp": "のりば <ruby>発車<rp>(</rp><rt>はっしゃ</rt><rp>)</rp></ruby> <ruby>行<rp>(</rp><rt>い</rt><rp>)</rp></ruby>き<ruby>先<rp>(</rp><rt>さき</rt><rp>)</rp></ruby> <ruby>備考<rp>(</rp><rt>びこう</rt><rp>)</rp></ruby>",
            "rm": "Noriba / hassha / ikisaki / bikou",
            "bn": "প্ল্যাটফর্ম / ছাড়ার সময় / গন্তব্য / মন্তব্য"
          },
          {
            "jp": "1 8:20 <ruby>東京<rp>(</rp><rt>とうきょう</rt><rp>)</rp></ruby> <ruby>普通<rp>(</rp><rt>ふつう</rt><rp>)</rp></ruby>",
            "rm": "1 — 8:20 — Toukyou — futsuu",
            "bn": "১ — ৮:২০ — টোকিও — লোকাল"
          },
          {
            "jp": "1 9:15 <ruby>東京<rp>(</rp><rt>とうきょう</rt><rp>)</rp></ruby> <ruby>普通<rp>(</rp><rt>ふつう</rt><rp>)</rp></ruby>",
            "rm": "1 — 9:15 — Toukyou — futsuu",
            "bn": "১ — ৯:১৫ — টোকিও — লোকাল"
          },
          {
            "jp": "2 9:42 <ruby>横浜<rp>(</rp><rt>よこはま</rt><rp>)</rp></ruby> <ruby>快速<rp>(</rp><rt>かいそく</rt><rp>)</rp></ruby>",
            "rm": "2 — 9:42 — Yokohama — kaisoku",
            "bn": "২ — ৯:৪২ — ইয়োকোহামা — র‍্যাপিড"
          },
          {
            "jp": "3 10:45 <ruby>東京<rp>(</rp><rt>とうきょう</rt><rp>)</rp></ruby> <ruby>特急<rp>(</rp><rt>とっきゅう</rt><rp>)</rp></ruby>",
            "rm": "3 — 10:45 — Toukyou — tokkyuu",
            "bn": "৩ — ১০:৪৫ — টোকিও — এক্সপ্রেস"
          },
          {
            "jp": "4 11:20 <ruby>大宮<rp>(</rp><rt>おおみや</rt><rp>)</rp></ruby> <ruby>普通<rp>(</rp><rt>ふつう</rt><rp>)</rp></ruby>",
            "rm": "4 — 11:20 — Oomiya — futsuu",
            "bn": "৪ — ১১:২০ — ওমিয়া — লোকাল"
          },
          {
            "jp": "3 12:05 <ruby>東京<rp>(</rp><rt>とうきょう</rt><rp>)</rp></ruby> <ruby>快速<rp>(</rp><rt>かいそく</rt><rp>)</rp></ruby>",
            "rm": "3 — 12:05 — Toukyou — kaisoku",
            "bn": "৩ — ১২:০৫ — টোকিও — র‍্যাপিড"
          },
          {
            "jp": "※<ruby>特急<rp>(</rp><rt>とっきゅう</rt><rp>)</rp></ruby>は、3<ruby>番<rp>(</rp><rt>ばん</rt><rp>)</rp></ruby>のりばから <ruby>出発<rp>(</rp><rt>しゅっぱつ</rt><rp>)</rp></ruby>します。",
            "rm": "Tokkyuu wa, sanban noriba kara shuppatsu shimasu.",
            "bn": "※ এক্সপ্রেস ট্রেন ৩ নম্বর প্ল্যাটফর্ম থেকে ছাড়ে।"
          }
        ]
      }
    },
    {
      "id": "jft65_q48",
      "qNum": 48,
      "section": "general",
      "sectionName": "Reading Comprehension",
      "sectionNameBn": "Reading Comprehension",
      "typeBadge": "Reading Comprehension",
      "instruction": "この クーポンを <ruby>使<rp>(</rp><rt>つか</rt><rp>)</rp></ruby>うと、<ruby>日替<rp>(</rp><rt>ひが</rt><rp>)</rp></ruby>わりランチは 1つ いくらですか。",
      "instructionBn": "কুপন ব্যবহার করলে একটা দৈনিক লাঞ্চের দাম কত?",
      "sentenceJp": "",
      "options": [
        "500<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>",
        "600<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>",
        "700<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>"
      ],
      "correctIndex": 1,
      "points": 7,
      "explanation": "সঠিক উত্তর: <strong>600<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby></strong> (B - সঠিক)। <br>💡 700円 − 100円 = 600円।",
      "tr": {
        "lines": [
          {
            "jp": "この クーポンを <ruby>使<rp>(</rp><rt>つか</rt><rp>)</rp></ruby>うと、<ruby>日替<rp>(</rp><rt>ひが</rt><rp>)</rp></ruby>わりランチは 1つ いくらですか。",
            "rm": "Kono kuupon o tsukau to, higawari ranchi wa hitotsu ikura desu ka.",
            "bn": "কুপন ব্যবহার করলে একটা দৈনিক লাঞ্চের দাম কত?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "500<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>",
            "rm": "gohyaku en",
            "bn": "৫০০"
          },
          {
            "label": "B",
            "jp": "600<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>",
            "rm": "roppyaku en",
            "bn": "৬০০"
          },
          {
            "label": "C",
            "jp": "700<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>",
            "rm": "nanahyaku en",
            "bn": "৭০০"
          }
        ],
        "plines": [
          {
            "jp": "🍴 さくら<ruby>食堂<rp>(</rp><rt>しょくどう</rt><rp>)</rp></ruby> レストランクーポン",
            "rm": "Sakura shokudou — resutoran kuupon",
            "bn": "🍴 সাকুরা খাবার ঘর — রেস্টুরেন্ট কুপন"
          },
          {
            "jp": "100<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby><ruby>引<rp>(</rp><rt>び</rt><rp>)</rp></ruby>き",
            "rm": "Hyaku en biki",
            "bn": "১০০ ইয়েন ছাড়"
          },
          {
            "jp": "<ruby>対象<rp>(</rp><rt>たいしょう</rt><rp>)</rp></ruby><ruby>商品<rp>(</rp><rt>しょうひん</rt><rp>)</rp></ruby>：<ruby>日替<rp>(</rp><rt>ひが</rt><rp>)</rp></ruby>わりランチ（<ruby>通常<rp>(</rp><rt>つうじょう</rt><rp>)</rp></ruby><ruby>価格<rp>(</rp><rt>かかく</rt><rp>)</rp></ruby> 700<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>）",
            "rm": "Taishou shouhin: higawari ranchi (tsuujou kakaku 700 en)",
            "bn": "প্রযোজ্য: প্রতিদিনের লাঞ্চ (সাধারণ দাম ৭০০ ইয়েন)"
          },
          {
            "jp": "<ruby>有効<rp>(</rp><rt>ゆうこう</rt><rp>)</rp></ruby><ruby>期限<rp>(</rp><rt>きげん</rt><rp>)</rp></ruby>：2025<ruby>年<rp>(</rp><rt>ねん</rt><rp>)</rp></ruby>12<ruby>月<rp>(</rp><rt>がつ</rt><rp>)</rp></ruby>31<ruby>日<rp>(</rp><rt>にち</rt><rp>)</rp></ruby>まで",
            "rm": "Yuukou kigen: 2025 nen juunigatsu sanjuuichinichi made",
            "bn": "মেয়াদ: ২০২৫ সালের ৩১ ডিসেম্বর পর্যন্ত"
          },
          {
            "jp": "・1<ruby>枚<rp>(</rp><rt>まい</rt><rp>)</rp></ruby>で 1<ruby>名様<rp>(</rp><rt>めいさま</rt><rp>)</rp></ruby>まで ご<ruby>利用<rp>(</rp><rt>りよう</rt><rp>)</rp></ruby>できます。",
            "rm": "Ichimai de ichimei-sama made goriyou dekimasu.",
            "bn": "・একটা কুপনে একজন ব্যবহার করতে পারবেন।"
          },
          {
            "jp": "・ほかの サービスとの <ruby>併用<rp>(</rp><rt>へいよう</rt><rp>)</rp></ruby>は できません。",
            "rm": "Hoka no saabisu to no heiyou wa dekimasen.",
            "bn": "・অন্য কোনো অফারের সাথে একসাথে ব্যবহার করা যাবে না।"
          }
        ]
      }
    },
    {
      "id": "jft65_q49",
      "qNum": 49,
      "section": "general",
      "sectionName": "Reading Comprehension",
      "sectionNameBn": "Reading Comprehension",
      "typeBadge": "Reading Comprehension",
      "instruction": "<ruby>太郎<rp>(</rp><rt>たろう</rt><rp>)</rp></ruby>さんと <ruby>妹<rp>(</rp><rt>いもうと</rt><rp>)</rp></ruby>さんが <ruby>日替<rp>(</rp><rt>ひが</rt><rp>)</rp></ruby>わりランチを 1つずつ <ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べて、クーポンを 1<ruby>枚<rp>(</rp><rt>まい</rt><rp>)</rp></ruby>だけ <ruby>使<rp>(</rp><rt>つか</rt><rp>)</rp></ruby>いました。<ruby>全部<rp>(</rp><rt>ぜんぶ</rt><rp>)</rp></ruby>で いくら <ruby>払<rp>(</rp><rt>はら</rt><rp>)</rp></ruby>いますか。",
      "instructionBn": "তারো আর তার বোন একটা করে লাঞ্চ খেয়ে একটা কুপন ব্যবহার করলেন। মোট কত দেবেন?",
      "sentenceJp": "",
      "options": [
        "1,400<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>",
        "1,200<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>",
        "1,300<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>"
      ],
      "correctIndex": 2,
      "points": 7,
      "explanation": "সঠিক উত্তর: <strong>1,300<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby></strong> (C - সঠিক)। <br>💡 একজন ৬০০ (কুপন), অন্যজন ৭০০ — মোট ১,৩০০। কুপন ১ জনের জন্য একটা।",
      "tr": {
        "lines": [
          {
            "jp": "<ruby>太郎<rp>(</rp><rt>たろう</rt><rp>)</rp></ruby>さんと <ruby>妹<rp>(</rp><rt>いもうと</rt><rp>)</rp></ruby>さんが <ruby>日替<rp>(</rp><rt>ひが</rt><rp>)</rp></ruby>わりランチを 1つずつ <ruby>食<rp>(</rp><rt>た</rt><rp>)</rp></ruby>べて、クーポンを 1<ruby>枚<rp>(</rp><rt>まい</rt><rp>)</rp></ruby>だけ <ruby>使<rp>(</rp><rt>つか</rt><rp>)</rp></ruby>いました。<ruby>全部<rp>(</rp><rt>ぜんぶ</rt><rp>)</rp></ruby>で いくら <ruby>払<rp>(</rp><rt>はら</rt><rp>)</rp></ruby>いますか。",
            "rm": "Tarou-san to imouto-san ga higawari ranchi o hitotsu zutsu tabete, kuupon o ichimai dake tsukaimashita. Zenbu de ikura haraimasu ka.",
            "bn": "তারো আর তার বোন একটা করে লাঞ্চ খেয়ে একটা কুপন ব্যবহার করলেন। মোট কত দেবেন?"
          }
        ],
        "opts": [
          {
            "label": "A",
            "jp": "1,400<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>",
            "rm": "sen yonhyaku en",
            "bn": "১,৪০০"
          },
          {
            "label": "B",
            "jp": "1,200<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>",
            "rm": "sen nihyaku en",
            "bn": "১,২০০"
          },
          {
            "label": "C",
            "jp": "1,300<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>",
            "rm": "sen sanbyaku en",
            "bn": "১,৩০০"
          }
        ],
        "plines": [
          {
            "jp": "🍴 さくら<ruby>食堂<rp>(</rp><rt>しょくどう</rt><rp>)</rp></ruby> レストランクーポン",
            "rm": "Sakura shokudou — resutoran kuupon",
            "bn": "🍴 সাকুরা খাবার ঘর — রেস্টুরেন্ট কুপন"
          },
          {
            "jp": "100<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby><ruby>引<rp>(</rp><rt>び</rt><rp>)</rp></ruby>き",
            "rm": "Hyaku en biki",
            "bn": "১০০ ইয়েন ছাড়"
          },
          {
            "jp": "<ruby>対象<rp>(</rp><rt>たいしょう</rt><rp>)</rp></ruby><ruby>商品<rp>(</rp><rt>しょうひん</rt><rp>)</rp></ruby>：<ruby>日替<rp>(</rp><rt>ひが</rt><rp>)</rp></ruby>わりランチ（<ruby>通常<rp>(</rp><rt>つうじょう</rt><rp>)</rp></ruby><ruby>価格<rp>(</rp><rt>かかく</rt><rp>)</rp></ruby> 700<ruby>円<rp>(</rp><rt>えん</rt><rp>)</rp></ruby>）",
            "rm": "Taishou shouhin: higawari ranchi (tsuujou kakaku 700 en)",
            "bn": "প্রযোজ্য: প্রতিদিনের লাঞ্চ (সাধারণ দাম ৭০০ ইয়েন)"
          },
          {
            "jp": "<ruby>有効<rp>(</rp><rt>ゆうこう</rt><rp>)</rp></ruby><ruby>期限<rp>(</rp><rt>きげん</rt><rp>)</rp></ruby>：2025<ruby>年<rp>(</rp><rt>ねん</rt><rp>)</rp></ruby>12<ruby>月<rp>(</rp><rt>がつ</rt><rp>)</rp></ruby>31<ruby>日<rp>(</rp><rt>にち</rt><rp>)</rp></ruby>まで",
            "rm": "Yuukou kigen: 2025 nen juunigatsu sanjuuichinichi made",
            "bn": "মেয়াদ: ২০২৫ সালের ৩১ ডিসেম্বর পর্যন্ত"
          },
          {
            "jp": "・1<ruby>枚<rp>(</rp><rt>まい</rt><rp>)</rp></ruby>で 1<ruby>名様<rp>(</rp><rt>めいさま</rt><rp>)</rp></ruby>まで ご<ruby>利用<rp>(</rp><rt>りよう</rt><rp>)</rp></ruby>できます。",
            "rm": "Ichimai de ichimei-sama made goriyou dekimasu.",
            "bn": "・একটা কুপনে একজন ব্যবহার করতে পারবেন।"
          },
          {
            "jp": "・ほかの サービスとの <ruby>併用<rp>(</rp><rt>へいよう</rt><rp>)</rp></ruby>は できません。",
            "rm": "Hoka no saabisu to no heiyou wa dekimasen.",
            "bn": "・অন্য কোনো অফারের সাথে একসাথে ব্যবহার করা যাবে না।"
          }
        ]
      }
    }
  ]
};

const JFT_MOCK_TEST_SERIES = [
  {
    "id": "mock-1",
    "number": 1,
    "title": "JFT-Basic A2 Mock Test 1",
    "titleBn": "JFT-A2 অফিসিয়াল মক টেস্ট - ১",
    "subBn": "Irodori ভিত্তিক সিলেবাস • ৩৮টি প্রশ্ন • ৬০ মিনিট • ২৫০ নম্বর",
    "badge": "মক টেস্ট ১",
    "totalPoints": 250,
    "questionCount": 38,
    "durationMinutes": 60,
    "isReady": true,
    "description": "লিপি ও শব্দভাণ্ডার (৬৬), কথোপকথন ও অভিব্যক্তি (৬৬), লিসেনিং (৬০) এবং রিডিং (৫৮)।"
  },
  {
    "id": "mock-2",
    "number": 2,
    "title": "JFT-Basic A2 Mock Test 2",
    "titleBn": "JFT-A2 অফিসিয়াল মক টেস্ট - ২",
    "subBn": "Irodori ভিত্তিক স্পেশাল • ৩৮টি প্রশ্ন • ৬০ মিনিট • ২৫০ নম্বর",
    "badge": "মক টেস্ট ২",
    "totalPoints": 250,
    "questionCount": 38,
    "durationMinutes": 60,
    "isReady": true,
    "description": "লিপি ও শব্দভাণ্ডার (৬৬), কথোপকথন ও অভিব্যক্তি (৬৬), লিসেনিং (৬০) এবং রিডিং (৫৮)। সম্পূর্ণ ব্যাখ্যাসহ।"
  },
  {
    "id": "mock-6",
    "number": 6,
    "title": "JFT-Basic A2 Mock Test 6",
    "titleBn": "JFT-A2 অফিসিয়াল মক টেস্ট - ৬",
    "subBn": "Irodori ভিত্তিক স্পেশাল • ৪০টি প্রশ্ন • ৬০ মিনিট • ২৫০ নম্বর",
    "badge": "মক টেস্ট ৬",
    "totalPoints": 250,
    "questionCount": 40,
    "durationMinutes": 60,
    "isReady": true,
    "description": "লিপি ও শব্দভাণ্ডার (৬৬), কথোপকথন ও অভিব্যক্তি (৭২), লিসেনিং (৫৪) এবং রিডিং (৫৮)। সম্পূর্ণ ব্যাখ্যাসহ।"
  },
    {
    "id": "mock-65",
    "number": 65,
    "title": "JFT-Basic A2 Mock Test 65",
    "titleBn": "JFT-A2 অফিসিয়াল মক টেস্ট - ৬৫",
    "subBn": "Irodori ভিত্তিক স্পেশাল • ৪৯টি প্রশ্ন • ৬০ মিনিট • ২৫০ নম্বর",
    "badge": "মক টেস্ট ৬৫",
    "totalPoints": 250,
    "questionCount": 49,
    "durationMinutes": 60,
    "isReady": true,
    "description": "লিপি ও শব্দভাণ্ডার (৬০), কথোপকথন ও অভিব্যক্তি (৬০), লিসেনিং (৬০) এবং রিডিং (৭০)। অনলাইন লাইভ মকটেস্ট ৬৫ থেকে সংকলিত।"
  },
{
    "id": "mock-more",
    "number": "+",
    "title": "More Mock Tests",
    "titleBn": "+ নতুন মক টেস্ট",
    "subBn": "পরবর্তী অফিসিয়াল মক টেস্টগুলো দ্রুত যোগ হচ্ছে",
    "badge": "শীঘ্রই আসছে",
    "totalPoints": 250,
    "questionCount": "৩৮-৪০",
    "durationMinutes": 60,
    "isReady": false,
    "description": "পিডিএফ যোগ করার সাথে সাথে এখানে নতুন নতুন মক টেস্ট যুক্ত করা যাবে।"
  }
];

const JFT_MOCK_TESTS_MAP = {
  "mock-1": JFT_MOCK_TEST_1,
  "mock-2": JFT_MOCK_TEST_2,
  "mock-6": JFT_MOCK_TEST_6,
  "mock-65": JFT_MOCK_TEST_65
};

function getJftMockTest(testId) {
  if (!testId) return JFT_MOCK_TEST_2;
  const key = String(testId).toLowerCase();
  if (key === "1" || key === "mock-1" || key === "mock1") return JFT_MOCK_TEST_1;
  if (key === "2" || key === "mock-2" || key === "mock2") return JFT_MOCK_TEST_2;
  if (key === "6" || key === "mock-6" || key === "mock6") return JFT_MOCK_TEST_6;
  if (key === "65" || key === "mock-65" || key === "mock65") return JFT_MOCK_TEST_65;
  return JFT_MOCK_TESTS_MAP[key] || JFT_MOCK_TEST_2;
}

// Normalize mediaImg across all mock tests
[JFT_MOCK_TEST_1, JFT_MOCK_TEST_2, JFT_MOCK_TEST_6, JFT_MOCK_TEST_65].forEach(test => {
  if (test && test.questions) {
    test.questions.forEach(q => {
      if (!q.mediaImg) {
        if (q.media && q.media.image) q.mediaImg = q.media.image;
        else if (q.image) q.mediaImg = q.image;
      }
    });
  }
});

// Global Exports
window.JFT_MOCK_TEST_1 = JFT_MOCK_TEST_1;
window.JFT_MOCK_TEST_2 = JFT_MOCK_TEST_2;
window.JFT_MOCK_TEST_6 = JFT_MOCK_TEST_6;
window.JFT_MOCK_TEST_65 = JFT_MOCK_TEST_65;
window.JFT_MOCK_TEST_SERIES = JFT_MOCK_TEST_SERIES;
window.JFT_MOCK_TESTS_MAP = JFT_MOCK_TESTS_MAP;
window.getJftMockTest = getJftMockTest;

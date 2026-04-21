export type Difficulty = 'beginner' | 'intermediate' | 'advanced'
export type Category = 'daily' | 'movies' | 'business' | 'emotions' | 'reactions' | 'time' | 'opinions' | 'requests'

export interface Chunk {
  id: string
  phrase: string
  meaning_ja: string
  meaning_en: string
  pronunciation_tip: string
  example: string
  example_ja: string
  category: Category
  difficulty: Difficulty
  connected_speech: string // 連音・短縮の説明
  tags: string[]
}

export const CHUNKS: Chunk[] = [
  // ── DAILY ──
  {
    id: 'c001', phrase: "I was just about to...", meaning_ja: "ちょうど〜しようとしていたところ", meaning_en: "I was on the verge of doing something",
    pronunciation_tip: "jus-tabout-to (連音)", example: "I was just about to call you!", example_ja: "ちょうどあなたに電話しようとしてたんだ！",
    category: 'daily', difficulty: 'advanced', connected_speech: '"just about to" → "jus-tabout-uh"と繋がる', tags: ['timing', 'casual']
  },
  {
    id: 'c002', phrase: "You know what I mean?", meaning_ja: "わかる？言いたいこと伝わってる？", meaning_en: "Do you understand what I'm saying?",
    pronunciation_tip: "d'you-know-wa-I-mean (速く)", example: "It's just... complicated, you know what I mean?", example_ja: "なんか…複雑なんだよね、わかる？",
    category: 'daily', difficulty: 'advanced', connected_speech: '"you know" → "y\'know"、"what I" → "wha-dI"', tags: ['filler', 'confirmation']
  },
  {
    id: 'c003', phrase: "I had no idea", meaning_ja: "全然知らなかった / まったく気づかなかった", meaning_en: "I didn't know at all",
    pronunciation_tip: "I-had-no-idea (noとideaが繋がる)", example: "I had no idea you were coming!", example_ja: "あなたが来るなんて全然知らなかった！",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"no idea" → "no-waidea"のように繋がる', tags: ['surprise', 'common']
  },
  {
    id: 'c004', phrase: "That makes sense", meaning_ja: "なるほど、そういうことか", meaning_en: "That is logical / understandable",
    pronunciation_tip: "tha-makes-sense (thatのtが弱い)", example: "Oh, that makes sense now.", example_ja: "あ、それで納得した。",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"that makes" → "tha-makes"', tags: ['understanding', 'response']
  },
  {
    id: 'c005', phrase: "It's not a big deal", meaning_ja: "大したことじゃない / 気にしないで", meaning_en: "It's not important or serious",
    pronunciation_tip: "its-not-a-big-deal (notとaが繋がる)", example: "Don't worry, it's not a big deal.", example_ja: "心配しないで、大したことじゃないよ。",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"not a" → "no-da"のように聞こえる', tags: ['reassurance', 'casual']
  },
  {
    id: 'c006', phrase: "What are you up to?", meaning_ja: "最近どう？今何してるの？", meaning_en: "What are you doing? / How are things?",
    pronunciation_tip: "wha-are-you-up-to (whatのtが弱い)", example: "Hey! What are you up to tonight?", example_ja: "ねえ！今夜何してるの？",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"what are you" → "wha-da-ya"のように速くなる', tags: ['greeting', 'casual']
  },
  {
    id: 'c007', phrase: "I'm gonna...", meaning_ja: "〜するつもり", meaning_en: "I am going to...",
    pronunciation_tip: "gonna = going to の短縮", example: "I'm gonna grab some coffee.", example_ja: "コーヒー取ってくるね。",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"going to" → "gonna"', tags: ['contraction', 'future']
  },
  {
    id: 'c008', phrase: "I wanna...", meaning_ja: "〜したい", meaning_en: "I want to...",
    pronunciation_tip: "wanna = want to の短縮", example: "I wanna see that movie.", example_ja: "あの映画見たいな。",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"want to" → "wanna"', tags: ['contraction', 'desire']
  },
  {
    id: 'c009', phrase: "I gotta...", meaning_ja: "〜しなきゃ", meaning_en: "I have got to... / I must...",
    pronunciation_tip: "gotta = have got to の短縮", example: "I gotta go, sorry!", example_ja: "行かなきゃ、ごめん！",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"have got to" → "gotta"', tags: ['contraction', 'obligation']
  },
  {
    id: 'c010', phrase: "Hang on a second", meaning_ja: "ちょっと待って", meaning_en: "Wait a moment",
    pronunciation_tip: "hang-on-a-sec-ond (onとaが繋がる)", example: "Hang on a second, I'll be right back.", example_ja: "ちょっと待って、すぐ戻るから。",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"hang on a" → "hang-ona"', tags: ['pause', 'request']
  },
  {
    id: 'c011', phrase: "You're telling me", meaning_ja: "まったくその通り！", meaning_en: "I completely agree with you",
    pronunciation_tip: "you're-telling-me (速く言う)", example: "A: This traffic is terrible. B: You're telling me!", example_ja: "A: この渋滞ひどいね。B: まったくだよ！",
    category: 'daily', difficulty: 'advanced', connected_speech: '"you\'re" → "yer"のように弱くなる', tags: ['agreement', 'casual']
  },
  {
    id: 'c012', phrase: "What's going on?", meaning_ja: "どうしたの？何があったの？", meaning_en: "What is happening?",
    pronunciation_tip: "what's-going-on (goingがgoin'になる)", example: "Hey, what's going on? You look upset.", example_ja: "ねえ、どうしたの？落ち込んでる顔してるよ。",
    category: 'daily', difficulty: 'beginner', connected_speech: '"going on" → "goin\' on"', tags: ['question', 'concern']
  },
  {
    id: 'c013', phrase: "Never mind", meaning_ja: "気にしないで / いいよ、やっぱり", meaning_en: "Forget it / It doesn't matter",
    pronunciation_tip: "nev-er-mind (everが弱い)", example: "Never mind, I'll do it myself.", example_ja: "気にしないで、自分でやるから。",
    category: 'daily', difficulty: 'beginner', connected_speech: '"never" → "nev-uh"', tags: ['dismissal', 'casual']
  },
  {
    id: 'c014', phrase: "That's what I'm talking about!", meaning_ja: "そうそう！それだよ！", meaning_en: "That's exactly what I wanted / expected",
    pronunciation_tip: "tha's-wha-I'm-talking-about (速い)", example: "A: Here's your pizza. B: That's what I'm talking about!", example_ja: "A: ピザです。B: そうそう、これだよ！",
    category: 'daily', difficulty: 'advanced', connected_speech: '"what I\'m" → "wha-dim"のように速くなる', tags: ['excitement', 'casual']
  },
  {
    id: 'c015', phrase: "I can't believe it", meaning_ja: "信じられない！", meaning_en: "I am shocked / amazed",
    pronunciation_tip: "I-can't-b'lieve-it (believeのeが弱い)", example: "I can't believe you did that!", example_ja: "そんなことしたなんて信じられない！",
    category: 'daily', difficulty: 'beginner', connected_speech: '"can\'t" は英語で"kant"と発音', tags: ['surprise', 'emotion']
  },

  // ── MOVIES / CASUAL ──
  {
    id: 'c016', phrase: "Come on!", meaning_ja: "早くして！/ 嘘でしょ！/ お願い！", meaning_en: "Hurry! / You're kidding! / Please!",
    pronunciation_tip: "c'mon (非常に速く)", example: "Come on, we're gonna be late!", example_ja: "早くして、遅刻するよ！",
    category: 'movies', difficulty: 'beginner', connected_speech: '"come on" → "c\'mon"', tags: ['exclamation', 'urge']
  },
  {
    id: 'c017', phrase: "Give me a break", meaning_ja: "勘弁してよ / バカなこと言わないで", meaning_en: "Stop it / That's ridiculous",
    pronunciation_tip: "give-me-a-break (meとaが繋がる)", example: "Give me a break, that can't be true.", example_ja: "勘弁してよ、そんなこと嘘でしょ。",
    category: 'movies', difficulty: 'intermediate', connected_speech: '"give me a" → "gimme-a"', tags: ['frustration', 'disbelief']
  },
  {
    id: 'c018', phrase: "I don't buy it", meaning_ja: "信じない / 納得できない", meaning_en: "I don't believe that",
    pronunciation_tip: "I-don't-buy-it (don'tのtが弱い)", example: "He says he was home all night. I don't buy it.", example_ja: "一晩中家にいたって言うけど、信じない。",
    category: 'movies', difficulty: 'advanced', connected_speech: '"don\'t" → "don\'"のようにtが消える', tags: ['disbelief', 'casual']
  },
  {
    id: 'c019', phrase: "What were you thinking?", meaning_ja: "何考えてたの？(呆れた時)", meaning_en: "Why did you do that? (expressing frustration)",
    pronunciation_tip: "what-were-ya-thinking (wereが弱い)", example: "What were you thinking, going out in this storm?", example_ja: "この嵐の中外出するなんて、何考えてたの？",
    category: 'movies', difficulty: 'advanced', connected_speech: '"were you" → "were-ya"', tags: ['frustration', 'question']
  },
  {
    id: 'c020', phrase: "I'm done with this", meaning_ja: "もう終わり / うんざりした", meaning_en: "I'm finished / I've had enough",
    pronunciation_tip: "I'm-done-with-this (withのthが弱い)", example: "I'm done with this argument.", example_ja: "この口論はもう終わりにする。",
    category: 'movies', difficulty: 'intermediate', connected_speech: '"done with" → "done-with"のthが曖昧に', tags: ['frustration', 'finality']
  },
  {
    id: 'c021', phrase: "That's messed up", meaning_ja: "それはひどい / おかしい", meaning_en: "That's wrong / unfair / disturbing",
    pronunciation_tip: "that's-messed-up (速く)", example: "He left without saying goodbye? That's messed up.", example_ja: "さよならも言わずに行ったの？それはひどい。",
    category: 'movies', difficulty: 'advanced', connected_speech: '"messed up" → "messed-up"がひとかたまりに', tags: ['judgment', 'casual']
  },
  {
    id: 'c022', phrase: "I'm with you on that", meaning_ja: "それについては同意する", meaning_en: "I agree with you about that",
    pronunciation_tip: "I'm-with-you-on-that (速く)", example: "I'm with you on that — we need to act now.", example_ja: "それについては同感 — 今すぐ行動しなきゃ。",
    category: 'movies', difficulty: 'advanced', connected_speech: '"with you on" → "with-you-on"が繋がる', tags: ['agreement', 'discussion']
  },
  {
    id: 'c023', phrase: "Let me get this straight", meaning_ja: "ちょっと整理させて / 確認させて", meaning_en: "Let me clarify / understand this correctly",
    pronunciation_tip: "let-me-get-this-straight (let meがlemme)", example: "Let me get this straight — you want me to lie?", example_ja: "ちょっと整理させて — 嘘をついてほしいってこと？",
    category: 'movies', difficulty: 'advanced', connected_speech: '"let me" → "lemme"', tags: ['clarification', 'dramatic']
  },
  {
    id: 'c024', phrase: "You had me worried", meaning_ja: "心配させたじゃないか", meaning_en: "I was worried about you",
    pronunciation_tip: "you-had-me-worried (hadとmeが繋がる)", example: "Don't do that again, you had me worried!", example_ja: "もうしないで、心配させたじゃないか！",
    category: 'movies', difficulty: 'advanced', connected_speech: '"had me" → "had-me"が自然に繋がる', tags: ['emotion', 'concern']
  },
  {
    id: 'c025', phrase: "I couldn't care less", meaning_ja: "全然どうでもいい", meaning_en: "I don't care at all",
    pronunciation_tip: "I-couldn't-care-less (couldntが速い)", example: "I couldn't care less what they think.", example_ja: "彼らが何を思おうと全然どうでもいい。",
    category: 'movies', difficulty: 'advanced', connected_speech: '"couldn\'t" → "cuden\'"のようにtが弱い', tags: ['indifference', 'strong']
  },

  // ── REACTIONS ──
  {
    id: 'c026', phrase: "No way!", meaning_ja: "まさか！/ 嘘！/ 絶対嫌！", meaning_en: "That's impossible! / I refuse!",
    pronunciation_tip: "NO-way (NOを強く)", example: "No way, that's incredible!", example_ja: "まさか、すごすぎる！",
    category: 'reactions', difficulty: 'beginner', connected_speech: '"No way" はNOを強調', tags: ['exclamation', 'disbelief']
  },
  {
    id: 'c027', phrase: "Are you kidding me?", meaning_ja: "冗談でしょ？/ 本気で言ってるの？", meaning_en: "Are you serious? (often disbelief or frustration)",
    pronunciation_tip: "are-ya-kidding-me (areが弱い)", example: "Are you kidding me? You forgot again?!", example_ja: "冗談でしょ？また忘れたの？！",
    category: 'reactions', difficulty: 'intermediate', connected_speech: '"are you" → "are-ya"', tags: ['disbelief', 'frustration']
  },
  {
    id: 'c028', phrase: "Oh, come on!", meaning_ja: "えー！/ 嘘でしょ！/ そんなことないって", meaning_en: "Really? / That's not right!",
    pronunciation_tip: "oh-c'mon (comeとonが合体)", example: "Oh, come on! That's not fair!", example_ja: "えー！それは不公平だよ！",
    category: 'reactions', difficulty: 'beginner', connected_speech: '"come on" → "c\'mon"', tags: ['protest', 'casual']
  },
  {
    id: 'c029', phrase: "Seriously though", meaning_ja: "でも本当に / 冗談抜きで", meaning_en: "But actually / Joking aside",
    pronunciation_tip: "seriously-though (thoughのthが弱い)", example: "Seriously though, are you okay?", example_ja: "でも本当に、大丈夫？",
    category: 'reactions', difficulty: 'intermediate', connected_speech: '"though" → "tho"のように短くなる', tags: ['emphasis', 'sincere']
  },
  {
    id: 'c030', phrase: "Fair enough", meaning_ja: "まあそうだね / 納得した", meaning_en: "That's reasonable / I accept that",
    pronunciation_tip: "fair-enough (fairのrが弱い)", example: "A: I need more time. B: Fair enough.", example_ja: "A: もっと時間が必要。B: まあそうだね。",
    category: 'reactions', difficulty: 'intermediate', connected_speech: '"fair enough" がひとかたまりに速くなる', tags: ['acceptance', 'casual']
  },

  // ── OPINIONS ──
  {
    id: 'c031', phrase: "If you ask me", meaning_ja: "私に言わせれば / 個人的には", meaning_en: "In my opinion",
    pronunciation_tip: "if-ya-ask-me (youがyaに)", example: "If you ask me, we should leave now.", example_ja: "私に言わせれば、今すぐ出発すべき。",
    category: 'opinions', difficulty: 'intermediate', connected_speech: '"you" → "ya"のように弱くなる', tags: ['opinion', 'discussion']
  },
  {
    id: 'c032', phrase: "To be honest", meaning_ja: "正直に言うと", meaning_en: "Honestly speaking",
    pronunciation_tip: "to-be-honest (toとbeが弱い)", example: "To be honest, I don't like it.", example_ja: "正直に言うと、好きじゃない。",
    category: 'opinions', difficulty: 'beginner', connected_speech: '"to be" → "tuh-be"のように弱くなる', tags: ['honesty', 'filler']
  },
  {
    id: 'c033', phrase: "The thing is...", meaning_ja: "実はね… / 問題はね…", meaning_en: "The fact is / The problem is...",
    pronunciation_tip: "the-thing-is (速く前置きとして)", example: "The thing is, I already told him.", example_ja: "実はね、もう彼に言っちゃったんだ。",
    category: 'opinions', difficulty: 'intermediate', connected_speech: '"the thing is" がひとつの前置きとして速くなる', tags: ['introduction', 'explanation']
  },
  {
    id: 'c034', phrase: "As far as I'm concerned", meaning_ja: "私に関する限り / 私の見解では", meaning_en: "From my perspective",
    pronunciation_tip: "as-far-as-I'm-concerned (速い)", example: "As far as I'm concerned, the matter is closed.", example_ja: "私の見解では、この件は終わりです。",
    category: 'opinions', difficulty: 'advanced', connected_speech: '"as far as" → "as-far-as"が流れる', tags: ['opinion', 'formal']
  },
  {
    id: 'c035', phrase: "It depends on...", meaning_ja: "〜によりますね", meaning_en: "It varies based on...",
    pronunciation_tip: "it-depends-on (depends onが繋がる)", example: "It depends on how much time we have.", example_ja: "どれくらい時間があるかによりますね。",
    category: 'opinions', difficulty: 'intermediate', connected_speech: '"depends on" → "depends-on"', tags: ['conditional', 'discussion']
  },

  // ── TIME ──
  {
    id: 'c036', phrase: "All of a sudden", meaning_ja: "突然 / いきなり", meaning_en: "Suddenly / without warning",
    pronunciation_tip: "all-of-a-sudden (ofとaが繋がる)", example: "All of a sudden, it started raining.", example_ja: "突然雨が降り出した。",
    category: 'time', difficulty: 'intermediate', connected_speech: '"all of a" → "all-ova"のように繋がる', tags: ['time', 'narrative']
  },
  {
    id: 'c037', phrase: "At some point", meaning_ja: "どこかのタイミングで / いつかは", meaning_en: "At some time in the future or past",
    pronunciation_tip: "at-some-point (atが弱い)", example: "At some point, we need to talk.", example_ja: "どこかのタイミングで、話し合わなきゃね。",
    category: 'time', difficulty: 'intermediate', connected_speech: '"at some" → "at-sum"のように弱くなる', tags: ['time', 'vague']
  },
  {
    id: 'c038', phrase: "In the long run", meaning_ja: "長い目で見ると / 最終的には", meaning_en: "Over a long period of time",
    pronunciation_tip: "in-the-long-run (theが弱い)", example: "It's hard now, but in the long run it'll be worth it.", example_ja: "今は大変だけど、長い目で見ると価値があるよ。",
    category: 'time', difficulty: 'advanced', connected_speech: '"in the" → "in-the"のtheが"duh"に', tags: ['time', 'perspective']
  },
  {
    id: 'c039', phrase: "Right away", meaning_ja: "すぐに / 今すぐ", meaning_en: "Immediately",
    pronunciation_tip: "right-away (tとaが繋がる)", example: "I'll take care of it right away.", example_ja: "すぐに対処します。",
    category: 'time', difficulty: 'beginner', connected_speech: '"right away" → "right-away"が繋がる', tags: ['time', 'urgency']
  },
  {
    id: 'c040', phrase: "From now on", meaning_ja: "これからは / 今後は", meaning_en: "Starting from this moment",
    pronunciation_tip: "from-now-on (nowとonが繋がる)", example: "From now on, I'm going to the gym every day.", example_ja: "これからは毎日ジムに行く。",
    category: 'time', difficulty: 'beginner', connected_speech: '"now on" → "now-on"', tags: ['time', 'resolution']
  },

  // ── REQUESTS ──
  {
    id: 'c041', phrase: "Could you do me a favor?", meaning_ja: "お願いがあるんだけど", meaning_en: "Can you help me with something?",
    pronunciation_tip: "could-ya-do-me-a-favor (youがya)", example: "Could you do me a favor and watch my bag?", example_ja: "お願いがあるんだけど、バッグ見ててくれる？",
    category: 'requests', difficulty: 'intermediate', connected_speech: '"could you" → "could-ja"のように速くなる', tags: ['request', 'polite']
  },
  {
    id: 'c042', phrase: "Would you mind...?", meaning_ja: "〜してもらえますか？（丁寧）", meaning_en: "Would it bother you if...? / Please...",
    pronunciation_tip: "would-ya-mind (youがya)", example: "Would you mind turning that down?", example_ja: "音量を下げてもらえますか？",
    category: 'requests', difficulty: 'intermediate', connected_speech: '"would you" → "would-ja"', tags: ['request', 'polite']
  },
  {
    id: 'c043', phrase: "Feel free to...", meaning_ja: "遠慮なく〜してください", meaning_en: "You are welcome to...",
    pronunciation_tip: "feel-free-to (toが弱い)", example: "Feel free to ask if you have questions.", example_ja: "質問があれば遠慮なく聞いてください。",
    category: 'requests', difficulty: 'beginner', connected_speech: '"free to" → "free-ta"のようにtoが弱い', tags: ['permission', 'polite']
  },
  {
    id: 'c044', phrase: "Let me know", meaning_ja: "教えてね / 知らせてください", meaning_en: "Please inform me",
    pronunciation_tip: "let-me-know (letとmeが繋がる)", example: "Let me know if you need anything.", example_ja: "何か必要なことがあれば知らせてね。",
    category: 'requests', difficulty: 'beginner', connected_speech: '"let me" → "lemme"', tags: ['request', 'casual']
  },
  {
    id: 'c045', phrase: "Go ahead", meaning_ja: "どうぞ / 先に進めて", meaning_en: "Please proceed / You may do it",
    pronunciation_tip: "go-ahead (goとaheadが繋がる)", example: "Go ahead, I'm listening.", example_ja: "どうぞ、聞いてるから。",
    category: 'requests', difficulty: 'beginner', connected_speech: '"go ahead" → "go-ahead"が繋がる', tags: ['permission', 'encouragement']
  },

  // ── EMOTIONS ──
  {
    id: 'c046', phrase: "I'm freaking out", meaning_ja: "パニックになってる / 超興奮してる", meaning_en: "I'm panicking or very excited",
    pronunciation_tip: "I'm-freakin-out (gが消える)", example: "I'm freaking out — the interview is tomorrow!", example_ja: "パニックになってる — 明日面接なんだ！",
    category: 'emotions', difficulty: 'advanced', connected_speech: '"freaking" → "freakin\'"のようにgが落ちる', tags: ['emotion', 'informal']
  },
  {
    id: 'c047', phrase: "I'm so over it", meaning_ja: "もう完全に吹っ切れた / うんざり", meaning_en: "I'm done with it / I no longer care",
    pronunciation_tip: "I'm-so-over-it (overのrが弱い)", example: "I'm so over this drama.", example_ja: "このドラマにはもう完全にうんざり。",
    category: 'emotions', difficulty: 'advanced', connected_speech: '"over it" → "over-it"が速くなる', tags: ['emotion', 'casual', 'movies']
  },
  {
    id: 'c048', phrase: "It's getting on my nerves", meaning_ja: "イライラしてきた", meaning_en: "It's irritating me",
    pronunciation_tip: "its-getting-on-my-nerves (速い)", example: "That noise is getting on my nerves.", example_ja: "あの音にイライラしてきた。",
    category: 'emotions', difficulty: 'advanced', connected_speech: '"getting on" → "getting-on"が繋がる', tags: ['irritation', 'emotion']
  },
  {
    id: 'c049', phrase: "I can't get enough of it", meaning_ja: "ハマってる / 止められない", meaning_en: "I love it so much / I want more",
    pronunciation_tip: "I-can't-get-enough-of-it (速い)", example: "This show is amazing, I can't get enough of it!", example_ja: "このドラマすごい、ハマってる！",
    category: 'emotions', difficulty: 'advanced', connected_speech: '"enough of" → "enough-of"が繋がる', tags: ['enthusiasm', 'movies']
  },
  {
    id: 'c050', phrase: "I'm not in the mood", meaning_ja: "気分じゃない / やる気が出ない", meaning_en: "I don't feel like it right now",
    pronunciation_tip: "I'm-not-in-the-mood (not inが繋がる)", example: "Sorry, I'm not in the mood to talk.", example_ja: "ごめん、話す気分じゃないんだ。",
    category: 'emotions', difficulty: 'intermediate', connected_speech: '"not in the" → "no-tin-the"のように繋がる', tags: ['mood', 'emotion']
  },

  // ── MORE DAILY / MOVIES ──
  {
    id: 'c051', phrase: "It's about time!", meaning_ja: "やっと！/ 遅いくらい！", meaning_en: "It's finally happening (often impatiently)",
    pronunciation_tip: "its-about-time (aboutのtが弱い)", example: "It's about time you got here!", example_ja: "やっと来たね！",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"about time" → "about-time"が速い', tags: ['impatience', 'timing']
  },
  {
    id: 'c052', phrase: "I'll take your word for it", meaning_ja: "あなたの言葉を信じます", meaning_en: "I'll believe what you say",
    pronunciation_tip: "I'll-take-yer-word-for-it", example: "I haven't seen it, but I'll take your word for it.", example_ja: "見てないけど、あなたの言葉を信じる。",
    category: 'daily', difficulty: 'advanced', connected_speech: '"your" → "yer"のように弱くなる', tags: ['trust', 'casual']
  },
  {
    id: 'c053', phrase: "That's beside the point", meaning_ja: "それは本題と関係ない", meaning_en: "That's not relevant to the main issue",
    pronunciation_tip: "that's-beside-the-point (速い)", example: "Yes, but that's beside the point.", example_ja: "そうだけど、それは本題と関係ない。",
    category: 'opinions', difficulty: 'advanced', connected_speech: '"beside the" → "beside-the"のtheが弱い', tags: ['argument', 'discussion']
  },
  {
    id: 'c054', phrase: "I see where you're coming from", meaning_ja: "言いたいことはわかる", meaning_en: "I understand your perspective",
    pronunciation_tip: "I-see-where-yer-coming-from", example: "I see where you're coming from, but I disagree.", example_ja: "言いたいことはわかるけど、同意できない。",
    category: 'opinions', difficulty: 'advanced', connected_speech: '"where you\'re" → "where-yer"', tags: ['empathy', 'discussion']
  },
  {
    id: 'c055', phrase: "Catch you later", meaning_ja: "またね！/ じゃあまた", meaning_en: "Goodbye for now",
    pronunciation_tip: "catch-ya-later (youがya)", example: "Alright, catch you later!", example_ja: "よし、またね！",
    category: 'daily', difficulty: 'beginner', connected_speech: '"catch you" → "catch-ya"', tags: ['goodbye', 'casual']
  },
  {
    id: 'c056', phrase: "You're pulling my leg", meaning_ja: "からかってるの？/ 冗談でしょ", meaning_en: "You're joking / teasing me",
    pronunciation_tip: "you're-pulling-my-leg (速い)", example: "No way — you're pulling my leg, right?", example_ja: "まさか — からかってるんでしょ？",
    category: 'movies', difficulty: 'advanced', connected_speech: '"you\'re" → "yer"のように弱くなる', tags: ['humor', 'idiom']
  },
  {
    id: 'c057', phrase: "Get out of here!", meaning_ja: "まじで！？/ 嘘でしょ！", meaning_en: "No way! / That's unbelievable! (not always literal)",
    pronunciation_tip: "get-outta-here (out ofがoutta)", example: "You won the lottery?! Get out of here!", example_ja: "宝くじ当たったの？！まじで！？",
    category: 'reactions', difficulty: 'advanced', connected_speech: '"out of" → "outta"', tags: ['disbelief', 'casual']
  },
  {
    id: 'c058', phrase: "What's the catch?", meaning_ja: "落とし穴は何？/ 裏があるんじゃないの？", meaning_en: "What's the hidden problem or condition?",
    pronunciation_tip: "what's-the-catch (速い)", example: "It sounds too good. What's the catch?", example_ja: "よすぎる話だね。落とし穴は何？",
    category: 'movies', difficulty: 'advanced', connected_speech: '"what\'s the" → "what\'s-the"が速い', tags: ['suspicion', 'idiom']
  },
  {
    id: 'c059', phrase: "I'm all ears", meaning_ja: "ちゃんと聞いてるよ / 話して", meaning_en: "I'm listening attentively",
    pronunciation_tip: "I'm-all-ears (allとearsが繋がる)", example: "Tell me everything — I'm all ears.", example_ja: "全部話して — ちゃんと聞いてるから。",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"all ears" → "all-ears"が繋がる', tags: ['listening', 'idiom']
  },
  {
    id: 'c060', phrase: "It's on me", meaning_ja: "私が奢るよ / 私の責任", meaning_en: "I'll pay / It's my fault",
    pronunciation_tip: "it's-on-me (onとmeが繋がる)", example: "Put your wallet away, it's on me.", example_ja: "財布しまって、私が奢るよ。",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"on me" → "on-me"が繋がる', tags: ['generosity', 'casual']
  },
  {
    id: 'c061', phrase: "I'll be right back", meaning_ja: "すぐ戻るね", meaning_en: "I will return very soon",
    pronunciation_tip: "I'll-be-right-back (right backが繋がる)", example: "Hold on, I'll be right back.", example_ja: "ちょっと待って、すぐ戻るね。",
    category: 'daily', difficulty: 'beginner', connected_speech: '"right back" → "right-back"', tags: ['departure', 'casual']
  },
  {
    id: 'c062', phrase: "I wasn't born yesterday", meaning_ja: "そんなに甘くないよ / バカじゃない", meaning_en: "I'm not naive / I'm experienced",
    pronunciation_tip: "I-wasn't-born-yesterday (速い)", example: "Don't try to fool me, I wasn't born yesterday.", example_ja: "騙そうとしないで、そんなに甘くないよ。",
    category: 'movies', difficulty: 'advanced', connected_speech: '"wasn\'t born" → "wasn\'t-born"が繋がる', tags: ['idiom', 'street smart']
  },
  {
    id: 'c063', phrase: "Keep me posted", meaning_ja: "随時教えてね / 知らせておいて", meaning_en: "Update me regularly",
    pronunciation_tip: "keep-me-posted (meとpostedが繋がる)", example: "I want to know what happens — keep me posted.", example_ja: "どうなったか知りたいから、随時教えてね。",
    category: 'requests', difficulty: 'intermediate', connected_speech: '"me posted" → "me-posted"が繋がる', tags: ['information', 'request']
  },
  {
    id: 'c064', phrase: "It blew my mind", meaning_ja: "衝撃を受けた / すごく驚いた", meaning_en: "It amazed / shocked me completely",
    pronunciation_tip: "it-blew-my-mind (blew myが繋がる)", example: "That plot twist completely blew my mind.", example_ja: "あのどんでん返しには完全に衝撃を受けた。",
    category: 'movies', difficulty: 'advanced', connected_speech: '"blew my" → "blew-my"が速い', tags: ['surprise', 'idiom', 'movies']
  },
  {
    id: 'c065', phrase: "What do you make of it?", meaning_ja: "これをどう思う？/ どう解釈する？", meaning_en: "What's your interpretation / opinion?",
    pronunciation_tip: "what-d'ya-make-of-it (do youがd'ya)", example: "I got this weird message. What do you make of it?", example_ja: "変なメッセージが来た。これどう思う？",
    category: 'opinions', difficulty: 'advanced', connected_speech: '"do you" → "d\'ya"のように速くなる', tags: ['opinion', 'question']
  },
  {
    id: 'c066', phrase: "I'm on it", meaning_ja: "やってます / 任せて", meaning_en: "I'm handling it / I'm taking care of it",
    pronunciation_tip: "I'm-on-it (onとitが繋がる)", example: "Don't worry, I'm on it.", example_ja: "心配しないで、やってるから。",
    category: 'requests', difficulty: 'beginner', connected_speech: '"on it" → "on-it"が繋がる', tags: ['responsibility', 'casual']
  },
  {
    id: 'c067', phrase: "That rings a bell", meaning_ja: "なんか聞いたことある / ピンとくる", meaning_en: "That sounds familiar",
    pronunciation_tip: "that-rings-a-bell (ringsとaが繋がる)", example: "John Smith? Yeah, that rings a bell.", example_ja: "ジョン・スミス？ああ、なんか聞いたことある。",
    category: 'daily', difficulty: 'advanced', connected_speech: '"rings a" → "rings-a"が繋がる', tags: ['memory', 'idiom']
  },
  {
    id: 'c068', phrase: "Out of the blue", meaning_ja: "突然 / 青天の霹靂", meaning_en: "Without warning / unexpectedly",
    pronunciation_tip: "out-of-the-blue (out ofがoutta)", example: "Out of the blue, she called me.", example_ja: "突然、彼女から電話が来た。",
    category: 'time', difficulty: 'advanced', connected_speech: '"out of the" → "outta-the"', tags: ['surprise', 'idiom', 'time']
  },
  {
    id: 'c069', phrase: "Hit me up", meaning_ja: "連絡してね", meaning_en: "Contact me / message me",
    pronunciation_tip: "hit-me-up (meとupが繋がる)", example: "If you're free this weekend, hit me up.", example_ja: "週末暇だったら連絡してね。",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"me up" → "me-up"が速い', tags: ['contact', 'casual', 'slang']
  },
  {
    id: 'c070', phrase: "That's the thing", meaning_ja: "そこがポイントで / それが問題で", meaning_en: "That's exactly the issue / point",
    pronunciation_tip: "that's-the-thing (速い)", example: "That's the thing — I'm not sure I can trust him.", example_ja: "そこが問題で — 彼を信頼できるかわからない。",
    category: 'opinions', difficulty: 'intermediate', connected_speech: '"that\'s the" → "that\'s-the"が速い', tags: ['emphasis', 'explanation']
  },
  // さらに追加
  {
    id: 'c071', phrase: "I'm just saying", meaning_ja: "ただそう思っただけ / 言いたかっただけ", meaning_en: "I'm expressing my opinion (often softening)",
    pronunciation_tip: "I'm-jus-saying (justのtが弱い)", example: "It could've been better, I'm just saying.", example_ja: "もっとよかったかもって、ただそう思っただけ。",
    category: 'opinions', difficulty: 'intermediate', connected_speech: '"just saying" → "jus-saying"', tags: ['softening', 'casual']
  },
  {
    id: 'c072', phrase: "You'd better...", meaning_ja: "〜した方がいい（警告）", meaning_en: "You should (stronger warning)",
    pronunciation_tip: "you'd-better (d'betterとなる)", example: "You'd better hurry up.", example_ja: "急いだ方がいいよ。",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"you\'d better" → "ya\'d-better"', tags: ['warning', 'advice']
  },
  {
    id: 'c073', phrase: "That's a shame", meaning_ja: "それは残念 / もったいない", meaning_en: "That's unfortunate",
    pronunciation_tip: "that's-a-shame (aとshameが繋がる)", example: "He couldn't make it? That's a shame.", example_ja: "来られなかったの？それは残念。",
    category: 'reactions', difficulty: 'beginner', connected_speech: '"a shame" → "a-shame"が繋がる', tags: ['sympathy', 'reaction']
  },
  {
    id: 'c074', phrase: "I'm torn", meaning_ja: "迷ってる / 板挟み", meaning_en: "I can't decide / I'm conflicted",
    pronunciation_tip: "I'm-torn (短く)", example: "I'm torn between the two options.", example_ja: "二つの選択肢で迷ってる。",
    category: 'emotions', difficulty: 'intermediate', connected_speech: '"I\'m torn" はシンプルだが感情込める', tags: ['indecision', 'emotion']
  },
  {
    id: 'c075', phrase: "Bear with me", meaning_ja: "ちょっと辛抱してね / もう少し待って", meaning_en: "Please be patient with me",
    pronunciation_tip: "bear-with-me (withのhが消える)", example: "Bear with me, I'm almost done.", example_ja: "もう少し待ってね、ほぼ終わるから。",
    category: 'requests', difficulty: 'intermediate', connected_speech: '"with me" → "with-me"のwithが速い', tags: ['patience', 'request']
  },
  {
    id: 'c076', phrase: "It's a long story", meaning_ja: "長い話なんだよ / 説明が大変", meaning_en: "It would take too long to explain",
    pronunciation_tip: "it's-a-long-story (速い)", example: "How did we meet? It's a long story.", example_ja: "どこで出会ったの？長い話なんだよ。",
    category: 'daily', difficulty: 'beginner', connected_speech: '"a long" → "a-long"が繋がる', tags: ['avoidance', 'story']
  },
  {
    id: 'c077', phrase: "You can say that again", meaning_ja: "まったくそのとおり！", meaning_en: "I completely agree",
    pronunciation_tip: "you-can-say-that-again (速い)", example: "A: It's so hot today. B: You can say that again!", example_ja: "A: 今日暑いね。B: まったくそのとおり！",
    category: 'reactions', difficulty: 'intermediate', connected_speech: '"can say" → "can-say"が速い', tags: ['agreement', 'idiom']
  },
  {
    id: 'c078', phrase: "I could use...", meaning_ja: "〜があると助かる / 〜が欲しい", meaning_en: "I would benefit from / I want",
    pronunciation_tip: "I-could-use (couldが弱い)", example: "I could use a coffee right now.", example_ja: "今コーヒーがあると助かるな。",
    category: 'requests', difficulty: 'intermediate', connected_speech: '"could use" → "cud-use"のように弱い', tags: ['desire', 'casual']
  },
  {
    id: 'c079', phrase: "It's up to you", meaning_ja: "あなた次第 / 任せるよ", meaning_en: "You decide / It's your choice",
    pronunciation_tip: "it's-up-to-you (up toが速い)", example: "We can go or stay — it's up to you.", example_ja: "行くも残るもあなた次第。",
    category: 'opinions', difficulty: 'beginner', connected_speech: '"up to you" → "up-ta-you"のtoが弱い', tags: ['choice', 'delegation']
  },
  {
    id: 'c080', phrase: "No strings attached", meaning_ja: "条件なし / 見返りなし", meaning_en: "Without any conditions or obligations",
    pronunciation_tip: "no-strings-attached (速い)", example: "Here, take it — no strings attached.", example_ja: "どうぞ取って — 条件なしに。",
    category: 'daily', difficulty: 'advanced', connected_speech: '"strings attached" → "strings-attached"', tags: ['generosity', 'idiom']
  },
  {
    id: 'c081', phrase: "I take that back", meaning_ja: "今のは撤回する", meaning_en: "I retract what I just said",
    pronunciation_tip: "I-take-that-back (thatが弱い)", example: "Actually, I take that back — you were right.", example_ja: "やっぱり今のは撤回する — あなたが正しかった。",
    category: 'daily', difficulty: 'advanced', connected_speech: '"take that" → "take-that"が速い', tags: ['retraction', 'honest']
  },
  {
    id: 'c082', phrase: "Knock it off", meaning_ja: "やめろ！/ いい加減にして", meaning_en: "Stop it! (informal command)",
    pronunciation_tip: "knock-it-off (itとoffが繋がる)", example: "Hey, knock it off, you two!", example_ja: "ちょっと、いい加減にしろよ、二人とも！",
    category: 'movies', difficulty: 'intermediate', connected_speech: '"it off" → "it-off"が繋がる', tags: ['command', 'frustrated']
  },
  {
    id: 'c083', phrase: "I'm on board", meaning_ja: "賛成です / 参加します", meaning_en: "I agree / I'm in",
    pronunciation_tip: "I'm-on-board (onとboardが繋がる)", example: "If you're all in, I'm on board.", example_ja: "みんながやるなら、私も賛成。",
    category: 'opinions', difficulty: 'intermediate', connected_speech: '"on board" → "on-board"', tags: ['agreement', 'business']
  },
  {
    id: 'c084', phrase: "That's cutting it close", meaning_ja: "ギリギリだね", meaning_en: "That's barely enough time / margin",
    pronunciation_tip: "that's-cutting-it-close (速い)", example: "The flight's in 30 minutes — that's cutting it close.", example_ja: "30分後に飛行機 — それはギリギリだね。",
    category: 'time', difficulty: 'advanced', connected_speech: '"cutting it" → "cutting-it"が速い', tags: ['time', 'urgency']
  },
  {
    id: 'c085', phrase: "I'll figure it out", meaning_ja: "なんとかする / 自分で解決する", meaning_en: "I'll solve it / manage it somehow",
    pronunciation_tip: "I'll-figure-it-out (figure itが繋がる)", example: "Don't worry about me, I'll figure it out.", example_ja: "心配しないで、なんとかするから。",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"figure it" → "figure-it"が繋がる', tags: ['independence', 'resolve']
  },
  {
    id: 'c086', phrase: "I'm not so sure about that", meaning_ja: "それはどうかな / ちょっと疑問", meaning_en: "I have doubts about that",
    pronunciation_tip: "I'm-not-so-sure-about-that (速い)", example: "He'll agree? I'm not so sure about that.", example_ja: "彼が同意するって？それはどうかな。",
    category: 'opinions', difficulty: 'intermediate', connected_speech: '"not so" → "not-so"が速い', tags: ['doubt', 'casual']
  },
  {
    id: 'c087', phrase: "You had it coming", meaning_ja: "自業自得だよ", meaning_en: "You deserved what happened to you",
    pronunciation_tip: "you-had-it-coming (hadとitが繋がる)", example: "He got fired? He had it coming.", example_ja: "クビになったの？自業自得だよ。",
    category: 'movies', difficulty: 'advanced', connected_speech: '"had it" → "had-it"が繋がる', tags: ['consequence', 'idiom']
  },
  {
    id: 'c088', phrase: "I can relate", meaning_ja: "わかる！/ 共感できる", meaning_en: "I understand / I've experienced something similar",
    pronunciation_tip: "I-can-relate (canが弱い)", example: "Feeling overwhelmed? I can totally relate.", example_ja: "圧倒されてる感じ？すごくわかる。",
    category: 'emotions', difficulty: 'intermediate', connected_speech: '"can relate" → "c\'n-relate"のcanが弱い', tags: ['empathy', 'casual']
  },
  {
    id: 'c089', phrase: "That's a given", meaning_ja: "それは当然 / 言うまでもない", meaning_en: "That's obvious / taken for granted",
    pronunciation_tip: "that's-a-given (aとgivenが繋がる)", example: "Of course she's talented — that's a given.", example_ja: "もちろん彼女は才能があるよ — 言うまでもない。",
    category: 'opinions', difficulty: 'advanced', connected_speech: '"a given" → "a-given"が繋がる', tags: ['obvious', 'casual']
  },
  {
    id: 'c090', phrase: "Let's call it a day", meaning_ja: "今日はここまでにしよう", meaning_en: "Let's stop working / finish for today",
    pronunciation_tip: "let's-call-it-a-day (速い)", example: "We've done enough — let's call it a day.", example_ja: "十分やった — 今日はここまでにしよう。",
    category: 'time', difficulty: 'intermediate', connected_speech: '"call it a" → "call-it-a"が速い', tags: ['ending', 'work', 'idiom']
  },
  {
    id: 'c091', phrase: "That's beside the point", meaning_ja: "それは本題と関係ない", meaning_en: "That's irrelevant",
    pronunciation_tip: "that's-beside-the-point", example: "Your feelings are valid, but that's beside the point.", example_ja: "気持ちはわかるけど、それは本題と関係ない。",
    category: 'opinions', difficulty: 'advanced', connected_speech: '"beside the" → "beside-the"', tags: ['argument', 'focus']
  },
  {
    id: 'c092', phrase: "Don't get me wrong", meaning_ja: "誤解しないで", meaning_en: "Please don't misunderstand me",
    pronunciation_tip: "don't-get-me-wrong (get meが繋がる)", example: "Don't get me wrong, I like her — but she can be difficult.", example_ja: "誤解しないで、彼女は好きだけど — 難しいこともある。",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"get me" → "get-me"が繋がる', tags: ['clarification', 'casual']
  },
  {
    id: 'c093', phrase: "On second thought", meaning_ja: "やっぱり / 考え直して", meaning_en: "After reconsideration",
    pronunciation_tip: "on-second-thought (secondが弱い)", example: "On second thought, let's not go.", example_ja: "やっぱり、行くのはやめよう。",
    category: 'opinions', difficulty: 'intermediate', connected_speech: '"second thought" → "second-thought"', tags: ['reconsideration', 'change of mind']
  },
  {
    id: 'c094', phrase: "Way to go!", meaning_ja: "よくやった！/ すごい！", meaning_en: "Well done! / Great job!",
    pronunciation_tip: "way-to-go (toが弱い)", example: "You passed the test? Way to go!", example_ja: "テスト合格したの？よくやった！",
    category: 'reactions', difficulty: 'beginner', connected_speech: '"way to go" → "way-ta-go"のtoが弱い', tags: ['praise', 'enthusiasm']
  },
  {
    id: 'c095', phrase: "It goes without saying", meaning_ja: "言うまでもなく", meaning_en: "It's obvious / needless to say",
    pronunciation_tip: "it-goes-without-saying (速い)", example: "It goes without saying that safety comes first.", example_ja: "言うまでもなく、安全が第一。",
    category: 'opinions', difficulty: 'advanced', connected_speech: '"without saying" → "without-saying"が速い', tags: ['obvious', 'formal']
  },
  {
    id: 'c096', phrase: "I've been meaning to...", meaning_ja: "ずっと〜しようと思ってた", meaning_en: "I've been intending to...",
    pronunciation_tip: "I've-been-meaning-to (beenが弱い)", example: "I've been meaning to call you all week.", example_ja: "一週間ずっと電話しようと思ってた。",
    category: 'daily', difficulty: 'intermediate', connected_speech: '"been meaning to" → "been-meaning-ta"', tags: ['intention', 'casual']
  },
  {
    id: 'c097', phrase: "That went well", meaning_ja: "うまくいったね", meaning_en: "That was successful",
    pronunciation_tip: "that-went-well (thatが弱い)", example: "Phew, that went well!", example_ja: "ふー、うまくいったね！",
    category: 'reactions', difficulty: 'beginner', connected_speech: '"that went" → "that-went"が速い', tags: ['relief', 'success']
  },
  {
    id: 'c098', phrase: "I'll pass", meaning_ja: "遠慮しておきます / パスする", meaning_en: "No thank you / I'll decline",
    pronunciation_tip: "I'll-pass (短く)", example: "Skydiving? I'll pass, thanks.", example_ja: "スカイダイビング？遠慮しておきます。",
    category: 'daily', difficulty: 'beginner', connected_speech: '"I\'ll pass" はシンプルで素早い', tags: ['decline', 'casual']
  },
  {
    id: 'c099', phrase: "You've got a point", meaning_ja: "それは一理ある", meaning_en: "You make a valid argument",
    pronunciation_tip: "you've-got-a-point (gotとaが繋がる)", example: "You've got a point — maybe we should wait.", example_ja: "それは一理ある — 待った方がいいかも。",
    category: 'opinions', difficulty: 'intermediate', connected_speech: '"got a" → "got-a"が繋がる', tags: ['agreement', 'discussion']
  },
  {
    id: 'c100', phrase: "I'll let you know", meaning_ja: "知らせるね / 連絡するね", meaning_en: "I will inform you",
    pronunciation_tip: "I'll-let-ya-know (youがya)", example: "I'll let you know as soon as I hear something.", example_ja: "何か聞いたらすぐ知らせるね。",
    category: 'daily', difficulty: 'beginner', connected_speech: '"let you" → "let-ya"', tags: ['communication', 'promise']
  },
]

// カテゴリ表示名
export const CATEGORY_LABELS: Record<Category, { ja: string; en: string }> = {
  daily:     { ja: '日常会話', en: 'Daily Life' },
  movies:    { ja: '映画・ドラマ', en: 'Movies & Drama' },
  business:  { ja: 'ビジネス', en: 'Business' },
  emotions:  { ja: '感情', en: 'Emotions' },
  reactions: { ja: 'リアクション', en: 'Reactions' },
  time:      { ja: '時間表現', en: 'Time' },
  opinions:  { ja: '意見', en: 'Opinions' },
  requests:  { ja: '依頼・許可', en: 'Requests' },
}

export const DIFFICULTY_LABELS: Record<Difficulty, { ja: string; en: string }> = {
  beginner:     { ja: '初級', en: 'Beginner' },
  intermediate: { ja: '中級', en: 'Intermediate' },
  advanced:     { ja: '上級', en: 'Advanced' },
}

/* title|emoji clue|story clue|two leads */
const DRAMAS = `
Crash Landing on You|🪂🇰🇵💘|An heiress paraglides into the wrong country and a soldier hides her|Hyun Bin and Son Ye-jin
Goblin|🗡️🕯️👰|An immortal needs his bride to pull out the sword in his chest|Gong Yoo and Kim Go-eun
Descendants of the Sun|🪖🩺🌞|A special forces captain and a surgeon fall in love on a foreign deployment|Song Joong-ki and Song Hye-kyo
My Love from the Star|👽📅❄️|An alien stranded for 400 years lives next door to a top actress|Kim Soo-hyun and Jun Ji-hyun
The Heirs|👑🎒💸|Rich students at an elite school, and the housekeeper's daughter|Lee Min-ho and Park Shin-hye
Boys Over Flowers|🌸4️⃣🧺|A laundry shop girl takes on the four richest boys in school|Ku Hye-sun and Lee Min-ho
The Legend of the Blue Sea|🧜‍♀️🌊🃏|A con artist meets a mermaid who followed him to Seoul|Jun Ji-hyun and Lee Min-ho
The King: Eternal Monarch|🐎🚪👑|An emperor crosses into a parallel Korea and finds a detective|Lee Min-ho and Kim Go-eun
Vincenzo|🍷⚖️🕊️|A mafia lawyer returns to Korea to recover gold under a building|Song Joong-ki and Jeon Yeo-been
Itaewon Class|🌰🍺🔥|An ex-convict opens a bar to take down a food empire|Park Seo-joon and Kim Da-mi
What's Wrong with Secretary Kim|📋👔👋|A vain vice chairman panics when his assistant resigns|Park Seo-joon and Park Min-young
Business Proposal|🕶️☕💍|A woman goes on a blind date for her friend and meets her own boss|Ahn Hyo-seop and Kim Se-jeong
Extraordinary Attorney Woo|🐋⚖️🍙|A brilliant autistic rookie lawyer who loves whales|Park Eun-bin and Kang Tae-oh
Queen of Tears|🏬💔😭|A department store heiress and her village-born husband face divorce and illness|Kim Soo-hyun and Kim Ji-won
Lovely Runner|⏳🏃‍♀️🎤|A fan goes back in time to save her favourite singer|Byeon Woo-seok and Kim Hye-yoon
The Glory|✂️⚫⚪|A woman spends years planning revenge on her school bullies|Song Hye-kyo and Lee Do-hyun
Squid Game|🦑🔺🍬|Debt-ridden players risk death in children's games|Lee Jung-jae and Park Hae-soo
All of Us Are Dead|🧟🏫🩸|A virus traps students inside their high school|Park Ji-hu and Yoon Chan-young
Kingdom|🧟👑🏯|A crown prince investigates a plague that wakes the dead|Ju Ji-hoon and Bae Doona
Sweet Home|🏢👹🩸|Residents of a block fight people turning into monsters|Song Kang and Lee Si-young
Hellbound|👼⏰🔥|Beings announce when people will die and be dragged off|Yoo Ah-in and Park Jeong-min
The Uncanny Counter|🍜👻🥊|Noodle shop staff secretly hunt evil spirits|Jo Byeong-kyu and Kim Se-jeong
Hotel del Luna|🏨🌕👻|A hotel for ghosts is run by a sharp-tongued, ancient owner|IU and Yeo Jin-goo
My Mister|🚇🎧😔|A weary engineer and a struggling young woman quietly help each other|Lee Sun-kyun and IU
Moon Lovers: Scarlet Heart Ryeo|🌘🤴🕰️|A modern woman wakes among Goryeo princes|IU and Lee Joon-gi
Mr. Queen|👸🍳🤯|A modern male chef's soul lands in a Joseon queen|Shin Hye-sun and Kim Jung-hyun
The Red Sleeve|👘📚❤️|A court lady guards her freedom from a king who loves her|Lee Jun-ho and Lee Se-young
Love in the Moonlight|🌙🤴🎭|A girl disguised as a man becomes a eunuch near the crown prince|Park Bo-gum and Kim You-jung
100 Days My Prince|💯🌾🧠|A prince with amnesia lives as a commoner and marries|Do Kyung-soo and Nam Ji-hyun
Under the Queen's Umbrella|☂️👑👩‍👦|A queen fights to prepare her troublesome sons for the throne|Kim Hye-soo and Kim Hae-sook
Alchemy of Souls|🔮⚔️🔄|A deadly assassin's soul is trapped in a weak woman's body|Lee Jae-wook and Jung So-min
Twenty-Five Twenty-One|🤺📼💦|A young fencer and a man whose family lost everything grow up together|Kim Tae-ri and Nam Joo-hyuk
Start-Up|💻✉️🚀|Young founders chase dreams in Korea's Silicon Valley|Bae Suzy and Nam Joo-hyuk
Weightlifting Fairy Kim Bok-joo|🏋️‍♀️🍗💕|A college athlete falls for a swimmer from her childhood|Lee Sung-kyung and Nam Joo-hyuk
Reply 1988|📟🏘️👨‍👩‍👧|Five friends and their families share one alley|Lee Hye-ri and Park Bo-gum
Reply 1997|📻💛🏫|A devoted idol fan in Busan and her childhood friend|Jung Eun-ji and Seo In-guk
Hospital Playlist|🏥🎸🍲|Five doctor friends play in a band|Jo Jung-suk and Jeon Mi-do
Dr. Romantic|🩺🏔️🧓|A genius surgeon mentors young doctors at a small rural hospital|Han Suk-kyu and Yoo Yeon-seok
Doctor Stranger|🩺🇰🇵🫀|A surgeon raised in the North tries to survive in the South|Lee Jong-suk and Jin Se-yeon
While You Were Sleeping|😴🔮⚖️|A woman dreams of tragedies before they happen|Lee Jong-suk and Bae Suzy
I Can Hear Your Voice|👂💭⚖️|A boy who reads minds helps a public defender|Lee Jong-suk and Lee Bo-young
Pinocchio|🤥📺📰|A reporter hiccups whenever she lies|Lee Jong-suk and Park Shin-hye
W|📖🖊️🌀|A woman is pulled into her father's webtoon|Lee Jong-suk and Han Hyo-joo
Romance Is a Bonus Book|📚💼💗|A divorced mother hides her degree to work at a publisher|Lee Na-young and Lee Jong-suk
Strong Girl Bong-soon|💪👧🚗|A tiny woman with superhuman strength becomes a bodyguard|Park Bo-young and Park Hyung-sik
Oh My Ghost|👻👨‍🍳💋|A timid kitchen assistant is possessed by a bold spirit|Park Bo-young and Jo Jung-suk
Doom at Your Service|⏳🕴️🙏|A dying woman wishes for the world to end|Park Bo-young and Seo In-guk
Healer|🏍️🎧📰|A secret night courier protects a tabloid reporter|Ji Chang-wook and Park Min-young
Suspicious Partner|🔪⚖️🏠|A trainee accused of murder ends up living with a prosecutor|Ji Chang-wook and Nam Ji-hyun
The K2|🛡️☂️🗳️|A former mercenary guards a politician's hidden daughter|Ji Chang-wook and Im Yoon-ah
Her Private Life|🖼️📸🤫|An art curator secretly runs an idol fansite|Park Min-young and Kim Jae-wook
Forecasting Love and Weather|🌦️📡💼|Romance among staff at the national weather service|Park Min-young and Song Kang
Nevertheless|🦋🗿💔|An art student falls for a flirt who avoids commitment|Han So-hee and Song Kang
Love Alarm|📱❤️🔔|An app rings when someone nearby likes you|Kim So-hyun and Song Kang
My Demon|😈🤝💃|A demon loses his powers to a cold heiress|Kim You-jung and Song Kang
My Name|🥊🚓🩸|A woman joins the police as a gang's mole to avenge her father|Han So-hee and Ahn Bo-hyun
Gyeongseong Creature|🧪👾🏯|Survivors face a monster born from experiments under occupation|Park Seo-joon and Han So-hee
She Was Pretty|👩‍🦰📰🔁|A once lovely girl asks her friend to pose as her|Hwang Jung-eum and Park Seo-joon
Fight for My Way|🥋🎙️🏠|Two old friends chase late dreams of fighting and announcing|Park Seo-joon and Kim Ji-won
Kill Me, Heal Me|7️⃣🧠💊|A businessman with seven personalities hires a secret doctor|Ji Sung and Hwang Jung-eum
It's Okay to Not Be Okay|📕🦋🏥|A children's author and a psychiatric ward caretaker|Kim Soo-hyun and Seo Yea-ji
Moon Embracing the Sun|🌞🌝🔮|A king's lost first love returns as a shaman|Kim Soo-hyun and Han Ga-in
The Producers|🎬📺🤓|A rookie producer joins a TV variety department|Kim Soo-hyun and IU
Hometown Cha-Cha-Cha|🦷🌊🛠️|A city dentist meets a village jack of all trades|Shin Min-a and Kim Seon-ho
Our Blues|🏝️🐟👵|Interlinked lives on Jeju Island|Lee Byung-hun and Shin Min-a
Mr. Sunshine|🔫🇺🇸🌸|A Joseon-born US officer returns and meets a noblewoman sniper|Lee Byung-hun and Kim Tae-ri
Signal|📻🕵️⏳|A walkie-talkie links detectives across time|Lee Je-hoon and Kim Hye-soo
Taxi Driver|🚕💢🔧|A cab company secretly takes revenge for victims|Lee Je-hoon and Esom
Stranger|🕵️🧠⚖️|An emotionless prosecutor and a warm detective uncover corruption|Cho Seung-woo and Bae Doona
Flower of Evil|🌺🔪👨‍👩‍👧|A detective begins to suspect her own husband|Lee Joon-gi and Moon Chae-won
The World of the Married|💍💇‍♀️💥|A doctor's perfect life shatters when she finds a stray hair|Kim Hee-ae and Park Hae-joon
Sky Castle|🏰📚😈|Wealthy mothers will do anything for university admission|Yum Jung-ah and Kim Seo-hyung
The Penthouse|🏙️🎼🗡️|Feuding families in a luxury tower push their children in music|Lee Ji-ah and Kim So-yeon
True Beauty|💄🤳📚|A bullied girl transforms herself with make-up|Moon Ga-young and Cha Eun-woo
My ID is Gangnam Beauty|💉🎓👃|A student starts college after plastic surgery|Im Soo-hyang and Cha Eun-woo
Uncontrollably Fond|🎭🎥😢|A dying star reunites with his first love, now a documentary maker|Kim Woo-bin and Bae Suzy
Coffee Prince|☕👱‍♀️👔|A tomboy is hired at a cafe that only employs men|Gong Yoo and Yoon Eun-hye
Princess Hours|🏯👰‍♀️🧸|An ordinary schoolgirl marries the crown prince of modern Korea|Yoon Eun-hye and Ju Ji-hoon
Full House|🏡✍️📝|A writer is tricked out of her home and signs a marriage contract with an actor|Song Hye-kyo and Rain
Winter Sonata|❄️⛄🎹|A woman meets a man who looks exactly like her lost first love|Bae Yong-joon and Choi Ji-woo
Marry My Husband|🔙💍🗑️|A murdered wife returns ten years earlier and passes her fate to her friend|Park Min-young and Na In-woo
Cheese in the Trap|🧀🪤🎓|A hardworking student grows wary of a seemingly perfect senior|Park Hae-jin and Kim Go-eun
Angel's Last Mission: Love|👼🩰💞|A heavenly being must find love for a cold ballet heiress|Shin Hye-sun and Kim Myung-soo
See You in My 19th Life|♾️🧠🌱|A woman who remembers past lives seeks a boy from her previous one|Shin Hye-sun and Ahn Bo-hyun`.trim().split("\n").map(line => line.split("|"));

// Three clues per drama; wrong answers are other dramas in the list
export default DRAMAS.flatMap(([title, emoji, story, leads], i) => [
    `Emoji clue: ${emoji} Which drama is it?`, `${story}. Which drama?`, `Which drama stars ${leads} together?`
].map((q, k) => [q, [title, ...[11, 29, 47].map(step => DRAMAS[(i + step + k) % DRAMAS.length][0])], 0, `${title}: ${leads}.`]));

/* title|first clue|story clue|two leads */
const DRAMAS = `
Crash Landing on You|A business boss gets blown across a guarded border by a freak storm|An heiress paraglides into the wrong country and a soldier hides her|Hyun Bin and Son Ye-jin
Goblin|A centuries-old warrior shares his home with a forgetful messenger of death|An immortal needs his bride to pull out the sword in his chest|Gong Yoo and Kim Go-eun
Descendants of the Sun|A soldier and a doctor keep meeting amid disaster relief and danger abroad|A special forces captain and a surgeon fall in love on a foreign deployment|Song Joong-ki and Song Hye-kyo
My Love from the Star|A cool professor with strange powers hides that he is not from Earth|An alien stranded for 400 years lives next door to a top actress|Kim Soo-hyun and Jun Ji-hyun
The Heirs|Young successors to big fortunes tangle over love and family business|Rich students at an elite school, and the housekeeper's daughter|Lee Min-ho and Park Shin-hye
Boys Over Flowers|A stubborn girl clashes with the leader of an elite school's ruling clique|A laundry shop girl takes on the four richest boys in school|Ku Hye-sun and Lee Min-ho
The Legend of the Blue Sea|A swindler's past life is tied to a girl from the ocean|A con artist meets a mermaid who followed him to Seoul|Jun Ji-hyun and Lee Min-ho
The King: Eternal Monarch|A ruler steps through a gate into a world where his kingdom never lasted|An emperor crosses into a parallel Korea and finds a detective|Lee Min-ho and Kim Go-eun
Vincenzo|An Italian-raised consigliere fights a ruthless conglomerate with its own dirty tricks|A mafia lawyer returns to Korea to recover gold under a building|Song Joong-ki and Jeon Yeo-been
Itaewon Class|A young man with a buzz cut builds a restaurant company to get justice|An ex-convict opens a bar to take down a food empire|Park Seo-joon and Kim Da-mi
What's Wrong with Secretary Kim|A self-obsessed executive tries everything to keep his perfect assistant from quitting|A vain vice chairman panics when his assistant resigns|Park Seo-joon and Park Min-young
Business Proposal|A food researcher's fake date turns out to be her company's new boss|A woman goes on a blind date for her friend and meets her own boss|Ahn Hyo-seop and Kim Se-jeong
Extraordinary Attorney Woo|A gifted young lawyer solves cases while navigating life on the autism spectrum|A brilliant autistic rookie lawyer who loves whales|Park Eun-bin and Kang Tae-oh
Queen of Tears|A married couple on the brink find their love again during a health crisis|A department store heiress and her village-born husband face divorce and illness|Kim Soo-hyun and Kim Ji-won
Lovely Runner|A devoted fan travels to the past to rescue a young swimmer turned idol|A fan goes back in time to save her favourite singer|Byeon Woo-seok and Kim Hye-yoon
The Glory|A former victim patiently dismantles the lives of those who tormented her|A woman spends years planning revenge on her school bullies|Song Hye-kyo and Lee Do-hyun
Squid Game|Hundreds in tracksuits compete for a giant cash prize where losing is fatal|Debt-ridden players risk death in children's games|Lee Jung-jae and Park Hae-soo
All of Us Are Dead|Students barricade their classrooms against an outbreak that turns classmates into zombies|A virus traps students inside their high school|Park Ji-hu and Yoon Chan-young
Kingdom|A royal heir faces the undead while schemers fight for the throne|A crown prince investigates a plague that wakes the dead|Ju Ji-hoon and Bae Doona
Sweet Home|A withdrawn teenager fights monsters born from human desires in his apartment block|Residents of a block fight people turning into monsters|Song Kang and Lee Si-young
Hellbound|A cult rises as terrifying creatures carry out supernatural death sentences|Beings announce when people will die and be dragged off|Yoo Ah-in and Park Jeong-min
The Uncanny Counter|Demon hunters disguise themselves as staff of a humble noodle restaurant|Noodle shop staff secretly hunt evil spirits|Jo Byeong-kyu and Kim Se-jeong
Hotel del Luna|A manager is forced to work at a lodge that serves departed souls|A hotel for ghosts is run by a sharp-tongued, ancient owner|IU and Yeo Jin-goo
My Mister|An unlikely bond heals a tired middle-aged man and a woman burdened by debt|A weary engineer and a struggling young woman quietly help each other|Lee Sun-kyun and IU
Moon Lovers: Scarlet Heart Ryeo|An eclipse sends a woman into a court full of rival royal brothers|A modern woman wakes among Goryeo princes|IU and Lee Joon-gi
Mr. Queen|A palace consort starts behaving like a cocky chef from the future|A modern male chef's soul lands in a Joseon queen|Shin Hye-sun and Kim Jung-hyun
The Red Sleeve|A palace maid and a future king share a bittersweet historical romance|A court lady guards her freedom from a king who loves her|Lee Jun-ho and Lee Se-young
Love in the Moonlight|A crown prince grows close to a palace servant hiding her true identity|A girl disguised as a man becomes a eunuch near the crown prince|Park Bo-gum and Kim You-jung
100 Days My Prince|A missing royal lives as a clumsy villager with no memory of his past|A prince with amnesia lives as a commoner and marries|Do Kyung-soo and Nam Ji-hyun
Under the Queen's Umbrella|A tireless royal mother protects her unruly boys in a competitive palace|A queen fights to prepare her troublesome sons for the throne|Kim Hye-soo and Kim Hae-sook
Alchemy of Souls|Young mages deal with a forbidden spell that swaps spirits between bodies|A deadly assassin's soul is trapped in a weak woman's body|Lee Jae-wook and Jung So-min
Twenty-Five Twenty-One|A fencing hopeful and a future reporter support each other through hard times|A young fencer and a man whose family lost everything grow up together|Kim Tae-ri and Nam Joo-hyuk
Start-Up|Ambitious young techies compete for investment in a sandbox incubator|Young founders chase dreams in Korea's Silicon Valley|Bae Suzy and Nam Joo-hyuk
Weightlifting Fairy Kim Bok-joo|A strong sportswoman experiences her first love on a physical education campus|A college athlete falls for a swimmer from her childhood|Lee Sung-kyung and Nam Joo-hyuk
Reply 1988|A nostalgic look at neighbours raising their children in a Seoul alley|Five friends and their families share one alley|Lee Hye-ri and Park Bo-gum
Reply 1997|Old school friends recall their teenage days of first-generation pop fandom|A devoted idol fan in Busan and her childhood friend|Jung Eun-ji and Seo In-guk
Hospital Playlist|Longtime med school friends balance patients, friendship and band practice|Five doctor friends play in a band|Jo Jung-suk and Jeon Mi-do
Dr. Romantic|A legendary surgeon trains young medics far from the big city|A genius surgeon mentors young doctors at a small rural hospital|Han Suk-kyu and Yoo Yeon-seok
Doctor Stranger|A brilliant heart surgeon with a northern past searches for his lost love|A surgeon raised in the North tries to survive in the South|Lee Jong-suk and Jin Se-yeon
While You Were Sleeping|A prosecutor and a young woman try to change the future she foresees|A woman dreams of tragedies before they happen|Lee Jong-suk and Bae Suzy
I Can Hear Your Voice|A young man who hears thoughts protects the lawyer he has long admired|A boy who reads minds helps a public defender|Lee Jong-suk and Lee Bo-young
Pinocchio|Two aspiring journalists confront the harm careless news once did to a family|A reporter hiccups whenever she lies|Lee Jong-suk and Park Shin-hye
W|A surgeon keeps crossing into a comic where the hero comes alive|A woman is pulled into her father's webtoon|Lee Jong-suk and Han Hyo-joo
Romance Is a Bonus Book|A woman restarts her career at a publishing house with help from an old friend|A divorced mother hides her degree to work at a publisher|Lee Na-young and Lee Jong-suk
Strong Girl Bong-soon|A game company boss hires a petite woman who can toss grown men|A tiny woman with superhuman strength becomes a bodyguard|Park Bo-young and Park Hyung-sik
Oh My Ghost|A shy cook turns suddenly bold when a restless spirit borrows her body|A timid kitchen assistant is possessed by a bold spirit|Park Bo-young and Jo Jung-suk
Doom at Your Service|A woman with months to live makes a contract with a being who brings ruin|A dying woman wishes for the world to end|Park Bo-young and Seo In-guk
Healer|An errand runner for hire uncovers an old secret linking him to a reporter|A secret night courier protects a tabloid reporter|Ji Chang-wook and Park Min-young
Suspicious Partner|A young lawyer and her former boss chase a killer while falling in love|A trainee accused of murder ends up living with a prosecutor|Ji Chang-wook and Nam Ji-hyun
The K2|A skilled bodyguard is caught between a presidential hopeful's family secrets|A former mercenary guards a politician's hidden daughter|Ji Chang-wook and Im Yoon-ah
Her Private Life|A museum professional hides her fangirl identity from her new director|An art curator secretly runs an idol fansite|Park Min-young and Kim Jae-wook
Forecasting Love and Weather|Office romance brews among the people who predict rain and storms|Romance among staff at the national weather service|Park Min-young and Song Kang
Nevertheless|A sculpture student is drawn to a charming man with a butterfly tattoo|An art student falls for a flirt who avoids commitment|Han So-hee and Song Kang
Love Alarm|A phone application reveals hidden affections and complicates young lives|An app rings when someone nearby likes you|Kim So-hyun and Song Kang
My Demon|A contract marriage binds a chaebol heiress to a supernatural deal maker|A demon loses his powers to a cold heiress|Kim You-jung and Song Kang
My Name|A fighter goes undercover in the police to hunt her parent's killer|A woman joins the police as a gang's mole to avenge her father|Han So-hee and Ahn Bo-hyun
Gyeongseong Creature|A pawnshop owner and a tracker face a horror inside a wartime hospital|Survivors face a monster born from experiments under occupation|Park Seo-joon and Han So-hee
She Was Pretty|A woman whose looks changed works under her unsuspecting childhood friend|A once lovely girl asks her friend to pose as her|Hwang Jung-eum and Park Seo-joon
Fight for My Way|Underdogs from the same neighbourhood chase dreams of fighting and broadcasting|Two old friends chase late dreams of fighting and announcing|Park Seo-joon and Kim Ji-won
Kill Me, Heal Me|A man shares his body with several identities while seeking treatment|A businessman with seven personalities hires a secret doctor|Ji Sung and Hwang Jung-eum
It's Okay to Not Be Okay|A caregiver and a sharp-tongued writer of dark fairy tales help each other heal|A children's author and a psychiatric ward caretaker|Kim Soo-hyun and Seo Yea-ji
Moon Embracing the Sun|A historical king is haunted by the girl he was meant to marry|A king's lost first love returns as a shaman|Kim Soo-hyun and Han Ga-in
The Producers|Behind the scenes of a broadcaster's variety and music shows|A rookie producer joins a TV variety department|Kim Soo-hyun and IU
Hometown Cha-Cha-Cha|A dentist moves to a seaside village and meets its busiest handyman|A city dentist meets a village jack of all trades|Shin Min-a and Kim Seon-ho
Our Blues|Stories of friends, lovers and families in a fishing community on an island|Interlinked lives on Jeju Island|Lee Byung-hun and Shin Min-a
Mr. Sunshine|A man who fled Korea as a child returns in an American uniform|A Joseon-born US officer returns and meets a noblewoman sniper|Lee Byung-hun and Kim Tae-ri
Signal|Officers in different years solve cold cases through an old radio|A walkie-talkie links detectives across time|Lee Je-hoon and Kim Hye-soo
Taxi Driver|A secret team behind a cab firm punishes criminals the law missed|A cab company secretly takes revenge for victims|Lee Je-hoon and Esom
Stranger|A prosecutor who barely feels emotion partners a detective to expose graft|An emotionless prosecutor and a warm detective uncover corruption|Cho Seung-woo and Bae Doona
Flower of Evil|A man hiding his past is investigated by his own detective wife|A detective begins to suspect her own husband|Lee Joon-gi and Moon Chae-won
The World of the Married|A family physician's discovery of an affair sparks a bitter fight|A doctor's perfect life shatters when she finds a stray hair|Kim Hee-ae and Park Hae-joon
Sky Castle|Elite parents scheme to get their children into top medical school|Wealthy mothers will do anything for university admission|Yum Jung-ah and Kim Seo-hyung
The Penthouse|Residents of a luxury high-rise go to extremes for money and status|Feuding families in a luxury tower push their children in music|Lee Ji-ah and Kim So-yeon
True Beauty|A student hides her bare face behind expert cosmetics|A bullied girl transforms herself with make-up|Moon Ga-young and Cha Eun-woo
My ID is Gangnam Beauty|A college newcomer learns to value herself after changing her face|A student starts college after plastic surgery|Im Soo-hyang and Cha Eun-woo
Uncontrollably Fond|A top star and a filmmaker revisit a painful first love|A dying star reunites with his first love, now a documentary maker|Kim Woo-bin and Bae Suzy
Coffee Prince|A young woman posing as a man works at a cafe and charms its owner|A tomboy is hired at a cafe that only employs men|Gong Yoo and Yoon Eun-hye
Princess Hours|A schoolgirl must adjust to palace life after an arranged royal marriage|An ordinary schoolgirl marries the crown prince of modern Korea|Yoon Eun-hye and Ju Ji-hoon
Full House|Two people share a home under a pretend marriage after a house swindle|A writer is tricked out of her home and signs a marriage contract with an actor|Song Hye-kyo and Rain
Winter Sonata|A snowy melodrama about a first love who seems to return from the dead|A woman meets a man who looks exactly like her lost first love|Bae Yong-joon and Choi Ji-woo
Marry My Husband|A betrayed woman gets a second chance to change her fate|A murdered wife returns ten years earlier and passes her fate to her friend|Park Min-young and Na In-woo
Cheese in the Trap|A college student is unsettled by a charming but calculating upperclassman|A hardworking student grows wary of a seemingly perfect senior|Park Hae-jin and Kim Go-eun
Angel's Last Mission: Love|An angel is assigned to help a bitter former ballerina find love|A heavenly being must find love for a cold ballet heiress|Shin Hye-sun and Kim Myung-soo
See You in My 19th Life|A woman reborn many times looks for someone she once knew|A woman who remembers past lives seeks a boy from her previous one|Shin Hye-sun and Ahn Bo-hyun
Something in the Rain|A coffee company supervisor begins dating her best friend's younger brother|An older woman and her friend's brother, a game designer, fall quietly in love|Son Ye-jin and Jung Hae-in
One Spring Night|A librarian with a long-time boyfriend grows close to a pharmacist|A librarian falls for a pharmacist who is raising his young son|Han Ji-min and Jung Hae-in
Encounter|A hotel chief's trip to Cuba leads to a romance with a younger new hire|A guarded hotel CEO falls for a free-spirited young employee|Song Hye-kyo and Park Bo-gum
Secret Garden|An arrogant department store boss and a stuntwoman swap bodies|A rich man and a stunt double wake up in each other's skin|Ha Ji-won and Hyun Bin
City Hunter|A young man raised for revenge works at the presidential office while punishing the corrupt|A man trained abroad returns to Seoul as a masked avenger|Lee Min-ho and Park Min-young
You're Beautiful|A trainee nun poses as her twin brother to join a boy band|A girl disguises herself as a male idol in a popular group|Park Shin-hye and Jang Keun-suk
My Girlfriend Is a Gumiho|A college student accidentally frees a nine-tailed fox from a painting|A young man is followed by a fox spirit who wants to become human|Lee Seung-gi and Shin Min-a
Master's Sun|A woman who sees ghosts clings to a stingy mall owner who keeps them away|A greedy CEO's touch makes a haunted woman's spirits vanish|So Ji-sub and Gong Hyo-jin
When the Camellia Blooms|A single mother who runs a bar is courted by a devoted country policeman|A bar owner in a small town faces gossip, love and a serial killer|Gong Hyo-jin and Kang Ha-neul
Our Beloved Summer|Former high school sweethearts are forced back together when an old documentary goes viral|An illustrator and his ex must film a follow-up to their school documentary|Choi Woo-shik and Kim Da-mi
Doctor Slump|Two former top students meet again when both of their medical careers collapse|A struggling plastic surgeon moves into the rooftop of his old school rival|Park Hyung-sik and Park Shin-hye
Love Next Door|A woman returns home after quitting her job abroad and reunites with a childhood friend|An architect's childhood friend comes back and upsets his calm life|Jung Hae-in and Jung So-min
King the Land|A hotel heir who hates fake smiles meets a hotelier who always wears one|A chaebol heir clashes with a cheerful employee at a luxury hotel|Lee Jun-ho and Im Yoon-ah
Touch Your Heart|A top actress hit by scandal works as a secretary to prepare for a comeback role|A star takes a job at a law firm under a blunt attorney|Yoo In-na and Lee Dong-wook
Vagabond|A stuntman digs into a plane crash that killed his nephew|A man uncovers a corrupt plot behind a deadly air disaster|Lee Seung-gi and Bae Suzy
Welcome to Samdal-ri|A fallen fashion photographer returns to her Jeju village|A photographer goes home to Jeju and finds her childhood friend, a weather forecaster|Ji Chang-wook and Shin Hye-sun
Crash Course in Romance|A side dish shop owner gets tangled with a star maths tutor|A former athlete and a famous private academy teacher fall in love|Jeon Do-yeon and Jung Kyung-ho
Tale of the Nine Tailed|A fox spirit living in the city searches for his reincarnated first love|A nine-tailed fox who once guarded a mountain meets a determined TV producer|Lee Dong-wook and Jo Bo-ah`.trim().split("\n").map(line => line.split("|"));

// Wikipedia pages to try for a picture
const face = name => [`${name} (actor)`, `${name} (actress)`, name];

// Three clues per drama; wrong answers are other dramas in the list
export default DRAMAS.flatMap(([title, clue, story, leads], i) => [
    `${clue}. Which drama is it?`, `${story}. Which drama?`, `Which drama stars ${leads} together?`
].map((q, k) => [q, [title, ...[11, 29, 47].map(step => DRAMAS[(i + step + k) % DRAMAS.length][0])], 0, `${title}: ${leads}.`, face(leads.split(" and ")[k === 1 ? 1 : 0])]));

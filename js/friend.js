/* Friend quizzes: create, answer, share, leaderboard */
(function () {
  // Only the API key needs pasting here (keep the key you already used).
  var FB = { project: "vlyne-3e07c", key: "AIzaSyDGD4UanW5QBKr4-38QqdVhxpkGAmbKI8g" };
  var live = FB.key.indexOf("YOUR_") !== 0;
  var API = "https://firestore.googleapis.com/v1/projects/" + FB.project + "/databases/(default)/documents/quizzes";
  var app = null, quiz = null, qid = null, chal = null, uid = 0;
  var TIMES = [30, 60, 120, 300, 600, 900, 1200, 1800, 2700, 3600];
  var COL = ["#ffe08a", "#bde7ff", "#ffc2e0", "#c9f7d4"];

  var CATS = [
    { id: "bf", e: "👯", n: "Best Friends", c: "#ffc2e0", q: [
      ["What do I do first when I wake up?", ["Check WhatsApp", "Scroll TikTok", "Check my bank alert", "Go back to sleep"]],
      ["What is my favourite excuse for being late?", ["Traffic", "Network", "I was already on my way", "I overslept"]],
      ["What would I do with ₦10 million today?", ["Pay my debts", "Start a business", "Travel abroad", "Disappear for a week"]],
      ["What is my biggest pet peeve in a group chat?", ["Seen but no reply", "5-minute voice notes", "Too many stickers", "Forwarded good morning messages"]],
      ["Which one am I most likely to do?", ["Cry at a movie", "Fall asleep at a party", "Get lost in my own area", "Spend my last money on food"]],
      ["What is my toxic trait?", ["Leaving people on read", "Overthinking", "Always late", "Forgetting to reply"]],
      ["What is my secret talent?", ["Dancing", "Mimicking people", "Cooking", "Winning arguments"]],
      ["Where would I go for my dream holiday?", ["Dubai", "London", "Cape Town", "Zanzibar"]],
      ["What kind of friend am I?", ["The planner", "The funny one", "The listener", "The one who is always late"]],
      ["What would I do if you called me at 2am?", ["Pick immediately", "Pick and complain", "Text back \"what?\"", "Sleep through it"]],
      ["How do I act when I am angry with a friend?", ["Go quiet", "Say it straight", "Act like nothing happened", "Post a subliminal status"]],
      ["What do I borrow and forget to return?", ["Clothes", "Charger", "Money", "Books"]],
      ["What is my role on a group outing?", ["I arrange everything", "I take the pictures", "I watch the bill", "I cancel last minute"]],
      ["What can instantly cheer me up?", ["Food", "Good gist", "Music", "Money alert"]],
      ["How do I keep secrets?", ["Like a vault", "I tell just one person", "It depends on the gist", "Please do not test me"]],
      ["What do I complain about the most?", ["Money", "Stress", "Network", "The weather"]],
      ["What would I choose for a hangout?", ["Eating out", "Watching films at home", "A party", "A long walk and gist"]],
      ["How often do I check on my friends?", ["Every day", "Weekly", "When I remember", "You check on me"]],
      ["What is my reaction to a surprise party?", ["Pure joy", "Tears", "Shy smile", "Who told you I wanted this?"]],
      ["Which emoji do I use the most?", ["😂", "😭", "❤️", "🙄"]]] },
    { id: "fd", e: "🍛", n: "Food & Naija Life", c: "#ffe08a", q: [
      ["Which soup would I eat on my last day on earth?", ["Egusi", "Ogbono", "Oha", "Efo riro"]],
      ["Jollof: party or home?", ["Party jollof, no contest", "Home jollof, always", "Any jollof is good jollof", "I prefer fried rice"]],
      ["What is my street food weakness?", ["Suya", "Roasted plantain and fish", "Akara and pap", "Shawarma"]],
      ["How do I react when NEPA takes the light?", ["Shout \u201cUp NEPA!\u201d", "Sit quietly and scroll", "Check the generator", "Go outside to chill"]],
      ["How do I take my garri?", ["Soaked with sugar and groundnut", "As eba with soup", "With milk and sugar", "I do not eat garri"]],
      ["What do I order when I am treating myself?", ["Pizza", "Rice and chicken", "Pepper soup", "Ice cream"]],
      ["How much pepper can I take?", ["None, I am a baby", "A little", "Normal", "Bring more, I am a champion"]],
      ["What is my favourite drink?", ["Chapman", "Zobo", "Malt", "Just cold water"]],
      ["What is my usual Sunday plan?", ["Church then rice", "Sleep all day", "Visit family", "Hang out with friends"]],
      ["Which breakfast would I pick?", ["Bread and egg", "Yam and egg sauce", "Akara and pap", "Just tea"]],
      ["Which swallow is my favourite?", ["Pounded yam", "Amala", "Eba", "Fufu"]],
      ["What is the first thing I pick at an owambe?", ["Jollof rice", "Small chops", "Meat", "A cold drink"]],
      ["How do I like my plantain?", ["Fried and soft", "Fried and crispy", "Roasted", "Boiled"]],
      ["Which protein would I fight for?", ["Chicken", "Beef", "Fish", "Goat meat"]],
      ["What do I drink in the morning?", ["Tea", "Coffee", "Water", "Nothing at all"]],
      ["How good am I in the kitchen?", ["Chef level", "I can survive", "Noodles only", "I burn water"]],
      ["How do I like my noodles?", ["With egg", "With lots of pepper", "Plain", "Jollof style"]],
      ["Which snack would I buy in traffic?", ["Gala", "Plantain chips", "Groundnut", "Popcorn"]],
      ["What would I do if someone took my meat?", ["Declare war", "Take theirs", "Complain for a week", "Let it go"]],
      ["Which rice wins for me?", ["Jollof", "Fried rice", "White rice and stew", "Coconut rice"]]] },
    { id: "lv", e: "💘", n: "Love & Crush", c: "#ffb3c7", q: [
      ["What is my love language?", ["Words", "Gifts", "Time together", "Touch"]],
      ["How fast do I reply to a crush?", ["Instantly", "After 10 minutes to look cool", "The next day", "I leave on read"]],
      ["What is an instant deal breaker for me?", ["Lying", "Cheating", "Disrespecting my family", "Poor hygiene"]],
      ["My perfect date is...", ["Cinema and popcorn", "Dinner by candlelight", "A beach day", "Staying in with snacks"]],
      ["What is my biggest green flag in a partner?", ["Honesty", "Loyalty", "A good sense of humour", "Kindness to everyone"]],
      ["What would I never forgive?", ["Betrayal", "Forgetting my birthday", "Ghosting", "Lying to my face"]],
      ["What is my relationship red flag?", ["Jealousy", "Overthinking", "Always busy", "Hot and cold"]],
      ["Which one describes me in love?", ["Very romantic", "Quietly loyal", "Playful and teasing", "Scared of commitment"]],
      ["What is the most romantic thing someone can do for me?", ["Surprise me with food", "Write me a message", "Plan a trip", "Remember the small things"]],
      ["What catches my attention first?", ["Smile", "Voice", "Dressing", "Intelligence"]],
      ["How do I act around someone I like?", ["Very shy", "Extra funny", "I act like I do not care", "I tell them straight"]],
      ["How often should a partner call?", ["Many times a day", "Once a day", "A few times a week", "Text is enough"]],
      ["What gift would melt my heart?", ["Flowers", "A gadget", "A handwritten letter", "Money"]],
      ["How do I apologise?", ["I say sorry at once", "I send food", "I act extra nice", "What apology?"]],
      ["How long would it take me to say \"I love you\"?", ["A few weeks", "A few months", "A year or more", "You say it first"]],
      ["What do I do when I am jealous?", ["Say it", "Go cold", "Pretend I am fine", "Start investigating"]],
      ["Which would I choose?", ["Love without money", "Money without love", "Both or nothing", "Peace and my own company"]],
      ["What is my idea of a perfect weekend with a partner?", ["Going out", "Cooking together", "Watching series", "Travelling"]],
      ["Who should make the first move?", ["Me", "The other person", "Anyone", "We stare until one gives up"]],
      ["What would ruin a first date for me?", ["Phone pressing", "Lateness", "Bragging", "Bad manners"]]] },
    { id: "fm", e: "🏠", n: "Family & Home", c: "#c9f7d4", q: [
      ["Who am I closest to at home?", ["Mum", "Dad", "My sibling", "A grandparent"]],
      ["What do I do first when I get home?", ["Eat", "Sleep", "Charge my phone", "Greet everyone and escape"]],
      ["What chore do I hate the most?", ["Washing plates", "Sweeping", "Cooking", "Laundry"]],
      ["How do I react when my parents call my full name?", ["Run", "Answer calmly while panicking", "Pretend not to hear", "Ask what I did"]],
      ["What would my mum say I do too much?", ["Sleep", "Use my phone", "Eat", "Stay out late"]],
      ["Which festive season do I love most?", ["Christmas", "Eid", "Easter", "New Year"]],
      ["What family tradition do I enjoy most?", ["Sunday lunch", "Holiday gatherings", "The family WhatsApp group", "Visiting the village"]],
      ["What is my family nickname?", ["Baby", "Chief", "Oga", "I have none"]],
      ["What is my dream house?", ["A big mansion", "A cozy flat", "A beach house", "Wherever my family is"]],
      ["Who do I call first when I have good news?", ["Mum", "Dad", "My sibling", "A friend"]],
      ["Who am I most like at home?", ["Mum", "Dad", "My sibling", "Nobody at all"]],
      ["What was I like as a child?", ["Stubborn", "Quiet", "Very talkative", "The cry baby"]],
      ["What do I do when visitors come?", ["Greet and stay", "Greet and vanish", "Serve them", "Pretend to be asleep"]],
      ["What starts the most arguments at home?", ["TV remote", "Chores", "Food", "Phone charger"]],
      ["Which home meal do I miss the most?", ["Rice and stew", "Soup and swallow", "Beans and plantain", "Yam porridge"]],
      ["What would I do if NEPA brought light at night?", ["Charge everything", "Iron clothes", "Pump water", "Keep sleeping"]],
      ["How do I behave as a sibling?", ["The peacemaker", "The troublemaker", "The boss", "The quiet one"]],
      ["What errand do I dodge the most?", ["Going to the market", "Buying something nearby", "Fetching water", "Picking someone up"]],
      ["How often do I call home?", ["Every day", "Weekly", "When I need something", "They call me first"]],
      ["What did my parents warn me about the most?", ["My friends", "My phone", "Sleeping late", "Spending money"]]] },
    { id: "hs", e: "🎓", n: "Campus & Hustle", c: "#bde7ff", q: [
      ["How do I really study?", ["The night before", "A little every day", "In a group", "Only after a test is announced"]],
      ["What do I do when the lecturer says \u201cclass dismissed\u201d?", ["Run out", "Walk out calmly", "Stay and ask questions", "Check my phone first"]],
      ["What is my biggest campus struggle?", ["Boring lectures", "Money", "Sleep", "Bad network"]],
      ["What would I buy with my first big salary?", ["A car", "The latest phone", "Land", "Invest it"]],
      ["Which side hustle would I start?", ["Selling snacks", "Freelance design", "Tutoring", "Reselling phones"]],
      ["Where do I read best?", ["The library", "My hostel", "An empty classroom", "Under a tree"]],
      ["What time do I sleep?", ["Before 10pm", "Around midnight", "After 2am", "Whenever the night allows"]],
      ["What is my dream career?", ["Doctor", "Engineer", "Business owner", "Content creator"]],
      ["What is my hidden talent?", ["Singing", "Drawing", "Cooking", "Coding"]],
      ["How do I feel on the first day of a new term?", ["Excited", "Tired already", "Nervous", "I resume in week two"]],
      ["Where do I sit in class?", ["Front", "Middle", "Back", "By the door"]],
      ["What do I do in a group assignment?", ["Lead it", "Do my part", "Show up at the end", "Just add my name"]],
      ["How do I feel before results come out?", ["Confident", "Praying hard", "I refuse to check", "Already planning my excuse"]],
      ["What gets me through a long day?", ["Food", "Music", "A nap", "Friends"]],
      ["How do I manage money till month end?", ["Budget well", "Spend then soak garri", "Call home", "I always have a plan B"]],
      ["What kind of job would I love?", ["Remote job", "Office job", "My own business", "Creative work"]],
      ["What do I do when my data finishes?", ["Buy at once", "Look for hotspot", "Wait for a bonus", "Disappear"]],
      ["How do I wake up for an early class or shift?", ["First alarm", "Fifth alarm", "Someone wakes me", "I do not sleep"]],
      ["What would I do with a free weekday?", ["Sleep", "Work on a side hustle", "Hang out", "Binge a series"]],
      ["What matters most to me in a job?", ["Pay", "Peace of mind", "Growth", "Free time"]]] },
    { id: "fn", e: "🎲", n: "Random Fun", c: "#e3d4ff", q: [
      ["If I were an animal, I would be...", ["A lion", "A cat", "A monkey", "A sloth"]],
      ["Which superpower would I choose?", ["Flying", "Invisibility", "Reading minds", "Free data forever"]],
      ["What would I do in a zombie apocalypse?", ["Lead the group", "Hide first", "Find food", "Pretend to be a zombie"]],
      ["What is my phone battery usually at?", ["Above 80%", "Around 40%", "Below 10%", "Dead"]],
      ["What would I do if I met my celebrity crush?", ["Scream", "Freeze", "Act normal and fail", "Ask for a photo"]],
      ["What is my most embarrassing moment type?", ["Waving at a stranger", "Falling in public", "Texting the wrong person", "Forgetting someone's name"]],
      ["How do I handle a bad day?", ["Eat", "Sleep", "Vent to a friend", "Pretend I am fine"]],
      ["What is my biggest guilty pleasure?", ["Reality TV", "Late-night snacks", "Online shopping", "Scrolling for hours"]],
      ["What is my dream car?", ["A Range Rover", "A Toyota Camry", "A Lexus", "Any car at all"]],
      ["What would I save first in a fire?", ["My phone", "My documents", "My laptop", "My money"]],
      ["How do I react to a cockroach?", ["Kill it", "Scream and run", "Call someone", "Move out"]],
      ["What would I do with a free day and no data?", ["Sleep", "Clean", "Visit someone", "Stare at the ceiling"]],
      ["Which would I rather be?", ["Rich", "Famous", "Very smart", "Very peaceful"]],
      ["What am I most likely to lose?", ["Keys", "Phone", "Money", "My patience"]],
      ["What time of day am I at my best?", ["Morning", "Afternoon", "Evening", "Late night"]],
      ["How do I sing in public?", ["Loudly", "Under my breath", "Only with a crowd", "Never"]],
      ["What is my biggest fear?", ["Heights", "Snakes", "Deep water", "Being broke"]],
      ["Which weather do I love?", ["Rainy and cold", "Sunny", "Cool and cloudy", "Harmattan"]],
      ["What would I do if I found ₦5,000?", ["Look for the owner", "Keep it", "Buy food", "Share it"]],
      ["How do I take pictures?", ["Selfies always", "Only when I look good", "I am the photographer", "I avoid cameras"]]] },
    { id: "sc", e: "🔬", n: "Science", c: "#ffe08a", z: 1, q: [
      ["What is the chemical symbol for water?", ["NaCl", "CO2", "H2O", "O2"], 2],
      ["Which planet is known as the Red Planet?", ["Venus", "Jupiter", "Mercury", "Mars"], 3],
      ["What gas do plants take in from the air?", ["Oxygen", "Carbon dioxide", "Helium", "Nitrogen"], 1],
      ["What is the powerhouse of the cell?", ["Vacuole", "Ribosome", "Mitochondrion", "Nucleus"], 2],
      ["At sea level, water boils at what temperature?", ["120°C", "100°C", "90°C", "80°C"], 1],
      ["What is the largest organ of the human body?", ["Brain", "Lungs", "Skin", "Liver"], 2],
      ["What force pulls objects towards the Earth?", ["Friction", "Tension", "Magnetism", "Gravity"], 3],
      ["What is the chemical symbol for gold?", ["Go", "Au", "Gd", "Ag"], 1],
      ["How many bones does a typical adult human have?", ["106", "306", "206", "256"], 2],
      ["Which blood cells help fight infection?", ["Red blood cells", "Plasma cells only", "Platelets", "White blood cells"], 3],
      ["What is the closest star to Earth?", ["Proxima Centauri", "The Sun", "Sirius", "Polaris"], 1],
      ["Which gas makes up most of Earth's air?", ["Argon", "Oxygen", "Carbon dioxide", "Nitrogen"], 3],
      ["What is the SI unit of force?", ["Pascal", "Watt", "Newton", "Joule"], 2],
      ["What is the process plants use to make food?", ["Respiration", "Fermentation", "Photosynthesis", "Digestion"], 2],
      ["What is the hardest natural substance?", ["Iron", "Granite", "Quartz", "Diamond"], 3],
      ["Which organ pumps blood around the body?", ["Heart", "Kidney", "Liver", "Stomach"], 0],
      ["What is the centre of an atom called?", ["Nucleus", "Orbit", "Electron", "Shell"], 0],
      ["Which is the largest planet in our solar system?", ["Earth", "Jupiter", "Saturn", "Neptune"], 1],
      ["What travels fastest?", ["A rocket", "Light", "A jet", "Sound"], 1],
      ["Which vitamin does skin make from sunlight?", ["Vitamin K", "Vitamin A", "Vitamin C", "Vitamin D"], 3]] },
    { id: "hi", e: "🏛️", n: "History", c: "#bde7ff", z: 1, q: [
      ["In which year did Nigeria gain independence?", ["1960", "1963", "1957", "1970"], 0],
      ["Who was the first President of the United States?", ["Abraham Lincoln", "George Washington", "John Adams", "Thomas Jefferson"], 1],
      ["In which year did the Second World War end?", ["1950", "1939", "1918", "1945"], 3],
      ["Which ancient people built the pyramids of Giza?", ["Greeks", "Egyptians", "Persians", "Romans"], 1],
      ["Who was South Africa's first Black president?", ["Desmond Tutu", "Nelson Mandela", "Thabo Mbeki", "Jacob Zuma"], 1],
      ["In which year did the First World War begin?", ["1939", "1905", "1920", "1914"], 3],
      ["The Great Wall is found in which country?", ["China", "India", "Mongolia", "Japan"], 0],
      ["Who was the first person to walk on the Moon?", ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "John Glenn"], 0],
      ["Which West African country gained independence from Britain in 1957?", ["Ghana", "Nigeria", "Sierra Leone", "The Gambia"], 0],
      ["In which year did the Berlin Wall fall?", ["1979", "1989", "1991", "1961"], 1],
      ["Which empire was ruled by Mansa Musa?", ["Benin", "Songhai", "Ghana", "Mali"], 3],
      ["Which city was famous for bronze artworks in West Africa?", ["Benin City", "Accra", "Timbuktu", "Dakar"], 0],
      ["Who was Nigeria's first Prime Minister?", ["Ahmadu Bello", "Nnamdi Azikiwe", "Abubakar Tafawa Balewa", "Obafemi Awolowo"], 2],
      ["In which year did the Nigerian Civil War end?", ["1967", "1966", "1970", "1975"], 2],
      ["Which ship sank on its first voyage in 1912?", ["Lusitania", "Britannic", "Titanic", "Mayflower"], 2],
      ["Who led India's non-violent independence movement?", ["Jawaharlal Nehru", "B. R. Ambedkar", "Mahatma Gandhi", "Subhas Bose"], 2],
      ["Which empire was ruled from Rome?", ["Roman Empire", "Ottoman Empire", "Mongol Empire", "Aztec Empire"], 0],
      ["In which year did Lagos stop being Nigeria's capital?", ["1999", "1976", "1960", "1991"], 3],
      ["Who sailed to the Americas in 1492?", ["Christopher Columbus", "Vasco da Gama", "Ferdinand Magellan", "James Cook"], 0],
      ["In which country did the Industrial Revolution begin?", ["Britain", "Germany", "United States", "France"], 0]] },
    { id: "ge", e: "🌍", n: "Geography", c: "#ffc2e0", z: 1, q: [
      ["What is the capital of Nigeria?", ["Abuja", "Kano", "Lagos", "Ibadan"], 0],
      ["Which is the largest ocean?", ["Arctic", "Indian", "Pacific", "Atlantic"], 2],
      ["What is the capital of Ghana?", ["Abidjan", "Lomé", "Accra", "Kumasi"], 2],
      ["Which is the largest hot desert?", ["Gobi", "Namib", "Sahara", "Kalahari"], 2],
      ["How many continents are usually counted?", ["7", "6", "8", "5"], 0],
      ["What is the capital of Japan?", ["Osaka", "Kyoto", "Seoul", "Tokyo"], 3],
      ["Which mountain is the highest above sea level?", ["Everest", "Kilimanjaro", "Denali", "K2"], 0],
      ["Which is the largest country by area?", ["United States", "Russia", "China", "Canada"], 1],
      ["Which river flows through Egypt?", ["Nile", "Niger", "Congo", "Zambezi"], 0],
      ["The River Niger meets which river at Lokoja?", ["Benue", "Cross River", "Kaduna", "Ogun"], 0],
      ["What is the capital of Kenya?", ["Kigali", "Kampala", "Mombasa", "Nairobi"], 3],
      ["Which country is shaped like a boot?", ["Greece", "Spain", "Portugal", "Italy"], 3],
      ["What is the capital of Australia?", ["Melbourne", "Canberra", "Perth", "Sydney"], 1],
      ["Which is the smallest country in the world?", ["San Marino", "Malta", "Monaco", "Vatican City"], 3],
      ["Mount Kilimanjaro is in which country?", ["Kenya", "Uganda", "Ethiopia", "Tanzania"], 3],
      ["What is the capital of Canada?", ["Vancouver", "Montreal", "Toronto", "Ottawa"], 3],
      ["Which continent has the most countries?", ["Europe", "Asia", "South America", "Africa"], 3],
      ["Which country has the city of Cairo?", ["Egypt", "Morocco", "Libya", "Sudan"], 0],
      ["What imaginary line divides north from south?", ["Equator", "Prime Meridian", "Date Line", "Tropic of Cancer"], 0],
      ["What is the capital of France?", ["Lyon", "Marseille", "Paris", "Nice"], 2]] },
    { id: "ed", e: "📚", n: "Education", c: "#c9f7d4", z: 1, q: [
      ["How many letters are in the English alphabet?", ["26", "25", "24", "28"], 0],
      ["What does a thesaurus mainly give you?", ["Dates", "Synonyms", "Maps", "Formulas"], 1],
      ["What is the first university degree usually called?", ["Doctorate", "Diploma", "Bachelor's", "Master's"], 2],
      ["What does PhD stand for?", ["Public Health Degree", "Doctor of Philosophy", "Professor of History", "Doctor of Physics"], 1],
      ["What does WAEC stand for?", ["World Academic Exam Council", "West African Education Centre", "West African Entry College", "West African Examinations Council"], 3],
      ["What does JAMB mainly handle in Nigeria?", ["Teacher salaries", "University admission exams", "Primary school fees", "Passports"], 1],
      ["What is a book of maps called?", ["Almanac", "Atlas", "Index", "Anthology"], 1],
      ["Which part of a book lists topics with page numbers at the back?", ["Index", "Preface", "Cover", "Glossary"], 0],
      ["What is a life story written by the person called?", ["Novel", "Autobiography", "Memoir of another", "Biography"], 1],
      ["Which instrument measures angles?", ["Compass", "Protractor", "Thermometer", "Ruler"], 1],
      ["What is the study of living things called?", ["Physics", "Sociology", "Biology", "Geology"], 2],
      ["What is the study of money, goods and choices called?", ["Ethics", "Statistics", "Economics", "Ecology"], 2],
      ["What does a glossary contain?", ["Author photos", "Word meanings", "Page numbers only", "Exam answers"], 1],
      ["How many sides does a hexagon have?", ["8", "7", "5", "6"], 3],
      ["What do you call the head of a university faculty?", ["Porter", "Bursar", "Dean", "Registrar"], 2],
      ["What is a final-year research paper often called?", ["Project or thesis", "Syllabus", "Transcript", "Prospectus"], 0],
      ["Which document lists what a course will cover?", ["Transcript", "Receipt", "Syllabus", "Certificate"], 2],
      ["Which document shows your grades?", ["Prospectus", "Syllabus", "Timetable", "Transcript"], 3],
      ["What does ICT stand for?", ["International Code of Teaching", "Information and Communication Technology", "Integrated Class Test", "Internet and Computer Training"], 1],
      ["How many years are in a century?", ["10", "100", "50", "1000"], 1]] },
    { id: "po", e: "🗳️", n: "Politics", c: "#e3d4ff", z: 1, q: [
      ["What is rule by the people called?", ["Democracy", "Monarchy", "Autocracy", "Theocracy"], 0],
      ["Which arm of government makes laws?", ["Executive", "Police", "Judiciary", "Legislature"], 3],
      ["Which arm of government interprets laws?", ["Legislature", "Judiciary", "Executive", "Cabinet"], 1],
      ["How many states does Nigeria have?", ["32", "30", "36", "40"], 2],
      ["How many senators are in Nigeria's Senate?", ["120", "100", "109", "360"], 2],
      ["How many seats does Nigeria's House of Representatives have?", ["435", "360", "109", "306"], 1],
      ["How many permanent members has the UN Security Council?", ["15", "10", "5", "7"], 2],
      ["What is a country's basic law called?", ["Budget", "Manifesto", "Treaty", "Constitution"], 3],
      ["Which body conducts national elections in Nigeria?", ["INEC", "NCC", "NAFDAC", "EFCC"], 0],
      ["How many stars are on the US flag?", ["48", "13", "50", "52"], 2],
      ["What is a country ruled by a king or queen called?", ["Republic", "Federation", "Oligarchy", "Monarchy"], 3],
      ["What is a party's published set of promises called?", ["Gazette", "Manifesto", "Charter", "Constitution"], 1],
      ["Where are the UN headquarters?", ["London", "Paris", "New York", "Geneva"], 2],
      ["Who usually presides over Nigeria's Senate?", ["Chief Justice", "Senate President", "Vice President of the party", "Speaker"], 1],
      ["Who leads the Nigerian House of Representatives?", ["Speaker", "Chief Whip only", "Senate President", "Governor"], 0],
      ["What is a direct public vote on one question called?", ["Census", "Caucus", "Referendum", "Primary"], 2],
      ["Where is the African Union's headquarters?", ["Addis Ababa", "Abuja", "Nairobi", "Cairo"], 0],
      ["Who is the head of a Nigerian state government?", ["Chairman", "Governor", "Minister", "Senator"], 1],
      ["What does a budget set out?", ["Election results", "Voting districts", "Court rulings", "Planned income and spending"], 3],
      ["What is a system with national and state governments called?", ["Unitarism", "Feudalism", "Anarchy", "Federalism"], 3]] },
    { id: "fb", e: "⚽", n: "Football", c: "#ffe08a", z: 1, q: [
      ["How many players does a team start with?", ["9", "11", "12", "10"], 1],
      ["How long is a standard match before stoppage time?", ["60 minutes", "100 minutes", "80 minutes", "90 minutes"], 3],
      ["Which country won the 2022 World Cup?", ["France", "Croatia", "Brazil", "Argentina"], 3],
      ["Which country has won the most men's World Cups?", ["Italy", "Argentina", "Brazil", "Germany"], 2],
      ["What are Nigeria's men's team called?", ["Indomitable Lions", "Black Stars", "Bafana Bafana", "Super Eagles"], 3],
      ["Which card sends a player off?", ["Blue", "Yellow", "Green", "Red"], 3],
      ["How far is a penalty spot from goal?", ["10 yards", "12 yards", "6 yards", "18 yards"], 1],
      ["Who may handle the ball inside their own box?", ["Goalkeeper", "Striker", "Defender", "Captain"], 0],
      ["Which club plays at Old Trafford?", ["Manchester United", "Arsenal", "Chelsea", "Liverpool"], 0],
      ["Which club plays at the Camp Nou?", ["Valencia", "Barcelona", "Sevilla", "Real Madrid"], 1],
      ["Which country hosted the 2010 World Cup?", ["Brazil", "Germany", "South Africa", "Russia"], 2],
      ["What is three goals by one player called?", ["Treble chance", "Hat-trick", "Brace", "Clean sheet"], 1],
      ["Where is the Premier League played?", ["Italy", "England", "Scotland", "Spain"], 1],
      ["Which club plays at Anfield?", ["Liverpool", "Newcastle", "Leeds", "Everton"], 0],
      ["In which year did Nigeria win Olympic football gold?", ["2000", "1994", "2008", "1996"], 3],
      ["What is it called when a team concedes no goals?", ["Own goal", "Clean sheet", "Walkover", "Hat-trick"], 1],
      ["Which player is nicknamed CR7?", ["Lionel Messi", "Neymar", "Cristiano Ronaldo", "Kylian Mbappé"], 2],
      ["How does play restart after the ball crosses the touchline?", ["Goal kick", "Throw-in", "Corner", "Drop ball"], 1],
      ["How often is the World Cup held?", ["Every 3 years", "Every 5 years", "Every 4 years", "Every 2 years"], 2],
      ["Which club plays at the Santiago Bernabéu?", ["Real Madrid", "Barcelona", "Atlético Madrid", "Porto"], 0]] },
    { id: "bb", e: "🏀", n: "Basketball", c: "#bde7ff", z: 1, q: [
      ["How many players per team are on court?", ["5", "7", "4", "6"], 0],
      ["How many points is a shot beyond the arc worth?", ["4", "2", "1", "3"], 3],
      ["How many points is a free throw worth?", ["0", "3", "2", "1"], 3],
      ["What does NBA stand for?", ["National Ball Alliance", "National Basketball Association", "North Basketball Agency", "New Basketball Association"], 1],
      ["How long is an NBA quarter?", ["12 minutes", "15 minutes", "10 minutes", "20 minutes"], 0],
      ["How high is a regulation rim?", ["9 feet", "11 feet", "12 feet", "10 feet"], 3],
      ["Which team did Michael Jordan win six titles with?", ["Celtics", "Lakers", "Wizards", "Chicago Bulls"], 3],
      ["How long is the NBA shot clock?", ["30 seconds", "20 seconds", "24 seconds", "35 seconds"], 2],
      ["Moving without dribbling is called what?", ["Screening", "Carrying", "Travelling", "Charging"], 2],
      ["Which player is nicknamed King James?", ["James Harden", "LeBron James", "Stephen Curry", "Kevin Durant"], 1],
      ["Which team does Stephen Curry famously play for?", ["Golden State Warriors", "Miami Heat", "Bulls", "Knicks"], 0],
      ["Which Nigerian-born centre was nicknamed The Dream?", ["Joel Embiid", "Al-Farouq Aminu", "Dikembe Mutombo", "Hakeem Olajuwon"], 3],
      ["What is grabbing a missed shot called?", ["Steal", "Rebound", "Block", "Assist"], 1],
      ["A pass leading directly to a score is a what?", ["Rebound", "Screen", "Assist", "Dunk"], 2],
      ["Who is credited with inventing basketball?", ["William Morgan", "Walter Camp", "James Naismith", "Abner Doubleday"], 2],
      ["Which team plays home games in Boston?", ["Bucks", "Suns", "Nets", "Celtics"], 3],
      ["Which player was known as the Black Mamba?", ["Allen Iverson", "Shaquille O'Neal", "Kobe Bryant", "Dwyane Wade"], 2],
      ["What is slamming the ball through the rim called?", ["Hook", "Dunk", "Layup", "Floater"], 1],
      ["How many fouls disqualify an NBA player?", ["5", "7", "4", "6"], 3],
      ["Which country is Giannis Antetokounmpo's birthplace?", ["Serbia", "Nigeria", "Spain", "Greece"], 3]] },
    { id: "bs", e: "⚾", n: "Baseball", c: "#ffc2e0", z: 1, q: [
      ["How many players does a team field on defence?", ["10", "11", "8", "9"], 3],
      ["How many strikes make an out?", ["3", "2", "5", "4"], 0],
      ["How many balls give a batter a walk?", ["4", "5", "6", "3"], 0],
      ["How many outs end a half-inning?", ["3", "4", "6", "2"], 0],
      ["How many innings are in a standard pro game?", ["10", "12", "7", "9"], 3],
      ["How many bases are there, counting home plate?", ["3", "5", "2", "4"], 3],
      ["What is a hit that lets the batter score on it called?", ["Bunt", "Double", "Home run", "Walk"], 2],
      ["What is a home run with all bases loaded called?", ["Cycle", "Triple play", "Perfect game", "Grand slam"], 3],
      ["Who throws the ball to the batter?", ["Pitcher", "Catcher", "Shortstop", "Umpire"], 0],
      ["Who crouches behind home plate to receive pitches?", ["Pitcher", "Catcher", "Coach", "First baseman"], 1],
      ["Who calls balls and strikes?", ["Manager", "Umpire", "Scorer", "Referee"], 1],
      ["What is the MLB championship called?", ["World Series", "Stanley Cup", "Grand Final", "Super Bowl"], 0],
      ["Which team is based in the Bronx?", ["Mets", "Red Sox", "Cubs", "New York Yankees"], 3],
      ["Which player was nicknamed the Bambino?", ["Hank Aaron", "Joe DiMaggio", "Willie Mays", "Babe Ruth"], 3],
      ["Who broke MLB's colour barrier in 1947?", ["Satchel Paige", "Willie Mays", "Jackie Robinson", "Larry Doby"], 2],
      ["Where do the Red Sox play?", ["Yankee Stadium", "Wrigley Field", "Dodger Stadium", "Fenway Park"], 3],
      ["Which Japanese star both pitches and hits?", ["Ichiro Suzuki", "Shohei Ohtani", "Hideki Matsui", "Yu Darvish"], 1],
      ["What is taking a base while the pitcher is throwing called?", ["Error", "Sacrifice", "Stolen base", "Balk"], 2],
      ["Which position plays between second and third base?", ["Right fielder", "First baseman", "Shortstop", "Catcher"], 2],
      ["What does a batter swing?", ["Club", "Racket", "Bat", "Stick"], 2]] },
    { id: "tn", e: "🎾", n: "Tennis", c: "#c9f7d4", z: 1, q: [
      ["What is a score of zero called?", ["Love", "Blank", "Nil", "Duck"], 0],
      ["Which Grand Slam is played on grass?", ["US Open", "Australian Open", "Wimbledon", "French Open"], 2],
      ["Which Grand Slam is played on clay?", ["US Open", "French Open", "Australian Open", "Wimbledon"], 1],
      ["How many Grand Slam events are held each year?", ["6", "5", "3", "4"], 3],
      ["What is the score 40-40 called?", ["Let", "Tie", "Match point", "Deuce"], 3],
      ["What is an unreturned legal serve called?", ["Volley", "Let", "Ace", "Fault"], 2],
      ["What follows 15 in a game's scoring?", ["25", "40", "20", "30"], 3],
      ["What are two missed serves in a row called?", ["Let", "Double fault", "Deuce", "Break"], 1],
      ["Which city hosts the French Open?", ["Melbourne", "London", "Paris", "New York"], 2],
      ["Which city hosts the Australian Open?", ["Sydney", "Melbourne", "Brisbane", "Perth"], 1],
      ["Which player is from Switzerland?", ["Rafael Nadal", "Andy Murray", "Novak Djokovic", "Roger Federer"], 3],
      ["Which player is known as the King of Clay?", ["Rafael Nadal", "Sampras", "Federer", "Agassi"], 0],
      ["Novak Djokovic represents which country?", ["Switzerland", "Serbia", "Austria", "Croatia"], 1],
      ["Serena Williams represented which country?", ["Australia", "Britain", "Jamaica", "United States"], 3],
      ["What is hitting the ball before it bounces called?", ["Drop shot", "Volley", "Slice", "Lob"], 1],
      ["How many players are in a doubles match?", ["3", "6", "4", "2"], 2],
      ["What do you hit the ball with?", ["Club", "Bat", "Paddle board", "Racket"], 3],
      ["Winning your opponent's service game is called a what?", ["Rally", "Ace", "Hold", "Break"], 3],
      ["What is a high ball hit over an opponent called?", ["Smash", "Chip", "Serve", "Lob"], 3],
      ["What is a serve that clips the net and lands in called?", ["Let", "Ace", "Point", "Fault"], 0]] },
    { id: "mu", e: "🎵", n: "Music", c: "#e3d4ff", z: 1, q: [
      ["How many strings does a standard guitar have?", ["5", "8", "4", "6"], 3],
      ["How many keys does a full-size piano have?", ["76", "100", "66", "88"], 3],
      ["Who is known as the King of Pop?", ["Elvis Presley", "Michael Jackson", "Prince", "Usher"], 1],
      ["Who pioneered Afrobeat?", ["King Sunny Ade", "Burna Boy", "Fela Kuti", "2Baba"], 2],
      ["Which Nigerian artist is nicknamed Starboy?", ["Wizkid", "Olamide", "Rema", "Davido"], 0],
      ["Which artist calls himself the African Giant?", ["Phyno", "Burna Boy", "Timaya", "Asake"], 1],
      ["Which singer released the song \"Calm Down\"?", ["Rema", "Omah Lay", "Fireboy", "Joeboy"], 0],
      ["Which band was John Lennon in?", ["Queen", "ABBA", "The Rolling Stones", "The Beatles"], 3],
      ["Who was Queen's famous lead singer?", ["David Bowie", "Mick Jagger", "Elton John", "Freddie Mercury"], 3],
      ["Which instrument has black and white keys?", ["Piano", "Trumpet", "Violin", "Flute"], 0],
      ["Which instrument is played with a bow?", ["Harp", "Clarinet", "Violin", "Banjo"], 2],
      ["The talking drum is strongly linked to which people?", ["Berber", "Maasai", "Zulu", "Yoruba"], 3],
      ["Which country is reggae from?", ["Cuba", "Brazil", "Ghana", "Jamaica"], 3],
      ["Which music style started in the Bronx in the 1970s?", ["Hip hop", "Country", "Jazz", "Salsa"], 0],
      ["How many notes are in a major scale before it repeats?", ["7", "8", "5", "12"], 0],
      ["A group of four performers is called a what?", ["Trio", "Quintet", "Duo", "Quartet"], 3],
      ["Who is nicknamed Queen Bey?", ["Shakira", "Rihanna", "Beyoncé", "Adele"], 2],
      ["Which singer is from Barbados?", ["SZA", "Nicki Minaj", "Tems", "Rihanna"], 3],
      ["What does a conductor lead?", ["Recording label", "Rap battle", "Radio show", "Orchestra"], 3],
      ["Singing without instruments is called what?", ["Falsetto", "A cappella", "Karaoke", "Remix"], 1]] },
    { id: "mv", e: "🎬", n: "Movies & TV", c: "#ffe08a", z: 1, q: [
      ["What is Nigeria's film industry called?", ["Ghallywood", "Lollywood", "Nollywood", "Naijawood"], 2],
      ["Which city is the home of Hollywood?", ["Los Angeles", "Chicago", "Miami", "New York"], 0],
      ["Which film features the country of Wakanda?", ["Avatar", "Aquaman", "Black Panther", "Dune"], 2],
      ["In which film does Simba appear?", ["Zootopia", "Madagascar", "Tarzan", "The Lion King"], 3],
      ["Who directed Titanic?", ["James Cameron", "Christopher Nolan", "Peter Jackson", "Steven Spielberg"], 0],
      ["Which school does Harry Potter attend?", ["Xavier's", "Nevermore", "Hogwarts", "Brakebills"], 2],
      ["What is Spider-Man's real name?", ["Tony Stark", "Clark Kent", "Bruce Wayne", "Peter Parker"], 3],
      ["Which film series features Darth Vader?", ["Alien", "Star Wars", "Star Trek", "The Matrix"], 1],
      ["What are the main awards in film called?", ["Oscars", "Emmys", "Grammys", "Tonys"], 0],
      ["Which toy cowboy stars in Toy Story?", ["Andy", "Buzz", "Woody", "Rex"], 2],
      ["Who played Iron Man in the Marvel films?", ["Mark Ruffalo", "Chris Hemsworth", "Chris Evans", "Robert Downey Jr."], 3],
      ["Which sisters star in Frozen?", ["Moana and Tala", "Tiana and Lottie", "Elsa and Anna", "Merida and Elinor"], 2],
      ["Which series is set around the Iron Throne?", ["Merlin", "Vikings", "The Witcher", "Game of Thrones"], 3],
      ["What colour pill does Neo take in The Matrix?", ["White", "Red", "Blue", "Green"], 1],
      ["Which animated ogre lives in a swamp?", ["Hulk", "Shrek", "Sulley", "Grinch"], 1],
      ["Which country are K-dramas from?", ["South Korea", "Thailand", "China", "Japan"], 0],
      ["What is Batman's city?", ["Central City", "Star City", "Metropolis", "Gotham"], 3],
      ["Which fish is Nemo?", ["Pufferfish", "Goldfish", "Blue tang", "Clownfish"], 3],
      ["Who is the villain in The Lion King?", ["Hades", "Ursula", "Scar", "Jafar"], 2],
      ["What do you call the person who leads the filming?", ["Director", "Producer's driver", "Editor", "Extra"], 0]] },
    { id: "gm", e: "🎮", n: "Gaming", c: "#bde7ff", z: 1, q: [
      ["Which company makes the PlayStation?", ["Sony", "Nintendo", "Sega", "Microsoft"], 0],
      ["Which company makes the Xbox?", ["Atari", "Sony", "Apple", "Microsoft"], 3],
      ["Who is Nintendo's famous plumber?", ["Crash", "Mario", "Link", "Sonic"], 1],
      ["What colour is Sonic the Hedgehog?", ["Yellow", "Red", "Green", "Blue"], 3],
      ["In which game do you build with blocks and fight Creepers?", ["Roblox Tycoon", "Minecraft", "Terraria", "Fortnite"], 1],
      ["Which puzzle game uses falling blocks?", ["Pac-Man", "Tetris", "Snake", "Pong"], 1],
      ["Which character eats dots while avoiding ghosts?", ["Mario", "Frogger", "Pac-Man", "Kirby"], 2],
      ["Who is the hero of The Legend of Zelda?", ["Link", "Ganon", "Zelda", "Epona"], 0],
      ["Which series was formerly called FIFA by EA?", ["EA Sports FC", "Football Manager", "PES", "eFootball"], 0],
      ["In chess, which piece moves in an L shape?", ["Bishop", "Knight", "Rook", "Queen"], 1],
      ["How many squares are on a chessboard?", ["64", "100", "49", "81"], 0],
      ["Which game has a battle bus?", ["PUBG", "Apex Legends", "Free Fire", "Fortnite"], 3],
      ["Which is Pokémon's electric mascot?", ["Charmander", "Eevee", "Squirtle", "Pikachu"], 3],
      ["What does NPC mean?", ["Non-player character", "Next play chance", "No points counted", "New player code"], 0],
      ["Which series features Los Santos?", ["Mafia", "Grand Theft Auto", "Need for Speed", "Watch Dogs"], 1],
      ["Who is the heroine of Tomb Raider?", ["Aloy", "Jill Valentine", "Lara Croft", "Samus Aran"], 2],
      ["Which series features Kratos?", ["Doom", "God of War", "Diablo", "Halo"], 1],
      ["What does a health bar show?", ["Score multiplier", "Battery level", "Remaining life", "Internet speed"], 2],
      ["Which app game asks you to match sweets?", ["Angry Birds", "Candy Crush", "Subway Surfers", "Temple Run"], 1],
      ["Master Chief is the hero of which series?", ["Titanfall", "Destiny", "Gears of War", "Halo"], 3]] },
    { id: "an", e: "🎌", n: "Anime", c: "#ffc2e0", z: 1, q: [
      ["What is Naruto's dream?", ["Become a Samurai", "Become a Kazekage", "Become Hokage", "Become a Jonin"], 2],
      ["What is Goku's Saiyan birth name?", ["Raditz", "Kakarot", "Bardock", "Vegeta"], 1],
      ["What does Luffy want to become?", ["Fleet Admiral", "God of the Sea", "King of the Pirates", "World's Strongest Swordsman"], 2],
      ["What is the name of Eren's hometown?", ["Shiganshina", "Trost", "Mitras", "Liberio"], 0],
      ["What object does Light discover?", ["A Death Note", "A mysterious watch", "A magic ring", "A cursed sword"], 0],
      ["What happens to Tanjiro's sister Nezuko?", ["She becomes a Hashira", "She disappears", "She becomes a demon slayer", "She becomes a demon"], 3],
      ["What is Izuku Midoriya commonly called?", ["Deku", "Dynamight", "Shoto", "Eraser"], 0],
      ["What kind of supernatural being does Ichigo become?", ["Quincy Emperor", "Demon Lord", "Hollow King", "Soul Reaper"], 3],
      ["Whose finger does Yuji swallow?", ["Gojo's", "Sukuna's", "Megumi's", "Geto's"], 1],
      ["How many punches does Saitama usually need to defeat an ordinary opponent?", ["Ten", "One thousand", "One hundred", "One"], 3],
      ["What does Kaneki become after his operation?", ["A ghoul", "A vampire", "A demon slayer", "A titan"], 0],
      ["What is Edward Elric's profession?", ["State Alchemist", "Homunculus", "Military General", "Doctor"], 0],
      ["Who is Gon searching for?", ["His teacher", "His brother", "His father", "His grandfather"], 2],
      ["What position does Asta dream of obtaining?", ["Wizard King", "Captain of the Bulls", "Magic Emperor's Guard", "King of Spades"], 0],
      ["Which sport does Hinata play?", ["Football", "Tennis", "Basketball", "Volleyball"], 3],
      ["What special ability does Anya possess?", ["Telepathy", "Teleportation", "Invisibility", "Time travel"], 0],
      ["What devil is Denji merged with?", ["Fox Devil", "Control Devil", "Chainsaw Devil", "Gun Devil"], 2],
      ["What type of magic does Natsu use?", ["Celestial Spirit Magic", "Fire Dragon Slayer Magic", "Take Over Magic", "Ice Make Magic"], 1],
      ["What is Kirito's real first name?", ["Nobuyuki", "Klein", "Akihiko", "Kazuto"], 3],
      ["What is Senku passionate about?", ["Magic", "Swordsmanship", "Science", "Music"], 2]] },
    { id: "tc", e: "💻", n: "Technology", c: "#c9f7d4", z: 1, q: [
      ["What does CPU stand for?", ["Central Program Utility", "Central Processing Unit", "Computer Power Unit", "Core Printing Unit"], 1],
      ["Who co-founded Microsoft?", ["Bill Gates", "Elon Musk", "Steve Jobs", "Larry Page"], 0],
      ["Who co-founded Apple with Steve Wozniak?", ["Tim Cook", "Jeff Bezos", "Bill Gates", "Steve Jobs"], 3],
      ["What does WWW stand for?", ["World Web Window", "Web Without Wires", "World Wide Web", "Wide World Wire"], 2],
      ["Which company makes the Android system?", ["Nokia", "Intel", "Apple", "Google"], 3],
      ["What does RAM mainly do?", ["Holds data in use", "Prints files", "Cools the device", "Charges the battery"], 0],
      ["What is a program that harms a computer called?", ["Freeware", "Malware", "Firmware", "Hardware"], 1],
      ["What does USB stand for?", ["Universal Signal Box", "User Storage Bank", "Universal Serial Bus", "United System Board"], 2],
      ["Which of these is an input device?", ["Keyboard", "Monitor", "Speaker", "Printer"], 0],
      ["Which of these is a web browser?", ["Excel", "Windows", "Photoshop", "Chrome"], 3],
      ["How many bits are in a byte?", ["10", "8", "4", "16"], 1],
      ["What does Wi-Fi provide?", ["Wired power", "Screen light", "File printing", "Wireless networking"], 3],
      ["What does AI stand for?", ["Active interface", "Artificial intelligence", "Applied index", "Automatic internet"], 1],
      ["Which language mainly structures web pages?", ["SQL", "C", "HTML", "Assembly"], 2],
      ["Which company makes the iPhone?", ["Samsung", "Tecno", "Huawei", "Apple"], 3],
      ["What should a strong password be?", ["123456", "Your birthday", "Your name", "Long and unique"], 3],
      ["What is a fake message that steals login details called?", ["Phishing", "Booting", "Caching", "Streaming"], 0],
      ["What does GPS help you find?", ["Your password", "Your location", "Your age", "Your battery"], 1],
      ["Where are files saved when you use \"the cloud\"?", ["Your charger", "Rain clouds", "The keyboard", "Remote servers"], 3],
      ["Which key combination usually copies on Windows?", ["Ctrl+C", "Ctrl+Z", "Ctrl+P", "Ctrl+V"], 0]] },
    { id: "ma", e: "➗", n: "Maths", c: "#e3d4ff", z: 1, q: [
      ["What is 7 × 8?", ["48", "56", "64", "54"], 1],
      ["What is 15% of 200?", ["20", "15", "35", "30"], 3],
      ["What is the square root of 144?", ["12", "11", "14", "16"], 0],
      ["What do the angles of a triangle add up to?", ["270°", "180°", "360°", "90°"], 1],
      ["Which of these is a prime number?", ["21", "27", "17", "15"], 2],
      ["What is 9 squared?", ["18", "99", "81", "72"], 2],
      ["What is 100 ÷ 4?", ["25", "40", "24", "20"], 0],
      ["What is Pi to two decimal places?", ["3.12", "3.16", "3.41", "3.14"], 3],
      ["What is half of 3/4?", ["3/2", "3/8", "1/4", "2/3"], 1],
      ["What is 2 to the power of 5?", ["25", "10", "32", "64"], 2],
      ["How many degrees are in a full turn?", ["360", "90", "180", "270"], 0],
      ["What is 6 + 4 × 3?", ["13", "22", "18", "30"], 2],
      ["How many sides does a pentagon have?", ["6", "4", "8", "5"], 3],
      ["What is the average of 4, 8 and 12?", ["10", "8", "12", "6"], 1],
      ["If x + 9 = 20, what is x?", ["29", "11", "12", "9"], 1],
      ["What is the perimeter of a square with side 6?", ["18", "24", "36", "12"], 1],
      ["What is 0.5 as a percentage?", ["5%", "50%", "0.5%", "500%"], 1],
      ["What is the next number: 2, 4, 8, 16?", ["32", "24", "30", "20"], 0],
      ["What does the Roman numeral X mean?", ["5", "100", "50", "10"], 3],
      ["How many minutes are in 3 hours?", ["120", "200", "180", "300"], 2]] },
    { id: "en", e: "✍️", n: "English", c: "#ffe08a", z: 1, q: [
      ["What is the plural of \"child\"?", ["Childs", "Childes", "Childrens", "Children"], 3],
      ["Which word is a verb?", ["Blue", "Table", "Run", "Quickly"], 2],
      ["What is the opposite of \"ancient\"?", ["Modern", "Historic", "Antique", "Old"], 0],
      ["Which word means the same as \"happy\"?", ["Angry", "Joyful", "Gloomy", "Tired"], 1],
      ["What is the past tense of \"go\"?", ["Gone", "Goed", "Going", "Went"], 3],
      ["Which is spelled correctly?", ["Receeve", "Recive", "Receive", "Recieve"], 2],
      ["What describes a noun?", ["Conjunction", "Verb", "Adverb", "Adjective"], 3],
      ["Which punctuation ends a question?", ["Question mark", "Full stop", "Comma", "Colon"], 0],
      ["What is the plural of \"mouse\" (the animal)?", ["Mices", "Mousies", "Mice", "Mouses"], 2],
      ["Who wrote \"Romeo and Juliet\"?", ["Jane Austen", "Mark Twain", "Charles Dickens", "William Shakespeare"], 3],
      ["Who wrote \"Things Fall Apart\"?", ["Buchi Emecheta", "Chinua Achebe", "Wole Soyinka", "Ben Okri"], 1],
      ["Which Nigerian won the 1986 Nobel Prize in Literature?", ["Wole Soyinka", "J. P. Clark", "Chimamanda Adichie", "Chinua Achebe"], 0],
      ["Which word joins clauses?", ["Jump", "And", "Slowly", "Green"], 1],
      ["Which is a proper noun?", ["Teacher", "City", "River", "Lagos"], 3],
      ["\"As brave as a lion\" is an example of what?", ["Simile", "Irony", "Pun", "Metaphor"], 0],
      ["What is the past tense of \"eat\"?", ["Ate", "Eaten", "Eating", "Eated"], 0],
      ["Which article goes before \"hour\"?", ["Some", "A", "An", "Many"], 2],
      ["What is a word that sounds like another called?", ["Homophone", "Acronym", "Antonym", "Synonym"], 0],
      ["Which word is an adverb?", ["Softness", "Soften", "Soft", "Softly"], 3],
      ["Who wrote \"Half of a Yellow Sun\"?", ["Sefi Atta", "Flora Nwapa", "Chimamanda Ngozi Adichie", "Ayobami Adebayo"], 2]] },
    { id: "na", e: "🦁", n: "Animals & Nature", c: "#bde7ff", z: 1, q: [
      ["What is the largest animal alive?", ["Elephant", "Whale shark", "Blue whale", "Giraffe"], 2],
      ["Which is the fastest land animal?", ["Cheetah", "Gazelle", "Lion", "Horse"], 0],
      ["Which is the tallest land animal?", ["Elephant", "Giraffe", "Ostrich", "Camel"], 1],
      ["What is a baby frog called?", ["Tadpole", "Cub", "Kid", "Larva fish"], 0],
      ["Which mammal can truly fly?", ["Penguin", "Bat", "Flying squirrel", "Ostrich"], 1],
      ["How many legs does a spider have?", ["6", "10", "12", "8"], 3],
      ["How many legs does an insect have?", ["10", "4", "8", "6"], 3],
      ["What is a group of lions called?", ["Pride", "Herd", "Pack", "School"], 0],
      ["Which bird is the largest alive?", ["Emu", "Eagle", "Ostrich", "Albatross"], 2],
      ["What do bees make?", ["Milk", "Latex", "Honey", "Silk"], 2],
      ["Which animal is known for changing colour?", ["Tortoise", "Chameleon", "Goat", "Rabbit"], 1],
      ["What is an animal that eats only plants called?", ["Herbivore", "Parasite", "Carnivore", "Omnivore"], 0],
      ["Which part of a plant takes in water from soil?", ["Leaf", "Root", "Fruit", "Flower"], 1],
      ["What does a caterpillar become?", ["Bee", "Butterfly", "Dragonfly", "Beetle"], 1],
      ["What is a baby goat called?", ["Foal", "Kid", "Cub", "Calf"], 1],
      ["Which of these is a reptile?", ["Dolphin", "Salamander", "Frog", "Crocodile"], 3],
      ["Which of these is a mammal?", ["Tuna", "Dolphin", "Octopus", "Shark"], 1],
      ["Which animal carries its baby in a pouch?", ["Zebra", "Bear", "Monkey", "Kangaroo"], 3],
      ["How many hearts does an octopus have?", ["2", "4", "3", "1"], 2],
      ["Which tree is famous for a huge water-storing trunk?", ["Baobab", "Palm", "Pine", "Bamboo"], 0]] },
    { id: "ng", e: "🇳🇬", n: "Nigeria", c: "#ffc2e0", z: 1, q: [
      ["What are the colours of Nigeria's flag?", ["Blue and white", "Red and white", "Green and white", "Green and gold"], 2],
      ["What is Nigeria's currency?", ["Shilling", "Naira", "Cedi", "Rand"], 1],
      ["How many geopolitical zones does Nigeria have?", ["8", "5", "4", "6"], 3],
      ["What is the capital of Lagos State?", ["Ikeja", "Ibadan", "Abeokuta", "Akure"], 0],
      ["Which rock is a famous landmark near Abuja?", ["Zuma Rock", "Idanre Hill", "Olumo Rock", "Aso Stool"], 0],
      ["Olumo Rock is in which city?", ["Ilorin", "Abeokuta", "Jos", "Ibadan"], 1],
      ["Which city is famous as the Coal City?", ["Uyo", "Owerri", "Enugu", "Jos"], 2],
      ["Which state capital is Port Harcourt?", ["Delta", "Rivers", "Cross River", "Bayelsa"], 1],
      ["What is the capital of Oyo State?", ["Osogbo", "Oyo", "Ibadan", "Ogbomoso"], 2],
      ["What is the capital of Cross River State?", ["Uyo", "Yenagoa", "Calabar", "Asaba"], 2],
      ["Yankari is best known as what?", ["Refinery", "Stadium", "Seaport", "Game reserve"], 3],
      ["The Argungu festival is famous for what?", ["Masquerades", "Wrestling only", "Horse racing", "Fishing"], 3],
      ["The Osun-Osogbo festival is held in which state?", ["Ondo", "Ogun", "Osun", "Ekiti"], 2],
      ["Which food is made from cassava?", ["Moi moi", "Amala from yam", "Garri", "Tuwo shinkafa"], 2],
      ["What is moi moi mainly made from?", ["Corn flour", "Yam", "Beans", "Rice"], 2],
      ["What is the international dialling code for Nigeria?", ["+227", "+234", "+254", "+233"], 1],
      ["What is Nigeria's most populous city?", ["Kano", "Port Harcourt", "Abuja", "Lagos"], 3],
      ["The Obudu resort is in which state?", ["Cross River", "Plateau", "Taraba", "Benue"], 0],
      ["Which city is famous for its ancient dye pits?", ["Maiduguri", "Sokoto", "Zaria", "Kano"], 3],
      ["Which colour in the flag stands for peace?", ["Red", "Yellow", "White", "Green"], 2]] }
  ];
  var DEMO = { n: "Ada", k: "bf", demo: 1, q: [
    { t: "What does Ada do first when she wakes up?", o: ["Check WhatsApp", "Scroll TikTok", "Check her bank alert", "Go back to sleep"], c: 3 },
    { t: "What is Ada's favourite excuse for being late?", o: ["Traffic", "Network", "I was already on my way", "I overslept"], c: 2 },
    { t: "What would Ada do with ₦10 million?", o: ["Pay her debts", "Start a business", "Travel abroad", "Disappear for a week"], c: 1 },
    { t: "What is Ada's biggest pet peeve in a group chat?", o: ["Seen but no reply", "5-minute voice notes", "Too many stickers", "Forwarded good morning messages"], c: 1 },
    { t: "What is Ada's secret talent?", o: ["Dancing", "Mimicking people", "Cooking", "Winning arguments"], c: 3 }] };
  var VT = [
    [100, "🏆", ["{f}, you know {c} better than {c} knows themselves! 👑", "A perfect score! {c} should give you a medal. 🏅", "Na you sabi {c} pass. Best friend of the year!"]],
    [80, "😎", ["Real one! You clearly pay attention to {c}.", "{c} can trust you with secrets. Almost. 😏", "You dey {c}'s corner for real."]],
    [60, "🙂", ["Not bad, {f}! But {c} still has some mysteries.", "Almost there. A little more gist with {c} and you go sabi.", "You know {c} well, but you no fully sabi am yet."]],
    [40, "😬", ["Acquaintance energy, {f}. You and {c} need to talk.", "Hmm. Do you even watch {c}'s status?", "You are warming up. {c} is a little disappointed."]],
    [20, "🤨", ["Who sent you, {f}? Do you even know {c}?", "Stranger alert! {c} thought you were closer.", "{c} is questioning the whole friendship right now."]],
    [0, "💀", ["Zero? {c} wants to know who you are.", "Stranger danger! {f}, go and learn about {c}.", "Block and delete. Just kidding, but wow."]]];

  function h(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }
  function B(t, fn, c) { var b = h("button", "btn " + (c || ""), t); b.onclick = fn; return b; }
  function bk(t, fn) { var b = h("button", "bk", t); b.onclick = fn; return b; }
  function enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function dec(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return JSON.parse(decodeURIComponent(escape(atob(s)))); }
  function base() { return location.href.split("#")[0]; }
  function wipe() { app.innerHTML = ""; window.scrollTo(0, 0); }
  function toHome() { location.hash = "home"; }
  function rid() { var a = "abcdefghjkmnpqrstuvwxyz23456789", r = "", x = new Uint8Array(8); crypto.getRandomValues(x); for (var i = 0; i < 8; i++) r += a[x[i] % a.length]; return r; }
  function cat(id) { return CATS.filter(function (k) { return k.id === id; })[0]; }
  function ago(t) { var m = Math.round((Date.now() - new Date(t)) / 60000); return m < 1 ? "just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : Math.round(m / 1440) + " d ago"; }
  function verdict(p, f, c) {
    for (var i = 0; i < VT.length; i++) if (p >= VT[i][0]) {
      var t = VT[i][2][Math.floor(Math.random() * 3)];
      return { e: VT[i][1], t: t.replace(/\{f\}/g, f).replace(/\{c\}/g, c) };
    }
  }
  function secs(d) { return TIMES.indexOf(d.tt) > -1 ? d.tt : 0; }
  function span(n) { return n < 60 ? n + " seconds" : n === 3600 ? "1 hour" : n / 60 + (n === 60 ? " minute" : " minutes"); }
  function clock(n) { var m = Math.floor(n / 60), x = n % 60; return m + ":" + (x < 10 ? "0" : "") + x; }
  function score(p, f) {
    var v = p === 100 ? ["🏆", "Perfect score, " + f + "! 👑"] : p >= 80 ? ["😎", "Brilliant, " + f + "! You really know your stuff."] : p >= 60 ? ["🙂", "Nice one, " + f + "!"] : p >= 40 ? ["😬", "Not bad, " + f + ". Room to grow."] : ["📚", "Time to read up, " + f + "!"];
    return { e: v[0], t: v[1] };
  }
  function valid(d) {
    return d && typeof d.n === "string" && d.n.length <= 40 && Array.isArray(d.q) && d.q.length >= 3 && d.q.length <= 100 &&
      d.q.every(function (q) {
        return q && typeof q.t === "string" && q.t.length <= 300 && Array.isArray(q.o) && q.o.length >= 2 && q.o.length <= 4 &&
          q.o.every(function (o) { return typeof o === "string" && o.length <= 160; }) && Number.isInteger(q.c) && q.c >= 0 && q.c < q.o.length;
      });
  }
  function mine() { try { return JSON.parse(localStorage.getItem("vlyne") || "[]"); } catch (e) { return []; } }
  function remember(id, n, key) { try { var l = mine().filter(function (x) { return x.id !== id; }); l.unshift({ id: id, n: n, key: key }); localStorage.setItem("vlyne", JSON.stringify(l.slice(0, 50))); window.dispatchEvent(new Event("vlyne-quizzes")); } catch (e) {} }

  // The quiz stores only a fingerprint of the maker's dashboard key
  function myKey(id) { var x = mine().filter(function (q) { return q.id === id; })[0]; return x && x.key; }
  function print(key) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(key)).then(function (b) {
      return Array.from(new Uint8Array(b), function (n) { return ("0" + n.toString(16)).slice(-2); }).join("");
    });
  }

  // ---- database (Firestore REST) ----
  var QUEUE = "vlyne_unsent";
  function stored(key) { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; } }
  function store(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
  // A score keeps the same record id on every retry, so it cannot be saved twice (409 = already there)
  function sendScore(key, cb) {
    var item = stored(QUEUE)[key];
    if (!item) return cb(true);
    post("/" + item.quiz + "/results?documentId=" + item.rid, item.data, function (ok, st) {
      ok = ok || st === 409;
      if (ok || st === 400 || st === 403) { var all = stored(QUEUE); delete all[key]; store(QUEUE, all); }
      cb(ok, st);
    });
  }
  function flush() { Object.keys(stored(QUEUE)).forEach(function (key) { sendScore(key, function () {}); }); }
  addEventListener("online", flush);
  setTimeout(flush, 1500);
  function post(path, obj, cb) {
    fetch(API + path + (path.indexOf("?") > -1 ? "&" : "?") + "key=" + FB.key, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fields: { d: { stringValue: JSON.stringify(obj) } } }) })
      .then(function (r) { cb(r.ok, r.status); }).catch(function () { cb(false, "network"); });
  }
  function save(d, cb) { var id = rid(); post("?documentId=" + id, d, function (ok) { cb(ok ? id : null); }); }
  function load(id, cb) {
    fetch(API + "/" + id + "?key=" + FB.key).then(function (r) { return r.json(); })
      .then(function (j) { var d = JSON.parse(j.fields.d.stringValue); cb(valid(d) ? d : null); }).catch(function () { cb(null); });
  }
  function results(id, cb) {
    var docs = [];
    function page(token, n) {
      fetch(API + "/" + id + "/results?pageSize=100&key=" + FB.key + (token ? "&pageToken=" + encodeURIComponent(token) : "")).then(function (r) {
        if (!r.ok) { cb(null, r.status); return null; } return r.json();
      }).then(function (j) {
        if (!j) return;
        docs = docs.concat(j.documents || []);
        if (j.nextPageToken && n < 50) return page(j.nextPageToken, n + 1);
        var L = [];
        docs.forEach(function (x) {
          try {
            var r = JSON.parse(x.fields.d.stringValue);
            if (typeof r.n === "string" && Number.isInteger(r.s) && Number.isInteger(r.t) && r.t > 0 && r.s >= 0 && r.s <= r.t) { r.n = r.n.slice(0, 20); r.at = x.createTime; L.push(r); }
          } catch (e) {}
        });
        L.sort(function (a, b) { return b.s / b.t - a.s / a.t || new Date(a.at) - new Date(b.at); });
        cb(L);
      }).catch(function () { cb(null, "network"); });
    }
    page("", 1);
  }

  // ---- visuals ----
  function confetti() {
    var c = document.createElement("canvas"), x = c.getContext("2d"), P = [], k = ["#ffc933", "#ff4fa3", "#27d9c8", "#fff", "#9b6bff"];
    c.className = "cf"; c.width = innerWidth; c.height = innerHeight; document.body.append(c);
    for (var i = 0; i < 130; i++) P.push({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5, r: 4 + Math.random() * 6, s: 2 + Math.random() * 4, d: Math.random() * 6, c: k[i % 5] });
    var t = 0;
    (function f() { x.clearRect(0, 0, c.width, c.height); P.forEach(function (p) { p.y += p.s; p.x += Math.sin(p.d += .05) * 2; x.fillStyle = p.c; x.fillRect(p.x, p.y, p.r, p.r * 1.6); }); if (++t < 170) requestAnimationFrame(f); else c.remove(); })();
  }
  function wrap(x, t, cx, y, w, lh) {
    var ws = t.split(" "), l = "";
    ws.forEach(function (wd) { var n = l ? l + " " + wd : wd; if (x.measureText(n).width > w && l) { x.fillText(l, cx, y); y += lh; l = wd; } else l = n; });
    x.fillText(l, cx, y); return y + lh;
  }
  function cardBlob(o, cb) {
    var c = document.createElement("canvas"), x = c.getContext("2d"), F = "Nunito,Segoe UI,sans-serif";
    c.width = 1080; c.height = 1350;
    var g = x.createLinearGradient(0, 0, 1080, 1350); g.addColorStop(0, "#3a1778"); g.addColorStop(.6, "#6a30c2"); g.addColorStop(1, "#ff6fb5");
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1350); x.textAlign = "center";
    x.fillStyle = "#fff"; x.font = "900 58px " + F; x.fillText(o.f + " scored", 540, 190);
    x.font = "230px Segoe UI Emoji,Apple Color Emoji,Noto Color Emoji,sans-serif"; x.fillText(o.e, 540, 470);
    x.fillStyle = "#ffc933"; x.font = "900 230px " + F; x.fillText(o.s + "/" + o.n, 540, 740);
    x.fillStyle = "#fff"; x.font = "800 52px " + F; var y = wrap(x, "on " + o.c + "\u2019s Vlyne", 540, 840, 900, 64);
    x.font = "700 46px " + F; wrap(x, o.v, 540, y + 30, 900, 60);
    x.fillStyle = "rgba(255,255,255,.16)"; x.fillRect(100, 1170, 880, 100);
    x.fillStyle = "#fff"; x.font = "800 38px " + F; x.fillText("Think you can beat me? Take the quiz!", 540, 1235);
    x.fillStyle = "#ffc933"; x.font = "900 40px " + F; x.fillText("Vlyne by LORDSGARDEN", 540, 1315);
    c.toBlob(cb, "image/png");
  }
  function shareCard(o, text) {
    cardBlob(o, function (b) {
      var f = new File([b], "vlyne-result.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], text: text }).catch(function () {}); return; }
      var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "vlyne-result.png"; a.click();
    });
  }
  function row(r, i, q) {
    var d = h("div", "lb"), nm = h("div", "nm", r.n), bd = h("div", "bd"), b = h("i");
    nm.append(" ", h("small", "", ago(r.at))); b.style.width = Math.round(r.s / r.t * 100) + "%"; bd.append(b);
    d.append(h("div", "m", ["🥇", "🥈", "🥉"][i] || String(i + 1)), nm, h("div", "sc", r.s + "/" + r.t), bd);
    if (q && Array.isArray(r.a)) {
      var dt = h("div", "dt");
      q.q.forEach(function (x, j) {
        var good = r.a[j] === x.c, p = h("p", "rev");
        p.append(h("span", good ? "ok" : "no", good ? "\u2713 " : "\u2717 "), document.createTextNode(x.t + (good ? "" : " Said: " + (x.o[r.a[j]] || "?") + " \u00b7 Answer: " + x.o[x.c])));
        dt.append(p);
      });
      d.append(dt); d.classList.add("tap"); nm.append(" \u25be"); d.onclick = function () { d.classList.toggle("open"); };
    }
    return d;
  }
  function flag() { return h("i", "ng"); }
  function label(k) { return (k.id === "ng" ? "" : k.e + " ") + k.n; }
  // Compact picker: one searchable dropdown, plus a few quick picks
  function catGrid() {
    var w = h("div", "picker"), toggle = h("button", "pick-toggle", "Choose a category \u25be"), panel = h("div", "pick-panel"),
      find = h("input"), list = h("div", "pick-list"), none = h("p", "note", "No category matches that."), groups = [];
    function open(on) { panel.hidden = !on; toggle.setAttribute("aria-expanded", String(on)); if (on) find.focus(); }
    function item(c) {
      var b = h("button", "pick-item", label(c));
      if (c.id === "ng") b.prepend(flag(), " ");
      b.type = "button"; b.onclick = function () { location.hash = "new/" + c.id; };
      return b;
    }
    [["About you", CATS.filter(function (k) { return !k.z; })], ["Knowledge", CATS.filter(function (k) { return !!k.z; })]].forEach(function (g) {
      var head = h("strong", "pick-head", g[0]), items = g[1].map(item);
      list.append(head); items.forEach(function (b) { list.append(b); });
      groups.push({ head: head, items: items });
    });
    find.type = "text"; find.placeholder = "Search categories..."; find.setAttribute("aria-label", "Search categories");
    find.oninput = function () {
      var t = find.value.trim().toLowerCase(), found = 0;
      groups.forEach(function (g) {
        var n = 0;
        g.items.forEach(function (b) { b.hidden = b.textContent.toLowerCase().indexOf(t) < 0; if (!b.hidden) n++; });
        g.head.hidden = !n; found += n;
      });
      none.hidden = found > 0;
    };
    none.hidden = true; panel.append(find, list, none);
    toggle.type = "button"; toggle.onclick = function () { open(panel.hidden); };
    w.onkeydown = function (e) { if (e.key === "Escape") { open(false); toggle.focus(); } };
    var quick = h("div", "quick");
    ["bf", "lv", "fb", "mu"].forEach(function (id) { var b = item(cat(id) || CATS[0]); b.className = "chip"; quick.append(b); });
    var own = h("button", "chip", "\u270f\ufe0f Write my own"); own.type = "button"; own.onclick = function () { location.hash = "new/cu"; }; quick.append(own);
    w.append(toggle, panel, h("small", "", "Popular"), quick); open(false); return w;
  }

  [["mt","🎧","My Music Taste","Which genre do I play most?:Afrobeats:Hip-hop:Gospel:R&B|When do I listen to music?:All day:In traffic:At night:While working|My karaoke style?:Loud and proud:Shy:Only chorus:Never|Who controls the aux?:Me:Friends:Whoever grabs it:Nobody|A new song I love gets?:100 replays:Shared:Added to a list:Forgotten|My concert mood?:Front row:Recording it all:Dancing:Stayed home"],
     ["mo","💸","Me and Money","Alert just came in. I...?:Save:Eat out:Shop:Pay debts|I am mostly?:A saver:A spender:A giver:An investor|I waste money on?:Food:Data:Clothes:Games|A friend asks to borrow. I...?:Give it:Give half:Say no politely:Ghost|My dream purchase?:House:Car:Trip:Business|Month end finds me?:Comfortable:Managing:Soaking garri:Calling home"],
     ["tr","✈️","Travel and Vibes","My ideal trip?:Beach:City:Village:Mountains|I pack?:A week early:The night before:Too much:Too little|On a road trip I?:Sleep:Gist:Pick music:Complain|First thing on arrival?:Photos:Food:Sleep:Explore|I travel best with?:Friends:Family:Partner:Alone|I forget?:Charger:Toothbrush:ID:Nothing"]
    ].forEach(function (x) { CATS.push({ id: x[0], e: x[1], n: x[2], c: "#ffe08a", q: x[3].split("|").map(function (r) { var p = r.split(":"); return [p[0], p.slice(1)]; }) }); });
  window.VLYNE_CATS = CATS;

  // ---- screens ----
  function pick() {
    wipe(); quiz = null; qid = null;
    app.append(h("h1", "", chal ? "Challenge " + chal.to + " back 🔥" : "Pick your vibe 🎨"), h("p", "", "Choose a category for ready-made questions. You can edit every one."));
    var m = live ? mine() : [];
    if (m.length) {
      var y = h("div", "card"); y.append(h("h2", "", "📊 Your quizzes"));
      var add = function (x) {
        var r = h("div", "stp"), t = h("div", "", x.n + "\u2019s Vlyne"), c = h("small", "", " ...");
        t.append(c); t.style.flex = "1";
        r.append(t, B("Dashboard", function () { location.hash = "d=" + x.id; }, "ghost")); y.append(r);
        results(x.id, function (L) { c.textContent = L ? " \u00b7 " + L.length + " answered" : ""; });
      };
      m.slice(0, 2).forEach(add);
      if (m.length > 2) { var all = B("Show all " + m.length, function () { all.remove(); m.slice(2).forEach(add); }, "ghost"); y.append(all); }
      app.append(y);
    }
    app.append(catGrid());
    if (chal) return;
    app.append(B("▶ Try a 30-second demo", function () { quiz = DEMO; qid = null; intro(); window.vlyneBackTo(function () { route(); }); }, "pink"));
    var t = function (m) { return new Date(Date.now() - m * 60000).toISOString(); };
    var ex = h("div", "card"); ex.append(h("h2", "", "🏅 See who knows you best"));
    ex.firstChild.append(h("span", "ex", "EXAMPLE"));
    [{ n: "Tola", s: 6, t: 6, at: t(8) }, { n: "Emeka", s: 5, t: 6, at: t(25) }, { n: "Zainab", s: 4, t: 6, at: t(60) }, { n: "Chidi", s: 2, t: 6, at: t(180) }].forEach(function (r, i) { ex.append(row(r, i)); });
    ex.append(h("p", "note", "Your dashboard shows every friend\u2019s score, the average, and the question that fooled them most."));
    app.append(ex);
  }

  function edit(k) {
    wipe();
    app.append(h("h1", "", k ? label(k) : "Your questions ✏️"), h("p", "", k && k.z ? "The correct answers are already ticked. Edit, delete or add any question." : "Edit anything. Tick the circle beside the true answer."));
    var nm = h("input"); nm.type = "text"; nm.maxLength = 30; nm.placeholder = "Your first name";
    try { nm.value = localStorage.getItem("vlyne_name") || ""; } catch (e) {}
    var top = h("div", "card"); top.append(h("label", "", "Your name"), nm);
    var list = h("div", "card"); list.append(h("h2", "", "Your questions"));
    var tm = h("select"), tc = h("div", "card");
    [0].concat(TIMES).forEach(function (x) { var o = h("option", "", x ? span(x) : "No timer"); o.value = x; tm.append(o); });
    tm.value = k && k.z ? "600" : "0"; tm.setAttribute("aria-label", "Time limit for the whole quiz");
    tc.append(h("h2", "", "⏱ Time limit for the whole quiz"), tm);
    var more = h("div", "card"), msg = h("p", "msg"), qs = k ? k.q : [];
    function num() { list.querySelectorAll(".qb").forEach(function (b, i) { b.querySelector("label").textContent = "Question " + (i + 1); }); }
    function fill(b, t, o, c) {
      b.querySelector("input[type=text]").value = t || "";
      b.querySelectorAll(".row").forEach(function (r, j) { r.children[0].checked = j === c; r.children[1].value = (o && o[j]) || ""; });
    }
    function add(t, o, c) {
      if (list.querySelectorAll(".qb").length >= 100) return;
      var n = ++uid, b = h("div", "qb"), q = h("input"), hd = h("div", "qh"), x = h("button", "x", "\u2715"), s = h("button", "x sw", "\u21bb");
      x.title = "Remove"; x.onclick = function () { b.remove(); num(); };
      s.title = "Swap for another question"; s.onclick = function () {
        var cur = []; list.querySelectorAll(".qb").forEach(function (z) { cur.push(z.querySelector("input[type=text]").value.trim()); });
        var u = qs.filter(function (z) { return cur.indexOf(z[0]) < 0; });
        if (u.length) { var p = u[Math.floor(Math.random() * u.length)]; fill(b, p[0], p[1], p[2]); }
      };
      q.type = "text"; q.maxLength = 120; q.placeholder = k && k.z ? "Your question" : "Question about you";
      hd.append(h("label", "", ""), k && !k.z ? s : document.createTextNode(""), x); b.append(hd, q);
      for (var j = 0; j < 4; j++) {
        var r = h("div", "row"), a = h("input"), p = h("input");
        a.type = "radio"; a.name = "c" + n; a.title = "True answer";
        p.type = "text"; p.maxLength = 60; p.placeholder = "Answer option " + (j + 1);
        r.append(a, p); b.append(r);
      }
      fill(b, t, o, c); list.append(b); num();
    }
    (k && k.z ? qs : qs.slice(0, 6)).forEach(function (x) { add(x[0], x[1], x[2]); });
    if (!k) { add(""); add(""); add(""); }
    app.append(top, tc, list);
    if (!(k && k.z) && qs.length > 6) {
      more.append(h("h2", "", "💡 More ideas"), h("p", "note", "Tap to add a question."));
      qs.slice(6).forEach(function (x) { var c = h("button", "chip", x[0]); c.onclick = function () { add(x[0], x[1]); c.remove(); }; more.append(c); });
      app.append(more);
    }
    var go = B("Create my link 🚀", function () {
      var name = nm.value.trim();
      if (!name) { msg.textContent = "Add your name first."; return; }
      var out = [], bad = 0;
      list.querySelectorAll(".qb").forEach(function (b, i) {
        var t = b.querySelector("input[type=text]").value.trim(), o = [], c = -1, any = false;
        b.querySelectorAll(".row").forEach(function (r) {
          var v = r.children[1].value.trim();
          if (v) { o.push(v); any = true; if (r.children[0].checked) c = o.length - 1; }
        });
        if (!t && !any) return;
        if (!t || o.length < 2 || c < 0) { bad = bad || i + 1; return; }
        out.push({ t: t, o: o, c: c });
      });
      if (bad) { msg.textContent = "Check question " + bad + ": add the question, at least two answers, and tick the true one."; return; }
      if (out.length < 3) { msg.textContent = "Add at least 3 complete questions."; return; }
      try { localStorage.setItem("vlyne_name", name); } catch (e) {}
      var d = { n: name, q: out }; if (k && k.id) d.k = k.id; if (k && k.z) d.z = 1; if (Number(tm.value)) d.tt = Number(tm.value);
      if (!confirm("Are you 18 or older, or do you have a parent or guardian\u2019s permission to make a quiz?")) return; go.textContent = "Making your link..."; go.disabled = true;
      if (!live) return share(d, null);
      var key = rid();
      print(key).then(function (mark) {
        d.h = mark;
        save(d, function (id) { if (id) remember(id, name, key); share(d, id); });
      }).catch(function () { go.textContent = "Create my link \ud83d\ude80"; go.disabled = false; msg.textContent = "Could not create the link. Open Vlyne over https and try again."; });
    }, "gold");
    app.append(B("+ Custom question", function () { add(""); var l = list.querySelectorAll(".qb"); if (l.length) l[l.length - 1].querySelector("input[type=text]").focus(); }, "ghost"), h("br"), go, msg);
  }

  function share(d, id) {
    var kept = Array.from(app.childNodes), holder = app;
    wipe();
    window.vlyneBackTo(function () {   // back to the questions, exactly as they were typed
      holder.replaceChildren.apply(holder, kept);
      holder.querySelectorAll("button:disabled").forEach(function (b) { b.disabled = false; b.textContent = "Create my link \ud83d\ude80"; });
    });
    var link = id ? base() + "#" + id : base() + "#q=" + enc(d);
    var text = chal && !d.z ? "Hey " + chal.to + ", I scored " + chal.s + "/" + chal.n + " on your Vlyne! Now see if YOU know ME: " + link
      : d.z ? "🧠 " + d.n + " made a " + (cat(d.k) || { n: "Vlyne" }).n + " quiz on Vlyne. Can you beat them? " + link
      : "💜 " + d.n + " made a Vlyne quiz about themselves. Think you know them? Take it here: " + link;
    app.append(h("div", "big", "🎉"), h("h1", "", "Your Vlyne is ready!"), h("p", "", d.z ? "Send this link to your friends and see who scores highest." : "Send this link to your friends. Whoever scores highest knows you best."));
    var c = h("div", "card"), i = h("input"); i.type = "text"; i.readOnly = true; i.value = link; c.append(i);
    var cp = B("Copy link", function () {
      i.select(); if (navigator.clipboard) navigator.clipboard.writeText(link); else document.execCommand("copy");
      cp.textContent = "Copied! ✅";
    });
    var wa = h("a", "btn wa", "Share on WhatsApp");
    wa.href = "https://wa.me/?text=" + encodeURIComponent(text); wa.target = "_blank"; wa.rel = "noopener";
    c.append(cp, wa); app.append(c);
    if (id) app.append(B("📊 Open my dashboard", function () { location.hash = "d=" + id; }, "gold"));
    if (id) { var keep = B("🔖 Copy my dashboard link (save it!)", function () { navigator.clipboard.writeText(base() + "#d=" + id + (myKey(id) ? "." + myKey(id) : "")); keep.textContent = "Copied! Paste it somewhere safe"; }, "ghost"); app.append(keep); }
    app.append(B("Preview", function () { location.hash = id ? id : "q=" + enc(d); }, "ghost"), B("Home", toHome, "ghost"));
    if (!id) app.append(h("p", "note", "Short links, the leaderboard and the dashboard are switched off, so this link is long. It still works fine."));
    chal = null;
  }

  function intro() {
    wipe();
    var k = cat(quiz.k), n = h("input"), av = h("div", "av", quiz.n.charAt(0).toUpperCase()), cnt = h("p", "note ctr");
    av.style.background = k ? k.c : "#ffe08a"; n.type = "text"; n.maxLength = 20; n.placeholder = "Your first name";
    app.append(av, h("p", "inv", "💌 " + quiz.n + " invited you"), h("h1", "ctr", quiz.z && k ? "Can you ace " + quiz.n + "\u2019s " + k.n + " quiz?" : "How well do you know " + quiz.n + "?"));
    var t = h("div", "ctr"); if (k) t.append(h("span", "tag", label(k) + " \u00b7 " + quiz.q.length + " questions" + (secs(quiz) ? " \u00b7 \u23f1 " + span(secs(quiz)) : ""))); app.append(t, cnt);
    if (quiz.demo) cnt.textContent = "This is a demo quiz so you can see how it feels.";
    if (qid && live) results(qid, function (L) { if (L && L.length) cnt.textContent = "👥 " + L.length + (L.length > 1 ? " friends have" : " friend has") + " tried this \u00b7 top score " + L[0].s + "/" + L[0].t; });
    var c = h("div", "card"); c.append(h("label", "", "Your name"), n);
    app.append(c, B("Start 🚀", function () { if (!confirm("Are you 18 or older, or do you have a parent or guardian\u2019s permission to play?")) return; play(n.value.trim() || "A friend"); }, "gold"),
      h("p", "note", (qid ? "Your name and score will show on the leaderboard. " : "") + "Just for fun. For ages 18 and up, or with a parent or guardian\u2019s permission."));
  }

  function play(you, practice) {
    var began = Date.now(), i = 0, s = 0, ans = [], view = 0, tick = null, left = null, limit = secs(quiz), stopAt = Date.now() + limit * 1000, root = app;
    function next() { i++; view = i; if (i < quiz.q.length) show(); else end(); }
    function leave() {
      if (ans.length && !confirm("Leave this quiz? Your answers will be lost.")) return window.vlyneBackTo(leave);
      clearInterval(tick); intro();
    }
    function show() {
      wipe(); window.vlyneBackTo(leave);
      var at = view, done = at < ans.length, q = quiz.q[at], bar = h("div", "bar"), f = h("i"), c = h("div", "card q"), box = h("div", "opts");
      f.style.width = (i / quiz.q.length * 100) + "%"; bar.append(f);
      c.append(h("h2", "", q.t));
      if (quiz.z) {
        var topic = { sc: "Laboratory", hi: "Great Pyramid of Giza", ge: "Globe", fb: "Association football", bb: "Basketball", tn: "Tennis", mu: "Concert", mv: "Movie theater", gm: "Video game", tc: "Computer", ma: "Mathematics", en: "Dictionary", na: "Waterfall", ng: "Abuja", an: "Akihabara", po: "United Nations", ed: "Library", bs: "Baseball" }[quiz.k];
        var pic = h("div"); c.append(pic);
        window.VUI.media(pic, window.VUI.leaks(topic, q.o[q.c]) ? "" : topic, q.hint || "Rule out the options you know are wrong first.", q.t, q.o[q.c]);
      }
      q.o.forEach(function (o, k) {
        var b = h("button", "opt"); b.style.background = COL[k]; b.append(h("b", "", "ABCD"[k]), document.createTextNode(o + (done && k === q.c ? " ✓" : "")));
        if (done) { b.disabled = true; if (ans[at] === k) b.classList.add("sel"); }
        b.onclick = function () {
          if (box.classList.contains("done")) return; box.classList.add("done"); b.classList.add("sel"); ans.push(k); if (k === q.c) s++;
          setTimeout(function () { if (box.isConnected) next(); }, 550);
        };
        box.append(b);
      });
      c.append(box); app.append(bar, h("p", "note", "Question " + (at + 1) + " of " + quiz.q.length + (done ? " (review)" : "")), c);
      if (at) app.append(B("← Previous question", function () { view = at - 1; show(); }, "ghost"));
      if (done) app.append(B("Next", function () { view = at + 1; show(); }, "gold"));
      if (limit) { app.insertBefore(left, c); count(); }
    }
    function end() {
      clearInterval(tick); wipe(); window.vlyneBackTo(intro);
      var n = quiz.q.length, p = Math.round(s / n * 100), v = quiz.z ? score(p, you) : verdict(p, you, quiz.n), id = qid, cn = quiz.n, demo = quiz.demo;
      if (!demo) try { localStorage.setItem("vlyne_played", (Number(localStorage.getItem("vlyne_played")) || 0) + 1); } catch (e) {}
      var hero = h("div", "hero-result"), ring = h("div", "ring"), sc = h("b", "", "0"), k = 0;
      var took = Math.round((Date.now() - began) / 1000); if (secs(quiz)) took = Math.min(took, secs(quiz));
      var inner = h("div"); inner.append(sc, h("small", "", "out of " + n)); ring.append(inner);
      var chips = h("div", "facts");
      [["ok", "\u2713 " + s + " right"], ["no", "\u2717 " + (n - s) + " wrong"], ["", "\u23f1 " + clock(took)]].forEach(function (x) { chips.append(h("span", x[0], x[1])); });
      hero.append(h("p", "who", you + ", you scored"), ring, h("div", "face", v.e), h("p", "v", v.t), chips);
      app.append(hero);
      function fill(x) { sc.textContent = x; ring.style.setProperty("--p", Math.round(x / n * 100)); }
      var t = setInterval(function () { fill(k); if (++k > s) clearInterval(t); }, 120);
      if (p >= 60) confetti();
      if (!demo && !practice) window.dispatchEvent(new CustomEvent("vlyne-finished", { detail: { title: cn + "’s Vlyne", score: s, total: n } }));
      var info = { f: you, c: cn, s: s, n: n, e: v.e, v: v.t };
      var wa = h("a", "btn wa", "Send my result");
      wa.href = "https://wa.me/?text=" + encodeURIComponent(you + " scored " + s + "/" + n + " on " + cn + "\u2019s Vlyne " + v.e + " " + v.t + " Think you can beat me? " + location.href);
      wa.target = "_blank"; wa.rel = "noopener";
      var act = h("div", "actions");
      act.append(B("📸 Result card", function () { shareCard(info, you + " scored " + s + "/" + n + " on " + cn + "\u2019s Vlyne! " + location.href); }, "gold"), wa,
        B("🔥 Challenge " + cn + " back", function () { chal = { to: cn, s: s, n: n }; location.hash = "new"; }, "pink"));
      act.append(B("🔁 Play again", function () { play(you, true); }, "ghost"),
        B("View results", function () { app.querySelector(".review").scrollIntoView({ behavior: "smooth" }); }, "ghost"),
        B("Return home", toHome, "ghost"));
      app.append(act);
      var lb = h("div", "card"); lb.append(h("h2", "", "🏆 Leaderboard")); app.append(lb);
      if (demo) lb.append(h("p", "note", "This was a demo. Make your own Vlyne to get a real leaderboard of your friends."));
      else if (practice) lb.append(h("p", "note", "Practice round, not added to the leaderboard."));
      else if (id && live) {
        lb.append(h("p", "note", "Saving your score..."));
        var key = id + "|" + you.trim().toLowerCase(), done = stored("vlyne_submitted"), repeat = done[key];
        if (!repeat) {
          var waiting = stored(QUEUE);
          waiting[key] = { quiz: id, rid: rid() + rid(), data: { n: you.slice(0, 20), s: s, t: n, a: ans } };
          store(QUEUE, waiting); done[key] = 1; store("vlyne_submitted", done);
        }
        sendScore(key, function (ok, st) {
          results(id, function (L, err) {
            lb.innerHTML = ""; lb.append(h("h2", "", "🏆 Leaderboard"));
            if (!ok) lb.append(h("p", "note", st === 400 || st === 403 ? "Your score was not accepted (error " + st + ")." : "No connection. Your score is kept on this phone and will be sent when Vlyne is next open and online."));
            if (repeat) lb.append(h("p", "note", "You have already played this one. Your first score is the one on the board."));
            if (!L) { lb.append(h("p", "note", "Could not load the leaderboard (error " + err + ")." )); return; }
            lb.append(h("p", "note", L.length + (L.length === 1 ? " friend has" : " friends have") + " answered"));
            L.slice(0, 5).forEach(function (r, j) { lb.append(row(r, j)); });
          });
        });
      } else lb.append(h("p", "note", "The leaderboard needs a short quiz link. Ask " + cn + " to share a new one."));
      var c = h("div", "card review"); c.append(h("h2", "", "How it went"));
      quiz.q.forEach(function (q, j) {
        var good = ans[j] === q.c, r = h("div", "ans " + (good ? "ok" : "no")), body = h("div");
        body.append(h("p", "", q.t));
        if (!good) body.append(h("span", "said", ans[j] < 0 ? "Time ran out" : "You said: " + q.o[ans[j]]));
        body.append(h("span", "right", (good ? "You got it: " : "Answer: ") + q.o[q.c]));
        r.append(h("i", "", good ? "\u2713" : "\u2717"), body); c.append(r);
      });
      app.append(c, B("Make my own Vlyne ✨", function () { chal = null; location.hash = "new"; }, "ghost"), B("Home", toHome, "ghost"));
    }
    function count() {
      var n = Math.max(0, Math.ceil((stopAt - Date.now()) / 1000));
      left.textContent = "\u23f1 " + clock(n) + " left"; left.classList.toggle("low", n <= 10);
      return n;
    }
    if (limit) {
      left = h("p", "timer");
      tick = setInterval(function () {
        if (!root.isConnected) return clearInterval(tick);
        if (!count()) { while (ans.length < quiz.q.length) ans.push(-1); end(); }
      }, 250);
    }
    show();
  }

  function dash(id, key) {
    key = key || myKey(id);
    wipe(); app.append(h("div", "big", "📊"), h("h1", "", "Loading your dashboard..."));
    load(id, function (q) {
      if (!q) return broken();
      // Quizzes made before this change have no fingerprint and open as before
      (q.h ? print(key || "").then(function (mark) { return mark === q.h; }) : Promise.resolve(true)).then(function (ok) {
        if (!ok) { wipe(); app.append(h("div", "big", "\ud83d\udd12"), h("h1", "", "This dashboard is private"), h("p", "", "Only the quiz maker can open it. If that is you, use your saved dashboard link."), B("Home", toHome, "ghost")); return; }
        show(q);
      });
    });
    function show(q) {
      results(id, function (L, err) {
        wipe();
        var link = base() + "#" + id, k = cat(q.k);
        app.append(h("div", "big", "📊"), h("h1", "", "Your dashboard"), h("p", "", (k && k.id !== "ng" ? k.e + " " : "") + q.n + "\u2019s Vlyne \u00b7 " + q.q.length + " questions"));
        function actions() {
          var wa = h("a", "btn wa", "Share quiz again");
          wa.href = "https://wa.me/?text=" + encodeURIComponent((q.z ? "Try my Vlyne quiz and see if you can top the leaderboard! " : "Think you know me? Try my Vlyne quiz and see if you can top the leaderboard! ") + link);
          wa.target = "_blank"; wa.rel = "noopener";
          app.append(wa, B("🔄 Refresh", function () { dash(id, key); }, "ghost"), B("Home", toHome, "ghost"));
        }
        if (!L) { app.append(h("div", "card", "Could not load the results (error " + err + "). Check your connection and refresh.")); return actions(); }
        if (!L.length) { app.append(h("div", "card", "No one has answered yet. Share your link and check back soon.")); return actions(); }
        var avg = Math.round(L.reduce(function (a, r) { return a + r.s / r.t; }, 0) / L.length * 100), top = L[0], worst = 2, wi = 0;
        q.q.forEach(function (x, i) {
          var r = L.filter(function (y) { return Array.isArray(y.a) && y.a[i] === x.c; }).length / L.length;
          if (r < worst) { worst = r; wi = i; }
        });
        var st = h("div", "stats");
        [["👥", String(L.length), L.length === 1 ? "friend answered" : "friends answered", "#ffc2e0"], ["📈", avg + "%", "average score", "#bde7ff"],
         ["🏆", top.n, "top scorer: " + top.s + "/" + top.t, "#ffe08a"], ["😅", "Q" + (wi + 1), "most missed question", "#c9f7d4"]].forEach(function (x) {
          var d = h("div", "st"); d.style.background = x[3]; d.append(h("div", "", x[0]), h("b", "", x[1]), h("span", "", x[2])); st.append(d);
        });
        var lb = h("div", "card"); lb.append(h("h2", "", q.z ? "🏅 Top scores" : "🏅 Who knows you best"), h("p", "note", "Tap a friend to see their answers."));
        L.forEach(function (r, i) { lb.append(row(r, i, q)); });
        var hq = h("div", "card"); hq.append(h("h2", "", "😅 Most missed: Q" + (wi + 1)), h("p", "", q.q[wi].t));
        app.append(st, lb, hq); actions();
        app.append(h("p", "note", "Names and scores are visible to people who have your quiz link, so friends should use first names or nicknames."));
      });
    }
  }

  function broken() { wipe(); app.append(h("div", "big", "😵"), h("h1", "", "This link looks broken"), h("p", "", "Ask your friend to send it again, or make your own quiz."), B("Create your Vlyne ✨", function () { location.hash = "new"; }, "gold"), B("Home", toHome, "ghost")); }

  function route() {
    var hs = location.hash;
    if (!/^#(new(\/[a-z]{2})?|q=[\w-]{1,6000}|[a-z0-9]{8}|d=[a-z0-9]{8}(\.[a-z0-9]{8})?)$/.test(hs)) return;
    app = h("div"); app.id = "fq";
    document.getElementById("view").replaceChildren(app);
    document.getElementById("sidebar").classList.remove("open");
    var lg = /^#q=([\w-]{1,6000})$/.exec(hs), sh = /^#([a-z0-9]{8})$/.exec(hs), da = /^#d=([a-z0-9]{8})(?:\.([a-z0-9]{8}))?$/.exec(hs), nw = /^#new(?:\/([a-z]{2}))?$/.exec(hs);
    if (nw) { if (!nw[1]) return pick(); if (nw[1] === "cu") return edit(null); if (nw[1] === "zz") return window.VLYNE_PRESET ? edit(window.VLYNE_PRESET) : pick(); var k = cat(nw[1]); return k ? edit(k) : pick(); }
    if (lg) { try { var d = dec(lg[1]); if (valid(d)) { quiz = d; qid = null; return intro(); } } catch (e) {} return broken(); }
    if (sh && live) { wipe(); app.append(h("div", "big", "⏳"), h("h1", "", "Loading the quiz...")); return load(sh[1], function (d) { if (d) { quiz = d; qid = sh[1]; intro(); } else broken(); }); }
    if (da && live) return dash(da[1], da[2]);
    pick();
  }
    window.addEventListener("hashchange", route);
  route();
})();
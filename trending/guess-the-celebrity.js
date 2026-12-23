export const quiz = {
  n: "Guess the Celebrity",
  type: "objective",
  q: [

    // 1–10: Hollywood Actors

    {
      t: "Which actor played Iron Man in the Marvel Cinematic Universe?",
      o: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"],
      a: 1
    },
    {
      t: "Which actor played Jack in the movie Titanic?",
      o: ["Brad Pitt", "Leonardo DiCaprio", "Tom Cruise", "Matt Damon"],
      a: 1
    },
    {
      t: "Which actor is famous for playing Captain Jack Sparrow?",
      o: ["Orlando Bloom", "Johnny Depp", "Hugh Jackman", "Christian Bale"],
      a: 1
    },
    {
      t: "Which actor played Deadpool in the Marvel films?",
      o: ["Ryan Reynolds", "Ryan Gosling", "Chris Pratt", "Tom Hardy"],
      a: 0
    },
    {
      t: "Which actor played Thor in the Marvel Cinematic Universe?",
      o: ["Chris Evans", "Chris Pratt", "Chris Hemsworth", "Henry Cavill"],
      a: 2
    },
    {
      t: "Which actor played Harry Potter in the film series?",
      o: ["Rupert Grint", "Tom Felton", "Daniel Radcliffe", "Elijah Wood"],
      a: 2
    },
    {
      t: "Which actor is known for playing John Wick?",
      o: ["Jason Statham", "Keanu Reeves", "Tom Cruise", "Brad Pitt"],
      a: 1
    },
    {
      t: "Which actor played the Joker in The Dark Knight?",
      o: ["Joaquin Phoenix", "Jared Leto", "Heath Ledger", "Jack Nicholson"],
      a: 2
    },
    {
      t: "Which actor played Superman in Man of Steel?",
      o: ["Ben Affleck", "Henry Cavill", "Brandon Routh", "Tyler Hoechlin"],
      a: 1
    },
    {
      t: "Which actor is famous for playing Mr. Bean?",
      o: ["Steve Carell", "Rowan Atkinson", "Jim Carrey", "Adam Sandler"],
      a: 1
    },

    // 11–20: Female Celebrities

    {
      t: "Which singer released the album 1989?",
      o: ["Ariana Grande", "Taylor Swift", "Selena Gomez", "Katy Perry"],
      a: 1
    },
    {
      t: "Which singer is known as Queen Bey?",
      o: ["Rihanna", "Adele", "Beyoncé", "Jennifer Lopez"],
      a: 2
    },
    {
      t: "Which singer released the hit song Umbrella?",
      o: ["Rihanna", "Shakira", "Lady Gaga", "Nicki Minaj"],
      a: 0
    },
    {
      t: "Which actress played Hermione Granger?",
      o: ["Emma Stone", "Emma Watson", "Anne Hathaway", "Natalie Portman"],
      a: 1
    },
    {
      t: "Which actress played Black Widow in the Marvel films?",
      o: ["Scarlett Johansson", "Jennifer Lawrence", "Gal Gadot", "Brie Larson"],
      a: 0
    },
    {
      t: "Which singer is famous for the song Rolling in the Deep?",
      o: ["Adele", "Sia", "Dua Lipa", "Miley Cyrus"],
      a: 0
    },
    {
      t: "Which actress played Wonder Woman in the DC films?",
      o: ["Margot Robbie", "Gal Gadot", "Amber Heard", "Elizabeth Olsen"],
      a: 1
    },
    {
      t: "Which singer released the song Thank U, Next?",
      o: ["Selena Gomez", "Ariana Grande", "Billie Eilish", "Demi Lovato"],
      a: 1
    },
    {
      t: "Which actress played Katniss Everdeen in The Hunger Games?",
      o: ["Shailene Woodley", "Jennifer Lawrence", "Emma Watson", "Kristen Stewart"],
      a: 1
    },
    {
      t: "Which singer is known for the hit song Bad Romance?",
      o: ["Katy Perry", "Lady Gaga", "Rihanna", "Britney Spears"],
      a: 1
    },

    // 21–30: Sports Celebrities

    {
      t: "Which footballer is famously known as CR7?",
      o: ["Lionel Messi", "Neymar", "Cristiano Ronaldo", "Kylian Mbappé"],
      a: 2
    },
    {
      t: "Which footballer won the 2022 FIFA World Cup with Argentina?",
      o: ["Angel Di Maria", "Lionel Messi", "Sergio Aguero", "Lautaro Martinez"],
      a: 1
    },
    {
      t: "Which footballer is known as the Egyptian King?",
      o: ["Riyad Mahrez", "Mohamed Salah", "Sadio Mane", "Hakim Ziyech"],
      a: 1
    },
    {
      t: "Which basketball player is nicknamed King James?",
      o: ["Stephen Curry", "Kevin Durant", "LeBron James", "Kobe Bryant"],
      a: 2
    },
    {
      t: "Which tennis player is famous for winning numerous Grand Slam titles and is from Serbia?",
      o: ["Roger Federer", "Rafael Nadal", "Novak Djokovic", "Andy Murray"],
      a: 2
    },
    {
      t: "Which Jamaican athlete is known as the fastest man in the world?",
      o: ["Yohan Blake", "Asafa Powell", "Usain Bolt", "Tyson Gay"],
      a: 2
    },
    {
      t: "Which footballer is known for his famous bicycle kick against Juventus?",
      o: ["Lionel Messi", "Cristiano Ronaldo", "Zlatan Ibrahimović", "Wayne Rooney"],
      a: 1
    },
    {
      t: "Which boxer was nicknamed The Greatest?",
      o: ["Mike Tyson", "Floyd Mayweather", "Muhammad Ali", "Manny Pacquiao"],
      a: 2
    },
    {
      t: "Which Formula One driver is associated with seven World Drivers' Championship titles?",
      o: ["Max Verstappen", "Fernando Alonso", "Lewis Hamilton", "Sebastian Vettel"],
      a: 2
    },
    {
      t: "Which Brazilian footballer is famous for his skills and played for Barcelona and PSG?",
      o: ["Kaka", "Ronaldinho", "Neymar", "Rivaldo"],
      a: 2
    },

    // 31–40: Music Stars

    {
      t: "Which rapper released the album The Marshall Mathers LP?",
      o: ["Jay-Z", "Drake", "Eminem", "Kanye West"],
      a: 2
    },
    {
      t: "Which rapper is known for the song God's Plan?",
      o: ["Travis Scott", "Drake", "Kendrick Lamar", "Future"],
      a: 1
    },
    {
      t: "Which singer is known as the King of Pop?",
      o: ["Prince", "Elvis Presley", "Michael Jackson", "Bruno Mars"],
      a: 2
    },
    {
      t: "Which singer released the song Shape of You?",
      o: ["Ed Sheeran", "Justin Bieber", "Shawn Mendes", "Charlie Puth"],
      a: 0
    },
    {
      t: "Which singer is famous for the album After Hours?",
      o: ["Bruno Mars", "The Weeknd", "Post Malone", "Harry Styles"],
      a: 1
    },
    {
      t: "Which rapper released the song Super Bass?",
      o: ["Cardi B", "Nicki Minaj", "Megan Thee Stallion", "Doja Cat"],
      a: 1
    },
    {
      t: "Which singer was formerly a member of One Direction?",
      o: ["Justin Timberlake", "Harry Styles", "Shawn Mendes", "Zayn Malik"],
      a: 1
    },
    {
      t: "Which singer is known for the song Waka Waka?",
      o: ["Jennifer Lopez", "Shakira", "Rihanna", "Beyoncé"],
      a: 1
    },
    {
      t: "Which singer released the song Flowers in 2023?",
      o: ["Selena Gomez", "Miley Cyrus", "Dua Lipa", "Taylor Swift"],
      a: 1
    },
    {
      t: "Which rapper is known for the song HUMBLE.?",
      o: ["J. Cole", "Kendrick Lamar", "Drake", "Eminem"],
      a: 1
    },

    // 41–50: Internet & Other Celebrities

    {
      t: "Which YouTuber is famous for elaborate challenges and large cash giveaways?",
      o: ["PewDiePie", "MrBeast", "KSI", "Logan Paul"],
      a: 1
    },
    {
      t: "Which internet personality is also known as JJ Olatunji?",
      o: ["Kai Cenat", "KSI", "IShowSpeed", "Logan Paul"],
      a: 1
    },
    {
      t: "Which television personality is famous for hosting The Oprah Winfrey Show?",
      o: ["Ellen DeGeneres", "Oprah Winfrey", "Wendy Williams", "Tyra Banks"],
      a: 1
    },
    {
      t: "Which celebrity is famous for the reality TV show Keeping Up with the Kardashians?",
      o: ["Paris Hilton", "Kim Kardashian", "Kris Jenner", "Kylie Jenner"],
      a: 1
    },
    {
      t: "Which chef is famous for the television show Hell's Kitchen?",
      o: ["Jamie Oliver", "Gordon Ramsay", "Bobby Flay", "Guy Fieri"],
      a: 1
    },
    {
      t: "Which actor played Walter White in Breaking Bad?",
      o: ["Aaron Paul", "Bryan Cranston", "Bob Odenkirk", "Jon Hamm"],
      a: 1
    },
    {
      t: "Which actor played Eleven in Stranger Things?",
      o: ["Sadie Sink", "Millie Bobby Brown", "Natalia Dyer", "Maya Hawke"],
      a: 1
    },
    {
      t: "Which actor played Tommy Shelby in Peaky Blinders?",
      o: ["Tom Hardy", "Cillian Murphy", "Paul Anderson", "Jason Statham"],
      a: 1
    },
    {
      t: "Which actor played Spider-Man in the Marvel Cinematic Universe?",
      o: ["Andrew Garfield", "Tobey Maguire", "Tom Holland", "Jake Gyllenhaal"],
      a: 2
    },
    {
      t: "Which actor played Black Panther in the Marvel Cinematic Universe?",
      o: ["Michael B. Jordan", "Chadwick Boseman", "Anthony Mackie", "John Boyega"],
      a: 1
    },

    // 51–60: Hollywood Actors

    {
      t: "Which actor played Wolverine in the X-Men films?",
      o: ["Hugh Jackman", "Chris Evans", "Tom Hardy", "Christian Bale"],
      a: 0
    },
    {
      t: "Which actor played Batman in The Dark Knight trilogy?",
      o: ["Ben Affleck", "Christian Bale", "Robert Pattinson", "Michael Keaton"],
      a: 1
    },
    {
      t: "Which actor starred as Dominic Toretto in Fast & Furious?",
      o: ["Jason Statham", "Vin Diesel", "Dwayne Johnson", "Paul Walker"],
      a: 1
    },
    {
      t: "Which actor played the lead character in The Matrix?",
      o: ["Keanu Reeves", "Tom Cruise", "Brad Pitt", "Will Smith"],
      a: 0
    },
    {
      t: "Which actor played Forrest Gump?",
      o: ["Tom Hanks", "Matt Damon", "Robin Williams", "George Clooney"],
      a: 0
    },
    {
      t: "Which actor played the lead role in Mission: Impossible?",
      o: ["Brad Pitt", "Tom Cruise", "Jason Statham", "Matt Damon"],
      a: 1
    },
    {
      t: "Which actor played the character of Black Adam in the DC film?",
      o: ["Dave Bautista", "John Cena", "Dwayne Johnson", "Jason Momoa"],
      a: 2
    },
    {
      t: "Which actor played the Mad Hatter in Alice in Wonderland?",
      o: ["Johnny Depp", "Jude Law", "Benedict Cumberbatch", "Orlando Bloom"],
      a: 0
    },
    {
      t: "Which actor played the main character in Gladiator?",
      o: ["Russell Crowe", "Joaquin Phoenix", "Gerard Butler", "Mel Gibson"],
      a: 0
    },
    {
      t: "Which actor played Sherlock Holmes in the 2009 film?",
      o: ["Benedict Cumberbatch", "Robert Downey Jr.", "Jude Law", "Hugh Grant"],
      a: 1
    },

    // 61–70: Female Actors and Singers

    {
      t: "Which actress played Harley Quinn in Suicide Squad?",
      o: ["Emma Stone", "Margot Robbie", "Scarlett Johansson", "Anne Hathaway"],
      a: 1
    },
    {
      t: "Which actress starred as the lead character in Black Swan?",
      o: ["Natalie Portman", "Jennifer Lawrence", "Keira Knightley", "Emma Watson"],
      a: 0
    },
    {
      t: "Which singer released the album Lemonade?",
      o: ["Rihanna", "Beyoncé", "Adele", "Alicia Keys"],
      a: 1
    },
    {
      t: "Which actress played Princess Leia in Star Wars?",
      o: ["Daisy Ridley", "Carrie Fisher", "Natalie Portman", "Keira Knightley"],
      a: 1
    },
    {
      t: "Which singer released the song Firework?",
      o: ["Katy Perry", "Lady Gaga", "Rihanna", "Taylor Swift"],
      a: 0
    },
    {
      t: "Which actress played the lead role in Maleficent?",
      o: ["Angelina Jolie", "Charlize Theron", "Nicole Kidman", "Cate Blanchett"],
      a: 0
    },
    {
      t: "Which singer is known for the album When We All Fall Asleep, Where Do We Go?",
      o: ["Billie Eilish", "Olivia Rodrigo", "Dua Lipa", "Sabrina Carpenter"],
      a: 0
    },
    {
      t: "Which actress played Wednesday Addams in the Netflix series Wednesday?",
      o: ["Jenna Ortega", "Millie Bobby Brown", "Sadie Sink", "Emma Myers"],
      a: 0
    },
    {
      t: "Which singer released the hit song Hips Don't Lie?",
      o: ["Shakira", "Jennifer Lopez", "Rihanna", "Alicia Keys"],
      a: 0
    },
    {
      t: "Which actress played Bella Swan in Twilight?",
      o: ["Kristen Stewart", "Emma Watson", "Dakota Johnson", "Lily Collins"],
      a: 0
    },

    // 71–80: Football and Other Sports

    {
      t: "Which footballer is nicknamed The Egyptian King?",
      o: ["Mohamed Salah", "Riyad Mahrez", "Sadio Mane", "Pierre-Emerick Aubameyang"],
      a: 0
    },
    {
      t: "Which footballer is famous for the celebration called Siuuu?",
      o: ["Lionel Messi", "Cristiano Ronaldo", "Neymar", "Kylian Mbappé"],
      a: 1
    },
    {
      t: "Which footballer is known as the Croatian midfield maestro and won the Ballon d'Or in 2018?",
      o: ["Ivan Rakitic", "Luka Modric", "Mario Mandzukic", "Mateo Kovacic"],
      a: 1
    },
    {
      t: "Which footballer is nicknamed The King of Egypt's rival in the Premier League and is known as The Belgian Wizard?",
      o: ["Eden Hazard", "Kevin De Bruyne", "Romelu Lukaku", "Thibaut Courtois"],
      a: 1
    },
    {
      t: "Which footballer is known for the famous goal celebration called the Griddy?",
      o: ["Antoine Griezmann", "Christian Pulisic", "Jude Bellingham", "Erling Haaland"],
      a: 2
    },
    {
      t: "Which basketball player is famous for his long-range three-point shooting and played for the Golden State Warriors?",
      o: ["LeBron James", "Stephen Curry", "Kyrie Irving", "James Harden"],
      a: 1
    },
    {
      t: "Which tennis player is known as the King of Clay?",
      o: ["Roger Federer", "Novak Djokovic", "Rafael Nadal", "Andy Murray"],
      a: 2
    },
    {
      t: "Which female tennis star has won multiple Grand Slam titles and is Serena Williams' sister?",
      o: ["Maria Sharapova", "Venus Williams", "Naomi Osaka", "Coco Gauff"],
      a: 1
    },
    {
      t: "Which boxer is famous for his undefeated professional record and nickname Money?",
      o: ["Mike Tyson", "Floyd Mayweather Jr.", "Manny Pacquiao", "Canelo Alvarez"],
      a: 1
    },
    {
      t: "Which footballer is known as El Fenomeno?",
      o: ["Ronaldinho", "Ronaldo Nazário", "Kaka", "Romario"],
      a: 1
    },

    // 81–90: International Music Stars

    {
      t: "Which rapper released the album Graduation?",
      o: ["Jay-Z", "Kanye West", "Drake", "Lil Wayne"],
      a: 1
    },
    {
      t: "Which singer is known for the song Just the Way You Are?",
      o: ["Bruno Mars", "Justin Bieber", "Ed Sheeran", "The Weeknd"],
      a: 0
    },
    {
      t: "Which singer released the album Purpose?",
      o: ["Shawn Mendes", "Justin Bieber", "Harry Styles", "Zayn Malik"],
      a: 1
    },
    {
      t: "Which rapper is known for the song Sicko Mode?",
      o: ["Drake", "Travis Scott", "Future", "Kendrick Lamar"],
      a: 1
    },
    {
      t: "Which singer released the song Hello in 2015?",
      o: ["Adele", "Beyoncé", "Sia", "Rihanna"],
      a: 0
    },
    {
      t: "Which singer is known for the song Levitating?",
      o: ["Dua Lipa", "Ariana Grande", "Camila Cabello", "Miley Cyrus"],
      a: 0
    },
    {
      t: "Which rapper is known for the album To Pimp a Butterfly?",
      o: ["J. Cole", "Kendrick Lamar", "Drake", "Eminem"],
      a: 1
    },
    {
      t: "Which singer was the lead vocalist of the band Queen?",
      o: ["Elton John", "Freddie Mercury", "David Bowie", "Mick Jagger"],
      a: 1
    },
    {
      t: "Which singer released the song Havana?",
      o: ["Camila Cabello", "Selena Gomez", "Demi Lovato", "Ariana Grande"],
      a: 0
    },
    {
      t: "Which rapper is known for the song In Da Club?",
      o: ["50 Cent", "Eminem", "Dr. Dre", "Snoop Dogg"],
      a: 0
    },

    // 91–100: Television and Internet Celebrities

    {
      t: "Which actor played Tyrion Lannister in Game of Thrones?",
      o: ["Kit Harington", "Peter Dinklage", "Nikolaj Coster-Waldau", "Jason Momoa"],
      a: 1
    },
    {
      t: "Which actress played Daenerys Targaryen in Game of Thrones?",
      o: ["Sophie Turner", "Emilia Clarke", "Maisie Williams", "Lena Headey"],
      a: 1
    },
    {
      t: "Which actor played Geralt of Rivia in the first three seasons of The Witcher?",
      o: ["Henry Cavill", "Liam Hemsworth", "Tom Hardy", "Chris Hemsworth"],
      a: 0
    },
    {
      t: "Which actor played Lucifer Morningstar in the television series Lucifer?",
      o: ["Tom Ellis", "Tom Hiddleston", "Jensen Ackles", "Ian Somerhalder"],
      a: 0
    },
    {
      t: "Which actor played Damon Salvatore in The Vampire Diaries?",
      o: ["Paul Wesley", "Ian Somerhalder", "Joseph Morgan", "Zach Roerig"],
      a: 1
    },
    {
      t: "Which actor played Sheldon Cooper in The Big Bang Theory?",
      o: ["Johnny Galecki", "Jim Parsons", "Simon Helberg", "Kunal Nayyar"],
      a: 1
    },
    {
      t: "Which YouTuber became famous for gaming videos and was once the most-subscribed individual creator on YouTube?",
      o: ["MrBeast", "PewDiePie", "Markiplier", "Jacksepticeye"],
      a: 1
    },
    {
      t: "Which streamer is famous for energetic reactions and the catchphrase What the dog doin?",
      o: ["Kai Cenat", "IShowSpeed", "Adin Ross", "Ninja"],
      a: 1
    },
    {
      t: "Which internet personality founded the cosmetics brand Kylie Cosmetics?",
      o: ["Kim Kardashian", "Kendall Jenner", "Kylie Jenner", "Kris Jenner"],
      a: 2
    },
    {
      t: "Which television host is famous for presenting the talent show Britain's Got Talent?",
      o: ["Simon Cowell", "Gordon Ramsay", "James Corden", "Ryan Seacrest"],
      a: 0
    },

    // 101–110: Hollywood Actors

    {
      t: "Which actor played the character of Tony Stark's father, Howard Stark, in the Marvel films?",
      o: ["Jeff Bridges", "Dominic Cooper", "John Slattery", "Tim Roth"],
      a: 1
    },
    {
      t: "Which actor starred as the main character in The Wolf of Wall Street?",
      o: ["Brad Pitt", "Leonardo DiCaprio", "Christian Bale", "Jake Gyllenhaal"],
      a: 1
    },
    {
      t: "Which actor played the lead role in the film Taken?",
      o: ["Liam Neeson", "Gerard Butler", "Russell Crowe", "Harrison Ford"],
      a: 0
    },
    {
      t: "Which actor played the character of Aquaman in the DC Extended Universe?",
      o: ["Jason Momoa", "Chris Hemsworth", "Dave Bautista", "Vin Diesel"],
      a: 0
    },
    {
      t: "Which actor starred as the main character in The Equalizer?",
      o: ["Samuel L. Jackson", "Denzel Washington", "Morgan Freeman", "Jamie Foxx"],
      a: 1
    },
    {
      t: "Which actor played the character of Rocky Balboa?",
      o: ["Arnold Schwarzenegger", "Sylvester Stallone", "Bruce Willis", "Dolph Lundgren"],
      a: 1
    },
    {
      t: "Which actor played the lead role in The Revenant?",
      o: ["Tom Hardy", "Leonardo DiCaprio", "Matt Damon", "Joaquin Phoenix"],
      a: 1
    },
    {
      t: "Which actor played the main character in The Mummy (1999)?",
      o: ["Brendan Fraser", "Tom Cruise", "Nicolas Cage", "Keanu Reeves"],
      a: 0
    },
    {
      t: "Which actor played the character of Aragorn in The Lord of the Rings?",
      o: ["Orlando Bloom", "Viggo Mortensen", "Sean Bean", "Karl Urban"],
      a: 1
    },
    {
      t: "Which actor played the main character in The Transporter?",
      o: ["Jason Statham", "Vin Diesel", "Jet Li", "Bruce Willis"],
      a: 0
    },

    // 111–120: Female Celebrities

    {
      t: "Which actress played Mia in La La Land?",
      o: ["Emma Stone", "Jennifer Lawrence", "Margot Robbie", "Anne Hathaway"],
      a: 0
    },
    {
      t: "Which singer released the album Teenage Dream?",
      o: ["Katy Perry", "Taylor Swift", "Rihanna", "Lady Gaga"],
      a: 0
    },
    {
      t: "Which actress played the lead character in the movie Lucy?",
      o: ["Scarlett Johansson", "Angelina Jolie", "Charlize Theron", "Gal Gadot"],
      a: 0
    },
    {
      t: "Which singer is known for the song Diamonds?",
      o: ["Adele", "Rihanna", "Beyoncé", "Sia"],
      a: 1
    },
    {
      t: "Which actress played Princess Elsa in Disney's Frozen as the voice actor?",
      o: ["Kristen Bell", "Idina Menzel", "Jennifer Lawrence", "Amy Adams"],
      a: 1
    },
    {
      t: "Which singer released the song Drivers License?",
      o: ["Sabrina Carpenter", "Olivia Rodrigo", "Billie Eilish", "Dua Lipa"],
      a: 1
    },
    {
      t: "Which actress played Lara Croft in the 2018 Tomb Raider film?",
      o: ["Angelina Jolie", "Alicia Vikander", "Daisy Ridley", "Emily Blunt"],
      a: 1
    },
    {
      t: "Which singer is known for the song Single Ladies?",
      o: ["Beyoncé", "Rihanna", "Jennifer Lopez", "Alicia Keys"],
      a: 0
    },
    {
      t: "Which actress played the lead role in Pretty Woman?",
      o: ["Sandra Bullock", "Julia Roberts", "Nicole Kidman", "Drew Barrymore"],
      a: 1
    },
    {
      t: "Which singer is known for the song Chandelier?",
      o: ["Sia", "Adele", "Lorde", "Ellie Goulding"],
      a: 0
    },

    // 121–130: Football Celebrities

    {
      t: "Which footballer is known as The Pharaoh?",
      o: ["Mohamed Salah", "Sadio Mane", "Riyad Mahrez", "Didier Drogba"],
      a: 0
    },
    {
      t: "Which footballer won the 2018 FIFA World Cup with France and later became a Real Madrid player?",
      o: ["Antoine Griezmann", "Paul Pogba", "Kylian Mbappé", "Olivier Giroud"],
      a: 2
    },
    {
      t: "Which footballer is famous for his long-range goals and played for Manchester United and Real Madrid?",
      o: ["David Beckham", "Steven Gerrard", "Frank Lampard", "Paul Scholes"],
      a: 0
    },
    {
      t: "Which footballer is known as El Niño?",
      o: ["Fernando Torres", "David Villa", "Cesc Fabregas", "Sergio Ramos"],
      a: 0
    },
    {
      t: "Which footballer is known for his iconic celebration of crossing his arms?",
      o: ["Antoine Griezmann", "Kylian Mbappé", "Jude Bellingham", "Erling Haaland"],
      a: 1
    },
    {
      t: "Which footballer played for Arsenal, Barcelona and Chelsea and is from Cameroon?",
      o: ["Samuel Eto'o", "Alex Song", "Gerard Pique", "Yaya Toure"],
      a: 0
    },
    {
      t: "Which footballer is nicknamed The Special One?",
      o: ["Pep Guardiola", "José Mourinho", "Jürgen Klopp", "Carlo Ancelotti"],
      a: 1
    },
    {
      t: "Which footballer is famous for his incredible dribbling and played for Barcelona and Paris Saint-Germain?",
      o: ["Neymar", "Luis Suarez", "Ronaldinho", "Rivaldo"],
      a: 0
    },
    {
      t: "Which footballer is known as The King of Football?",
      o: ["Diego Maradona", "Pelé", "Zinedine Zidane", "Johan Cruyff"],
      a: 1
    },
    {
      t: "Which footballer is known for his signature celebration called the Siuuu?",
      o: ["Kylian Mbappé", "Cristiano Ronaldo", "Lionel Messi", "Erling Haaland"],
      a: 1
    },

    // 131–140: Music Stars

    {
      t: "Which rapper released the album Get Rich or Die Tryin'?",
      o: ["50 Cent", "Eminem", "Jay-Z", "Nas"],
      a: 0
    },
    {
      t: "Which singer released the hit song Perfect?",
      o: ["Ed Sheeran", "Justin Bieber", "Bruno Mars", "Shawn Mendes"],
      a: 0
    },
    {
      t: "Which rapper is known for the song God's Plan?",
      o: ["Drake", "Future", "Travis Scott", "Lil Wayne"],
      a: 0
    },
    {
      t: "Which singer released the album 25?",
      o: ["Taylor Swift", "Adele", "Beyoncé", "Rihanna"],
      a: 1
    },
    {
      t: "Which rapper is known as Snoop Dogg?",
      o: ["Calvin Broadus", "Marshall Mathers", "Shawn Carter", "Curtis Jackson"],
      a: 0
    },
    {
      t: "Which singer released the song Blinding Lights?",
      o: ["The Weeknd", "Drake", "Bruno Mars", "Post Malone"],
      a: 0
    },
    {
      t: "Which singer was the lead vocalist of the band Maroon 5?",
      o: ["Adam Levine", "Bruno Mars", "Justin Timberlake", "Chris Martin"],
      a: 0
    },
    {
      t: "Which rapper released the album Tha Carter III?",
      o: ["Lil Wayne", "Drake", "Kanye West", "T.I."],
      a: 0
    },
    {
      t: "Which singer released the song Toxic?",
      o: ["Christina Aguilera", "Britney Spears", "Shakira", "Gwen Stefani"],
      a: 1
    },
    {
      t: "Which singer is known for the song Uptown Funk alongside Mark Ronson?",
      o: ["Bruno Mars", "Justin Timberlake", "Pharrell Williams", "Usher"],
      a: 0
    },

    // 141–150: Television and Other Celebrities

    {
      t: "Which actor played Rick Grimes in The Walking Dead?",
      o: ["Norman Reedus", "Andrew Lincoln", "Jon Bernthal", "Jeffrey Dean Morgan"],
      a: 1
    },
    {
      t: "Which actor played Professor in the Netflix series Money Heist?",
      o: ["Álvaro Morte", "Pedro Alonso", "Miguel Herrán", "Jaime Lorente"],
      a: 0
    },
    {
      t: "Which actor played Ragnar Lothbrok in Vikings?",
      o: ["Travis Fimmel", "Alexander Ludwig", "Clive Standen", "Gustaf Skarsgård"],
      a: 0
    },
    {
      t: "Which actor played Klaus Mikaelson in The Vampire Diaries and The Originals?",
      o: ["Ian Somerhalder", "Joseph Morgan", "Paul Wesley", "Daniel Gillies"],
      a: 1
    },
    {
      t: "Which actor played Sherlock Holmes in the BBC series Sherlock?",
      o: ["Martin Freeman", "Benedict Cumberbatch", "Tom Hiddleston", "Andrew Scott"],
      a: 1
    },
    {
      t: "Which actor played Harvey Specter in Suits?",
      o: ["Gabriel Macht", "Patrick J. Adams", "Matt Bomer", "Mike Ross"],
      a: 0
    },
    {
      t: "Which actor played Joe Goldberg in the Netflix series You?",
      o: ["Penn Badgley", "Penn Jillette", "Dylan O'Brien", "Logan Lerman"],
      a: 0
    },
    {
      t: "Which YouTuber is known for the channel Dude Perfect?",
      o: ["Coby Cotton", "Tyler Toney", "PewDiePie", "Mark Rober"],
      a: 1
    },
    {
      t: "Which television personality hosts the show Shark Tank and founded FUBU?",
      o: ["Mark Cuban", "Daymond John", "Kevin O'Leary", "Robert Herjavec"],
      a: 1
    },
    {
      t: "Which celebrity is famous for hosting The Tonight Show and previously hosted The Late Show?",
      o: ["Jimmy Fallon", "Stephen Colbert", "Jimmy Kimmel", "Conan O'Brien"],
      a: 0
    },

    // 151–160: Hollywood Actors

    {
      t: "Which actor played the character of Edward Cullen in Twilight?",
      o: ["Robert Pattinson", "Taylor Lautner", "Jamie Campbell Bower", "Kellan Lutz"],
      a: 0
    },
    {
      t: "Which actor played the lead character in The Truman Show?",
      o: ["Jim Carrey", "Adam Sandler", "Ben Stiller", "Steve Carell"],
      a: 0
    },
    {
      t: "Which actor played the character of Maximus in Gladiator?",
      o: ["Gerard Butler", "Russell Crowe", "Joaquin Phoenix", "Mel Gibson"],
      a: 1
    },
    {
      t: "Which actor starred as the lead character in the film The Mask?",
      o: ["Jim Carrey", "Eddie Murphy", "Robin Williams", "Mike Myers"],
      a: 0
    },
    {
      t: "Which actor played Jack Reacher in the television series Reacher?",
      o: ["Alan Ritchson", "Tom Cruise", "Chris Hemsworth", "Scott Eastwood"],
      a: 0
    },
    {
      t: "Which actor played the character of Willy Wonka in Charlie and the Chocolate Factory (2005)?",
      o: ["Johnny Depp", "Gene Wilder", "Jim Carrey", "Hugh Grant"],
      a: 0
    },
    {
      t: "Which actor starred in the film The Pursuit of Happyness?",
      o: ["Will Smith", "Jamie Foxx", "Denzel Washington", "Forest Whitaker"],
      a: 0
    },
    {
      t: "Which actor played the character of Thorin Oakenshield in The Hobbit?",
      o: ["Richard Armitage", "Martin Freeman", "Orlando Bloom", "Ian McKellen"],
      a: 0
    },
    {
      t: "Which actor played the main character in the film Cast Away?",
      o: ["Tom Hanks", "Tom Cruise", "Matt Damon", "Brad Pitt"],
      a: 0
    },
    {
      t: "Which actor played the character of Deadshot in Suicide Squad?",
      o: ["Will Smith", "Idris Elba", "Michael B. Jordan", "Jamie Foxx"],
      a: 0
    },

    // 161–170: Female Celebrities

    {
      t: "Which actress played the lead character in The Princess Diaries?",
      o: ["Anne Hathaway", "Amanda Seyfried", "Emma Watson", "Lindsay Lohan"],
      a: 0
    },
    {
      t: "Which singer released the song Shake It Off?",
      o: ["Taylor Swift", "Katy Perry", "Selena Gomez", "Ariana Grande"],
      a: 0
    },
    {
      t: "Which actress played the character of Gamora in Guardians of the Galaxy?",
      o: ["Zoe Saldaña", "Karen Gillan", "Brie Larson", "Elizabeth Olsen"],
      a: 0
    },
    {
      t: "Which singer released the album Good Girl Gone Bad?",
      o: ["Rihanna", "Beyoncé", "Alicia Keys", "Mariah Carey"],
      a: 0
    },
    {
      t: "Which actress played the character of Mystique in the X-Men films?",
      o: ["Jennifer Lawrence", "Rebecca Romijn", "Halle Berry", "Famke Janssen"],
      a: 0
    },
    {
      t: "Which singer is known for the song Born This Way?",
      o: ["Lady Gaga", "Madonna", "Katy Perry", "Rihanna"],
      a: 0
    },
    {
      t: "Which actress played the main character in the movie The Devil Wears Prada?",
      o: ["Anne Hathaway", "Meryl Streep", "Emily Blunt", "Sandra Bullock"],
      a: 0
    },
    {
      t: "Which singer released the song Hello?",
      o: ["Adele", "Sia", "Dua Lipa", "Lorde"],
      a: 0
    },
    {
      t: "Which actress played the character of Black Canary in Birds of Prey?",
      o: ["Jurnee Smollett", "Margot Robbie", "Mary Elizabeth Winstead", "Rosie Perez"],
      a: 0
    },
    {
      t: "Which singer is known for the song Bad Guy?",
      o: ["Billie Eilish", "Olivia Rodrigo", "Dua Lipa", "Lana Del Rey"],
      a: 0
    },

    // 171–180: Sports Celebrities

    {
      t: "Which footballer won the 2006 FIFA World Cup with Italy and was famous for his defensive skills?",
      o: ["Fabio Cannavaro", "Andrea Pirlo", "Gianluigi Buffon", "Francesco Totti"],
      a: 0
    },
    {
      t: "Which footballer is known as The Iceman and played for Barcelona and Inter Milan?",
      o: ["Dennis Bergkamp", "Hristo Stoichkov", "Ronaldo Nazário", "Zlatan Ibrahimović"],
      a: 2
    },
    {
      t: "Which footballer is famous for his long career at Manchester United and is nicknamed Ginger Prince?",
      o: ["Paul Scholes", "David Beckham", "Ryan Giggs", "Roy Keane"],
      a: 0
    },
    {
      t: "Which footballer is known for his iconic long hair and played for Real Madrid and Manchester United?",
      o: ["David Beckham", "Sergio Ramos", "Gareth Bale", "Carlos Valderrama"],
      a: 0
    },
    {
      t: "Which basketball legend was nicknamed Black Mamba?",
      o: ["Michael Jordan", "Kobe Bryant", "Shaquille O'Neal", "Allen Iverson"],
      a: 1
    },
    {
      t: "Which footballer is known for his powerful free kicks and played for Brazil and Barcelona?",
      o: ["Ronaldinho", "Roberto Carlos", "Kaka", "Rivaldo"],
      a: 1
    },
    {
      t: "Which footballer won the 2014 FIFA World Cup Golden Ball?",
      o: ["Lionel Messi", "Thomas Müller", "James Rodríguez", "Manuel Neuer"],
      a: 0
    },
    {
      t: "Which boxer is nicknamed Iron Mike?",
      o: ["Mike Tyson", "Muhammad Ali", "Floyd Mayweather", "Evander Holyfield"],
      a: 0
    },
    {
      t: "Which female gymnast is famous for her extraordinary Olympic performances and is American?",
      o: ["Simone Biles", "Nadia Comăneci", "Aly Raisman", "Gabby Douglas"],
      a: 0
    },
    {
      t: "Which footballer is known as El Pistolero?",
      o: ["Luis Suárez", "Edinson Cavani", "Diego Forlán", "Sergio Agüero"],
      a: 0
    },

    // 181–190: Music Stars

    {
      t: "Which rapper released the album The Blueprint?",
      o: ["Jay-Z", "Nas", "Eminem", "50 Cent"],
      a: 0
    },
    {
      t: "Which singer released the hit song Grenade?",
      o: ["Bruno Mars", "Justin Bieber", "Usher", "Ne-Yo"],
      a: 0
    },
    {
      t: "Which rapper is known for the song Old Town Road?",
      o: ["Lil Nas X", "Post Malone", "DaBaby", "Lil Baby"],
      a: 0
    },
    {
      t: "Which singer released the album Harry's House?",
      o: ["Harry Styles", "Zayn Malik", "Shawn Mendes", "Ed Sheeran"],
      a: 0
    },
    {
      t: "Which rapper is known for the song Lose Yourself?",
      o: ["Eminem", "Drake", "Kanye West", "Jay-Z"],
      a: 0
    },
    {
      t: "Which singer released the song Roar?",
      o: ["Katy Perry", "Taylor Swift", "Miley Cyrus", "Demi Lovato"],
      a: 0
    },
    {
      t: "Which singer is known for the song Stay with The Kid LAROI?",
      o: ["Justin Bieber", "Shawn Mendes", "Charlie Puth", "Ed Sheeran"],
      a: 0
    },
    {
      t: "Which rapper released the album Astroworld?",
      o: ["Travis Scott", "Drake", "Future", "Lil Wayne"],
      a: 0
    },
    {
      t: "Which singer released the song If I Ain't Got You?",
      o: ["Alicia Keys", "Beyoncé", "Rihanna", "Mary J. Blige"],
      a: 0
    },
    {
      t: "Which rapper is known for the song Anaconda?",
      o: ["Nicki Minaj", "Cardi B", "Iggy Azalea", "Doja Cat"],
      a: 0
    },

    // 191–200: Television and Internet Celebrities

    {
      t: "Which actor played Michael Scott in The Office (US)?",
      o: ["Steve Carell", "Rainn Wilson", "John Krasinski", "Ed Helms"],
      a: 0
    },
    {
      t: "Which actor played Jon Snow in Game of Thrones?",
      o: ["Kit Harington", "Richard Madden", "Nikolaj Coster-Waldau", "Alfie Allen"],
      a: 0
    },
    {
      t: "Which actor played Thomas Shelby's brother Arthur in Peaky Blinders?",
      o: ["Paul Anderson", "Cillian Murphy", "Joe Cole", "Tom Hardy"],
      a: 0
    },
    {
      t: "Which actor played Eleven's friend Mike Wheeler in Stranger Things?",
      o: ["Finn Wolfhard", "Gaten Matarazzo", "Caleb McLaughlin", "Noah Schnapp"],
      a: 0
    },
    {
      t: "Which actor played the character of Ragnar Lothbrok in Vikings?",
      o: ["Travis Fimmel", "Alexander Ludwig", "Clive Standen", "Gustaf Skarsgård"],
      a: 0
    },
    {
      t: "Which YouTuber is famous for his Minecraft videos and the channel Dream?",
      o: ["Dream", "Technoblade", "DanTDM", "MrBeast"],
      a: 0
    },
    {
      t: "Which internet personality is known for the phrase Let's gooo and energetic livestreams?",
      o: ["IShowSpeed", "PewDiePie", "Markiplier", "Ninja"],
      a: 0
    },
    {
      t: "Which television personality is known for hosting American Idol?",
      o: ["Ryan Seacrest", "Simon Cowell", "Nick Cannon", "Jimmy Fallon"],
      a: 0
    },
    {
      t: "Which actor played the character of Sheldon Cooper in Young Sheldon?",
      o: ["Iain Armitage", "Jim Parsons", "Johnny Galecki", "Montana Jordan"],
      a: 0
    },
    {
      t: "Which celebrity is known for the reality television series The Simple Life alongside Paris Hilton?",
      o: ["Nicole Richie", "Kim Kardashian", "Kendall Jenner", "Khloé Kardashian"],
      a: 0
    },

    // 201–210: Hollywood Actors

    {
      t: "Which actor played the character of Doctor Strange in the Marvel films?",
      o: ["Benedict Cumberbatch", "Tom Hiddleston", "Jude Law", "Benedict Wong"],
      a: 0
    },
    {
      t: "Which actor played the lead character in The Karate Kid (2010)?",
      o: ["Jaden Smith", "Jackie Chan", "Dylan O'Brien", "Justin Bieber"],
      a: 0
    },
    {
      t: "Which actor played the character of Bane in The Dark Knight Rises?",
      o: ["Tom Hardy", "Christian Bale", "Joaquin Phoenix", "Michael Fassbender"],
      a: 0
    },
    {
      t: "Which actor played the lead character in the film I Am Legend?",
      o: ["Will Smith", "Denzel Washington", "Jamie Foxx", "Morgan Freeman"],
      a: 0
    },
    {
      t: "Which actor played Peter Quill, also known as Star-Lord, in Guardians of the Galaxy?",
      o: ["Chris Pratt", "Chris Evans", "Chris Hemsworth", "Ryan Reynolds"],
      a: 0
    },
    {
      t: "Which actor played the character of Legolas in The Lord of the Rings?",
      o: ["Orlando Bloom", "Elijah Wood", "Viggo Mortensen", "Sean Bean"],
      a: 0
    },
    {
      t: "Which actor played the lead role in the film The Notebook?",
      o: ["Ryan Gosling", "Ryan Reynolds", "Jake Gyllenhaal", "Bradley Cooper"],
      a: 0
    },
    {
      t: "Which actor played the character of Ethan Hunt in Mission: Impossible?",
      o: ["Tom Cruise", "Matt Damon", "Keanu Reeves", "Brad Pitt"],
      a: 0
    },
    {
      t: "Which actor played the character of Hannibal Lecter in The Silence of the Lambs?",
      o: ["Anthony Hopkins", "Al Pacino", "Jack Nicholson", "Morgan Freeman"],
      a: 0
    },
    {
      t: "Which actor played the lead character in the film Django Unchained?",
      o: ["Jamie Foxx", "Samuel L. Jackson", "Idris Elba", "Michael B. Jordan"],
      a: 0
    },

    // 211–220: Female Celebrities

    {
      t: "Which actress played Barbie in the 2023 Barbie movie?",
      o: ["Margot Robbie", "Emma Stone", "Anne Hathaway", "Florence Pugh"],
      a: 0
    },
    {
      t: "Which singer released the song Espresso?",
      o: ["Sabrina Carpenter", "Olivia Rodrigo", "Dua Lipa", "Ariana Grande"],
      a: 0
    },
    {
      t: "Which actress played the character of Captain Marvel in the Marvel films?",
      o: ["Brie Larson", "Elizabeth Olsen", "Scarlett Johansson", "Zoe Saldaña"],
      a: 0
    },
    {
      t: "Which singer released the album Born This Way?",
      o: ["Lady Gaga", "Madonna", "Katy Perry", "Rihanna"],
      a: 0
    },
    {
      t: "Which actress played the character of Princess Jasmine in Disney's Aladdin (2019)?",
      o: ["Naomi Scott", "Gal Gadot", "Emma Watson", "Priyanka Chopra"],
      a: 0
    },
    {
      t: "Which singer is known for the song Don't Start Now?",
      o: ["Dua Lipa", "Taylor Swift", "Ariana Grande", "Miley Cyrus"],
      a: 0
    },
    {
      t: "Which actress played the lead character in Wonder Woman 1984?",
      o: ["Gal Gadot", "Brie Larson", "Margot Robbie", "Charlize Theron"],
      a: 0
    },
    {
      t: "Which singer released the album Sour?",
      o: ["Olivia Rodrigo", "Billie Eilish", "Sabrina Carpenter", "Demi Lovato"],
      a: 0
    },
    {
      t: "Which actress played the lead character in the film Erin Brockovich?",
      o: ["Julia Roberts", "Sandra Bullock", "Nicole Kidman", "Meryl Streep"],
      a: 0
    },
    {
      t: "Which singer is known for the song Wrecking Ball?",
      o: ["Miley Cyrus", "Selena Gomez", "Demi Lovato", "Katy Perry"],
      a: 0
    },

    // 221–230: Football and Sports Celebrities

    {
      t: "Which footballer is nicknamed The Atomic Flea?",
      o: ["Lionel Messi", "Cristiano Ronaldo", "Neymar", "Sergio Agüero"],
      a: 0
    },
    {
      t: "Which footballer captained France to victory at the 1998 FIFA World Cup?",
      o: ["Didier Deschamps", "Zinedine Zidane", "Thierry Henry", "Patrick Vieira"],
      a: 0
    },
    {
      t: "Which footballer is famous for his long career at Arsenal and is known as King Henry?",
      o: ["Thierry Henry", "Dennis Bergkamp", "Patrick Vieira", "Cesc Fàbregas"],
      a: 0
    },
    {
      t: "Which footballer is known as The Octopus because of his goalkeeping ability?",
      o: ["Manuel Neuer", "Iker Casillas", "David de Gea", "Thibaut Courtois"],
      a: 0
    },
    {
      t: "Which footballer won the 2018 FIFA World Cup Golden Boot?",
      o: ["Harry Kane", "Kylian Mbappé", "Antoine Griezmann", "Luka Modrić"],
      a: 0
    },
    {
      t: "Which basketball player is famous for his skyhook shot?",
      o: ["Kareem Abdul-Jabbar", "Michael Jordan", "Shaquille O'Neal", "Kobe Bryant"],
      a: 0
    },
    {
      t: "Which female tennis player won the 2018 US Open and 2019 Australian Open?",
      o: ["Naomi Osaka", "Serena Williams", "Venus Williams", "Maria Sharapova"],
      a: 0
    },
    {
      t: "Which boxer is nicknamed The Gypsy King?",
      o: ["Tyson Fury", "Anthony Joshua", "Deontay Wilder", "Oleksandr Usyk"],
      a: 0
    },
    {
      t: "Which footballer is known for his iconic celebration of pretending to be asleep?",
      o: ["Antoine Griezmann", "Cristiano Ronaldo", "Erling Haaland", "Kylian Mbappé"],
      a: 0
    },
    {
      t: "Which Formula One driver won four consecutive world championships with Red Bull from 2010 to 2013?",
      o: ["Sebastian Vettel", "Lewis Hamilton", "Fernando Alonso", "Nico Rosberg"],
      a: 0
    },

    // 231–240: International Music Stars

    {
      t: "Which rapper released the album Good Kid, M.A.A.D City?",
      o: ["Kendrick Lamar", "Drake", "J. Cole", "Kanye West"],
      a: 0
    },
    {
      t: "Which singer released the song Thinking Out Loud?",
      o: ["Ed Sheeran", "Bruno Mars", "Sam Smith", "Justin Bieber"],
      a: 0
    },
    {
      t: "Which rapper is known for the song Mask Off?",
      o: ["Future", "Drake", "Travis Scott", "Lil Baby"],
      a: 0
    },
    {
      t: "Which singer released the album 21?",
      o: ["Adele", "Rihanna", "Beyoncé", "Taylor Swift"],
      a: 0
    },
    {
      t: "Which rapper is known for the song Empire State of Mind alongside Alicia Keys?",
      o: ["Jay-Z", "Nas", "50 Cent", "Kanye West"],
      a: 0
    },
    {
      t: "Which singer released the song Watermelon Sugar?",
      o: ["Harry Styles", "Shawn Mendes", "Ed Sheeran", "Justin Bieber"],
      a: 0
    },
    {
      t: "Which rapper is known for the album DAMN.?",
      o: ["Kendrick Lamar", "Drake", "Eminem", "J. Cole"],
      a: 0
    },
    {
      t: "Which singer released the song Unstoppable?",
      o: ["Sia", "Adele", "Lorde", "Dua Lipa"],
      a: 0
    },
    {
      t: "Which rapper is known for the song Hot in Herre?",
      o: ["Nelly", "Usher", "50 Cent", "Ludacris"],
      a: 0
    },
    {
      t: "Which singer released the song Sorry?",
      o: ["Justin Bieber", "Ed Sheeran", "Shawn Mendes", "Charlie Puth"],
      a: 0
    },

    // 241–250: Television and Internet Celebrities

    {
      t: "Which actor played Walter White's partner Jesse Pinkman in Breaking Bad?",
      o: ["Aaron Paul", "Bryan Cranston", "Bob Odenkirk", "Dean Norris"],
      a: 0
    },
    {
      t: "Which actor played the character of Thomas Anderson in The Matrix?",
      o: ["Keanu Reeves", "Laurence Fishburne", "Hugo Weaving", "Christian Bale"],
      a: 0
    },
    {
      t: "Which actor played the character of Negan in The Walking Dead?",
      o: ["Jeffrey Dean Morgan", "Andrew Lincoln", "Norman Reedus", "Jon Bernthal"],
      a: 0
    },
    {
      t: "Which actor played the character of Mike Ross in Suits?",
      o: ["Patrick J. Adams", "Gabriel Macht", "Rick Hoffman", "Matt Bomer"],
      a: 0
    },
    {
      t: "Which actor played the character of Lucifer Morningstar in Lucifer?",
      o: ["Tom Ellis", "Tom Hiddleston", "Ian Somerhalder", "Jensen Ackles"],
      a: 0
    },
    {
      t: "Which YouTuber is famous for science experiments and the channel Mark Rober?",
      o: ["Mark Rober", "Markiplier", "Marques Brownlee", "Veritasium"],
      a: 0
    },
    {
      t: "Which streamer became famous for the viral Kai Cenat sleepover streams?",
      o: ["Kai Cenat", "Adin Ross", "IShowSpeed", "Ninja"],
      a: 0
    },
    {
      t: "Which television personality is famous for hosting Family Feud?",
      o: ["Steve Harvey", "Kevin Hart", "Terry Crews", "Nick Cannon"],
      a: 0
    },
    {
      t: "Which actor played the character of Barney Stinson in How I Met Your Mother?",
      o: ["Neil Patrick Harris", "Jason Segel", "Josh Radnor", "Alyson Hannigan"],
      a: 0
    },
    {
      t: "Which celebrity is known for the reality television show The Kardashians and founded SKIMS?",
      o: ["Kim Kardashian", "Kylie Jenner", "Kendall Jenner", "Kris Jenner"],
      a: 0
    },

    // 251–260: Hollywood Actors

    {
      t: "Which actor played the character of Loki in the Marvel Cinematic Universe?",
      o: ["Tom Hiddleston", "Chris Hemsworth", "Benedict Cumberbatch", "Tom Hardy"],
      a: 0
    },
    {
      t: "Which actor played the lead character in the film The Greatest Showman?",
      o: ["Hugh Jackman", "Zac Efron", "Ryan Reynolds", "James Franco"],
      a: 0
    },
    {
      t: "Which actor played the character of Arthur Fleck in Joker (2019)?",
      o: ["Joaquin Phoenix", "Heath Ledger", "Jared Leto", "Willem Dafoe"],
      a: 0
    },
    {
      t: "Which actor played the main character in the film Top Gun: Maverick?",
      o: ["Tom Cruise", "Brad Pitt", "Val Kilmer", "Miles Teller"],
      a: 0
    },
    {
      t: "Which actor played the character of Shrek's voice in the animated films?",
      o: ["Mike Myers", "Eddie Murphy", "Cameron Diaz", "Antonio Banderas"],
      a: 0
    },
    {
      t: "Which actor played the character of Edward Scissorhands?",
      o: ["Johnny Depp", "Leonardo DiCaprio", "Brad Pitt", "Jared Leto"],
      a: 0
    },
    {
      t: "Which actor played the main character in the film The Social Network?",
      o: ["Jesse Eisenberg", "Andrew Garfield", "Justin Timberlake", "Michael Cera"],
      a: 0
    },
    {
      t: "Which actor played the character of Jack Dawson in Titanic?",
      o: ["Leonardo DiCaprio", "Matt Damon", "Brad Pitt", "Ben Affleck"],
      a: 0
    },
    {
      t: "Which actor played the character of T'Challa in Black Panther?",
      o: ["Chadwick Boseman", "Michael B. Jordan", "Anthony Mackie", "Daniel Kaluuya"],
      a: 0
    },
    {
      t: "Which actor played the lead character in the film The Bourne Identity?",
      o: ["Matt Damon", "Tom Cruise", "Mark Wahlberg", "Jeremy Renner"],
      a: 0
    },

    // 261–270: Female Celebrities

    {
      t: "Which singer released the album Reputation?",
      o: ["Taylor Swift", "Ariana Grande", "Beyoncé", "Rihanna"],
      a: 0
    },
    {
      t: "Which actress played the character of Rey in the Star Wars sequel trilogy?",
      o: ["Daisy Ridley", "Carrie Fisher", "Natalie Portman", "Felicity Jones"],
      a: 0
    },
    {
      t: "Which singer released the song Love on the Brain?",
      o: ["Rihanna", "Adele", "Beyoncé", "Sia"],
      a: 0
    },
    {
      t: "Which actress played the lead character in the movie Mean Girls (2004)?",
      o: ["Lindsay Lohan", "Amanda Seyfried", "Rachel McAdams", "Emma Stone"],
      a: 0
    },
    {
      t: "Which singer released the song Into You?",
      o: ["Ariana Grande", "Selena Gomez", "Demi Lovato", "Miley Cyrus"],
      a: 0
    },
    {
      t: "Which actress played the character of Mary Jane Watson in the Spider-Man films starring Tobey Maguire?",
      o: ["Kirsten Dunst", "Emma Stone", "Zendaya", "Bryce Dallas Howard"],
      a: 0
    },
    {
      t: "Which singer released the album Future Nostalgia?",
      o: ["Dua Lipa", "Billie Eilish", "Lady Gaga", "Katy Perry"],
      a: 0
    },
    {
      t: "Which actress played the character of Mera in Aquaman?",
      o: ["Amber Heard", "Gal Gadot", "Blake Lively", "Megan Fox"],
      a: 0
    },
    {
      t: "Which singer is known for the song Royals?",
      o: ["Lorde", "Lana Del Rey", "Sia", "Halsey"],
      a: 0
    },
    {
      t: "Which actress played the lead character in The Hunger Games: The Ballad of Songbirds & Snakes?",
      o: ["Rachel Zegler", "Jennifer Lawrence", "Zendaya", "Florence Pugh"],
      a: 0
    },

    // 271–280: Sports Celebrities

    {
      t: "Which footballer is known as The Beast and played for Real Madrid and Manchester City?",
      o: ["Yaya Touré", "Patrick Vieira", "Didier Drogba", "Emmanuel Adebayor"],
      a: 0
    },
    {
      t: "Which footballer scored the famous Hand of God goal at the 1986 World Cup?",
      o: ["Diego Maradona", "Pelé", "Lionel Messi", "Gabriel Batistuta"],
      a: 0
    },
    {
      t: "Which footballer is known for his famous celebration of pointing to the sky and played for Manchester City?",
      o: ["Sergio Agüero", "Carlos Tevez", "David Silva", "Vincent Kompany"],
      a: 0
    },
    {
      t: "Which footballer is nicknamed The Pharaoh and has played for Liverpool?",
      o: ["Mohamed Salah", "Sadio Mané", "Roberto Firmino", "Luis Suárez"],
      a: 0
    },
    {
      t: "Which footballer won the 2022 FIFA World Cup Golden Glove?",
      o: ["Emiliano Martínez", "Hugo Lloris", "Yassine Bounou", "Thibaut Courtois"],
      a: 0
    },
    {
      t: "Which basketball player is known for the nickname The Greek Freak?",
      o: ["Giannis Antetokounmpo", "Nikola Jokić", "Joel Embiid", "Luka Dončić"],
      a: 0
    },
    {
      t: "Which female footballer won the 2023 Women's Ballon d'Or?",
      o: ["Aitana Bonmatí", "Alexia Putellas", "Sam Kerr", "Megan Rapinoe"],
      a: 0
    },
    {
      t: "Which boxer defeated Mike Tyson in 1996 to win the WBA heavyweight title?",
      o: ["Evander Holyfield", "Lennox Lewis", "George Foreman", "Muhammad Ali"],
      a: 0
    },
    {
      t: "Which tennis player is known for winning the 2019 Wimbledon men's singles title?",
      o: ["Novak Djokovic", "Roger Federer", "Rafael Nadal", "Andy Murray"],
      a: 0
    },
    {
      t: "Which Formula One driver is nicknamed Mad Max?",
      o: ["Max Verstappen", "Lewis Hamilton", "Charles Leclerc", "Lando Norris"],
      a: 0
    },

    // 281–290: Music Stars

    {
      t: "Which rapper released the album Nothing Was the Same?",
      o: ["Drake", "Kendrick Lamar", "J. Cole", "Future"],
      a: 0
    },
    {
      t: "Which singer released the song Locked Out of Heaven?",
      o: ["Bruno Mars", "Justin Bieber", "Ed Sheeran", "Usher"],
      a: 0
    },
    {
      t: "Which rapper is known for the song Bodak Yellow?",
      o: ["Cardi B", "Nicki Minaj", "Megan Thee Stallion", "Doja Cat"],
      a: 0
    },
    {
      t: "Which singer released the album Divide (÷)?",
      o: ["Ed Sheeran", "Shawn Mendes", "Harry Styles", "Sam Smith"],
      a: 0
    },
    {
      t: "Which rapper is known for the song The Real Slim Shady?",
      o: ["Eminem", "50 Cent", "Dr. Dre", "Snoop Dogg"],
      a: 0
    },
    {
      t: "Which singer released the song Rain on Me alongside Ariana Grande?",
      o: ["Lady Gaga", "Dua Lipa", "Katy Perry", "Rihanna"],
      a: 0
    },
    {
      t: "Which rapper released the album Rodeo?",
      o: ["Travis Scott", "Drake", "Future", "Kanye West"],
      a: 0
    },
    {
      t: "Which singer released the song As It Was?",
      o: ["Harry Styles", "Justin Bieber", "Shawn Mendes", "The Weeknd"],
      a: 0
    },
    {
      t: "Which rapper is known for the song California Love alongside Dr. Dre?",
      o: ["2Pac", "Snoop Dogg", "Ice Cube", "Eminem"],
      a: 0
    },
    {
      t: "Which singer released the song All of Me?",
      o: ["John Legend", "Sam Smith", "Bruno Mars", "Alicia Keys"],
      a: 0
    },

    // 291–300: Television and Internet Celebrities

    {
      t: "Which actor played the character of Dean Winchester in Supernatural?",
      o: ["Jensen Ackles", "Jared Padalecki", "Misha Collins", "Mark Sheppard"],
      a: 0
    },
    {
      t: "Which actor played the character of Klaus Mikaelson in The Originals?",
      o: ["Joseph Morgan", "Daniel Gillies", "Charles Michael Davis", "Nathaniel Buzolic"],
      a: 0
    },
    {
      t: "Which actor played the character of Thomas Shelby in Peaky Blinders?",
      o: ["Cillian Murphy", "Tom Hardy", "Paul Anderson", "Sam Claflin"],
      a: 0
    },
    {
      t: "Which actor played the character of Joe Goldberg in You?",
      o: ["Penn Badgley", "Penn Jillette", "Dylan O'Brien", "Tanner Buchanan"],
      a: 0
    },
    {
      t: "Which actor played the character of Frank Underwood in House of Cards?",
      o: ["Kevin Spacey", "Robin Wright", "Michael Kelly", "Corey Stoll"],
      a: 0
    },
    {
      t: "Which YouTuber is famous for the channel Unbox Therapy?",
      o: ["Lewis Hilsenteger", "Marques Brownlee", "MrBeast", "Linus Sebastian"],
      a: 0
    },
    {
      t: "Which internet personality is known for the nickname Ninja and popular Fortnite livestreams?",
      o: ["Tyler Blevins", "Richard Tyler", "Kai Cenat", "Adin Ross"],
      a: 0
    },
    {
      t: "Which television host is famous for presenting The Ellen DeGeneres Show?",
      o: ["Ellen DeGeneres", "Oprah Winfrey", "Kelly Clarkson", "Wendy Williams"],
      a: 0
    },
    {
      t: "Which actor played the character of Chandler Bing in Friends?",
      o: ["Matthew Perry", "David Schwimmer", "Matt LeBlanc", "Matthew McConaughey"],
      a: 0
    },
    {
      t: "Which celebrity is famous for the reality show  Keeping Up with the Kardashians and the brand Good American?",
      o: ["Khloé Kardashian", "Kim Kardashian", "Kylie Jenner", "Kendall Jenner"],
      a: 0
    },

  // 301–310
  {
    t: "Which actor played Jack Dawson in Titanic?",
    o: ["Brad Pitt", "Leonardo DiCaprio", "Matt Damon", "Tom Cruise"],
    a: 1
  },
  {
    t: "Which singer released the album 21?",
    o: ["Adele", "Rihanna", "Beyoncé", "Amy Winehouse"],
    a: 0
  },
  {
    t: "Which actor portrays Iron Man in the Marvel Cinematic Universe?",
    o: ["Chris Evans", "Mark Ruffalo", "Robert Downey Jr.", "Chris Pratt"],
    a: 2
  },
  {
    t: "Which footballer is nicknamed the Egyptian King?",
    o: ["Sadio Mané", "Mohamed Salah", "Riyad Mahrez", "Didier Drogba"],
    a: 1
  },
  {
    t: "Which actress played Hermione Granger in the Harry Potter films?",
    o: ["Emma Stone", "Emma Watson", "Keira Knightley", "Natalie Portman"],
    a: 1
  },
  {
    t: "Which singer is known for the hit song Umbrella?",
    o: ["Beyoncé", "Rihanna", "Shakira", "Katy Perry"],
    a: 1
  },
  {
    t: "Which actor played the Joker in The Dark Knight?",
    o: ["Joaquin Phoenix", "Jared Leto", "Heath Ledger", "Jack Nicholson"],
    a: 2
  },
  {
    t: "Which basketball player is famously known as King James?",
    o: ["Stephen Curry", "Kevin Durant", "LeBron James", "Kobe Bryant"],
    a: 2
  },
  {
    t: "Which singer released the song Bad Romance?",
    o: ["Lady Gaga", "Katy Perry", "Taylor Swift", "Britney Spears"],
    a: 0
  },
  {
    t: "Which actor played Captain Jack Sparrow?",
    o: ["Orlando Bloom", "Johnny Depp", "Hugh Jackman", "Colin Farrell"],
    a: 1
  },

  // 311–320
  {
    t: "Which Nigerian singer is known for the song Essence?",
    o: ["Burna Boy", "Davido", "Wizkid", "Olamide"],
    a: 2
  },
  {
    t: "Which actress starred as Katniss Everdeen in The Hunger Games?",
    o: ["Shailene Woodley", "Jennifer Lawrence", "Kristen Stewart", "Chloë Grace Moretz"],
    a: 1
  },
  {
    t: "Which singer is known as the Queen of Pop?",
    o: ["Madonna", "Cher", "Celine Dion", "Whitney Houston"],
    a: 0
  },
  {
    t: "Which actor played Thor in the Marvel Cinematic Universe?",
    o: ["Chris Evans", "Chris Hemsworth", "Tom Hiddleston", "Jason Momoa"],
    a: 1
  },
  {
    t: "Which celebrity founded the beauty brand Fenty Beauty?",
    o: ["Rihanna", "Kylie Jenner", "Selena Gomez", "Kim Kardashian"],
    a: 0
  },
  {
    t: "Which Jamaican athlete holds the world record in the men's 100 metres?",
    o: ["Yohan Blake", "Asafa Powell", "Usain Bolt", "Justin Gatlin"],
    a: 2
  },
  {
    t: "Which actor played Walter White in Breaking Bad?",
    o: ["Aaron Paul", "Bryan Cranston", "Bob Odenkirk", "Giancarlo Esposito"],
    a: 1
  },
  {
    t: "Which singer released the hit album Future Nostalgia?",
    o: ["Dua Lipa", "Ariana Grande", "Miley Cyrus", "Camila Cabello"],
    a: 0
  },
  {
    t: "Which Indian actor is widely known for playing Rancho in 3 Idiots?",
    o: ["Shah Rukh Khan", "Aamir Khan", "Salman Khan", "Ranbir Kapoor"],
    a: 1
  },
  {
    t: "Which actor played Wolverine in the X-Men film series?",
    o: ["Christian Bale", "Hugh Jackman", "Ben Affleck", "Tom Hardy"],
    a: 1
  },

  // 321–330
  {
    t: "Which Nigerian singer released the album African Giant?",
    o: ["Wizkid", "Davido", "Burna Boy", "Asake"],
    a: 2
  },
  {
    t: "Which actress played Daenerys Targaryen in Game of Thrones?",
    o: ["Sophie Turner", "Emilia Clarke", "Maisie Williams", "Lena Headey"],
    a: 1
  },
  {
    t: "Which singer is known for the song Rolling in the Deep?",
    o: ["Adele", "Demi Lovato", "Sia", "P!nk"],
    a: 0
  },
  {
    t: "Which actor played Neo in The Matrix?",
    o: ["Keanu Reeves", "Brad Pitt", "Christian Bale", "Edward Norton"],
    a: 0
  },
  {
    t: "Which celebrity is the creator of the television series Squid Game?",
    o: ["Bong Joon-ho", "Hwang Dong-hyuk", "Park Chan-wook", "Lee Jung-jae"],
    a: 1
  },
  {
    t: "Which singer is known for the hit song Waka Waka?",
    o: ["Jennifer Lopez", "Shakira", "Rihanna", "Enrique Iglesias"],
    a: 1
  },
  {
    t: "Which actor played Deadpool in the Marvel films?",
    o: ["Ryan Gosling", "Ryan Reynolds", "Jake Gyllenhaal", "Chris Pratt"],
    a: 1
  },
  {
    t: "Which tennis star is nicknamed the King of Clay?",
    o: ["Roger Federer", "Novak Djokovic", "Rafael Nadal", "Andy Murray"],
    a: 2
  },
  {
    t: "Which actress played Wednesday Addams in the Netflix series Wednesday?",
    o: ["Jenna Ortega", "Emma Myers", "Sadie Sink", "Millie Bobby Brown"],
    a: 0
  },
  {
    t: "Which rapper released the album The Marshall Mathers LP?",
    o: ["Jay-Z", "Eminem", "50 Cent", "Dr. Dre"],
    a: 1
  },

  // 331–340
  {
    t: "Which actor played Professor Snape in the Harry Potter films?",
    o: ["Ralph Fiennes", "Alan Rickman", "Gary Oldman", "Michael Gambon"],
    a: 1
  },
  {
    t: "Which singer is known for the song Flowers?",
    o: ["Miley Cyrus", "Selena Gomez", "Dua Lipa", "Ariana Grande"],
    a: 0
  },
  {
    t: "Which South Korean singer is a member of BTS and released the solo song Seven?",
    o: ["Jimin", "Jungkook", "V", "Jin"],
    a: 1
  },
  {
    t: "Which actor played Sherlock Holmes in the BBC series Sherlock?",
    o: ["Martin Freeman", "Benedict Cumberbatch", "Tom Hiddleston", "Andrew Scott"],
    a: 1
  },
  {
    t: "Which Nigerian comedian is popularly known as Basketmouth?",
    o: ["Bright Okpocha", "Bovi Ugboma", "Ayo Makun", "Funnybone"],
    a: 0
  },
  {
    t: "Which singer released the album Lemonade?",
    o: ["Rihanna", "Beyoncé", "Adele", "Mariah Carey"],
    a: 1
  },
  {
    t: "Which actor played Peter Parker in the Marvel Cinematic Universe?",
    o: ["Andrew Garfield", "Tobey Maguire", "Tom Holland", "Logan Lerman"],
    a: 2
  },
  {
    t: "Which celebrity is the host of the television show The Tonight Show Starring Jimmy Fallon?",
    o: ["Jimmy Kimmel", "Jimmy Fallon", "Stephen Colbert", "Seth Meyers"],
    a: 1
  },
  {
    t: "Which footballer is famous for the celebration called Siuuu?",
    o: ["Lionel Messi", "Cristiano Ronaldo", "Kylian Mbappé", "Erling Haaland"],
    a: 1
  },
  {
    t: "Which actress played Black Widow in the Marvel Cinematic Universe?",
    o: ["Brie Larson", "Scarlett Johansson", "Elizabeth Olsen", "Florence Pugh"],
    a: 1
  },

  // 341–350
  {
    t: "Which Nigerian singer is known for the song Last Last?",
    o: ["Davido", "Burna Boy", "Wizkid", "Fireboy DML"],
    a: 1
  },
  {
    t: "Which actor played the character Thomas Shelby in Peaky Blinders?",
    o: ["Tom Hardy", "Cillian Murphy", "Paul Anderson", "Adrien Brody"],
    a: 1
  },
  {
    t: "Which singer is known for the song Hips Don't Lie?",
    o: ["Shakira", "Jennifer Lopez", "Beyoncé", "Nelly Furtado"],
    a: 0
  },
  {
    t: "Which actor played Forrest Gump in the 1994 film?",
    o: ["Tom Hanks", "Robin Williams", "Kevin Costner", "Tom Cruise"],
    a: 0
  },
  {
    t: "Which celebrity founded the cosmetics company Kylie Cosmetics?",
    o: ["Kendall Jenner", "Kylie Jenner", "Kim Kardashian", "Kris Jenner"],
    a: 1
  },
  {
    t: "Which actor played the character Eleven's father figure, Jim Hopper, in Stranger Things?",
    o: ["David Harbour", "Matthew Modine", "Joe Keery", "Sean Astin"],
    a: 0
  },
  {
    t: "Which singer released the song Blinding Lights?",
    o: ["Drake", "The Weeknd", "Post Malone", "Bruno Mars"],
    a: 1
  },
  {
    t: "Which actor played Black Panther in the 2018 Marvel film?",
    o: ["Michael B. Jordan", "Chadwick Boseman", "Anthony Mackie", "Idris Elba"],
    a: 1
  },
  {
    t: "Which celebrity is widely known for hosting the talk show The Oprah Winfrey Show?",
    o: ["Ellen DeGeneres", "Oprah Winfrey", "Wendy Williams", "Tyra Banks"],
    a: 1
  },
  {
    t: "Which footballer became famous for his bicycle kick goal against Juventus in 2018?",
    o: ["Lionel Messi", "Cristiano Ronaldo", "Gareth Bale", "Zlatan Ibrahimović"],
    a: 1
  }
];

export default quiz;
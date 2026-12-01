/* ==========================================================================
   THE UNSOLVED — Case Data
   --------------------------------------------------------------------------
   Every mystery in the game lives in this file. The engine (game.js) reads
   window.CASES and builds every screen from it — no engine changes are needed
   to add, edit or reorder cases.

   CASE FORMAT (all fields required unless marked optional)
   {
     id: 1,                         // unique number; campaign order = ascending id
     title: "The Vanishing Brooch",
     tier: "Beginner",              // Beginner | Easy | Intermediate | Advanced | Expert | Master Detective
     category: "Jewel Theft",
     scene: "💎",                   // crime-scene illustration (icon name or emoji)     location: "...", time: "...", incident: "one-line summary",
     story: "100–200 words. Separate paragraphs with a blank line (\n\n).",
     suspects: [                    // 4–5 suspects
       { id: "s1", name, avatar: "👩", background, motive, alibi, personality }
     ],
     clues: [                       // 6–10 clues, all hidden until revealed
       { id: "c1", icon: "📞", title, text, links: ["c4"] }   // links optional: flags connected exhibits
     ],
     challenges: [                  // analytical tasks (never cost lives)
       { type: "choice", skill, prompt, options: [...], answer: 2, insight },
       { type: "multi",  skill, prompt, options: [...], answer: [0, 3], insight },
       { type: "order",  skill, prompt, items: [...listed in the CORRECT order...], insight },
       { type: "match",  skill, prompt, left: [...], right: [...], answer: [rightIndexForLeft0, ...], insight }
     ],
     motives: [3–4 options],        // displayed shuffled
     methods: [3–4 options],        // displayed shuffled
     solution: {
       culprit: "s3", motive: 0, method: 1,     // indexes into motives / methods
       summary: "Full explanation (paragraphs allowed).",
       innocent: { s1: "why innocent", ... },   // every non-culprit suspect
       keyClues: ["c2", "c5"],
       pitfalls: ["Common reasoning mistakes"]
     }
   }
   Skills recognised for icons: Contradiction Detection, Alibi Verification,
   Timeline Reconstruction, Evidence Matching, Logical Elimination,
   Motive Analysis, Pattern Recognition, Misleading Statement.
   ========================================================================== */

window.GAME_CONFIG = {
  dailyLaunchDate: '2026-11-30',   // Daily Mystery #1 date (YYYY-MM-DD, player's local calendar)
  startingLives: 3,
  challengeAttempts: 2
};

window.CASES = [

/* =============================== BEGINNER =============================== */
{
  id: 1,
  title: "The Vanishing Brooch",
  tier: "Beginner",
  category: "Jewel Theft",
  scene: "💎",
  sceneImage: "scenes/1.jpg",
  location: "Hartwell Manor, East Drawing Room",
  time: "Saturday, 9:30–9:55 PM",
  incident: "A sapphire brooch vanished from a glass display case during a dinner party.",
  story: "Lady Hartwell's sapphire brooch, the Blue Widow, had sat in its glass case in the East Drawing Room for forty years. Tonight it was meant to be admired by eight dinner guests.\n\nAt 9:30 PM the guests moved to the dining room for dessert. At 9:55 PM a maid returning for a shawl found a neat circle cut in the glass and an empty velvet cushion.\n\nNo window was open. Nobody heard a sound. The house was full of people with reasons to want the brooch — and every one of them insists they were somewhere else.",
  suspects: [
    { id: "s1", portrait: "portraits/1-s1.jpg", name: "Clara Wren", avatar: "👩‍🦰", background: "Lady Hartwell's niece, staying for the season.", motive: "Deep in debt from a failed hat shop; the brooch would clear it ten times over.", alibi: "I stepped into the garden for some air from about 9:15 until the alarm was raised.", personality: "Charming, restless, quick to laugh off awkward questions." },
    { id: "s2", portrait: "portraits/1-s2.jpg", name: "Edmund Pike", age: "in their late fifties", avatar: "🤵", background: "The Hartwells' butler for twenty-two years.", motive: "He was told last week that he will be retired at the end of the month.", alibi: "I was in the kitchen overseeing dessert from 9:20 onwards.", personality: "Precise, formal, fiercely protective of the household." },
    { id: "s3", portrait: "portraits/1-s3.jpg", name: "Dr. Felix Moran", avatar: "🧔", background: "Family friend and a well-known gem collector.", motive: "Lady Hartwell refused his generous offer to buy the brooch only a month ago.", alibi: "I took a telephone call in the library from about 9:30 to 9:50.", personality: "Smooth, knowledgeable, a little too eager to discuss the brooch's value." },
    { id: "s4", portrait: "portraits/1-s4.jpg", name: "Rosa Quill", avatar: "👩‍💼", background: "Lady Hartwell's private secretary.", motive: "She manages the insurance papers and knows exactly what the brooch is worth.", alibi: "I was upstairs typing the week's letters the whole evening.", personality: "Reserved, efficient and easily flustered by attention." }
  ],
  clues: [
    { id: "c1", icon: "📞", title: "Telephone Engineer's Notice", text: "A card pinned by the library telephone reads: 'LINE DISCONNECTED for repairs — Thursday to Monday.' Nobody could have made or received a call there tonight.", links: ["c5"] },
    { id: "c2", icon: "🥾", title: "Gardener's Statement", text: "The gardener says Miss Wren sat on the fountain steps smoking from about 9:15 until the shouting began. Her shoes are still damp from the lawn." },
    { id: "c3", icon: "🍰", title: "Cook's Account", text: "The cook confirms Mr. Pike never left the kitchen between 9:20 and 10:00 — he was fussing over the soufflés the whole time." },
    { id: "c4", icon: "⌨️", title: "The Typewriter Upstairs", text: "A housemaid dusting the upstairs landing heard Miss Quill's typewriter clattering without a break from 9:00 until 10:00." },
    { id: "c5", photo: "evidence/1.jpg", icon: "🔪", title: "Neatly Cut Glass", text: "The display glass was cut with a diamond-tipped glass cutter — a tool used by gem specialists. No ordinary household tool would cut so clean a circle.", links: ["c1"] },
    { id: "c6", icon: "🧾", title: "A Pawn Ticket", text: "A pawn ticket in Clara Wren's coat shows she pawned her own pearl necklace last Tuesday. Desperate — but it was her own property, and days before the theft." }
  ],
  challenges: [
    { type: "choice", skill: "Contradiction Detection", prompt: "Which suspect's alibi is directly contradicted by an exhibit?", options: ["Clara Wren — the garden", "Edmund Pike — the kitchen", "Dr. Felix Moran — the library telephone", "Rosa Quill — the typewriter"], answer: 2, insight: "The library line was disconnected for repairs. Dr. Moran could not have spent twenty minutes on that telephone — his alibi is a fabrication." }
  ],
  motives: ["To add the brooch to a private collection after an offer to buy it was refused", "To pay off debts from a failed business", "To take revenge for being forced into retirement", "To stage an insurance claim for an employer"],
  methods: ["Slipped away during dessert claiming a phone call, cut the glass with a gem cutter and pocketed the brooch", "Picked the case's lock while serving dessert", "Passed the brooch through a window to an accomplice in the garden"],
  solution: {
    culprit: "s3", motive: 0, method: 0,
    summary: "Dr. Felix Moran had wanted the Blue Widow for years, and Lady Hartwell's refusal only sharpened his obsession. When the guests moved to dessert he excused himself, claiming a telephone call in the library.\n\nInstead he went to the empty drawing room, cut a clean circle in the glass with the diamond-tipped cutter he carries for his collection work, and pocketed the brooch. His story collapsed the moment the library telephone was examined: the line had been disconnected since Thursday.",
    innocent: { s1: "The gardener watched Clara smoke by the fountain throughout; her pawn ticket was for her own necklace.", s2: "The cook confirms Pike never left the kitchen.", s4: "Her typewriter was heard without pause from 9:00 to 10:00." },
    keyClues: ["c1", "c5"],
    pitfalls: ["Clara's debts give her the strongest-sounding motive, but a motive is not evidence of guilt.", "Always test an alibi against physical facts — a disconnected telephone cannot carry a call."]
  }
},
{
  id: 2,
  title: "The Midnight Will",
  tier: "Beginner",
  category: "Missing Documents",
  scene: "📜",
  sceneImage: "scenes/2.jpg",
  location: "Hale & Ashby Solicitors, the Strongroom",
  time: "Overnight, Monday into Tuesday",
  incident: "A newly signed will disappeared from a strongroom the night before it was to be read.",
  story: "Old Bertram Ashby, senior partner of Hale & Ashby, died last week. Days before his death he signed a new will, sealed in a red envelope and locked in the firm's strongroom for a reading on Tuesday morning.\n\nWhen the family gathered at 9 AM, the envelope was gone. The strongroom door was undamaged, the safe was closed, and the only thing out of place was a faint smell of wet wool.\n\nThe new will was rumoured to change everything — who inherits, and who runs the estate. Someone made sure nobody would ever read it.",
  suspects: [
    { id: "s1", portrait: "portraits/2-s1.jpg", name: "Gerald Hale", avatar: "👨‍💼", background: "Surviving partner and, under the old will, executor of the estate.", motive: "Rumour says the new will removed him as executor — and the large fees that came with it.", alibi: "I left the office at five o'clock sharp and did not return until nine the next morning.", personality: "Pompous, polished, and irritated by being questioned at all." },
    { id: "s2", portrait: "portraits/2-s2.jpg", name: "Simon Ashby", avatar: "🧑", background: "Bertram's son, often at odds with his father.", motive: "He feared the new will cut his inheritance in half.", alibi: "I was at the Fox & Hound pub until half past midnight, then took a taxi home.", personality: "Hot-headed and loud, but quick to calm down." },
    { id: "s3", portrait: "portraits/2-s3.jpg", name: "Dora Finch", look: "f", avatar: "🧹", background: "The office cleaner for the past six years.", motive: "Bertram once accused her of moving his papers; she has never forgiven him.", alibi: "I cleaned from six until eight in the evening and then went home.", personality: "Blunt, hard-working and suspicious of lawyers." },
    { id: "s4", portrait: "portraits/2-s4.jpg", name: "Peter Lowell", avatar: "🧑‍🎓", background: "Junior clerk studying law in the evenings.", motive: "He hoped the old partner would remember him in the will.", alibi: "I was at my evening law class from seven until ten.", personality: "Earnest, nervous and painfully polite." }
  ],
  clues: [
    { id: "c1", icon: "🔦", title: "Night Guard's Log", text: "10:00 PM — 'Strongroom checked as instructed. Red-sealed envelope present in the deed box.' The will was still there at ten.", links: ["c2"] },
    { id: "c2", icon: "💳", title: "Access Card Record", text: "The strongroom card reader logged one entry overnight: G. HALE — 11:42 PM.", links: ["c1", "c4"] },
    { id: "c3", icon: "🌧️", title: "Weather Report", text: "The city weather station recorded rain beginning at 11:10 PM and continuing until 3 AM." },
    { id: "c4", photo: "evidence/2.jpg", icon: "☂️", title: "A Damp Umbrella", text: "At 9 AM a wet umbrella and a damp wool scarf were found hanging behind the door of Gerald Hale's private office.", links: ["c3"] },
    { id: "c5", icon: "🍺", title: "Bartender's Statement", text: "The Fox & Hound bartender confirms Simon Ashby was at the bar, loudly complaining about his father, until 12:30 AM." },
    { id: "c6", icon: "📝", title: "Simon's Angry Letter", text: "A letter from Simon to his father, dated a week earlier: 'If you change that will, it will never stand. I'll see to it.'" },
    { id: "c7", icon: "📋", title: "Building Sign-Out Sheet", text: "Dora Finch signed out at 8:05 PM. Peter Lowell's class register shows him present until 10 PM, and his card was never used that night." }
  ],
  challenges: [
    { type: "choice", skill: "Contradiction Detection", prompt: "Which suspect's statement is contradicted by the records?", options: ["Simon Ashby — the pub", "Dora Finch — her cleaning shift", "Peter Lowell — the law class", "Gerald Hale — left at five, returned at nine"], answer: 3, insight: "Hale's card opened the strongroom at 11:42 PM, after the will was seen at 10:00 PM — and his umbrella was wet from rain that only began at 11:10 PM. He came back." }
  ],
  motives: ["Being removed as executor, with the loss of substantial fees", "To help Simon keep the inheritance", "Revenge for being accused of moving papers", "The hope of being named in the old will instead"],
  methods: ["Returned late at night, used their own access card and took the will from the strongroom", "Took the envelope before leaving at five o'clock", "Paid the cleaner to remove it during the evening shift"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Gerald Hale knew the new will stripped him of the executorship and its fees. He left at five to be seen leaving, then came back through the rain at 11:42 PM, opened the strongroom with his own card and removed the red envelope.\n\nThe guard's 10 PM check proves the will was still there long after Hale claims he left, the card log puts him at the strongroom, and his wet umbrella shows he was out after 11:10 PM — when the rain began.",
    innocent: { s2: "The bartender places Simon at the pub until 12:30 AM. His threatening letter is bluster, not evidence.", s3: "Dora signed out at 8:05 PM, two hours before the will was last seen.", s4: "Peter was in class until 10 PM and his access card was never used." },
    keyClues: ["c1", "c2", "c4"],
    pitfalls: ["Simon's letter sounds like a confession of intent, but intent is not action — his alibi holds.", "The guard's 10 PM entry rules out everyone who left earlier."]
  }
},
{
  id: 3,
  title: "The Scarab of Neferet",
  tier: "Beginner",
  category: "Museum Mystery",
  scene: "🪲",
  sceneImage: "scenes/3.jpg",
  location: "Royal Kingsbridge Museum, Egyptian Gallery",
  time: "Wednesday afternoon",
  incident: "A gold scarab amulet was swapped for a painted replica in broad daylight.",
  story: "The Scarab of Neferet is a palm-sized gold amulet, three thousand years old and the pride of the Egyptian Gallery. At closing time a conservator noticed something wrong: the gold was too bright, the carving too soft. It was a replica — and the glue holding it to its stand was still tacky.\n\nThe gallery's camera had gone dark between 3:10 and 3:25 PM after a blown fuse. That gap is the only window anyone could have made the swap.\n\nFour people were in or near the gallery that afternoon. One of them came prepared.",
  suspects: [
    { id: "s1", portrait: "portraits/3-s1.jpg", name: "Ravi Menon", avatar: "🧑‍🏫", background: "Popular museum tour guide.", motive: "Colleagues know he owes money to a bookmaker.", alibi: "I was leading the 3 PM tour through the west wing from three until four.", personality: "Charismatic storyteller who loves an audience." },
    { id: "s2", portrait: "portraits/3-s2.jpg", name: "Dr. Imogen Hart", avatar: "👩‍🔬", background: "Curator of Egyptology.", motive: "The museum is cutting her department's budget; a scandal could save it.", alibi: "I was in the board meeting from half two until four.", personality: "Brilliant, prickly and protective of her collection." },
    { id: "s3", portrait: "portraits/3-s3.jpg", name: "Leo Brandt", avatar: "🎨", background: "Art student with a reader's pass, sketching in the gallery all week.", motive: "He has been studying the scarab in extraordinary detail.", alibi: "I was sketching on the bench opposite the scarab all afternoon.", personality: "Shy, intense and absorbed in his work." },
    { id: "s4", portrait: "portraits/3-s4.jpg", name: "Grace Okafor", avatar: "💂‍♀️", background: "Security officer at the front entrance.", motive: "Recently passed over for promotion to head of security.", alibi: "I was on the front desk checking bags from two until five.", personality: "Steady, observant and by-the-book." }
  ],
  clues: [
    { id: "c1", icon: "🎟️", title: "Ticket Office Ledger", text: "Note for Wednesday: '3 PM West Wing tour CANCELLED — only one ticket sold. Customer refunded.'", links: ["c6"] },
    { id: "c2", icon: "📑", title: "Board Meeting Minutes", text: "The minutes record Dr. Hart presenting the Egyptology budget from 2:45 to 3:40 PM, with five other board members present." },
    { id: "c3", icon: "✏️", title: "Leo's Sketchbook", text: "Leo dates and times every sketch. Two visitors confirm he never left the bench — and his drawings show the scarab at 3:30 looking subtly 'shinier' than at 3:00." },
    { id: "c4", icon: "📒", title: "Bag-Check Register", text: "Grace Okafor initialled twenty-three bag checks at the front desk between 3:00 and 3:30 PM — one every minute or two." },
    { id: "c5", icon: "🧪", title: "The Replica's Glue", text: "The glue on the replica's stand is a fast-setting resin sold in hobby shops. It was applied less than three hours before closing." },
    { id: "c6", photo: "evidence/3.jpg", icon: "🗄️", title: "Staff Locker", text: "Ravi Menon's locker contains an empty tube of the same hobby resin and a crumpled receipt for 'gold leaf paint'.", links: ["c1", "c5"] }
  ],
  challenges: [
    { type: "choice", skill: "Contradiction Detection", prompt: "Whose alibi falls apart once you check the records?", options: ["Ravi Menon — the 3 PM tour", "Dr. Imogen Hart — the board meeting", "Leo Brandt — sketching on the bench", "Grace Okafor — the front desk"], answer: 0, insight: "The 3 PM tour was cancelled. Ravi had a free hour exactly when the camera went dark — and his locker holds the resin used on the replica." }
  ],
  motives: ["To sell the original and pay off a bookmaker", "To create a scandal that would save a department's budget", "To study the original up close for an art project", "To embarrass management after being passed over"],
  methods: ["Used the camera blackout to swap the scarab for a painted replica glued to the stand", "Removed it from the case during a board meeting break", "Took the scarab out through the front bag check"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Ravi Menon owed money to a bookmaker who had stopped being patient. He painted a hobby-shop replica with gold leaf paint, and when the 3 PM tour was cancelled he found himself with a free hour. Whether he blew the fuse or simply got lucky, he used the camera blackout to swap the pieces and glue the fake to the stand.\n\nHe told everyone he was leading the tour — but the ticket office had cancelled it, and the empty resin tube in his locker matches the fresh glue on the replica.",
    innocent: { s2: "The minutes place Dr. Hart in the board meeting with five witnesses.", s3: "Two visitors confirm Leo never left the bench; his sketches even recorded the change in the scarab's shine.", s4: "Grace's initials on bag checks every minute or two pin her to the front desk." },
    keyClues: ["c1", "c6", "c5"],
    pitfalls: ["Leo's obsessive sketching looks suspicious, yet his timed drawings actually help fix when the swap happened.", "An alibi that mentions a scheduled event should be checked against whether that event happened."]
  }
},
{
  id: 4,
  title: "The Cardamom Leak",
  tier: "Beginner",
  category: "Corporate Espionage",
  scene: "🥐",
  sceneImage: "scenes/4.jpg",
  location: "Maison Duval Bakery, Old Town",
  time: "Discovered Friday morning",
  incident: "A famous secret recipe was published by a rival bakery.",
  story: "For thirty years Maison Duval's cardamom bun has drawn queues around the block. Its recipe exists in one master copy, locked in Henri Duval's safe.\n\nLast month Henri gave three trusted staff their own copies — but, being cautious, he quietly changed one tiny detail in each copy, so any leak could be traced. He told no one.\n\nThis morning, Crumb & Co. across the river posted 'their' new cardamom bun recipe online. It is Henri's recipe, almost word for word. Henri wants to know which of his people betrayed him.",
  suspects: [
    { id: "s1", portrait: "portraits/4-s1.jpg", name: "Amélie Roux", avatar: "👩‍🍳", background: "Head pastry chef, with Duval for twelve years.", motive: "She has long felt she deserves a share of the business.", alibi: "I keep my copy pinned inside my locker. It has never left the bakery.", personality: "Proud, perfectionist and fiercely loyal to her craft." },
    { id: "s2", portrait: "portraits/4-s2.jpg", name: "Nadia Sorel", avatar: "👩‍💻", background: "Marketing manager, hired last year.", motive: "She was passed over for a pay rise in the spring.", alibi: "I shredded my copy weeks ago — I didn't need it for marketing.", personality: "Ambitious, polished and always on her phone." },
    { id: "s3", portrait: "portraits/4-s3.jpg", name: "Bastien Duval", avatar: "👨", background: "Henri's nephew, learning the trade.", motive: "Henri recently criticised him in front of the whole staff.", alibi: "My copy is in my recipe binder at home. Nobody has seen it but me.", personality: "Easy-going, a little careless, eager to impress." },
    { id: "s4", portrait: "portraits/4-s4.jpg", name: "Marc Lefèvre", avatar: "🚚", background: "Delivery driver, not given a copy.", motive: "He was seen photographing inside the bakery last week.", alibi: "I never had the recipe. I'm on the road from five in the morning.", personality: "Cheerful, chatty and a keen amateur photographer." }
  ],
  clues: [
    { id: "c1", icon: "📓", title: "Henri's Private Note", text: "In Henri's diary: 'Trap copies — Amélie: 5 cardamom pods. Bastien: honey instead of sugar in the glaze. Nadia: 7 cardamom pods. Master: 6 pods, sugar glaze.'", links: ["c2"] },
    { id: "c2", icon: "🖥️", title: "The Rival's Recipe", text: "Crumb & Co.'s published recipe calls for '7 crushed cardamom pods' and a 'sugar glaze'.", links: ["c1"] },
    { id: "c3", photo: "evidence/4.jpg", icon: "🗄️", title: "Amélie's Locker", text: "Amélie's copy is still pinned in her locker, yellowed and covered in flour fingerprints — and annotated in her handwriting." },
    { id: "c4", icon: "📸", title: "Marc's Photographs", text: "Marc's photos from last week show the shop's new window display and the delivery van — taken for the bakery's social media account, at Henri's request." },
    { id: "c5", icon: "✉️", title: "Printer Tray Email", text: "A printed email left in the office printer, from Crumb & Co.'s owner to Nadia: 'Thrilled you're joining us. Your start date is the 1st — bring what we discussed.'", links: ["c2"] },
    { id: "c6", icon: "📒", title: "Bastien's Binder", text: "Bastien's binder at home contains his copy, complete with honey glaze. His flatmate says he has never shown it to anyone." }
  ],
  challenges: [
    { type: "choice", skill: "Pattern Recognition", prompt: "The trap details work like fingerprints. Which copy does the rival's recipe match?", options: ["Amélie's copy", "Bastien's copy", "Nadia's copy", "The master copy"], answer: 2, insight: "Seven pods and a sugar glaze match only Nadia's copy. Amélie's has five pods; Bastien's uses honey; the master has six." },
    { type: "choice", skill: "Contradiction Detection", prompt: "Which statement does the evidence now make impossible?", options: ["Amélie: her copy never left the bakery", "Nadia: she shredded her copy weeks ago", "Bastien: nobody has seen his copy", "Marc: he never had the recipe"], answer: 1, insight: "If Nadia's copy was shredded weeks ago, its unique seven-pod detail could not have appeared in the rival's recipe this week." }
  ],
  motives: ["A job offer from the rival, with the recipe as the price of entry", "A share of the business they felt they were owed", "Revenge for being criticised in front of the staff", "To sell photographs of the kitchen"],
  methods: ["Kept their personal copy, photographed it and handed it to the rival", "Opened Henri's safe and copied the master recipe", "Memorised the recipe while baking and wrote it out later"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Nadia Sorel never shredded her copy. When Crumb & Co. offered her a better job, the price of entry was Duval's recipe — 'bring what we discussed'. She handed over her personal copy, not knowing Henri had altered it.\n\nThe rival's recipe calls for seven pods and a sugar glaze: the exact fingerprint of Nadia's copy. The master copy has six pods, so it cannot have come from the safe either.",
    innocent: { s1: "Amélie's five-pod copy is still in her locker; the leak doesn't match it.", s3: "Bastien's copy uses honey glaze; the leak uses sugar.", s4: "Marc never had a copy, and his photos were requested by Henri for social media." },
    keyClues: ["c1", "c2", "c5"],
    pitfalls: ["Marc's photography looks like spying, but he never had the recipe at all.", "The rival's recipe does not match the master copy either, which rules out the safe."]
  }
},
{
  id: 5,
  title: "The Clock That Lied",
  tier: "Beginner",
  category: "Burglary",
  scene: "🕰️",
  sceneImage: "scenes/5.jpg",
  location: "Pell & Daughter Antiques, Mercer Lane",
  time: "Thursday afternoon",
  incident: "A rare pocket watch was stolen during a break-in; a smashed clock appears to fix the time.",
  story: "Agatha Pell closed her antiques shop for an hour on Thursday afternoon. When she returned, the back door was forced and the Belmont pocket watch — a gold repeater worth a fortune — was gone.\n\nIn the struggle with the display, a wall clock had been knocked to the floor. Its hands stopped at exactly 4:15.\n\nThe police scribbled '4:15 PM' in their notebook and began checking alibis. But Agatha keeps frowning at that clock. Some clues tell you the time. Others only pretend to.",
  suspects: [
    { id: "s1", portrait: "portraits/5-s1.jpg", name: "Oliver Grant", avatar: "🧑‍💼", background: "Agatha's shop assistant.", motive: "He has been asking for a raise for months.", alibi: "I was at the post office posting parcels between about 3:45 and 4:05.", personality: "Methodical, quiet, keeps every receipt." },
    { id: "s2", portrait: "portraits/5-s2.jpg", name: "Mabel Thorne", avatar: "👵", background: "A rival antiques dealer two streets away.", motive: "She insists the Belmont watch was sold illegally out of her family decades ago.", alibi: "I was at the Copper Kettle café from four o'clock until quarter to five.", personality: "Sharp-tongued, proud and very sure of herself." },
    { id: "s3", portrait: "portraits/5-s3.jpg", name: "Victor Lane", avatar: "👨‍🦱", background: "Agatha's nephew, often short of money.", motive: "He has borrowed money from Agatha and not paid it back.", alibi: "Around quarter past four I was walking my dog in the park. Nobody saw me.", personality: "Disorganised and defensive, but not unkind." },
    { id: "s4", portrait: "portraits/5-s4.jpg", name: "Agnes Pell", avatar: "🧕", background: "Part-time cleaner (no relation to Agatha despite the name).", motive: "She has keys to the back door.", alibi: "I left at half past three and took the bus across town to my sister's.", personality: "Shy and hard-working; hates fuss." }
  ],
  clues: [
    { id: "c1", photo: "evidence/5.jpg", icon: "🕰️", title: "The Fallen Clock", text: "The wall clock stopped at 4:15 when it hit the floor. Oliver confirms it was knocked during the break-in.", links: ["c2"] },
    { id: "c2", icon: "🗒️", title: "Agatha's Remark", text: "Agatha: 'That clock has run twenty minutes fast for years. I keep meaning to fix it — every customer complains.'", links: ["c1"] },
    { id: "c3", icon: "🧾", title: "Post Office Receipt", text: "Oliver's receipt is time-stamped 3:58 PM, and the clerk remembers him queuing from 3:45 until about 4:05." },
    { id: "c4", icon: "☕", title: "Café Receipt", text: "Mabel's receipt from the Copper Kettle is stamped 4:03 PM. The café is a five-minute walk from the shop's back door." },
    { id: "c5", icon: "📱", title: "Victor's Phone", text: "Victor's phone shows a call to his bank from 3:40 to 4:05 PM. The bank confirms the call — he was discussing an overdraft." },
    { id: "c6", icon: "🚌", title: "Bus Ticket", text: "Agnes's bus ticket is stamped 3:34 PM; the driver remembers her. The route reaches her sister's street at 4:10 PM, across town." },
    { id: "c7", icon: "🌿", title: "Mud by the Door", text: "Fresh mud by the forced back door — but it has rained all week, and the whole lane is muddy." }
  ],
  challenges: [
    { type: "choice", skill: "Timeline Reconstruction", prompt: "When did the break-in really happen?", options: ["About 4:15 PM", "About 3:55 PM", "About 4:35 PM", "About 3:30 PM"], answer: 1, insight: "The clock stopped at 4:15, but it ran twenty minutes fast. The real time of the break-in was about 3:55 PM." },
    { type: "choice", skill: "Alibi Verification", prompt: "At the real time of the break-in, whose whereabouts are unaccounted for?", options: ["Oliver Grant", "Mabel Thorne", "Victor Lane", "Agnes Pell"], answer: 1, insight: "At 3:55 Oliver was in the post office queue, Victor was on a confirmed bank call and Agnes was on a bus. Mabel's café alibi only begins at four — five minutes' walk from the shop." }
  ],
  motives: ["A belief that the watch rightfully belonged to their family", "Money to cover an overdraft", "The pay rise they had been refused", "To frame their employer for insurance fraud"],
  methods: ["Forced the back door just before four, knocked over the fast clock, then walked to the café to be seen", "Let themselves in with a back-door key", "Took the watch when the shop closed and staged the break-in later"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Mabel Thorne believed the Belmont watch had been stolen from her family generations ago, and she decided to take it back. Shortly before four she forced the back door, grabbed the watch and knocked the wall clock to the floor. Then she walked five minutes to the Copper Kettle and made sure she had a receipt.\n\nThe stopped clock seemed to give her a perfect alibi for 4:15. But the clock was twenty minutes fast: the break-in really happened at about 3:55 — the one moment her alibi doesn't cover.",
    innocent: { s1: "Oliver was queuing in the post office from 3:45 to 4:05, receipt stamped 3:58.", s3: "Victor had no alibi for 4:15 — but 4:15 isn't when it happened. At 3:55 he was on a confirmed call to his bank.", s4: "Agnes was on a bus across town from 3:34; besides, the door was forced, so a key wasn't used." },
    keyClues: ["c1", "c2", "c4"],
    pitfalls: ["Victor looks guilty only if you trust the stopped clock.", "Mud by the door proves nothing — the whole lane is muddy."]
  }
},

/* ================================= EASY ================================= */
{
  id: 6,
  title: "Portrait in Crimson",
  tier: "Easy",
  category: "Art Theft",
  scene: "🖼️",
  sceneImage: "scenes/6.jpg",
  location: "Bellini Gallery, Side Salon",
  time: "Opening night, 8:00–8:30 PM",
  incident: "A portrait vanished from the side salon during the gallery owner's speech.",
  story: "The Bellini Gallery's opening night was a triumph — until it wasn't. At 8:00 PM Marco Bellini took the stage in the main hall for a twenty-minute speech. Every guest was meant to be listening.\n\nIn the small side salon hung 'Woman in Crimson', the evening's star painting. A guard walking his rounds saw it on the wall at 8:05. When he passed again at 8:20, there was only a pale rectangle on the wallpaper.\n\nThe doors were watched; nobody carried a painting out. It is still somewhere in the building — and so is the person who took it.",
  suspects: [
    { id: "s1", portrait: "portraits/6-s1.jpg", name: "Marco Bellini", avatar: "🎩", background: "Gallery owner, hosting the evening.", motive: "The painting is insured for twice what it's likely to sell for.", alibi: "I was on stage giving my speech from eight until twenty past.", personality: "Flamboyant, persuasive and very fond of attention.", questions: [["Where were you during the theft?", "On the stage, darling, under a spotlight, with a hundred people watching me. I could hardly steal my own painting mid-sentence."], ["Why did you raise the insurance last month?", "I raise it before every big show. Ask my broker — he's sick of my phone calls."], ["Did you notice anyone missing from the hall?", "From the stage the lights blind you. Although… when I made my joke about critics, nobody laughed in the second row. I remember thinking Lydia's seat looked empty."]] },
    { id: "s2", portrait: "portraits/6-s2.jpg", name: "Lydia Fenn", avatar: "🧣", background: "Art critic — and the painter's former partner. Wears her trademark crimson scarf.", motive: "The portrait is of her, painted during their relationship. She hated that it was for sale.", alibi: "I was in the main hall listening to Marco the whole time.", personality: "Elegant, guarded, devastatingly witty.", questions: [["Where were you during the speech?", "In the hall, enduring it like everyone else. Marco's speeches are a form of punishment."], ["How do you feel about the portrait being sold?", "It's a picture of me, from another life. I'd rather it hung somewhere I never had to see it. That's a feeling, Inspector, not a crime."], ["Did you leave your seat at any point?", "Perhaps for a moment — the champagne. I really don't remember. Is fetching a drink a crime now too?"]] },
    { id: "s3", portrait: "portraits/6-s3.jpg", name: "Tomas Reyes", avatar: "👨‍🍳", background: "Head caterer for the event.", motive: "Bellini still owes him for the last three events.", alibi: "I was in the kitchen plating desserts until about 8:25.", personality: "Busy, sweaty and short-tempered under pressure.", questions: [["Where were you between eight and twenty past?", "In the kitchen, plating two hundred desserts. My whole team was there; we were behind schedule."], ["Bellini owes you money. Angry enough to take the painting?", "I'd rather have my money than his painting. A painting doesn't pay my staff."], ["Did you notice anything unusual?", "The cloakroom bell rang during the speech. Odd — nobody leaves in the middle of one of Bellini's speeches."]] },
    { id: "s4", portrait: "portraits/6-s4.jpg", name: "Helena Strand", avatar: "👒", background: "Collector who was outbid for the painting at auction.", motive: "She told friends she 'would have that painting one way or another'.", alibi: "I stepped onto the terrace for a long phone call from about 8:05.", personality: "Cool, wealthy and used to getting what she wants.", questions: [["Where were you during the speech?", "On the terrace, on the telephone to my lawyer in Geneva. The camera out there must have seen every word I didn't say to Marco."], ["You said you'd have that painting 'one way or another'.", "At auction, darling. I'd simply have outbid the next buyer. Theft is so terribly vulgar."], ["Did you see anything from the terrace?", "Through the glass I saw the side-salon lamp go on just after ten past eight. I assumed it was the guard."]] },
    { id: "s5", portrait: "portraits/6-s5.jpg", name: "Jonah Pike", avatar: "🧑‍🎨", background: "The painter's studio assistant.", motive: "He was never credited for helping paint the background.", alibi: "I was running the slideshow for Marco's speech.", personality: "Quiet, earnest, a little resentful.", questions: [["Where were you during the speech?", "At the projector. Marco wanted a new slide every minute, on the minute. I didn't dare blink."], ["You weren't credited for the background. Does that still sting?", "Every day. But I'd never take it. Whatever the label says, it's still her face."], ["Did you notice anything from the projector?", "Ms Fenn's chair was empty by the third slide. I noticed because her programme was lying on it."]] }
  ],
  clues: [
    { id: "c1", icon: "🔦", title: "Guard's Rounds", text: "Painting seen on the wall at 8:05 PM. Missing at 8:20 PM. The theft happened in that fifteen-minute window." },
    { id: "c2", icon: "📷", title: "Photo of the Audience", text: "A press photo of the main hall, time-stamped 8:12 PM, shows Lydia Fenn's chair empty, her programme left on the seat. Jonah is visible at the projector." },
    { id: "c3", icon: "📽️", title: "Slideshow Log", text: "The projector's remote log shows a slide advanced by hand roughly every minute from 8:00 to 8:20 — Jonah never left it." },
    { id: "c4", icon: "📹", title: "Terrace Camera", text: "The terrace camera shows Helena pacing and talking on her phone continuously from 8:05 to 8:24." },
    { id: "c5", photo: "evidence/6.jpg", icon: "🧶", title: "Thread on the Hook", text: "A wisp of crimson wool is caught on the bare picture hook in the side salon.", links: ["c6"] },
    { id: "c6", icon: "🧥", title: "Cloakroom Attendant", text: "The attendant says a woman in a crimson scarf handed in a large, flat parcel wrapped in a coat at about 8:15 PM, asking to collect it 'after the speeches'.", links: ["c5"] },
    { id: "c7", icon: "📄", title: "Insurance Paperwork", text: "Bellini increased the painting's insurance last month. His broker says he does this before every major show." }
  ],
  challenges: [
    { type: "multi", skill: "Alibi Verification", prompt: "Whose alibis are confirmed for the entire 8:05–8:20 theft window?", options: ["Marco Bellini", "Lydia Fenn", "Tomas Reyes", "Helena Strand", "Jonah Pike"], answer: [0, 2, 3, 4], insight: "Marco was on stage in front of everyone, Tomas was in the kitchen, Helena was on camera on the terrace and Jonah's slide log shows him at the projector every minute. Only Lydia's chair was empty." },
    { type: "choice", skill: "Evidence Matching", prompt: "Which two exhibits link the thief to the hiding place?", options: ["The insurance papers and the guard's rounds", "The crimson thread and the cloakroom attendant", "The slideshow log and the terrace camera", "The audience photo and the insurance papers"], answer: 1, insight: "A crimson thread on the empty hook, and a woman in a crimson scarf checking in a flat parcel at 8:15. The painting never left the building — it was in the cloakroom." }
  ],
  motives: ["To keep a portrait painted of them from being sold to a stranger", "To collect the insurance money", "To get the painting they lost at auction", "To take revenge for unpaid catering bills"],
  methods: ["Slipped out during the speech, took the painting and checked it into the cloakroom wrapped in a coat", "Climbed through the terrace into the side salon during a phone call", "Carried it out through the kitchen in a catering crate"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "The 'Woman in Crimson' was Lydia Fenn, painted when she and the artist were together. The idea of her portrait hanging in a stranger's house was unbearable.\n\nAt about 8:10, while everyone watched Marco, she slipped into the side salon, lifted the canvas from its hook — snagging her scarf — and wrapped it in her coat. At 8:15 she handed it to the cloakroom as an innocent parcel and returned to the hall. The empty chair in the 8:12 photograph gave her away.",
    innocent: { s1: "Marco was on stage in front of a hundred witnesses; raising insurance before shows is his routine.", s3: "Kitchen staff confirm Tomas never left before 8:25.", s4: "The terrace camera shows Helena on her phone throughout the window.", s5: "The slide log proves Jonah advanced slides every minute." },
    keyClues: ["c2", "c5", "c6"],
    pitfalls: ["The insurance increase is a classic red herring — routine, and Marco had the strongest alibi of all.", "Helena's threat sounds damning, but the camera clears her."]
  }
},
{
  id: 7,
  title: "The Borrowed Signature",
  tier: "Easy",
  category: "Forgery",
  scene: "✒️",
  sceneImage: "scenes/7.jpg",
  location: "Quill & Lantern Bookshop / Riverside Bank",
  time: "Monday–Tuesday",
  incident: "A forged cheque emptied a bookshop's account.",
  story: "On Tuesday at 2:10 PM, someone walked into the Riverside branch of the city bank and cashed a cheque for £9,400, drawn on the account of the Quill & Lantern Bookshop. The signature was that of the owner, Harold Quill.\n\nHarold didn't sign it. He was in hospital having his knee replaced.\n\nThe bank's handwriting examiner says the signature wasn't freehand — it was traced, stroke for stroke, from a real one. Find the original it was copied from, and you'll find who had it.",
  suspects: [
    { id: "s1", portrait: "portraits/7-s1.jpg", name: "June Hadley", avatar: "👩‍🦳", background: "Shop manager who runs the till.", motive: "She is quietly struggling to pay for her mother's care home.", alibi: "I was in the shop all Tuesday afternoon, serving customers.", personality: "Warm, reliable and a little overworked.", questions: [["Where were you on Tuesday afternoon?", "At the till, serving customers, the whole afternoon. Ask Mrs Booth — she bought half the poetry section."], ["What happened during Monday's inspection?", "Mr Mott asked to be left alone in the back office for ten minutes. I thought it was odd. He usually just complains about the damp."], ["Who has copies of the lease?", "Three people: we keep one in our office, Mr Fisk has one, and so does the landlord's agent. Ours is locked away."]] },
    { id: "s2", portrait: "portraits/7-s2.jpg", name: "Roland Fisk", avatar: "🧮", background: "The shop's accountant.", motive: "Harold has threatened to switch accountants after a mistake.", alibi: "I was on holiday in Portugal until Wednesday.", personality: "Dry, careful and fond of rules.", questions: [["Where were you on Tuesday?", "In Lisbon, on holiday, until Wednesday morning. My hotel and my airline will both tell you."], ["Do you have a copy of the lease?", "In my files, untouched. My secretary keeps the key to that cabinet."], ["Harold threatened to replace you. Bitter?", "Clients say these things every year. I don't forge cheques over it."]] },
    { id: "s3", portrait: "portraits/7-s3.jpg", name: "Duncan Mott", avatar: "🕴️", background: "Agent for the shop's landlord; collects the rent.", motive: "Rumours that he has been 'borrowing' from his clients' rent accounts.", alibi: "I was doing property inspections all Tuesday.", personality: "Friendly, talkative and always in a hurry.", questions: [["Where were you on Tuesday afternoon?", "Inspections, all day. Properties all across town — I couldn't tell you exactly which at what time."], ["What were you doing alone in the back office on Monday?", "Routine. Checking for damp behind the cabinets. It's what agents do."], ["Do you keep a copy of the signed lease?", "Of course — it's my job. Everyone in the trade has copies of something. That proves nothing."]] },
    { id: "s4", portrait: "portraits/7-s4.jpg", name: "Toby Quill", avatar: "🧑", background: "Harold's son, an aspiring musician.", motive: "He has debts and has asked his father for money twice this year.", alibi: "I was at band rehearsal all afternoon.", personality: "Easy-going, dreamy and broke.", questions: [["Where were you on Tuesday afternoon?", "At band rehearsal from one till five. The studio has the booking."], ["You owe money. Did you take your father's cheque?", "Two grand to a music shop. I'd rather ask Dad again than rob him while he's in hospital."], ["Have you ever seen the shop's lease?", "What lease? I don't even know where Dad keeps the chequebook."]] },
    { id: "s5", portrait: "portraits/7-s5.jpg", name: "Priya Nair", avatar: "🧑‍🎓", background: "Part-time student assistant.", motive: "She has access to the back office.", alibi: "I had a university exam from two until four.", personality: "Bright, punctual and a little nervous.", questions: [["Where were you on Tuesday afternoon?", "In my exam, from two until four. I signed in at the hall."], ["Do you go into the back office?", "Never without June. That's the rule."], ["Did you notice anything on Monday?", "Mr Mott came out of the back office tucking something into his jacket. I thought it was his tape measure."]] }
  ],
  clues: [
    { id: "c1", photo: "evidence/7.jpg", icon: "🔍", title: "Examiner's Report", text: "The forged signature is an exact overlay of Harold's signature on the shop's lease agreement — including a small ink blot where his pen slipped.", links: ["c2"] },
    { id: "c2", icon: "📑", title: "Copies of the Lease", text: "Only three copies of the signed lease exist: one in the shop office (June keeps the key), one with the accountant, and one with the landlord's agent.", links: ["c1"] },
    { id: "c3", icon: "🧾", title: "Till Records", text: "June's till login processed sales every few minutes from 1:50 to 2:30 PM on Tuesday, and three regulars remember chatting with her." },
    { id: "c4", icon: "🛂", title: "Holiday Evidence", text: "Roland Fisk's flight home landed on Wednesday morning; his Lisbon hotel confirms he checked out Wednesday at 6 AM." },
    { id: "c5", icon: "🗝️", title: "Monday's Inspection", text: "June says the landlord's agent visited on Monday for an 'inspection' and asked to be left alone in the back office for ten minutes. The chequebook is kept in that office.", links: ["c2"] },
    { id: "c6", icon: "🎸", title: "Toby's Debts", text: "Toby owes £2,000 to a music shop. The rehearsal studio confirms his band booked the room from 1 to 5 PM on Tuesday." },
    { id: "c7", icon: "📚", title: "Exam Register", text: "Priya signed into her exam hall at 1:52 PM and handed in her paper at 4:00 PM." }
  ],
  challenges: [
    { type: "multi", skill: "Logical Elimination", prompt: "The signature was traced from the lease. Who had access to a copy of the signed lease?", options: ["June Hadley", "Roland Fisk", "Duncan Mott", "Toby Quill", "Priya Nair"], answer: [0, 1, 2], insight: "The three copies sit with June (shop office), Roland (accountant) and Duncan (landlord's agent). Toby and Priya never had one." },
    { type: "choice", skill: "Alibi Verification", prompt: "Of those with access to the lease, who could have been at the bank at 2:10 PM on Tuesday?", options: ["June Hadley", "Roland Fisk", "Duncan Mott"], answer: 2, insight: "June was serving customers at the till; Roland was still in Portugal. Duncan's 'inspections' are unconfirmed — and he was alone with the chequebook on Monday." }
  ],
  motives: ["To cover money secretly taken from clients' rent accounts", "To pay for a parent's care home", "To pay off a debt to a music shop", "To punish Harold for threatening to replace them"],
  methods: ["Took a cheque during Monday's 'inspection', traced the signature from their copy of the lease and cashed it in person", "Forged the cheque at the till and sent someone else to cash it", "Copied the signature from a letter and posted the cheque to the bank"],
  solution: {
    culprit: "s3", motive: 0, method: 0,
    summary: "Duncan Mott had been dipping into his clients' rent accounts and needed to plug the hole before an audit. On Monday he asked to be left alone in the back office, tore a cheque from the back of the chequebook, and later traced Harold's signature from his own copy of the lease — ink blot and all.\n\nOn Tuesday at 2:10 he cashed it himself, knowing Harold was in hospital. Only three people held the lease; two of them were provably elsewhere.",
    innocent: { s1: "June's till login and three customers place her in the shop at 2:10 PM.", s2: "Roland was still in Lisbon until Wednesday morning.", s4: "Toby never had a copy of the lease, and was in rehearsal from 1 to 5.", s5: "Priya had no lease access and was sitting an exam." },
    keyClues: ["c1", "c2", "c5"],
    pitfalls: ["June has both access and a money worry — but the till records put her in the shop during the cashing.", "Toby's debts make him look guilty, but he could never have copied the lease signature."]
  }
},
{
  id: 8,
  title: "Letters From the Harbour",
  tier: "Easy",
  category: "Blackmail",
  scene: "✉️",
  sceneImage: "scenes/8.jpg",
  location: "Port Ellery Town Hall",
  time: "Over the past six weeks",
  incident: "A town councillor is being blackmailed by anonymous typed letters.",
  story: "Councillor Margaret Dunmore has received five anonymous letters in six weeks. Each one hints at an old secret — a planning favour she granted years ago — and each one demands the same thing: withdraw from the coming election, or the secret goes to the newspapers.\n\nThe letters are unsigned, but they are not anonymous to a careful eye. They are typed, posted and written on paper that each tell a small story.\n\nMargaret has five people in her life who know the secret. She needs to know which one is holding the knife.",
  suspects: [
    { id: "s1", portrait: "portraits/8-s1.jpg", name: "Ivy Marsh", avatar: "👩‍💼", background: "Margaret's personal secretary.", motive: "Margaret refused to recommend her for a promotion.", alibi: "I work at the North Street branch office every Tuesday from 8 AM.", personality: "Efficient and discreet; keeps her opinions to herself.", questions: [["Where are you on Tuesday mornings?", "At the North Street branch office, signed in by five to eight every week. It's forty minutes from Harbour Street."], ["Who uses the office typewriter?", "The old Imperial? I do, every day. So do Mr Bell and Owen."], ["How did you know about the planning favour?", "Councillor Dunmore told me once, years ago, in tears. I've never repeated it."]] },
    { id: "s2", portrait: "portraits/8-s2.jpg", name: "Conrad Bell", avatar: "👨‍💼", background: "Deputy councillor and Margaret's political ally.", motive: "If Margaret withdraws, he becomes the party's candidate.", alibi: "I have always been loyal to Margaret. I'd never threaten her.", personality: "Smooth, ambitious and always smiling.", questions: [["How would you describe your loyalty to Margaret?", "We've stood side by side for ten years. I'd never threaten her."], ["Where do you stay after late council meetings?", "At the Grand Harbour Hotel. It's easier than driving the coast road in the dark."], ["How do you get to the office on Tuesday mornings?", "I walk along Harbour Street from the hotel. The sea air clears the head."]] },
    { id: "s3", portrait: "portraits/8-s3.jpg", name: "Felix Gray", avatar: "📰", background: "Local journalist investigating the planning office.", motive: "A scandal would be the story of his career.", alibi: "If I had a story, I'd print it — not blackmail anyone.", personality: "Dogged, scruffy and unashamedly nosy.", questions: [["Are you behind these letters?", "If I had proof, I'd print it. Blackmail doesn't sell newspapers."], ["What do you type your stories on?", "My own portable — same one for twenty years. The 'e' is as level as a spirit level."], ["Have you stayed at the Grand Harbour Hotel?", "Once, two months ago. Terrible coffee."]] },
    { id: "s4", portrait: "portraits/8-s4.jpg", name: "Diane Dunmore", avatar: "💃", background: "Margaret's ex-wife, divorced last year.", motive: "The divorce was bitter; she knows every secret.", alibi: "I moved inland to Ashford in the spring. I haven't been to Port Ellery since.", personality: "Dramatic, wounded and openly hostile.", questions: [["Where are you on Tuesday mornings?", "At my desk inland by nine, every week. I haven't seen the sea since spring."], ["You've made no secret of hating your ex-wife.", "I hate her, yes. But I'd tell her to her face, not write it on hotel paper."], ["Have you used the council office recently?", "I haven't set foot in that building since the divorce."]] },
    { id: "s5", portrait: "portraits/8-s5.jpg", name: "Owen Pryce", avatar: "🧑‍💻", background: "Margaret's campaign manager.", motive: "He is paid a bonus only if a candidate wins — any candidate.", alibi: "I don't even know where the old typewriter is kept.", personality: "Energetic, cynical and permanently caffeinated.", questions: [["Do you use the office typewriter?", "Barely. I use my laptop for everything. The Imperial's for people who like ink on their fingers."], ["Who benefits if Margaret withdraws?", "Not me — my bonus depends on winning, and Margaret was winning. The deputy would get the nomination."], ["Have you ever stayed at the Grand Harbour?", "On a campaign manager's budget? I can't afford their breakfast."]] }
  ],
  clues: [
    { id: "c1", photo: "evidence/8.jpg", icon: "⌨️", title: "The Raised 'e'", text: "Every 'e' in the letters prints slightly higher than the other letters. The council office's old Imperial typewriter has exactly this fault. Ivy, Conrad and Owen all use that office.", links: ["c3"] },
    { id: "c2", icon: "📮", title: "Postmarks", text: "All five letters were posted on Tuesday mornings from the Harbour Street postbox, collected at 9:30 AM." },
    { id: "c3", icon: "🏨", title: "Watermarked Paper", text: "The letters are on cream paper watermarked with the crest of the Grand Harbour Hotel. Its guest stationery is only left in hotel rooms.", links: ["c1", "c5"] },
    { id: "c4", icon: "🗓️", title: "Ivy's Tuesdays", text: "The North Street branch confirms Ivy signs in at 7:55 AM every Tuesday. North Street is forty minutes from Harbour Street." },
    { id: "c5", icon: "🛎️", title: "Hotel Register", text: "The Grand Harbour Hotel's register shows Conrad Bell stays there every Monday night after late council meetings. Felix Gray stayed once, two months ago.", links: ["c3"] },
    { id: "c6", icon: "🖋️", title: "Felix's Typewriter", text: "Felix writes on his own portable typewriter. Its 'e' prints perfectly level." },
    { id: "c7", icon: "🚆", title: "Diane's Season Ticket", text: "Diane commutes from Ashford to a job inland; her employer confirms she is at her desk by 9 AM every Tuesday." }
  ],
  challenges: [
    { type: "multi", skill: "Evidence Matching", prompt: "The raised 'e' points to one typewriter. Who had access to it?", options: ["Ivy Marsh", "Conrad Bell", "Felix Gray", "Diane Dunmore", "Owen Pryce"], answer: [0, 1, 4], insight: "The council office machine was used by Ivy, Conrad and Owen. Felix has his own typewriter with a level 'e', and Diane no longer works in Port Ellery." },
    { type: "choice", skill: "Logical Elimination", prompt: "Combine the typewriter, the hotel paper and the Tuesday-morning postings. Who fits all three?", options: ["Ivy Marsh", "Conrad Bell", "Owen Pryce", "Felix Gray"], answer: 1, insight: "Only Conrad has typewriter access, sleeps at the Grand Harbour Hotel every Monday night, and could drop a letter in the Harbour Street box on Tuesday morning before collection." }
  ],
  motives: ["To force Margaret out of the election and take the candidacy", "To get revenge for a refused promotion", "To create a newspaper scandal", "To punish Margaret after a bitter divorce"],
  methods: ["Typed the letters on the office typewriter using paper from a Monday-night hotel room, and posted them on Tuesday mornings", "Sent the letters through a friend in the post office", "Typed them at home and planted hotel paper to mislead"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Conrad Bell's loyalty ran exactly as far as his ambition. If Margaret withdrew, the party would turn to him. After every Monday-night council meeting he stayed at the Grand Harbour Hotel, took the room's stationery, typed his threats on the office Imperial with its raised 'e', and dropped each letter in the Harbour Street box on Tuesday morning.\n\nThree independent clues — machine, paper and postbox — overlap on only one person.",
    innocent: { s1: "Ivy has typewriter access but is forty minutes away at North Street by 7:55 every Tuesday, and never stays at the hotel.", s3: "Felix's typewriter prints a level 'e', and he stayed at the hotel only once.", s4: "Diane lives and works inland and has no typewriter access.", s5: "Owen could reach the typewriter, but he has no link to the hotel paper." },
    keyClues: ["c1", "c3", "c5", "c2"],
    pitfalls: ["Diane has the most emotional motive and knows every secret, but none of the physical evidence touches her.", "Conrad's loyal-sounding statement isn't an alibi at all — it says nothing about where he was."]
  }
},
{
  id: 9,
  title: "The Phantom Supplier",
  tier: "Easy",
  category: "Corporate Fraud",
  scene: "💼",
  sceneImage: "scenes/9.jpg",
  location: "Northgate Logistics, Head Office",
  time: "Discovered at quarter-end audit",
  incident: "£58,000 was paid to a supplier that doesn't exist.",
  story: "Northgate Logistics' quarterly audit turned up six invoices from 'Harbourline Packaging Ltd' — each for between £9,500 and £9,900, all approved and paid. There is no Harbourline Packaging. The address is a rented mailbox; the bank account was emptied the day after each payment.\n\nEvery invoice was approved under the login of procurement officer Sandra Kemp. Sandra swears she never saw them.\n\nSomebody knew the approval system well enough to slip through it — and knew exactly where its limits were.",
  suspects: [
    { id: "s1", portrait: "portraits/9-s1.jpg", name: "Sandra Kemp", avatar: "👩‍💼", background: "Procurement officer whose login approved the invoices.", motive: "Her own approvals would be the easiest to disguise.", alibi: "I was on holiday in Spain the week the invoices were approved.", personality: "Meticulous, defensive under pressure.", questions: [["Where were you the week the invoices were approved?", "In Málaga, on holiday. The hotel has my passport details and I have the sunburn."], ["Did you ask IT to reset your password?", "Never. I didn't even know it had been reset until I got back."], ["Have you heard of Harbourline Packaging?", "Not until the auditors showed me the invoices."]] },
    { id: "s2", portrait: "portraits/9-s2.jpg", name: "Gareth Lowe", avatar: "🧑‍💻", background: "IT administrator with access to every system.", motive: "He could create or reset any account.", alibi: "I only reset passwords when staff ask through the helpdesk.", personality: "Laconic, sarcastic, quietly competent.", questions: [["Tell me about the password reset.", "A call came in at 4:52 on the Thursday from extension 2214 — someone saying they were Sandra. Procedure allows a reset by phone. I followed procedure."], ["Whose extension is 2214?", "It's one of the finance desks. I'd have to check the directory for the name."], ["You can access every system. Why not you?", "Because I can see everything, I touch nothing. Every admin action is logged — check mine."]] },
    { id: "s3", portrait: "portraits/9-s3.jpg", name: "Callum Reid", avatar: "🧑‍💼", background: "Junior accountant in his first year.", motive: "Colleagues overheard him on the phone about a 'debt that can't wait'.", alibi: "I process payments — I don't approve invoices.", personality: "Friendly, eager, a little jumpy.", questions: [["What is your job here?", "I process payments. I don't approve invoices — that's procurement."], ["Where were you at 4:52 on the Thursday before Sandra's holiday?", "At my desk until half five, finishing the payment run. Like every Thursday."], ["Colleagues heard you talking about a debt.", "My private life is private."]] },
    { id: "s4", portrait: "portraits/9-s4.jpg", name: "Helen Prior", avatar: "👩‍🦳", background: "Chief Financial Officer.", motive: "She recently bought a luxury car.", alibi: "I sign off on totals, not individual invoices.", personality: "Commanding, impatient, sharp with numbers.", questions: [["How did you pay for your new car?", "My father's estate. The probate papers are on file if you'd like to read them."], ["Which invoices reach your desk?", "Anything over ten thousand needs my signature. Below that, I never see it."], ["Who knows about the ten-thousand limit?", "Everyone in finance. It's on the wall in the accounts office."]] },
    { id: "s5", portrait: "portraits/9-s5.jpg", name: "Barry Doyle", avatar: "👷", background: "Warehouse manager.", motive: "His cousin runs a real company called 'Harbourline Freight'.", alibi: "I've never even logged into the finance system.", personality: "Gruff, honest-sounding, fiercely proud of his team.", questions: [["Is Harbourline connected to your family?", "My cousin runs Harbourline Freight up north — real lorries, real drivers. Never invoiced this place in its life."], ["Have you ever used the finance system?", "Never logged in. Wouldn't know where to start."], ["Noticed anything odd lately?", "The young lad from accounts asked me what it costs to rent a mailbox. Said it was for his gran."]] }
  ],
  clues: [
    { id: "c1", icon: "🏖️", title: "Sandra's Holiday", text: "Hotel records and photos confirm Sandra was in Málaga from Monday to Sunday — the week all six invoices were approved from an office computer.", links: ["c2"] },
    { id: "c2", icon: "🛠️", title: "Helpdesk Ticket", text: "Thursday before Sandra's holiday, 4:52 PM: a caller saying they were Sandra asked for a password reset. Gareth processed it by phone. The call came from internal extension 2214.", links: ["c1", "c3"] },
    { id: "c3", icon: "☎️", title: "Extension Directory", text: "Extension 2214 is the desk phone of Callum Reid. Door badge records show Callum at his desk from 4:30 to 5:30 PM that Thursday.", links: ["c2"] },
    { id: "c4", icon: "📊", title: "Approval Threshold", text: "Invoices over £10,000 need a second signature from the CFO. Every Harbourline invoice was carefully kept just under that limit." },
    { id: "c5", icon: "🚗", title: "Helen's Car", text: "Helen Prior's new car was paid for from her late father's estate; the probate paperwork is on file." },
    { id: "c6", icon: "🚛", title: "Harbourline Freight", text: "Barry's cousin's company, Harbourline Freight, is a real haulage firm in another city. It has never invoiced Northgate." },
    { id: "c7", photo: "evidence/9.jpg", icon: "📬", title: "Mailbox Rental", text: "The mailbox used by the fake supplier was rented in cash. The rental clerk remembers 'a young man in an office lanyard'." }
  ],
  challenges: [
    { type: "choice", skill: "Contradiction Detection", prompt: "If Sandra was in Spain, how did her login approve invoices in the office?", options: ["Gareth created a duplicate account for her", "Someone impersonated Sandra to get her password reset", "Sandra logged in remotely from Spain", "Helen approved them under Sandra's name"], answer: 1, insight: "A caller claiming to be Sandra asked IT for a password reset the day before her holiday. Whoever made that call controlled her login all week." },
    { type: "multi", skill: "Logical Elimination", prompt: "Which suspects can be cleared by the evidence?", options: ["Sandra Kemp", "Gareth Lowe", "Callum Reid", "Helen Prior", "Barry Doyle"], answer: [0, 1, 3, 4], insight: "Sandra was abroad. Gareth only processed the ticket he was given. Helen's car came from an inheritance. Barry's cousin's firm is real and unconnected. Only Callum's phone made the call." }
  ],
  motives: ["To pay off a pressing personal debt", "To fund a luxury lifestyle", "To help a cousin's business", "To frame a disliked colleague"],
  methods: ["Impersonated Sandra to reset Sandra's password, then approved fake invoices just under the CFO's limit", "Created a hidden administrator account and approved the invoices directly", "Altered genuine invoices from a real supplier"],
  solution: {
    culprit: "s3", motive: 0, method: 0,
    summary: "Callum Reid owed money to people who didn't wait. Processing payments every day, he learned two things: invoices under £10,000 needed only one approval, and Sandra Kemp was about to go on holiday.\n\nAt 4:52 PM on the Thursday before she left, he rang the IT helpdesk from his own desk phone pretending to be Sandra and had her password reset. All week he approved six invoices from his phantom supplier, each just under the limit, then emptied the account.",
    innocent: { s1: "Sandra was in Málaga while her login was used in the office.", s2: "Gareth followed the normal helpdesk procedure; the ticket shows a caller from Callum's extension.", s4: "Helen's car was paid for from her father's estate.", s5: "Harbourline Freight is a genuine, unrelated company; Barry has never used the finance system." },
    keyClues: ["c1", "c2", "c3"],
    pitfalls: ["The approver's login is not the same as the approver — check whether the person could physically have used it.", "Gareth's broad access is a red herring; access alone doesn't prove action."]
  }
},
{
  id: 10,
  title: "The Cartographer's Missing Page",
  tier: "Easy",
  category: "Historical Artefact Theft",
  scene: "🗺️",
  sceneImage: "scenes/10.jpg",
  location: "Bellweather Library, Rare Books Reading Room",
  time: "Friday, 10 AM – 2 PM",
  incident: "A 16th-century map was sliced out of a rare atlas.",
  story: "The Bellweather Atlas contains the only surviving copy of Mercado's 1561 map of the northern coast. Readers may view it only in the Rare Books Room, under supervision, pencils only.\n\nOn Friday afternoon, when the atlas came back from its last reader, the librarian ran her routine page count. One page short. Where Mercado's map should have been was a razor-straight stub.\n\nThree readers handled the atlas that day, one after another. The librarians count pages on every return — or they are supposed to.",
  suspects: [
    { id: "s1", portrait: "portraits/10-s1.jpg", name: "Dr. Alan Pryor", avatar: "👨‍🏫", background: "Historian; first reader of the day.", motive: "Writing a book about Mercado and desperate for exclusive images.", alibi: "I returned the atlas at eleven and it was counted in front of me.", personality: "Excitable, absent-minded, brilliant.", questions: [["When did you return the atlas?", "At eleven sharp. Ruth counted every page in front of me — she always does."], ["You want exclusive images for your book.", "Photographs, man! Images. I'd never take a knife to a Mercado."], ["Did you notice anything about the other readers?", "Crane always takes the alcove seat, out of the camera's eye. Says the light's better for fine detail."]] },
    { id: "s2", portrait: "portraits/10-s2.jpg", name: "Julian Crane", avatar: "🧑‍💼", background: "Rare map dealer and a regular reader.", motive: "A single Mercado map would sell for a fortune to a private collector.", alibi: "I had the atlas from half eleven to half twelve. I returned it intact.", personality: "Courteous, well-dressed, never in a hurry.", questions: [["Where did you sit with the atlas?", "In the alcove. The light is far better for fine detail."], ["What's in your portfolio?", "My own sketches. I carry it everywhere — the guards know me."], ["Was the atlas intact when you returned it?", "I handed it back at half past twelve. The relief librarian took it — you'd have to ask her whether she checked."]] },
    { id: "s3", portrait: "portraits/10-s3.jpg", name: "Meera Shah", avatar: "👩‍🎓", background: "PhD student; third and last reader.", motive: "Her funding runs out next month.", alibi: "I had it from one until two. I never touched a blade — I was right under the camera.", personality: "Focused, careful and very private.", questions: [["Where did you sit with the atlas?", "Seat four, right under the camera, from one until two. I barely moved."], ["How did you notice the missing page?", "I'd been longing to see that map. When I turned to it, there was only a stub."], ["Your funding is running out.", "That makes me desperate, not a thief."]] },
    { id: "s4", portrait: "portraits/10-s4.jpg", name: "Ruth Ellery", avatar: "👩‍🦳", background: "Senior rare-books librarian.", motive: "Quietly bitter about library cuts and her looming retirement.", alibi: "I was at the desk all day except my lunch from half twelve to one.", personality: "Strict, proud and devoted to the collection.", questions: [["Where were you at lunchtime?", "At lunch, half twelve to one. The relief librarian covered the desk."], ["Do you count every return?", "Every single one. It's the rule. I can only answer for my own returns, though."], ["What about Norman Bligh?", "Norman reads newspapers. He hasn't touched a rare book in thirty years."]] },
    { id: "s5", portrait: "portraits/10-s5.jpg", name: "Norman Bligh", avatar: "🧓", background: "Retired reader who visits daily.", motive: "He was convicted of stealing a book from another library thirty years ago.", alibi: "I never requested the atlas — I was reading newspapers.", personality: "Grumpy, talkative and well known to staff.", questions: [["About your old conviction…", "Thirty years ago. I've paid for it every day since."], ["Where were you today?", "By the newspaper rack all morning. Never asked for anything rare."], ["Did you see anything?", "I watched the dealer fellow carry that great flat leather case out at lunchtime, same as always."]] }
  ],
  clues: [
    { id: "c1", icon: "🧾", title: "Call Slips", text: "The atlas was requested three times: Pryor 10:00–11:00, Crane 11:30–12:30, Shah 1:00–2:00. Nobody else requested it.", links: ["c2"] },
    { id: "c2", icon: "🔢", title: "Page Count Stamps", text: "The returns sheet shows 'pages verified ✓ R.E.' after Pryor's return at 11:00. Crane's 12:30 return has no stamp. Shah's 2:00 return reads 'ONE PAGE MISSING'.", links: ["c1", "c4"] },
    { id: "c3", icon: "📹", title: "Reading Room Camera", text: "Seat 4, directly under the camera, was Meera Shah's. The footage shows her hands and the atlas in view the entire hour — no blade, no cutting." },
    { id: "c4", icon: "🍽️", title: "Relief Librarian", text: "The relief librarian covering Ruth's lunch admits she took back Crane's atlas at 12:30 'without counting — he's such a regular'.", links: ["c2"] },
    { id: "c5", photo: "evidence/10.jpg", icon: "💼", title: "Exit Bag Check", text: "The exit guard noted Crane left at 12:35 carrying a large, flat leather portfolio. 'He always has it — his own sketches. I didn't open it.'" },
    { id: "c6", icon: "🗂️", title: "Returns Trolley", text: "Between returns the atlas waits on the trolley behind the desk, under the desk camera. The footage shows it untouched during each wait." },
    { id: "c7", icon: "📰", title: "Norman's Old Conviction", text: "Norman's 1994 conviction is real. Today, he sat by the newspaper rack across the room all morning, and never requested a rare book." }
  ],
  challenges: [
    { type: "choice", skill: "Timeline Reconstruction", prompt: "When was the page last confirmed to be in the atlas?", options: ["At 10:00, when Pryor received it", "At 11:00, when Pryor returned it", "At 12:30, when Crane returned it", "At 1:00, when Shah received it"], answer: 1, insight: "The last verified count was at Pryor's 11:00 return. Crane's 12:30 return was never counted, so the page could have vanished any time after 11:00." },
    { type: "multi", skill: "Logical Elimination", prompt: "After 11:00, who could physically have removed the page?", options: ["Dr. Alan Pryor", "Julian Crane", "Meera Shah", "Ruth Ellery", "Norman Bligh"], answer: [1], insight: "The atlas was untouched on the trolley, Shah was on camera the whole hour, and Pryor had already returned it with a verified count. Only Crane had it unobserved after the last count." }
  ],
  motives: ["To sell the map to a private collector", "To secure exclusive images for a book", "To finish a PhD before funding runs out", "To take revenge on the library for budget cuts"],
  methods: ["Cut out the page in the unwatched alcove and carried it out in a portfolio", "Cut out the page under the camera when nobody was watching the footage", "Swapped the atlas for a duplicate on the trolley"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Julian Crane had been a familiar face in the reading room for years — which is exactly what he was counting on. During his hour with the atlas he sat in the alcove away from the camera and sliced out Mercado's map. At 12:30 he returned the atlas to the relief librarian, who didn't count the pages, and walked out with the map in the portfolio the guard never opened.\n\nThe last verified count was at 11:00. After that, only Crane had the atlas unwatched.",
    innocent: { s1: "Pryor's return was verified as complete at 11:00.", s3: "The camera shows Meera's hands and the atlas throughout her hour.", s4: "Ruth was at lunch during Crane's return, and the trolley footage shows the atlas untouched.", s5: "Norman never requested the atlas; his old conviction is a red herring." },
    keyClues: ["c2", "c4", "c5"],
    pitfalls: ["Meera discovered the missing page — being last in line makes a reader look guilty, not be guilty.", "Norman's past conviction is irrelevant: he never handled the atlas."]
  }
},

/* ============================= INTERMEDIATE ============================= */
{
  id: 11,
  title: "Footprints to the Dome",
  tier: "Intermediate",
  category: "Locked-Room Mystery",
  scene: "🔭",
  sceneImage: "scenes/11.jpg",
  location: "Kestrel Hill Observatory",
  time: "Thursday, 7:00–8:30 PM",
  incident: "An astronomer's notebook vanished from a locked observatory dome.",
  story: "Professor Elsa Lind believes she has found a new comet. Its orbit — months of calculation — lives in a single leather notebook on her desk inside the observatory dome.\n\nAt 7 PM she locked the dome and walked down the hill to the faculty dinner, her key in her pocket. At 8:30 she returned. The door was locked exactly as she had left it. The notebook was gone.\n\nIn the fresh snow between the faculty house and the dome there was a single set of footprints, going to the dome and coming back. They were not hers.",
  suspects: [
    { id: "s1", portrait: "portraits/11-s1.jpg", name: "Dr. Paul Ames", avatar: "👨‍🔬", background: "Rival astronomer who has been chasing the same comet.", motive: "Publishing first would make his career.", alibi: "I was at the faculty dinner until it broke up at 8:20.", personality: "Competitive, sardonic, openly envious of Lind.", questions: [["Where were you between seven and half past eight?", "At the faculty dinner until it broke up at twenty past eight. Elsa sat opposite me, glaring, the whole evening."], ["You've been chasing the same comet.", "I want to find it, not steal Elsa's homework. There's a difference, though she'd never admit it."], ["Did anyone leave the dinner early?", "Her student slipped out at about quarter to eight, holding her head. A headache, she said."]] },
    { id: "s2", portrait: "portraits/11-s2.jpg", name: "Hana Ito", avatar: "👩‍🎓", background: "Lind's graduate student, who did many of the calculations.", motive: "Lind has refused to name her as co-discoverer.", alibi: "I stayed at dinner and walked back with Elsa at 8:20, then went straight to bed.", personality: "Brilliant, quiet and visibly exhausted.", questions: [["Where were you this evening?", "At the dinner, and then I walked back with Professor Lind at twenty past eight."], ["Professor Lind won't name you as co-discoverer.", "I did half the calculations. She calls it 'helping'."], ["Did you notice the snow?", "Snow? I barely looked up. I went straight to bed."]] },
    { id: "s3", portrait: "portraits/11-s3.jpg", name: "Bill Crabbe", avatar: "👴", background: "Porter who keeps the spare keys in his lodge.", motive: "He has complained that Lind treats him 'like furniture'.", alibi: "I never left the lodge all evening — I had deliveries to sort.", personality: "Gruff, loyal to the institution, hates paperwork.", questions: [["Who signed out the spare key?", "Someone in a hooded coat, at about five to eight. Signed it 'Maint.'. I was up to my elbows in a delivery and didn't look up."], ["Did you leave the lodge?", "Not once. The lodge camera will tell you the same."], ["What do you think of Professor Lind?", "She treats me like a coat stand. I wouldn't cross the snow for her notebook."]] },
    { id: "s4", portrait: "portraits/11-s4.jpg", name: "Freya Moss", avatar: "📰", background: "Science journalist writing about the comet.", motive: "Lind refused her an exclusive interview.", alibi: "I was in the faculty bar from half seven until nine.", personality: "Persistent, charming and always scribbling notes.", questions: [["Where were you this evening?", "At the bar from half seven, interviewing a lecturer about telescopes. I bored him rigid."], ["Lind refused you an interview.", "Journalists get refused every day. We don't break into domes over it."], ["Did you see anything from the bar?", "Through the window, just before eight, a small figure in a hooded coat crossing the snow toward the dome."]] },
    { id: "s5", portrait: "portraits/11-s5.jpg", name: "Kit Lambert", avatar: "🔧", background: "Observatory maintenance technician.", motive: "Lind reported him for a broken telescope motor last month.", alibi: "I've been on leave all week. I wasn't anywhere near the hill.", personality: "Laid-back, practical, slightly scruffy.", questions: [["Where were you on Thursday evening?", "At home on leave, mending my fence. My neighbour was passing me the nails."], ["Lind reported you over the telescope motor.", "A motor I'd told her was failing for months. I'm annoyed, not a burglar."], ["The key was signed for as 'Maint.'.", "I always sign my full name. That isn't my writing."]] }
  ],
  clues: [
    { id: "c1", icon: "🌨️", title: "Weather Station Log", text: "Snow fell from 7:20 PM until 7:50 PM, then the sky cleared completely.", links: ["c2"] },
    { id: "c2", photo: "evidence/11.jpg", icon: "👣", title: "The Footprints", text: "One crisp set of prints, to the dome and back, lies on top of the new snow — so they were made after 7:50. They are small: a size 6 boot. Lind's own 7 PM prints are buried under the snowfall.", links: ["c1", "c7"] },
    { id: "c3", icon: "🗝️", title: "Porter's Key Log", text: "The dome's spare key was signed out at 7:55 PM and returned at 8:20 PM. The signature reads simply 'Maint.'", links: ["c4"] },
    { id: "c4", icon: "📅", title: "Maintenance Rota", text: "Kit Lambert is listed on annual leave all week; his neighbour confirms he spent Thursday evening at home repairing a fence. No other maintenance staff were scheduled.", links: ["c3"] },
    { id: "c5", icon: "🍷", title: "The Waiter's Memory", text: "The dinner waiter says Hana Ito left early, at about 7:45, saying she had a headache. Professor Lind and Dr. Ames stayed until 8:20." },
    { id: "c6", icon: "🍸", title: "Bar Tab", text: "Freya Moss opened a tab at 7:30 PM and closed it at 9:05 PM. The barman says she never left her stool, interviewing a lecturer." },
    { id: "c7", icon: "🥾", title: "Lab Boot Register", text: "The observatory issues snow boots. Sizes on record: Ames 11, Crabbe 9, Lambert 10, Ito 6, Moss 6.", links: ["c2"] },
    { id: "c8", icon: "📦", title: "The Lodge Delivery", text: "Crabbe says a 'hooded figure' signed out the key while he wrestled with a delivery. The lodge camera shows Crabbe inside all evening." }
  ],
  challenges: [
    { type: "order", skill: "Timeline Reconstruction", prompt: "Put the evening's events in order.", items: ["Lind locks the dome and goes to dinner", "Snow begins to fall", "Hana Ito leaves the dinner early", "Snow stops", "The spare key is signed out as 'Maint.'", "Lind returns and finds the notebook gone"], insight: "Hana left at 7:45; the snow stopped at 7:50; the key went out at 7:55. The footprints were laid after the snow — exactly when Hana was unaccounted for." },
    { type: "multi", skill: "Evidence Matching", prompt: "Whose boot size matches the footprints?", options: ["Dr. Paul Ames", "Hana Ito", "Bill Crabbe", "Freya Moss", "Kit Lambert"], answer: [1, 3], insight: "Only Hana Ito and Freya Moss wear a size 6." },
    { type: "choice", skill: "Contradiction Detection", prompt: "Of the two size-6 suspects, whose account is contradicted?", options: ["Freya Moss — the faculty bar", "Hana Ito — staying at dinner until 8:20"], answer: 1, insight: "Freya never left her bar stool. Hana claims she left dinner at 8:20 with Lind, but the waiter saw her go at 7:45 — five minutes before the snow stopped." }
  ],
  motives: ["To stop Lind publishing the discovery without giving them credit", "To publish the comet first in a rival journal", "To get an exclusive story", "To get revenge for being reported for a broken motor"],
  methods: ["Left dinner early, signed out the spare key as 'Maint.' and walked to the dome after the snow stopped", "Hid inside the dome before Lind locked it at 7 PM", "Climbed in through the dome's telescope shutter"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Hana Ito had done half the work on the comet, and Lind had made clear she would take all the credit. At 7:45 Hana left dinner with a 'headache', waited for the snow to stop, and at 7:55 signed out the spare key at the lodge as 'Maint.' while the porter was busy.\n\nShe walked to the dome, took the notebook and returned the key at 8:20 — leaving size-6 prints on top of the fresh snow. Then she claimed to have walked home with Lind.",
    innocent: { s1: "Ames stayed at the dinner until 8:20; he also wears a size 11.", s3: "The lodge camera shows Crabbe never left, and he wears a size 9.", s4: "Freya fits the boot size but never left the bar.", s5: "Lambert was at home on leave; the 'Maint.' signature was a deliberate false trail." },
    keyClues: ["c1", "c2", "c5", "c7"],
    pitfalls: ["The 'Maint.' signature points at Kit Lambert — exactly as the thief intended.", "Dr. Ames has the loudest motive, but the snow, the boots and the waiter all clear him."]
  }
},
{
  id: 12,
  title: "The Bitter Tea",
  tier: "Intermediate",
  category: "Poisoning & Theft",
  scene: "🫖",
  sceneImage: "scenes/12.jpg",
  location: "Larchmere House, Drawing Room",
  time: "Sunday, 4:00–6:00 PM",
  incident: "A wealthy widow fell into a drugged sleep after tea; her safe was emptied.",
  story: "Every Sunday at four, Mrs. Winifred Calloway takes tea with her household. This Sunday, by half past four, she could not keep her eyes open. Her companion helped her to bed, and she slept heavily until six.\n\nWhen she woke, her emerald necklace was gone from the bedroom safe.\n\nThe doctor confirmed she had been given a strong sedative. Yet five people drank from the same teapot that afternoon, and only Winifred felt anything at all. A quarrel has already broken out over who handed her the cup.",
  suspects: [
    { id: "s1", portrait: "portraits/12-s1.jpg", name: "Miss Agnes Thorpe", avatar: "👩‍🦳", background: "Winifred's paid companion for nine years.", motive: "She has been told she'll be replaced by a live-in nurse next month.", alibi: "Once Winifred was asleep I took the dog for a long walk, from half four until half five.", personality: "Devoted-seeming, anxious, eager to help.", questions: [["Who laid the tea things?", "I did, at half past three, the same as every Sunday."], ["Where were you while Mrs Calloway slept?", "I took the dog for a long walk, from half past four until half past five."], ["You have a prescription for this sedative.", "For my nerves, yes. I can't think where the missing tablets have gone."]] },
    { id: "s2", portrait: "portraits/12-s2.jpg", name: "Rupert Calloway", avatar: "🧑‍💼", background: "Winifred's nephew and heir.", motive: "He has heavy gambling debts.", alibi: "I left for my club at about twenty past four.", personality: "Bored, sarcastic, and openly impatient for his inheritance.", questions: [["Did you hand your aunt her cup?", "Fine, yes, I passed it to her, after she'd sugared it herself. I don't even take sugar."], ["When did you leave the house?", "Taxi at twenty past four; I was at my club by twenty to five. Ask the porter."], ["You'll inherit everything.", "Eventually. I can be patient when I have to be."]] },
    { id: "s3", portrait: "portraits/12-s3.jpg", name: "Dr. Simon Hale", avatar: "👨‍⚕️", background: "Family doctor who visited before tea.", motive: "Winifred recently refused to fund his new clinic.", alibi: "After my visit I had patients at the surgery from four until six.", personality: "Brisk, confident, slightly patronising.", questions: [["Why were you at the house?", "Her blood pressure, at three o'clock. I left before tea; I had surgery from four."], ["Who could get hold of this sedative?", "It's prescription-only. I prescribe it to Miss Thorpe for insomnia."], ["She refused to fund your clinic.", "Disappointing. Hardly a reason to drug her tea."]] },
    { id: "s4", portrait: "portraits/12-s4.jpg", name: "Mrs. Joan Pratt", avatar: "👩‍🍳", background: "The cook.", motive: "Winifred cut her wages last winter.", alibi: "I was in the kitchen all afternoon — I had a delivery at five.", personality: "Plain-spoken and fiercely territorial.", questions: [["Did you fill the sugar bowl?", "From the pantry tin at three o'clock. The tin's clean — test it yourself."], ["Where were you at ten past five?", "In my kitchen with the grocer's boy, arguing about the price of eggs."], ["How has Miss Thorpe seemed lately?", "In a terrible state since she heard about the new nurse."]] },
    { id: "s5", portrait: "portraits/12-s5.jpg", name: "Tom Bright", avatar: "🧑‍🌾", background: "Gardener, never allowed in the house without permission.", motive: "Winifred accused him of stealing tools.", alibi: "I was in the greenhouse until dusk.", personality: "Shy and resentful.", questions: [["Where were you this afternoon?", "In the greenhouse till dusk. I never go in the house unless I'm asked."], ["She accused you of stealing tools.", "Her secateurs. They turned up in the potting shed, where she'd left them."], ["Did you notice anything?", "That dog was in the back garden yapping all afternoon. Drove me half mad."]] }
  ],
  clues: [
    { id: "c1", icon: "🧪", title: "Doctor's Analysis", text: "The sedative was found in the dregs of Winifred's cup — but not in the teapot, which four others also drank from without effect." },
    { id: "c2", icon: "🍬", title: "Who Takes Sugar", text: "Winifred is the only person in the household who takes sugar in her tea. Traces of the sedative were found mixed into the sugar bowl.", links: ["c1", "c3"] },
    { id: "c3", icon: "🥄", title: "Laying the Tea", text: "The cook filled the sugar bowl from the pantry canister at 3:00 (the canister is clean). At 3:30 Miss Thorpe carried the tea things into the empty drawing room and laid them out alone.", links: ["c2"] },
    { id: "c4", icon: "🗣️", title: "The Quarrel Over the Cup", text: "Miss Thorpe says Rupert handed Winifred her cup. Rupert says he never touched it. The cook, who was serving, says Rupert did pass the cup — after Winifred had sugared it herself." },
    { id: "c5", icon: "🔐", title: "Safe Log", text: "The bedroom safe's electronic log shows it was opened with the correct code at 5:10 PM. Miss Thorpe has long helped Winifred with the code 'because her eyesight is poor'.", links: ["c6"] },
    { id: "c6", icon: "🐕", title: "The Neighbour's Complaint", text: "The neighbour complains the Calloways' dog barked in the back garden 'all afternoon, from four until well past six'. Its lead was still on the hook at six.", links: ["c5"] },
    { id: "c7", photo: "evidence/12.jpg", icon: "💊", title: "Prescription Bottle", text: "Miss Thorpe has a prescription for the same sedative for insomnia. Her bottle holds six fewer pills than it should." },
    { id: "c8", icon: "🚕", title: "Receipts and Rotas", text: "Rupert's taxi picked him up at 4:20; his club confirms him from 4:40 to 8. Dr. Hale's surgery saw six patients between 4 and 6. A grocer's boy was in the kitchen with the cook from 5:00 to 5:20." }
  ],
  challenges: [
    { type: "choice", skill: "Pattern Recognition", prompt: "Everyone drank from the same pot. Why did only Winifred fall asleep?", options: ["The sedative was in her cup before it was poured", "The sedative was in the sugar — and only she takes sugar", "She drank far more tea than the others", "The sedative was in her biscuits"], answer: 1, insight: "The drug was in the sugar bowl, and Winifred alone takes sugar. Who handed her the cup doesn't matter — the bowl was doctored before tea." },
    { type: "multi", skill: "Logical Elimination", prompt: "Who had unsupervised access to the sugar bowl after it was filled?", options: ["Miss Agnes Thorpe", "Rupert Calloway", "Dr. Simon Hale", "Mrs. Joan Pratt", "Tom Bright"], answer: [0, 3], insight: "The cook filled it from a clean canister in the kitchen, and Miss Thorpe laid it out alone in the drawing room at 3:30." },
    { type: "choice", skill: "Alibi Verification", prompt: "The safe was opened at 5:10 PM. Of the two with access to the bowl, whose alibi fails at that moment?", options: ["Mrs. Joan Pratt", "Miss Agnes Thorpe"], answer: 1, insight: "The cook was in the kitchen with the grocer's boy at 5:10. Miss Thorpe claims she was walking the dog — but the dog was barking in the garden with its lead still on the hook." }
  ],
  motives: ["Imminent dismissal, and a wish to take the emeralds first", "Money to pay gambling debts", "Resentment at being refused money for a clinic", "Revenge for wages being cut"],
  methods: ["Drugged the sugar bowl while laying the tea, then opened the safe with the code while Winifred slept", "Slipped the sedative into Winifred's cup while handing it over", "Climbed in through the bedroom window while the house was quiet"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Agnes Thorpe knew her nine years of service were ending. At 3:30, alone in the drawing room, she stirred crushed pills from her own prescription into the sugar bowl — knowing only Winifred takes sugar.\n\nWhen Winifred grew drowsy, Agnes helped her to bed, waited, and at 5:10 opened the safe with the code she had 'helped' with for years. Her 'dog walk' alibi collapsed: the dog spent the afternoon barking in the garden, its lead untouched.",
    innocent: { s2: "Rupert did pass the cup, but after it was sugared — the drug was already in the sugar. He was at his club by 4:40.", s3: "Dr. Hale had six patients between four and six.", s4: "The cook filled the bowl from a clean canister and was with the grocer's boy when the safe opened.", s5: "Tom never entered the house and had no access to the tea things." },
    keyClues: ["c2", "c3", "c5", "c6"],
    pitfalls: ["The quarrel over who handed the cup is a distraction — the cup was never the delivery method.", "Rupert's debts are real, but a motive without opportunity is not guilt."]
  }
},
{
  id: 13,
  title: "The Collapsed Soufflé",
  tier: "Intermediate",
  category: "Sabotage",
  scene: "🍮",
  sceneImage: "scenes/13.jpg",
  location: "'Golden Whisk' TV Baking Final, Studio 4",
  time: "Live final, 12:30–2:00 PM",
  incident: "The favourite's oven was secretly turned down, ruining her showstopper.",
  story: "Three bakers reached the final of The Golden Whisk. The favourite, Rosalind Vance, needed only to bake her famous lavender soufflé. At 1:30 she opened her oven and found it barely warm. Her soufflé was a puddle.\n\nThe oven's digital log shows the dial was turned from 190°C to 60°C at 1:05 PM — and back up at 1:25, so nobody would notice.\n\nThe studio was full of cameras and people. Somebody still managed to reach that dial unseen. And one of the bakers is already pointing a finger.",
  suspects: [
    { id: "s1", portrait: "portraits/13-s1.jpg", name: "Ava Lin", avatar: "👩‍🍳", background: "Finalist, known for intricate sugar work.", motive: "Second place twice in other contests; desperate to win.", alibi: "At five past one I was in the pantry fetching flour.", personality: "Intense, perfectionist, keeps to herself.", questions: [["Where were you at five past one?", "In the pantry, weighing flour. The assistant watched me spill half of it."], ["Ben says he saw you by Rosalind's oven.", "Then he's either blind or lying."], ["Do you want to beat Rosalind?", "Beat her, yes. Ruin her soufflé? Where's the glory in that?"]] },
    { id: "s2", portrait: "portraits/13-s2.jpg", name: "Ben Carter", avatar: "🧑‍🍳", background: "Finalist and owner of a struggling café.", motive: "His investor will pull out unless he wins.", alibi: "I was at my station. I saw Ava hovering near Rosalind's oven at about one.", personality: "Charming on camera, tense off it.", questions: [["Where were you at five past one?", "At my station, decorating, the whole time."], ["What did you see by Rosalind's oven?", "Ava, hovering by it, at about five past one. I'm certain."], ["What makes your cake blue?", "Butterfly-pea extract. That's the secret of my Blue Moon cake."]] },
    { id: "s3", portrait: "portraits/13-s3.jpg", name: "Gwen Hart", avatar: "🎬", background: "The show's producer.", motive: "She has said the final 'needs more drama' for ratings.", alibi: "I was in the gallery with the director the whole time.", personality: "Ruthless, funny, permanently on a headset.", questions: [["Where were you during the bake?", "In the gallery with the director. My headset never comes off."], ["You said the final needed drama.", "Drama on camera, not sabotage. Sabotage gets shows cancelled."], ["Did you notice anything on the monitors?", "On Camera 2, Ben's station was hidden behind that pillar for a few minutes after one. Bad blocking."]] },
    { id: "s4", portrait: "portraits/13-s4.jpg", name: "Ollie Fox", avatar: "🧔", background: "Celebrity judge, an old friend of Ben's.", motive: "Gossip says he dislikes Rosalind's 'old-fashioned' style.", alibi: "I was at the judges' table being filmed for the live link.", personality: "Flamboyant, generous with praise, cutting with criticism.", questions: [["Where were you at five past one?", "On the live link from five to one. Every second of me is recorded, sadly."], ["Ben is an old friend of yours.", "Which is exactly why I'd never cover for him."], ["You dislike Rosalind's style.", "Old-fashioned isn't a crime, and neither is my opinion."]] },
    { id: "s5", portrait: "portraits/13-s5.jpg", name: "Dev Sharma", avatar: "🧑", background: "Floor runner who restocks the stations.", motive: "Rosalind snapped at him on air yesterday.", alibi: "I was carrying ingredients round the floor.", personality: "Cheerful, busy, everywhere at once.", questions: [["Where were you at five past one?", "Restocking eggs on the far side of the studio. You can see me on the wide shot."], ["Rosalind snapped at you yesterday.", "She snaps at everyone. You stop hearing it."], ["Did you notice anything?", "When I passed Ben's bench, his thumb was stained bright blue. I thought he'd leaked a pen."]] }
  ],
  clues: [
    { id: "c1", icon: "🌡️", title: "Oven Log", text: "Rosalind's oven dial: turned to 60°C at 1:05 PM, back to 190°C at 1:25 PM." },
    { id: "c2", icon: "📋", title: "Pantry Sign-In Sheet", text: "Ava Lin signed for flour at 1:04 PM. The pantry assistant says she stayed until 1:10, weighing it out.", links: ["c4"] },
    { id: "c3", photo: "evidence/13.jpg", icon: "🔵", title: "Blue Smudge on the Dial", text: "A smear of bright blue colouring was found on Rosalind's oven dial. It is butterfly-pea extract — a natural blue dye.", links: ["c6"] },
    { id: "c4", icon: "🗣️", title: "Ben's Accusation", text: "Ben told the producer he 'definitely saw Ava by Rosalind's oven around 1:05'. Nobody else saw this.", links: ["c2"] },
    { id: "c5", icon: "🎥", title: "Gallery & Judges' Footage", text: "The gallery camera shows Gwen beside the director from 12:30 to 2. Ollie Fox is on the live judging link continuously from 12:55 to 1:40." },
    { id: "c6", icon: "📝", title: "Recipe Cards", text: "Each finalist submitted a recipe card. Only Ben's dish — a 'Blue Moon' layer cake — uses butterfly-pea extract. Ava's sugar work is gold and white.", links: ["c3"] },
    { id: "c7", icon: "📹", title: "Floor Camera 2", text: "At 1:05 the wide shot shows Dev restocking eggs on the far side of the studio. Ben's station is partly hidden behind a pillar from 1:00 to 1:08." },
    { id: "c8", icon: "📞", title: "Investor Email", text: "An email on Ben's phone from his investor: 'Win, or we're out. No second chances.'" }
  ],
  challenges: [
    { type: "choice", skill: "Contradiction Detection", prompt: "Ben says he saw Ava at Rosalind's oven at 1:05. Which exhibit makes that impossible?", options: ["The oven log", "The pantry sign-in sheet", "The judges' footage", "The investor email"], answer: 1, insight: "Ava was in the pantry from 1:04 to 1:10, signing for and weighing flour. Ben's 'sighting' is false — and a false accusation is itself a clue." },
    { type: "match", skill: "Evidence Matching", prompt: "Connect each exhibit to the person it points to.", left: ["Pantry sign-in at 1:04", "Butterfly-pea blue on the dial", "Live judging link 12:55–1:40", "Wide shot: restocking eggs at 1:05"], right: ["Ava Lin", "Ben Carter", "Ollie Fox", "Dev Sharma"], answer: [0, 1, 2, 3], insight: "Each innocent party is fixed elsewhere by an exhibit — and the only physical trace on the dial matches Ben's recipe." },
    { type: "multi", skill: "Alibi Verification", prompt: "Who is confirmed somewhere else at 1:05 PM?", options: ["Ava Lin", "Ben Carter", "Gwen Hart", "Ollie Fox", "Dev Sharma"], answer: [0, 2, 3, 4], insight: "Ava (pantry), Gwen (gallery), Ollie (live link) and Dev (far side of the studio) are all accounted for. Ben's station was hidden behind a pillar from 1:00 to 1:08." }
  ],
  motives: ["The need to win or lose a café's investor", "Desperation after two second-place finishes", "A wish for more drama in the ratings", "Dislike of Rosalind's style"],
  methods: ["Slipped behind the pillar to turn down the oven at 1:05, then blamed Ava", "Turned the dial on the way to the pantry", "Changed the oven settings remotely from the gallery"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Ben Carter's café would die without his investor, and his investor demanded a win. At 1:05, while his station was hidden behind a pillar, he crossed to Rosalind's oven and turned it down, leaving a smear of butterfly-pea blue from his own cake on the dial. At 1:25 he turned it back up.\n\nTo be safe, he told the producer he'd seen Ava at the oven. But Ava was in the pantry at that exact moment — and only Ben's recipe used that blue.",
    innocent: { s1: "The pantry assistant and sign-in sheet put Ava in the pantry 1:04–1:10.", s3: "Gwen was on gallery camera beside the director throughout.", s4: "Ollie was live on the judging link from 12:55 to 1:40.", s5: "The wide shot shows Dev across the studio at 1:05." },
    keyClues: ["c2", "c3", "c6", "c4"],
    pitfalls: ["A witness statement is evidence only if it can be checked. Ben's 'sighting' fails the check.", "Gwen's 'needs more drama' remark is a motive with no opportunity."]
  }
},
{
  id: 14,
  title: "The Silent Alarm",
  tier: "Intermediate",
  category: "Museum Heist",
  scene: "🐉",
  sceneImage: "scenes/14.jpg",
  location: "Ferrante Museum of Asian Art, Lower Vault",
  time: "Tuesday night, around 2 AM",
  incident: "A jade dragon was taken from a vault opened with the director's own code.",
  story: "The Ferrante Museum's lower vault is protected by a keypad. Every staff member has a personal code, and every entry is logged.\n\nAt 2:13 AM on Tuesday the vault was opened with a code belonging to the director, Lucia Ferrante. By morning the Jade Dragon of Lanzhou was gone.\n\nThere is one problem with blaming the director: she was in Tokyo, six thousand miles away. Someone else knew her code. A grainy camera image shows a figure in a cleaner's tabard. The museum's night shift has never felt so uncomfortable.",
  suspects: [
    { id: "s1", portrait: "portraits/14-s1.jpg", name: "Tim Wallace", avatar: "🧑‍💼", background: "Director Ferrante's personal assistant.", motive: "Underpaid, and recently seen lunching with a known antiquities dealer.", alibi: "I popped in at two to grab my laptop for an early meeting. I was in and out in ten minutes.", personality: "Polite, organised, quietly ambitious.", questions: [["Why were you in the building at two?", "I popped in to grab my laptop for an early meeting. In and out in ten minutes."], ["Did you know the director's vault code?", "Her code? Why would I know her code?"], ["Who was the antiques dealer you had lunch with?", "An old friend who happens to sell antiques. That's not a crime."]] },
    { id: "s2", portrait: "portraits/14-s2.jpg", name: "Rosa Díaz", avatar: "🧹", background: "Night cleaner on the gallery floors.", motive: "She is behind on her rent.", alibi: "I was cleaning the second-floor galleries all night.", personality: "Cheerful, hard-working, chatty.", questions: [["Where were you during the night?", "Polishing the second-floor galleries. The machine is so loud I didn't hear a thing."], ["A cleaner's tabard was found in a bin.", "XL? That's not mine. Mine is in my locker — small, like me."], ["Have you seen the director's code?", "I clean her office. There's a yellow note under the blotter. I never read it."]] },
    { id: "s3", portrait: "portraits/14-s3.jpg", name: "Hugh Barrow", avatar: "👨‍🦳", background: "Deputy director.", motive: "He was passed over for the directorship.", alibi: "I was at home asleep. My wife will tell you.", personality: "Stiff, formal and deeply resentful.", questions: [["Where were you last night?", "Asleep at home. My wife, the doorbell camera and my blessed router will all agree."], ["You were passed over for director.", "I'm bitter, not stupid."], ["Did you ever see her code?", "I borrowed her desk once and noticed a note. I didn't memorise it."]] },
    { id: "s4", portrait: "portraits/14-s4.jpg", name: "Sam Okoro", avatar: "💂", background: "Night security guard.", motive: "Guards are always the first suspects, he jokes.", alibi: "I did my rounds as normal and signed every checkpoint.", personality: "Laid-back, friendly, reliable.", questions: [["Where were you around two?", "East wing at two, roof door at quarter past, east wing again at half past. The scanner logs every checkpoint."], ["Did anyone come in during the night?", "Only Tim. He said he'd forgotten his laptop. He badged in a couple of minutes before two."], ["Guards are usually the first suspect.", "That's why I scan everything."]] },
    { id: "s5", portrait: "portraits/14-s5.jpg", name: "Lucia Ferrante", avatar: "👩‍💼", background: "Museum director, attending a conference in Tokyo.", motive: "The dragon is heavily insured.", alibi: "I was on stage in Tokyo giving the keynote.", personality: "Commanding and meticulous.", questions: [["Where were you at two in the morning, London time?", "On stage in Tokyo, then taking live questions until half past two London time."], ["How could someone use your code?", "I kept it on a note under my blotter. Foolish, I know."], ["The dragon is heavily insured.", "Because it is priceless, not because I want it gone."]] }
  ],
  clues: [
    { id: "c1", icon: "📺", title: "Conference Livestream", text: "Lucia Ferrante's keynote was broadcast live from Tokyo from 10:00 to 11:00 AM local time — 1:00 to 2:00 AM in London, followed by a live Q&A until 2:30 AM London time." },
    { id: "c2", icon: "📌", title: "The Note Under the Blotter", text: "Lucia admits she kept her vault code on a note under her desk blotter. Her assistant Tim, the cleaner Rosa (who cleans the office) and deputy Hugh (who once borrowed the desk) could have seen it.", links: ["c1"] },
    { id: "c3", icon: "🪪", title: "Staff Door Log", text: "Tim Wallace badged IN at 1:58 AM and badged OUT at 2:41 AM.", links: ["c6"] },
    { id: "c4", photo: "evidence/14.jpg", icon: "🦺", title: "The Tabard in the Bin", text: "A cleaner's tabard, size XL, was found stuffed in a staff-entrance bin. Spare tabards hang on open hooks by that entrance. Rosa is petite; her own tabard (size S) is in her locker.", links: ["c5"] },
    { id: "c5", icon: "📹", title: "Vault Camera Still", text: "The 2:13 AM image shows a tall figure in a loose tabard, face turned away from the camera.", links: ["c4"] },
    { id: "c6", icon: "🔦", title: "Guard's Checkpoints", text: "Sam's patrol scanner logged him at the far east wing at 2:00 AM, the roof door at 2:15 AM and the east wing again at 2:30 AM. The vault is in the west basement.", links: ["c3"] },
    { id: "c7", icon: "🧽", title: "Second-Floor Floor Polisher", text: "The second-floor polisher's usage log shows it running almost continuously from 1:30 to 3:00 AM. A visiting conservator working late saw Rosa operating it." },
    { id: "c8", icon: "🏠", title: "Hugh's Evening", text: "Hugh's wife confirms he was home. His phone, home router and smart doorbell show no departures after 10 PM." }
  ],
  challenges: [
    { type: "choice", skill: "Logical Elimination", prompt: "What does the Tokyo livestream prove?", options: ["The director used a remote login to open the vault", "Someone else entered the director's code", "The vault log is faulty", "The theft happened before 1 AM"], answer: 1, insight: "At 2:13 AM London time Lucia was live on stage answering questions. Someone else typed her code." },
    { type: "order", skill: "Timeline Reconstruction", prompt: "Arrange the night's logged events.", items: ["Tim badges in at the staff door", "Guard logs the far east wing", "Vault opened with the director's code", "Guard logs the roof door", "Guard logs the east wing again", "Tim badges out"], insight: "Tim was inside from 1:58 to 2:41 — not 'ten minutes' — and the vault opened right in the middle of his stay while the guard was on the opposite side of the building." },
    { type: "multi", skill: "Alibi Verification", prompt: "Of those who could have seen the code, who is cleared by other evidence?", options: ["Tim Wallace", "Rosa Díaz", "Hugh Barrow"], answer: [1, 2], insight: "Rosa was operating the second-floor polisher (and couldn't fit the XL tabard). Hugh never left home. Only Tim was in the building with the code." }
  ],
  motives: ["To sell the jade to a private collector through a dealer", "To pay overdue rent", "To embarrass the director who won the job instead", "To claim the insurance"],
  methods: ["Came in on a laptop pretext, put on a spare tabard and opened the vault with the director's code", "Disabled the guard's patrol scanner and walked in", "Opened the vault remotely during the livestream"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Tim Wallace had seen the code under his boss's blotter dozens of times, and he had a buyer lined up through the dealer he'd been meeting. He knew Lucia would be on stage in Tokyo, giving her the perfect alibi and making her code look like an inside job.\n\nHe badged in at 1:58 'for his laptop', grabbed an XL tabard from the hooks, opened the vault at 2:13 while the guard was in the east wing, and dumped the tabard on his way out at 2:41 — forty-three minutes, not ten.",
    innocent: { s2: "Rosa was seen operating the polisher on the second floor; the tabard was far too large for her.", s3: "Hugh never left home — wife, doorbell and router agree.", s4: "Sam's scanner logs put him on the far side of the building.", s5: "Lucia was live on a stage in Tokyo." },
    keyClues: ["c1", "c3", "c4", "c6"],
    pitfalls: ["The tabard was chosen to point at the cleaners — disguise evidence often lies.", "Tim's statement admits being there while hiding how long he stayed."]
  }
},
{
  id: 15,
  title: "The Vanishing of Silver Comet",
  tier: "Intermediate",
  category: "Disappearance",
  scene: "🐎",
  sceneImage: "scenes/15.jpg",
  location: "Ashgrove Racing Stables",
  time: "Friday night into Saturday",
  incident: "A champion racehorse vanished from a locked stable the night before a race.",
  story: "Silver Comet was the favourite for Saturday's Gold Cup. At 6 AM the stable lad found his box empty, the paddock gate shut and its padlock fastened.\n\nNobody heard a thing — not even Bramble, the yard's terrier, who barks at every stranger, every fox and every passing car.\n\nThe main gate camera shows no vehicles all night. But there are hoof-marks across the frosted paddock, and tyre tracks from a horsebox on the farm lane beyond. Ashgrove has an owner, a trainer's rival, a jockey and a vet — and every one of them has a reason.",
  suspects: [
    { id: "s1", portrait: "portraits/15-s1.jpg", name: "Lady Celia Ashgrove", avatar: "👒", background: "Owner of the stables and of Silver Comet.", motive: "She increased the horse's theft insurance last month.", alibi: "I was asleep in the house all night.", personality: "Gracious, controlled and under great financial strain.", questions: [["Where were you last night?", "Asleep in the house, all night."], ["What did the vet tell you on Monday?", "That Comet had a small injury. Nothing that changes anything."], ["Why did you raise the insurance?", "I review all my policies regularly. The timing is a coincidence."]] },
    { id: "s2", portrait: "portraits/15-s2.jpg", name: "Rex Mallory", avatar: "🤠", background: "Rival trainer whose horse is second favourite.", motive: "With Comet gone, his horse becomes the favourite.", alibi: "I was at my own yard ten miles away.", personality: "Loud, boastful, a notorious sore loser.", questions: [["Where were you last night?", "At my own yard, ten miles off. My lads were up late with a colicky mare."], ["Could you have come into the yard?", "That terrier hates me. If I'd come within a mile, the whole county would have heard."], ["Your horse is now the favourite.", "I'm pleased. I'm not sorry, either."]] },
    { id: "s3", portrait: "portraits/15-s3.jpg", name: "Danny Flynn", avatar: "🏇", background: "Comet's jockey.", motive: "He has been told he'll be replaced after the Gold Cup.", alibi: "I was home alone getting an early night.", personality: "Wiry, hot-tempered, devoted to the horse.", questions: [["Where were you last night?", "Home alone, getting an early night before the race."], ["You're being replaced after the Cup.", "They told me. I'd still have ridden him — I love that horse."], ["Do you have a key to the paddock?", "Never have. Only the boss and Joe."]] },
    { id: "s4", portrait: "portraits/15-s4.jpg", name: "Dr. Priya Rowe", avatar: "👩‍⚕️", background: "The yard's vet.", motive: "Lady Celia owes her six months of fees.", alibi: "I was called to a difficult calving at Haldane Farm.", personality: "Calm, practical, unflappable.", questions: [["Where were you last night?", "Delivering a calf at Haldane Farm, ten until four. My arms ached for a week."], ["What did you find on Monday?", "A hairline fracture. I told Lady Celia he would never race again."], ["You're owed six months of fees.", "I am. I still don't steal horses to settle a bill."]] },
    { id: "s5", portrait: "portraits/15-s5.jpg", name: "Joe Pike", avatar: "🧑‍🌾", background: "Head lad, who checks the horses each night.", motive: "Lady Celia cut his bonus.", alibi: "I slipped on the ice at about eleven and spent the night in A&E.", personality: "Gentle, steady, loves the animals.", questions: [["Where were you last night?", "I slipped on the ice at eleven and broke my wrist. A&E until seven."], ["Where were your keys?", "In my coat at the hospital all night. The nurse hung it up herself."], ["Did you notice anything when you got back?", "Odd thing: at dawn, the boss's Land Rover was the only car in the yard without frost on it."]] }
  ],
  clues: [
    { id: "c1", icon: "🐕", title: "The Dog That Didn't Bark", text: "Bramble barks furiously at strangers but is silent with people she knows well: Lady Celia, Danny, Dr. Rowe and Joe. She has never met Rex Mallory without barking at him." },
    { id: "c2", photo: "evidence/15.jpg", icon: "🔒", title: "The Paddock Padlock", text: "The padlock was opened with a key, not cut. Only two keys exist: Lady Celia's and Joe Pike's.", links: ["c5"] },
    { id: "c3", icon: "🩺", title: "Vet's Confidential Report", text: "On Monday Dr. Rowe told Lady Celia that Comet had a hairline fracture and could never race again. The insurance covers theft — but not injury.", links: ["c8"] },
    { id: "c4", icon: "🐄", title: "Haldane Farm", text: "Farmer Haldane confirms Dr. Rowe was in his barn from 10 PM until 4 AM delivering a calf." },
    { id: "c5", icon: "🏥", title: "Hospital Record", text: "Joe Pike was admitted to A&E at 11:20 PM with a broken wrist and discharged at 7 AM. His key ring was in his coat at the hospital all night.", links: ["c2"] },
    { id: "c6", icon: "❄️", title: "Frost on the Windscreens", text: "At 6 AM every car in the yard was white with frost — except Lady Celia's Land Rover, whose windscreen was clear and whose engine was still slightly warm." },
    { id: "c7", icon: "🚛", title: "Horsebox Tracks", text: "Tyre tracks on the farm lane match the yard's own old horsebox, kept in the barn behind the house. It is back in the barn, its tyres muddy.", links: ["c6"] },
    { id: "c8", icon: "📄", title: "Insurance Increase", text: "Lady Celia raised the theft cover on Tuesday — the day after the vet's report.", links: ["c3"] }
  ],
  challenges: [
    { type: "multi", skill: "Logical Elimination", prompt: "Combine the silent dog and the padlock. Who could have taken the horse?", options: ["Lady Celia Ashgrove", "Rex Mallory", "Danny Flynn", "Dr. Priya Rowe", "Joe Pike"], answer: [0, 4], insight: "The dog stayed silent, so it was someone she knew — ruling out Rex. The padlock was opened with a key, so it was Lady Celia or Joe." },
    { type: "choice", skill: "Alibi Verification", prompt: "Of the two keyholders, who could actually use their key that night?", options: ["Joe Pike", "Lady Celia Ashgrove"], answer: 1, insight: "Joe spent the night in A&E with his keys in his coat. Lady Celia was supposedly asleep — but her Land Rover had been driven." },
    { type: "choice", skill: "Motive Analysis", prompt: "Why does the timing of the insurance increase matter?", options: ["It proves the horse was valuable", "It came the day after she learned the horse could never race — and injury isn't covered", "It shows Rex wanted the horse", "It means the vet was lying"], answer: 1, insight: "An injured horse was worthless and uninsured. A stolen one was worth a fortune. She raised the theft cover the very next day." }
  ],
  motives: ["To claim theft insurance on a horse secretly found to be injured", "To make a rival horse the favourite", "To take revenge for being replaced", "To recover unpaid fees"],
  methods: ["Unlocked the paddock with their own key and drove the horse away in the yard's horsebox", "Lured the horse into a trailer on the lane while the dog slept", "Bribed the head lad to leave the gate open"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "On Monday Lady Celia learned her champion would never race again — and that the insurance wouldn't pay for an injury. On Tuesday she raised the theft cover.\n\nOn Friday night, with Joe in hospital, she led Comet out through the paddock with her own key — Bramble didn't bark at her mistress — loaded him into the yard's old horsebox and drove him to a hiding place. The frostless windscreen and warm engine of her Land Rover, used to tow the box, betrayed her.",
    innocent: { s2: "The dog would have barked at Rex; he also had no key.", s3: "The dog knows Danny, but he had no key to the padlock.", s4: "Dr. Rowe was delivering a calf at Haldane Farm all night.", s5: "Joe was in A&E with his keys from 11:20 PM to 7 AM." },
    keyClues: ["c1", "c2", "c3", "c6"],
    pitfalls: ["The silent dog clears strangers — it doesn't clear friends.", "The insurance looks like a red herring until you notice its timing."]
  }
},
{
  id: 16,
  title: "The Golden Orchard Club",
  tier: "Intermediate",
  category: "Financial Deception",
  scene: "💰",
  sceneImage: "scenes/16.jpg",
  location: "Golden Orchard Investment Club, Village Hall",
  time: "Over six months",
  incident: "A village investment club handed £60,000 to a broker who doesn't exist.",
  story: "Five old friends formed the Golden Orchard Club to invest their savings together. Each Wednesday evening at eight they met in the village hall, and their broker, a smooth-voiced Mr. Alcott, telephoned with updates on the speakerphone.\n\nThe returns were wonderful. Then the treasurer tried to withdraw some money, and Mr. Alcott's number stopped working. The firm he named has never heard of him. The account is empty.\n\nNobody ever met Mr. Alcott. Perhaps nobody needed to — perhaps he was sitting with them all along. Or, rather, not sitting with them.",
  suspects: [
    { id: "s1", portrait: "portraits/16-s1.jpg", name: "Frank Moody", avatar: "👨‍🦳", background: "Club treasurer who transferred the money.", motive: "He controlled the bank transfers.", alibi: "I was at every meeting. I'm the one who took Alcott's calls!", personality: "Fussy, honest-seeming, mortified.", questions: [["Who made the transfers?", "I did, every one, after a unanimous show of hands. It's all in the minutes."], ["What was Mr Alcott like?", "A lovely, smooth voice on the phone. Very reassuring. I never met him."], ["Could you be the thief?", "I put fifteen thousand of my own savings in. I'm hardly the thief."]] },
    { id: "s2", portrait: "portraits/16-s2.jpg", name: "Maggie Shaw", avatar: "👵", background: "Retired teacher and club secretary.", motive: "She introduced the club to the idea of using a broker.", alibi: "I took the minutes at every meeting.", personality: "Brisk, organised and sharp-eyed.", questions: [["How did Mr Alcott contact the club?", "He telephoned at six of our Wednesday meetings. I minuted every call."], ["Who missed those meetings?", "Desmond missed every one of the calls. Chess club, he always said."], ["You suggested using a broker.", "A broker, yes. Not that one."]] },
    { id: "s3", portrait: "portraits/16-s3.jpg", name: "Desmond Hale", avatar: "🧔", background: "Local businessman who joined in the spring.", motive: "Rumour says his printing business is close to collapse.", alibi: "I missed most meetings — Wednesday is my chess club night.", personality: "Affable, generous with drinks, vague about details.", questions: [["Where are you on Wednesday evenings?", "Chess club. Wednesday is my chess night."], ["How is your printing business?", "Printing's hard these days, but we're managing."], ["Where did the broker's flyer come from?", "I couldn't tell you where Pete found that flyer."]] },
    { id: "s4", portrait: "portraits/16-s4.jpg", name: "Lorna Price", avatar: "👩‍⚕️", background: "Night-shift nurse.", motive: "She has recently paid off a large mortgage.", alibi: "I'm often on shift on Wednesdays — the hospital has my rota.", personality: "Tired, kind and straightforward.", questions: [["Where are you on Wednesdays?", "On the ward, most nights. I was at two of the calls, though."], ["You paid off your mortgage recently.", "With my aunt's inheritance. The solicitor's letter is on my fridge."], ["What did you make of Mr Alcott?", "Once, he sounded oddly familiar, like someone talking through a cold."]] },
    { id: "s5", portrait: "portraits/16-s5.jpg", name: "Pete Gould", avatar: "🧑‍🔧", background: "Mechanic and the youngest member.", motive: "He recommended Alcott's 'firm' after seeing an advert.", alibi: "I came to most meetings, unless I was working late.", personality: "Enthusiastic, trusting, a little naïve.", questions: [["How did you find Alcott & Partners?", "A flyer came through my letterbox, heavy cream card, very posh. It looked proper."], ["Were you at the calls?", "Four of them. Never missed my pint afterwards."], ["Anything else about the flyer?", "Funny — Desmond once printed our club leaflets for free, on lovely heavy cream card just like it."]] }
  ],
  clues: [
    { id: "c1", icon: "📒", title: "Minutes of the Calls", text: "Maggie's minutes record six calls from Mr. Alcott, all at Wednesday meetings, each answered on the speakerphone in front of the members present.", links: ["c2"] },
    { id: "c2", icon: "📋", title: "Attendance Register", text: "Present at every call: Frank and Maggie. Lorna present at calls 2 and 5. Pete present at calls 1, 3, 4 and 6. Desmond absent from all six calls.", links: ["c1", "c3"] },
    { id: "c3", icon: "♟️", title: "Chess Club Secretary", text: "'Desmond? He resigned from the chess club in March. He hasn't played a Wednesday game since.'", links: ["c2"] },
    { id: "c4", icon: "🏥", title: "Lorna's Rota", text: "The hospital confirms Lorna's night shifts on the Wednesdays of calls 1, 3, 4 and 6. Her mortgage was paid off with an inheritance from her aunt." },
    { id: "c5", photo: "evidence/16.jpg", icon: "📰", title: "The Advert", text: "Pete found 'Alcott & Partners' through a glossy flyer pushed through village letterboxes. The flyer was printed on heavy cream card." },
    { id: "c6", icon: "🖨️", title: "Print Shop Order Book", text: "Desmond Hale's printing business holds an order for 400 'cream card flyers — private job, no invoice' dated February.", links: ["c5"] },
    { id: "c7", icon: "📱", title: "A Voice-Changing App", text: "A voice-changing app that deepens and smooths a speaker's voice was purchased on a phone registered to Desmond's business in February." },
    { id: "c8", icon: "🏦", title: "Frank's Transfers", text: "Every transfer Frank made was authorised by a unanimous show of hands recorded in the minutes. Frank's own savings went into the scheme too — £15,000." }
  ],
  challenges: [
    { type: "choice", skill: "Pattern Recognition", prompt: "Mr. Alcott only ever called during meetings. What does that tell you about the caller?", options: ["The caller must have been one of the members present", "The caller must have been a member absent from every call", "The caller was phoning from abroad", "The caller knew the treasurer personally"], answer: 1, insight: "A member can't be on the speakerphone and in the room at the same time. Anyone present at even one call cannot be Mr. Alcott." },
    { type: "multi", skill: "Logical Elimination", prompt: "Who is ruled out as the voice of Mr. Alcott?", options: ["Frank Moody", "Maggie Shaw", "Desmond Hale", "Lorna Price", "Pete Gould"], answer: [0, 1, 3, 4], insight: "Frank and Maggie were at every call, Lorna at calls 2 and 5, Pete at 1, 3, 4 and 6. Only Desmond was absent from all six." },
    { type: "match", skill: "Evidence Matching", prompt: "Connect each exhibit to what it reveals.", left: ["Chess club secretary", "Print shop order book", "Voice-changing app", "Attendance register"], right: ["Desmond's Wednesday alibi is false", "Desmond printed the fake broker's flyers", "Desmond could disguise his voice", "Only Desmond missed every call"], answer: [0, 1, 2, 3], insight: "Four independent strands — alibi, flyers, voice and attendance — all lead to the same man." }
  ],
  motives: ["To save a collapsing printing business", "To pay off a mortgage", "To punish the treasurer for an old grudge", "To impress the club with high returns"],
  methods: ["Posed as 'Mr. Alcott' by phoning the meetings they skipped, using a voice-changing app, and advertised the fake firm with self-printed flyers", "Diverted the club's transfers into a personal account from the treasurer's desk", "Paid an actor to play the broker"],
  solution: {
    culprit: "s3", motive: 0, method: 0,
    summary: "Desmond Hale's printing business was sinking. In February he printed 400 cream flyers for a firm that didn't exist and bought a voice-changing app. When Pete found the flyer and suggested 'Alcott & Partners', Desmond simply waited.\n\nEvery Wednesday he 'went to chess club' — a club he'd quit in March — and phoned the village hall as Mr. Alcott. The pattern gave him away: the broker called only at meetings Desmond missed, and he missed every one.",
    innocent: { s1: "Frank was in the room for every call and lost his own savings.", s2: "Maggie took the minutes during every call.", s4: "Lorna was present at two of the calls; her mortgage was paid from an inheritance.", s5: "Pete was present at four calls; he was the one fooled by the flyer." },
    keyClues: ["c2", "c3", "c6", "c7"],
    pitfalls: ["The treasurer moved the money, but moving money on a unanimous vote isn't theft.", "Pete introduced the broker, which feels suspicious — but the flyer was a trap set for exactly that."]
  }
},
{
  id: 17,
  title: "The Second Ravelle",
  tier: "Intermediate",
  category: "Art Forgery",
  scene: "🎨",
  sceneImage: "scenes/17.jpg",
  location: "Pemberton's Auction House",
  time: "Investigation after the sale",
  incident: "A 'lost masterpiece' sold for millions turns out to be a modern forgery.",
  story: "When 'Harbour at Dusk II' by the 19th-century painter Ravelle appeared at Pemberton's auction house, the art world gasped. A previously unknown companion to the famous 'Harbour at Dusk' in the city museum! It sold in nine minutes.\n\nThree weeks later the buyer's laboratory delivered a verdict: the painting is a forgery, and a recent one.\n\nForgers leave fingerprints of their own — in the materials they choose, the canvas they paint on, and the corners they cut. The trail runs through a restorer's studio, a museum gallery and the auction floor.",
  suspects: [
    { id: "s1", portrait: "portraits/17-s1.jpg", name: "Hugo Brandt", avatar: "👨‍🎨", background: "Respected restorer with a studio near the museum.", motive: "His studio is close to bankruptcy.", alibi: "I made a study of Harbour at Dusk years ago, but I painted over it months ago. I haven't touched a Ravelle since.", personality: "Charming, precise and very proud of his skill.", questions: [["Did you ever copy Harbour at Dusk?", "I made a study of it years ago, but I painted over it months ago."], ["How is business at your studio?", "Times are hard for restorers. I manage."], ["What is the oven in your studio for?", "The drying oven? Every restorer has one, for varnishes."]] },
    { id: "s2", portrait: "portraits/17-s2.jpg", name: "Ines Moreau", avatar: "👩‍🎨", background: "Art student who copies paintings in the museum.", motive: "Struggling to pay tuition.", alibi: "My copy of Harbour at Dusk is in my studio — you're welcome to see it.", personality: "Earnest, talented and nervous of authority.", questions: [["Where is your copy of Harbour at Dusk?", "In my studio, with the sky still unfinished. Permit stamp 0388 on the back."], ["You're struggling with tuition.", "I'm broke, not a forger. Forgers are good — I'm still learning."], ["Who else copied that painting?", "Mr Brandt had a permit too. He used to joke he painted better Ravelles than Ravelle."]] },
    { id: "s3", portrait: "portraits/17-s3.jpg", name: "Claude Fontaine", avatar: "🕴️", background: "Dealer who consigned the painting to auction.", motive: "He earned a large commission.", alibi: "It came to me from a private client with documents. I checked them.", personality: "Silky, evasive, protective of his clients.", questions: [["Where did the painting come from?", "From a private collection, with documents. I checked them."], ["Who was the seller?", "A company, properly registered. I don't ask clients for their life stories."], ["You earned a large commission.", "My commission is my living. I'd hardly risk it on a fake — knowingly."]] },
    { id: "s4", portrait: "portraits/17-s4.jpg", name: "Lars Eklund", avatar: "🧑‍🎨", background: "Hugo's studio assistant.", motive: "He has access to all of Hugo's materials.", alibi: "I've been on an artist's residency in Lisbon for the past five months.", personality: "Quiet, gifted, loyal to Hugo.", questions: [["Where have you been this year?", "In Lisbon for five months, signing into the residency studio every day."], ["You have keys to Hugo's studio.", "I do. But I haven't been there."], ["How was Hugo before you left?", "Worried about money. He stopped answering my letters."]] },
    { id: "s5", portrait: "portraits/17-s5.jpg", name: "Margaret Pemberton", avatar: "👩‍💼", background: "Head of the auction house.", motive: "The sale made headlines and fees.", alibi: "We rely on the dealer's provenance. We are victims here too.", personality: "Polished and fiercely protective of her firm's name.", questions: [["Is the auction house responsible?", "We rely on the dealer's provenance. We are victims here too."], ["How did the sale go?", "Nine minutes. The fastest sale I've ever conducted."], ["What happens now?", "Every painting we've sold through that dealer is being re-examined."]] }
  ],
  clues: [
    { id: "c1", icon: "🧪", title: "Lab Report: Pigments", text: "The white paint is titanium white. The report notes this pigment was first manufactured in 1921 — decades after Ravelle's death. The paint is also less than four months old." },
    { id: "c2", icon: "📏", title: "Lab Report: Dimensions", text: "The canvas is exactly 10% smaller in each direction than the museum's 'Harbour at Dusk'.", links: ["c3"] },
    { id: "c3", icon: "🏛️", title: "Museum Copying Rules", text: "Copyists must register and paint copies 10% smaller than the original. The back of each permitted canvas is stamped with the copyist's permit number. Only two people have permits for Harbour at Dusk: Ines Moreau (permit 0388) and Hugo Brandt (permit 0412).", links: ["c2", "c4"] },
    { id: "c4", photo: "evidence/17.jpg", icon: "☢️", title: "X-Ray of the Canvas Back", text: "Beneath a layer of aged varnish and grime on the back, an X-ray reveals a museum stamp: 'COPYIST PERMIT 0412'.", links: ["c3"] },
    { id: "c5", icon: "🖼️", title: "Ines's Copy", text: "Ines's copy, stamped 0388, is in her studio. It is clearly a student piece — and unfinished in the sky." },
    { id: "c6", icon: "✈️", title: "Residency Records", text: "The Lisbon residency confirms Lars has been there continuously for five months, with daily studio sign-ins." },
    { id: "c7", icon: "📂", title: "The Provenance File", text: "Fontaine's documents claim the painting came from 'a private collection'. The client is a shell company registered at an address two doors from Hugo's studio.", links: ["c4"] },
    { id: "c8", icon: "🔥", title: "Studio Kiln", text: "Hugo's studio has a low-temperature drying oven — the kind used to force fast cracking in fresh paint to make it look old." }
  ],
  challenges: [
    { type: "choice", skill: "Evidence Matching", prompt: "The canvas is 10% smaller than the original. What does that suggest?", options: ["The forger miscalculated", "It began life as a registered museum copy", "It was cut down after damage", "It was painted from a photograph"], answer: 1, insight: "Copies must be 10% smaller — so the forgery started as a legal museum copy, which means it carries a copyist's permit stamp." },
    { type: "multi", skill: "Logical Elimination", prompt: "Who can be ruled out as the painter of the forgery?", options: ["Hugo Brandt", "Ines Moreau", "Claude Fontaine", "Lars Eklund", "Margaret Pemberton"], answer: [1, 2, 3, 4], insight: "Ines's own copy is still in her studio; Lars was abroad while the fresh paint went on; neither Fontaine nor Pemberton holds a copying permit. The stamp reads 0412 — Hugo." },
    { type: "choice", skill: "Misleading Statement", prompt: "Hugo says he 'painted over' his study months ago. How is that statement misleading?", options: ["It is a complete lie — he never had a permit", "It is true — he painted over his copy, turning it into the forgery", "It is true — and it proves his innocence", "It shows Lars did the painting"], answer: 1, insight: "Hugo did paint over his copy — he painted a new 'Ravelle' on top of it. A literally true statement, built to hide the truth." }
  ],
  motives: ["To save a failing studio by selling a fake masterpiece", "To pay for tuition fees", "To earn a large commission", "To win headlines for the auction house"],
  methods: ["Painted the forgery over their own registered museum copy, aged it in a drying oven and sold it through a shell company", "Copied the painting from photographs and smuggled it from Lisbon", "Swapped a genuine Ravelle for a copy during restoration"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Hugo Brandt's studio was failing. He took his old registered copy of 'Harbour at Dusk' — 10% smaller and stamped with his permit 0412 — and painted a new 'companion' over it with modern titanium white. He forced cracks into the paint in his drying oven, grimed the back to hide the stamp, and sold it through a shell company two doors from his studio.\n\nHis statement that he had 'painted over' his study was true. It just wasn't the whole truth.",
    innocent: { s2: "Ines's stamped copy is still in her studio, unfinished.", s3: "Fontaine was deceived by the shell company's documents; he holds no copying permit.", s4: "Lars was in Lisbon throughout the months the paint was applied.", s5: "Pemberton relied on the dealer's provenance and had no access to the canvas." },
    keyClues: ["c2", "c3", "c4", "c1"],
    pitfalls: ["Hugo's statement sounds like an innocent explanation — read it literally.", "Lars had access to Hugo's materials, but the paint's age rules him out."]
  }
},
{
  id: 18,
  title: "The Woman Who Wasn't There",
  tier: "Intermediate",
  category: "Hidden Identity",
  scene: "👵",
  sceneImage: "scenes/18.jpg",
  location: "The Seaview Hotel & City Bank, Brighthaven",
  time: "Wednesday morning",
  incident: "An impostor posed as an elderly guest and emptied her safe deposit box.",
  story: "Mrs. Edith Holloway, eighty-one, has come to the Seaview Hotel every summer for thirty years. On Wednesday afternoon her bank telephoned to ask whether she was pleased with her visit that morning.\n\nEdith had not visited the bank. Yet at 11:00 AM 'Mrs. Holloway' had presented her identity card and key, signed for her safe deposit box and left with her late husband's coin collection.\n\nThe teller remembers silver hair, a walking stick, and Edith's distinctive peacock brooch. The real Edith was at the hotel all morning. Someone at the Seaview was not.",
  suspects: [
    { id: "s1", portrait: "portraits/18-s1.jpg", name: "Nell Barker", avatar: "💇‍♀️", background: "The hotel's hairdresser.", motive: "She has been asking guests to lend her money.", alibi: "I had appointments back to back all morning from ten until twelve.", personality: "Chatty, glamorous, knows everyone's business.", questions: [["Where were you on Wednesday morning?", "Back-to-back appointments from ten until twelve."], ["What happened to Mrs Holloway's brooch?", "Her brooch? I put it in the lost property box, I think."], ["You've borrowed money from guests.", "A little, now and then. Everyone does."]] },
    { id: "s2", portrait: "portraits/18-s2.jpg", name: "Vivienne Lacey", avatar: "🎭", background: "Retired actress and fellow guest, famous for character roles.", motive: "She is known to be short of money in retirement.", alibi: "I gave a talk about my career in the lounge.", personality: "Theatrical, warm, loves an audience.", questions: [["Where were you on Wednesday morning?", "On stage in the lounge, telling stories to twenty people."], ["You're famous for disguises.", "I could have played Edith, darling. But I was rather busy playing myself."], ["Did you notice anything?", "From the stage I could see the garden. At about quarter to eleven the hairdresser hurried out of the side door with a hatbox."]] },
    { id: "s3", portrait: "portraits/18-s3.jpg", name: "Ruth Ellison", avatar: "👩‍🦰", background: "Edith's paid travelling companion.", motive: "She manages Edith's papers and keys.", alibi: "I was with Edith all morning — breakfast, then the seafront.", personality: "Patient, protective, quietly weary.", questions: [["Where were you with Mrs Holloway?", "Breakfast, then the seafront. The desk saw us leave at twenty past ten."], ["Who looks after her documents?", "I manage her papers, but her ID card stays in her handbag."], ["Has her handbag ever been out of her sight?", "On Tuesday she left it at the salon chair while her hair was washed."]] },
    { id: "s4", portrait: "portraits/18-s4.jpg", name: "Oscar Holloway", avatar: "🧑", background: "Edith's grandson, visiting for the week.", motive: "He expects to inherit the coin collection — eventually.", alibi: "I was in the hotel gym with a trainer.", personality: "Easy-going, sporty, a little spoiled.", questions: [["Where were you on Wednesday morning?", "In the gym with my trainer, quarter past ten to quarter past eleven."], ["You expect to inherit the coins.", "I'd rather see them in a museum than a pawn shop."], ["How is your grandmother taking it?", "She's sharp as a tack. Whoever fooled the bank couldn't fool anyone who knows her."]] },
    { id: "s5", portrait: "portraits/18-s5.jpg", name: "Gerald Finch", avatar: "🛎️", background: "Hotel receptionist.", motive: "He handles guests' valuables at the front desk.", alibi: "I was on the desk all morning.", personality: "Discreet, punctilious, rarely smiles.", questions: [["Where were you on Wednesday morning?", "On the desk from eight until one. The camera is right above my head."], ["Did Mrs Holloway leave valuables with you?", "Guests use our safe. Mrs Holloway never did."], ["Did you notice anything?", "The hairdresser's quarter-to-eleven client rang down to cancel — she said she felt unwell."]] }
  ],
  clues: [
    { id: "c1", icon: "✍️", title: "Bank Signature Card", text: "The bank's records note that Edith signs with her left hand. The teller watched 'Mrs. Holloway' sign with her right — the signature itself was a decent imitation." },
    { id: "c2", photo: "evidence/18.jpg", icon: "🦚", title: "The Peacock Brooch", text: "Edith says she left her peacock brooch at the hair salon after her appointment on Tuesday and assumed it would be returned.", links: ["c6"] },
    { id: "c3", icon: "📖", title: "Salon Appointment Book", text: "Nell's book shows bookings at 10:00, 10:45 and 11:30. The 10:45 appointment is crossed out: 'cancelled — guest unwell'.", links: ["c1"] },
    { id: "c4", icon: "🎤", title: "Lounge Talk", text: "Twenty guests attended Vivienne Lacey's talk from 10:30 to 11:30. She never left the stage." },
    { id: "c5", icon: "🏋️", title: "Gym Booking", text: "Oscar's trainer confirms a session from 10:15 to 11:15. The gym's door log agrees." },
    { id: "c6", icon: "🦳", title: "Salon Stock", text: "Nell's salon stocks silver-grey wigs for guests. One is missing from its stand.", links: ["c2"] },
    { id: "c7", icon: "📹", title: "Reception Camera", text: "The front desk camera shows Gerald on duty from 8:00 to 1:00. It also shows Edith and Ruth leaving for the seafront together at 10:20 and returning at 11:50." },
    { id: "c8", icon: "🪪", title: "Edith's Handbag", text: "Edith's ID card and box key were in her handbag, which she left at the salon chair for twenty minutes on Tuesday while having her hair washed." }
  ],
  challenges: [
    { type: "choice", skill: "Logical Elimination", prompt: "The bank is a ten-minute walk away. The impostor was at the bank at 11:00. What is the key question for each suspect?", options: ["Who is the best actor", "Who was unaccounted for between about 10:45 and 11:15", "Who stands to inherit", "Who is left-handed"], answer: 1, insight: "To be at the bank at 11:00 and back again, the impostor needed roughly 10:45–11:15 free." },
    { type: "multi", skill: "Alibi Verification", prompt: "Who is confirmed elsewhere between 10:45 and 11:15?", options: ["Nell Barker", "Vivienne Lacey", "Ruth Ellison", "Oscar Holloway", "Gerald Finch"], answer: [1, 2, 3, 4], insight: "Vivienne was on stage, Ruth was on the seafront with Edith, Oscar was with his trainer and Gerald was on camera at the desk. Only Nell's 10:45 slot was cancelled." },
    { type: "match", skill: "Evidence Matching", prompt: "Match each element of the disguise to where it came from.", left: ["The peacock brooch", "The silver hair", "The ID card and key", "The free hour"], right: ["Left behind at the salon", "A missing salon wig", "Edith's handbag at the salon chair", "A cancelled appointment"], answer: [0, 1, 2, 3], insight: "Every piece of the disguise passed through one place: the hair salon." }
  ],
  motives: ["To steal and sell a valuable coin collection to pay off debts", "To bring an early inheritance forward", "To fund a retirement", "To frame the hotel staff"],
  methods: ["Used a salon wig, Edith's forgotten brooch and documents copied from Edith's handbag to impersonate Edith at the bank during a cancelled appointment", "Bribed the bank teller to open the box", "Took the coins from the hotel safe and invented the bank visit"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Nell Barker had been borrowing from guests to keep afloat. On Tuesday Edith left her handbag at the salon chair and her brooch behind afterwards. Nell took the ID card and box key, practised the signature, and when her 10:45 client cancelled, she put on a silver wig, the peacock brooch and a walking stick.\n\nAt 11:00 she was 'Mrs. Holloway' at the bank. By 11:30 she was back for her next client. She forgot one thing: Edith is left-handed.",
    innocent: { s2: "Vivienne's skill at disguise is a red herring — twenty people watched her on stage.", s3: "Ruth was on the seafront with Edith, on camera leaving and returning.", s4: "Oscar's trainer and the gym door log place him in the gym.", s5: "Gerald was on the desk camera all morning." },
    keyClues: ["c3", "c2", "c6", "c1"],
    pitfalls: ["The retired actress is the obvious disguise suspect — but skill is not opportunity.", "The grandson's inheritance is a motive that points nowhere once his alibi is checked."]
  }
},
{
  id: 19,
  title: "The Night Train Dossier",
  tier: "Intermediate",
  category: "Missing Documents",
  scene: "🚂",
  sceneImage: "scenes/19.jpg",
  location: "The Northern Star sleeper, Carriage C",
  time: "Overnight, 1:00–3:00 AM",
  incident: "A diplomat's confidential dossier was photographed inside a locked compartment.",
  story: "Ambassador Viktor Halden travels north on the Northern Star sleeper with a dossier he must not let out of his sight. At 1 AM he locked and chained his compartment and fell asleep with the folder under his pillow — or so he thought. He'd left it on the table.\n\nAt 3 AM he woke to find the dossier still there, but the pages out of order and a faint smell of cigarette smoke. He is certain someone opened his door, photographed the pages and left.\n\nThe chain was still on — but chains can be lifted from outside with a thin wire, the guard admits. What cannot be faked is a door unlocked with the master key.",
  suspects: [
    { id: "s1", portrait: "portraits/19-s1.jpg", name: "Anton Becker", avatar: "🧑‍💼", background: "The ambassador's aide, in the next compartment.", motive: "Rumoured to be in contact with a foreign newspaper.", alibi: "I was asleep in my compartment from midnight until the ambassador woke me.", personality: "Smooth, efficient, very calm.", questions: [["Where were you between one and three?", "Asleep in my compartment from midnight until the ambassador woke me."], ["Why is your phone's photo storage empty?", "I clear it regularly. A diplomatic habit."], ["Do you know anyone at foreign newspapers?", "I have friends in many professions."]] },
    { id: "s2", portrait: "portraits/19-s2.jpg", name: "Walter Grimes", avatar: "🧔", background: "Travelling salesman in compartment 6.", motive: "He asked a lot of questions about the ambassador at dinner.", alibi: "I couldn't sleep, so I went to the bar car around half one and stayed till half two.", personality: "Talkative, nosy, harmless-seeming.", questions: [["Where were you during the night?", "I couldn't sleep, so I went to the bar car at about half one and stayed until half two."], ["You asked a lot about the ambassador at dinner.", "I'm a salesman. I ask everyone questions; it's how I sell."], ["Did you notice anything?", "Passing the guard's cubby, I saw the guard asleep with his keys hanging on a hook."]] },
    { id: "s3", portrait: "portraits/19-s3.jpg", name: "Edwin Price", avatar: "👨‍✈️", background: "The carriage guard, who holds the master key.", motive: "He's paid poorly and has a family to support.", alibi: "The master key never left my belt all night.", personality: "Tired, defensive, honest about small things.", questions: [["Where was the master key all night?", "It never left my belt."], ["Were you awake all night?", "I may have rested my eyes. It was a long shift."], ["Did anyone come into your cubby?", "Nobody. I'd have heard them."]] },
    { id: "s4", portrait: "portraits/19-s4.jpg", name: "Lena Voss", avatar: "👩‍🎓", background: "Photography student in compartment 2.", motive: "She carries an expensive camera everywhere.", alibi: "I was asleep with earplugs in.", personality: "Shy, absorbed in her art.", questions: [["Where were you during the night?", "Asleep with earplugs in. I didn't hear a thing."], ["What's on your camera?", "Film. Seaside landscapes. No flash, no ambassadors."], ["Do you smoke?", "Never. But the corridor smelt of cigarettes at about two."]] },
    { id: "s5", portrait: "portraits/19-s5.jpg", name: "Mrs. Dora Pike", avatar: "👵", background: "Retired schoolteacher in compartment 8.", motive: "She complained loudly when the ambassador's aide took her dinner table.", alibi: "I was asleep, as any sensible person would be.", personality: "Prim, observant and easily irritated.", questions: [["What did you see on your way to the washroom?", "At twenty to two, the guard asleep in his cubby with his key belt on a hook. Disgraceful."], ["What do you think of the ambassador's aide?", "A rude young man. He took my dinner table."], ["Did you hear anything else?", "A few minutes later, a compartment door clicked further along the corridor."]] }
  ],
  clues: [
    { id: "c1", icon: "🔑", title: "The Lock", text: "The compartment lock shows fresh scratches consistent with the master key. The chain could be lifted from outside with a thin wire." },
    { id: "c2", icon: "😴", title: "Mrs. Pike's Observation", text: "Mrs. Pike, visiting the washroom at 1:40, saw the guard asleep in his cubby with his key belt hanging on the hook beside him.", links: ["c3"] },
    { id: "c3", icon: "📹", title: "Cubby Camera", text: "The camera facing the guard's cubby shows: Walter walking straight past toward the bar car at 1:32; Mrs. Pike entering the washroom opposite at 1:40 and leaving at 1:43 without stopping; Anton stepping into the cubby at 1:47 and out at 1:48 — then again at 2:03, out at 2:04.", links: ["c2", "c4"] },
    { id: "c4", icon: "🍸", title: "Bar Car Receipt", text: "Walter's bar receipts are timed 1:45 and 2:20. The barman says he never left his stool, talking sales the whole time.", links: ["c3"] },
    { id: "c5", icon: "📷", title: "Lena's Camera", text: "Lena's camera is a film camera with a roll of seaside landscapes, the last frame taken at dusk. Her compartment neighbour heard her snoring from midnight." },
    { id: "c6", photo: "evidence/19.jpg", icon: "🚬", title: "Cigarette Smoke", text: "The ambassador smelt cigarette smoke. Walter, Anton and the guard all smoke. Lena and Mrs. Pike do not." },
    { id: "c7", icon: "📱", title: "Aide's Phone", text: "A search of Anton's luggage finds his phone with its photo storage recently wiped. A cloud backup log shows forty images uploaded at 2:06 AM." }
  ],
  challenges: [
    { type: "order", skill: "Timeline Reconstruction", prompt: "Reconstruct the night.", items: ["The ambassador locks his door and sleeps", "Walter walks past the cubby toward the bar car", "Mrs. Pike sees the guard asleep, keys on the hook", "Anton steps into the cubby for the first time", "Anton steps into the cubby a second time", "Forty images are uploaded from Anton's phone", "The ambassador wakes and finds the pages disturbed"], insight: "The keys hung unattended while the guard slept. Anton went into the cubby at 1:47 to take the key and at 2:03 to put it back — and at 2:06 his phone uploaded forty images." },
    { type: "multi", skill: "Logical Elimination", prompt: "Which suspects can be cleared outright?", options: ["Anton Becker", "Walter Grimes", "Edwin Price", "Lena Voss", "Dora Pike"], answer: [1, 3, 4], insight: "Walter walked past and sat in the bar car until 2:20. Lena slept and her film camera holds only landscapes. Mrs. Pike never stopped at the cubby and doesn't smoke. The guard lied — so he needs a closer look." },
    { type: "choice", skill: "Contradiction Detection", prompt: "Whose statement is directly contradicted?", options: ["Walter — the bar car", "Edwin — the key never left his belt", "Anton — asleep from midnight", "Both Edwin and Anton"], answer: 3, insight: "The guard's key was on a hook while he slept — his statement is false but defensive. Anton's 'asleep' claim is contradicted by the camera and the upload log. Only Anton gains from the dossier." }
  ],
  motives: ["To sell the dossier's contents to a foreign newspaper", "To learn the ambassador's business for a sales pitch", "To supplement poor wages", "To take spectacular photographs"],
  methods: ["Took the sleeping guard's master key, opened the compartment, lifted the chain, photographed the pages and returned the key", "Climbed between compartments through the window", "Picked the lock with a hairpin"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Anton Becker had been feeding stories to a foreign newspaper. At 1:47 he slipped into the guard's cubby, where Edwin Price slept with his key belt on a hook, and took the master key. He opened the ambassador's door, lifted the chain with a wire, photographed forty pages and put the dossier back in the wrong order. At 2:03 he returned the key to the hook.\n\nAt 2:06 his phone uploaded forty images. He wiped the phone — but not the backup log.",
    innocent: { s2: "Walter went the other way to the bar car and stayed there; his receipts and the barman confirm it.", s3: "The guard was asleep, seen by Mrs. Pike; his lie about the key was to protect his job, not to spy.", s4: "Lena's film camera holds only landscapes, and she doesn't smoke.", s5: "Mrs. Pike doesn't smoke and is the witness who exposed the sleeping guard." },
    keyClues: ["c2", "c3", "c7"],
    pitfalls: ["The guard's false statement makes him look guilty — but people lie for small reasons too. Ask who benefits.", "The photography student's camera is a red herring."]
  }
},
{
  id: 20,
  title: "Checkmate at the Ravens Club",
  tier: "Intermediate",
  category: "Murder Mystery",
  scene: "♟️",
  sceneImage: "scenes/20.jpg",
  location: "The Ravens Chess Club, Card Room",
  time: "Thursday, 8:45–9:45 PM",
  incident: "The club president collapsed and died at the chessboard after drinking poisoned port.",
  story: "Sir Lionel Crane, president of the Ravens Chess Club for twenty years, never missed his Thursday glass of port and his Thursday game. At 9:40 PM he was found slumped over the board in the card room, a half-empty glass at his elbow. The club doctor could do nothing.\n\nThe port came from the club decanter, which three other members also drank from that evening. They are perfectly well.\n\nOn the board, the game stands unfinished at move eighteen. Sir Lionel's opponent says they left after two moves. The chess clock remembers otherwise.",
  suspects: [
    { id: "s1", portrait: "portraits/20-s1.jpg", name: "Edgar Voss", avatar: "👨‍🦳", background: "Vice-president who has waited years to take over.", motive: "He becomes president now.", alibi: "I was playing billiards from nine until ten.", personality: "Smooth, ambitious, overly calm.", questions: [["Where were you from nine o'clock?", "At billiards until ten, with two members who'll swear to every shot."], ["You become president now.", "I'd rather have won the vote."], ["Had Sir Lionel any worries?", "He'd been asking questions about the accounts. Agnes looked terrible lately."]] },
    { id: "s2", portrait: "portraits/20-s2.jpg", name: "Agnes Blythe", avatar: "👩‍💼", background: "Club secretary who manages the accounts.", motive: "Sir Lionel had begun asking pointed questions about the club's finances.", alibi: "I played two quick moves with Lionel and left at ten past nine for my office.", personality: "Efficient, nervous, very private.", questions: [["How long did you play chess with Sir Lionel?", "Two quick moves. I left at ten past nine for my office."], ["Are the club's accounts in order?", "Perfectly in order."], ["He wrote that he'd present the accounts on Friday.", "A routine presentation. He does it every year."]] },
    { id: "s3", portrait: "portraits/20-s3.jpg", name: "Rupert Crane", avatar: "🧑", background: "Sir Lionel's nephew and sole heir.", motive: "He inherits the estate.", alibi: "I had a drink with Uncle Lionel and left the club at quarter to nine.", personality: "Charming, lazy and always short of money.", questions: [["When did you leave the club?", "At quarter to nine. I had a drink with Uncle Lionel and caught my train."], ["You inherit the estate.", "I do. I wasn't even here when the port was poured."], ["How did your uncle seem?", "Cheerful. He said he had a 'small matter' to settle with the committee."]] },
    { id: "s4", portrait: "portraits/20-s4.jpg", name: "Dr. Mina Patel", avatar: "👩‍⚕️", background: "Club member and Sir Lionel's physician.", motive: "Sir Lionel threatened to report her for prescribing errors.", alibi: "I was giving a talk in the lecture room from nine until quarter to ten.", personality: "Composed, clinical, rarely shows emotion.", questions: [["Where were you from nine o'clock?", "Lecturing from nine until quarter to ten, with fifteen people in front of me."], ["He threatened to report you.", "Over a prescription. We had resolved it."], ["Could it have been his heart medicine?", "His heart pills were his own. The poison was nothing I prescribe."]] },
    { id: "s5", portrait: "portraits/20-s5.jpg", name: "Clive Hobbs", avatar: "🤵", background: "Club steward who poured the port.", motive: "He was reprimanded by Sir Lionel last week.", alibi: "After pouring I went down to the cellar for the stock-take.", personality: "Discreet, careful, eager to please.", questions: [["Tell me about the port.", "I poured it at nine from the decanter, in front of three members. He drank half straight away."], ["Where were you afterwards?", "In the cellar with the wine merchant from five past nine. We counted every bottle."], ["He reprimanded you last week.", "About the silver. I polished it twice as hard."]] }
  ],
  clues: [
    { id: "c1", icon: "🍷", title: "Port Poured at Nine", text: "Clive poured Sir Lionel's port from the shared decanter at 9:00 PM in front of three members. Sir Lionel drank half of it at once, with no ill effect.", links: ["c2"] },
    { id: "c2", icon: "🧪", title: "Toxicology", text: "The poison was in Sir Lionel's glass, not in the decanter. It acts within about ten minutes. It was added after 9:00 to the remaining half.", links: ["c1"] },
    { id: "c3", photo: "evidence/20.jpg", icon: "⏱️", title: "The Chess Clock", text: "The game began at about 9:02. The clock shows Sir Lionel used 7 minutes and his opponent used 21 minutes before the clock was stopped — so play ended at about 9:30.", links: ["c4"] },
    { id: "c4", icon: "📄", title: "The Scoresheet", text: "Eighteen moves are recorded, in two hands: Sir Lionel's and Agnes Blythe's. Her initials 'A.B.' are at the top as his opponent.", links: ["c3"] },
    { id: "c5", icon: "🎱", title: "Billiards Room", text: "Two members confirm Edgar played billiards with them from 9:00 to 10:00 without a break." },
    { id: "c6", icon: "🚪", title: "Doorman's Book", text: "Rupert Crane signed out of the club at 8:45 PM and his taxi was booked to the station." },
    { id: "c7", icon: "🎓", title: "Lecture Attendance", text: "Fifteen members attended Dr. Patel's talk from 9:00 to 9:45. Sir Lionel's own heart pills in his pocket are genuine and unrelated to the poison." },
    { id: "c8", icon: "🪪", title: "Office Door Log", text: "Agnes badged into her office at 9:32 PM. A letter in Sir Lionel's pocket reads: 'Agnes — I will present the accounts to the committee on Friday.'", links: ["c3"] },
    { id: "c9", icon: "🍾", title: "The Cellar Stock-Take", text: "The visiting wine merchant confirms Clive was in the cellar with him from 9:05 to 9:50." }
  ],
  challenges: [
    { type: "order", skill: "Timeline Reconstruction", prompt: "Reconstruct the evening.", items: ["Rupert signs out of the club", "Port poured; Sir Lionel drinks half", "The chess game begins", "The chess clock is stopped", "Agnes badges into her office", "Sir Lionel is found collapsed"], insight: "Twenty-eight minutes of clock time from 9:02 means the game ended around 9:30. Agnes badged into her office at 9:32, and the poison — fast-acting — took him at 9:40. She sat with him for nearly half an hour, not 'two quick moves'." },
    { type: "multi", skill: "Alibi Verification", prompt: "Whose alibis hold for 9:00–9:40?", options: ["Edgar Voss", "Agnes Blythe", "Rupert Crane", "Dr. Mina Patel", "Clive Hobbs"], answer: [0, 2, 3, 4], insight: "Edgar was at billiards, Rupert had left at 8:45, Dr. Patel was lecturing and Clive was in the cellar. Only Agnes sat with Sir Lionel after 9:00." },
    { type: "choice", skill: "Contradiction Detection", prompt: "Which exhibit most directly destroys Agnes's 'two quick moves' account?", options: ["The doorman's book", "The chess clock and scoresheet", "The toxicology report", "The cellar stock-take"], answer: 1, insight: "The clock shows 21 minutes of her thinking time, and the scoresheet holds eighteen moves in her handwriting." }
  ],
  motives: ["To stop Sir Lionel exposing an embezzlement to the committee", "To inherit the estate", "To become club president", "To avoid being reported for prescribing errors"],
  methods: ["Poisoned the remaining port in Sir Lionel's glass during the chess game", "Poisoned the decanter before it was served", "Swapped Sir Lionel's heart pills for poison"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Agnes Blythe had been quietly taking money from the club for years. When Sir Lionel told her he would present the accounts on Friday, she knew she was finished.\n\nAt 9:02 she sat down to their regular game. Over the next half hour, during a moment when he left the table or looked away, she tipped poison into the half-glass of port. She stopped the clock, left, and badged into her office at 9:32. Sir Lionel collapsed minutes later. She claimed two moves; the clock and the scoresheet recorded eighteen.",
    innocent: { s1: "Edgar was at the billiards table with two witnesses throughout.", s3: "Rupert left at 8:45, before the port was even poured.", s4: "Fifteen members watched Dr. Patel lecture; the heart pills were unrelated.", s5: "Clive poured untainted port — Sir Lionel drank half safely — and was then in the cellar with the merchant." },
    keyClues: ["c1", "c3", "c4", "c8"],
    pitfalls: ["The steward poured the drink, but the first half was safe — the poison came later.", "The heir has the biggest financial motive, but he left before the port was served."]
  }
},

/* =============================== ADVANCED =============================== */
{
  id: 21,
  title: "The Last Ferry from Inchmorra",
  tier: "Advanced",
  category: "Mysterious Disappearance",
  scene: "⛴️",
  sceneImage: "scenes/21.jpg",
  location: "Isle of Inchmorra & Port Calder ferry terminal",
  time: "Friday evening, and the three days after",
  incident: "A distillery owner was seen leaving on the evening ferry — but was found locked up on the island.",
  story: "Everyone on Inchmorra knows Isla Grant's red coat and black hat. On Friday evening, the ferryman and four passengers watched her board the 6 PM sailing to the mainland. At Port Calder she walked off into the dark and vanished.\n\nOn Saturday morning a ransom note arrived at her husband's hotel: two hundred thousand pounds, to be paid into a named account.\n\nOn Monday, a birdwatcher heard knocking from an old boathouse on Inchmorra's north shore. Inside was Isla — cold, frightened, unharmed. She had been seized from behind in her office at about five on Friday, and she had never left the island.\n\nSo who walked onto the ferry in her coat?",
  suspects: [
    { id: "s1", portrait: "portraits/21-s1.jpg", name: "Callum Grant", avatar: "🧔", background: "Isla's husband, manager of the island hotel.", motive: "A large life-insurance policy and a strained marriage.", alibi: "I was in the hotel bar from half four until nine.", personality: "Genial host, quick-tempered in private.", questions: [["Where were you on Friday evening?", "In the hotel bar from half four until nine. Half the island was in there with me."], ["Isla's life insurance is substantial.", "Every husband has a policy. I've had mine for twenty years and nobody's kidnapped me."], ["When did you last see your wife?", "At lunch. She said she'd work late and catch the six o'clock boat to the mainland."]] },
    { id: "s2", portrait: "portraits/21-s2.jpg", name: "Moira Bain", avatar: "👩‍🦰", background: "Isla's business partner in the distillery.", motive: "She wants to sell the distillery; Isla refuses.", alibi: "I was on the 6 PM ferry. I saw 'Isla' on deck — she ignored me.", personality: "Shrewd, blunt, impatient.", questions: [["Where were you on Friday evening?", "On the six o'clock ferry, in the cabin, chatting to Angus and the tourists."], ["You saw Isla on deck?", "I saw her coat and hat. She stood at the rail with her back to us and never answered when I waved."], ["What made you doubt it was Isla?", "Her boots. Flat boots. Isla doesn't own a pair of shoes without a heel."]] },
    { id: "s3", portrait: "portraits/21-s3.jpg", name: "Jen Rennie", avatar: "👩‍💼", background: "Isla's personal assistant for three years.", motive: "Isla recently refused her a long-promised promotion.", alibi: "I took the 4 PM ferry to the mainland for the trade conference dinner at seven.", personality: "Efficient, warm, always one step ahead.", questions: [["How did you get to the mainland on Friday?", "On the four o'clock ferry, for the conference dinner at seven."], ["When did you last see Isla?", "Around lunchtime, at her desk. She seemed perfectly normal."], ["Do you have any family?", "Nobody I talk about at work."]] },
    { id: "s4", portrait: "portraits/21-s4.jpg", name: "Angus Reid", avatar: "⚓", background: "Skipper of the island ferry.", motive: "Isla is backing a bridge that would end his ferry business.", alibi: "I was at the helm of the 6 PM sailing.", personality: "Weathered, laconic, protective of his boat.", questions: [["Tell me about Friday's sailings.", "The four o'clock never left — engine fault. Everyone was moved to the six."], ["Who was on the six o'clock?", "Moira, two tourists, Ruaridh the fisherman, and Isla — or her coat, anyway. She kept to the rail the whole way."], ["Isla wants a bridge that would ruin you.", "Aye. I'd rather fight her at the council than fight her on my own deck."]] },
    { id: "s5", portrait: "portraits/21-s5.jpg", name: "Fergus Hay", avatar: "🍺", background: "Owner of the island's only pub, run inside the hotel.", motive: "Isla called in a loan she made him.", alibi: "I was behind the bar all evening.", personality: "Jovial, indebted, a terrible liar.", questions: [["Where were you on Friday evening?", "Behind the bar, pulling pints from half four till closing."], ["Isla called in your loan.", "She did. I'm skint, not stupid."], ["Did anyone go to the distillery office that afternoon?", "Jen nipped past the window toward the office at about five. Thought nothing of it at the time."]] }
  ],
  clues: [
    { id: "c1", icon: "📢", title: "Ferry Notice", text: "Pinned at the slipway: 'FRIDAY 4 PM SAILING CANCELLED — engine fault. All passengers transferred to 6 PM.'", links: ["c2"] },
    { id: "c2", icon: "📋", title: "6 PM Manifest", text: "Passengers: Moira Bain, Mr & Mrs Holt (tourists), Ruaridh MacLeod (fisherman) and 'I. Grant'. There is no Jen Rennie on any Friday sailing.", links: ["c1", "c4"] },
    { id: "c3", icon: "👢", title: "Moira's Detail", text: "Moira: 'She stood at the rail with her hat pulled down and never turned round. And she wore flat boots. Isla doesn't own a pair of shoes without a heel.'" },
    { id: "c4", icon: "🍽️", title: "Conference Dinner", text: "Jen arrived at the conference dinner at 7:05 PM, 'flushed — she said the crossing was rough'. The venue is a ten-minute walk from the Port Calder terminal.", links: ["c2"] },
    { id: "c5", photo: "evidence/21.jpg", icon: "🗑️", title: "The Coat in the Bin", text: "Isla's red coat and hat were found in a bin at the Port Calder terminal, stuffed into a carrier bag from the island shop." },
    { id: "c6", icon: "🔑", title: "Office Door Log", text: "The distillery office records Jen Rennie's key fob opening Isla's office door at 4:58 PM on Friday.", links: ["c1"] },
    { id: "c7", icon: "🏦", title: "The Ransom Account", text: "The account named in the ransom note belongs to a 'D. Rennie', opened six weeks ago.", links: ["c8"] },
    { id: "c8", icon: "🗂️", title: "Jen's Personnel File", text: "Emergency contact: 'Donald Rennie — brother'. Jen has never mentioned a brother to anyone at the distillery.", links: ["c7"] },
    { id: "c9", icon: "📸", title: "Other Alibis", text: "A dozen drinkers place Callum and Fergus in the hotel bar from 4:30 to 9. The Holts' holiday photos show Angus at the helm the whole crossing — and Moira chatting in the cabin." }
  ],
  challenges: [
    { type: "order", skill: "Timeline Reconstruction", prompt: "Put Friday's events (and their aftermath) in order.", items: ["The 4 PM sailing is cancelled", "Jen's fob opens Isla's office", "'Isla' boards the 6 PM ferry", "The ferry docks at Port Calder", "Jen arrives at the conference dinner", "The ransom note is delivered", "Isla is found in the boathouse"], insight: "Jen could not have taken a 4 PM ferry that never sailed. Her fob put her in Isla's office at 4:58 — moments before Isla was seized — and she reached the dinner just after the 6 PM ferry docked." },
    { type: "match", skill: "Evidence Matching", prompt: "Connect each exhibit to what it proves.", left: ["The cancelled 4 PM sailing", "Flat boots on the deck", "The 4:58 PM fob entry", "The ransom account"], right: ["Jen's alibi is impossible", "The passenger wasn't Isla", "Jen was in Isla's office at five", "Jen's hidden brother is involved"], answer: [0, 1, 2, 3], insight: "Four separate exhibits each knock out a piece of Jen's story — and together they show the whole plan." },
    { type: "choice", skill: "Logical Elimination", prompt: "The 'Isla' passenger needed to be on the 6 PM ferry but not on the manifest under their own name. Who fits?", options: ["Moira Bain", "Angus Reid", "Jen Rennie", "Callum Grant"], answer: 2, insight: "Moira and Angus are visible in the Holts' photos as themselves. Callum was in the bar. Jen claims to have crossed — yet appears on no manifest. She crossed as 'I. Grant'." }
  ],
  motives: ["To extort a ransom with a sibling's help", "To stop the bridge that would end the ferry business", "To collect on a life-insurance policy", "To force the sale of the distillery"],
  methods: ["Seized Isla in the office, locked Isla in the boathouse, then crossed on the 6 PM ferry in Isla's coat to fake Isla's departure", "Smuggled Isla off the island under a tarpaulin on the ferry", "Held Isla in the hotel cellar and sent the note from the bar"],
  solution: {
    culprit: "s3", motive: 0, method: 0,
    summary: "Jen Rennie and her brother Donald planned the kidnapping for weeks; the ransom account was opened in his name. At 4:58 on Friday Jen used her fob to enter Isla's office, seized her and locked her in the north-shore boathouse.\n\nThen she put on Isla's red coat and hat and boarded the 6 PM ferry as 'I. Grant', keeping her back to everyone. At Port Calder she dumped the coat in a bin and walked ten minutes to the conference dinner, claiming to have come over on the 4 PM — a sailing that never left. The flat boots were her own.",
    innocent: { s1: "Callum was in the bar with a dozen witnesses; the insurance policy is a red herring.", s2: "Moira was photographed in the cabin, and her observation about the boots helped expose the impostor.", s4: "Angus was photographed at the helm for the whole crossing.", s5: "Fergus was serving behind the bar all evening." },
    keyClues: ["c1", "c2", "c6", "c7", "c8"],
    pitfalls: ["Witnesses who 'saw Isla board' saw a coat and a hat — always ask what a witness actually saw.", "Moira's convenient sighting seems suspicious, but it contains the detail that breaks the case."]
  }
},
{
  id: 22,
  title: "The Ghost Orchid",
  tier: "Advanced",
  category: "Botanical Theft",
  scene: "🌸",
  sceneImage: "scenes/22.jpg",
  location: "Kelmscott Botanic Garden, Tropical House",
  time: "Sunday, 2:30–3:30 PM",
  incident: "The world's only flowering ghost orchid was stolen from a code-locked glasshouse.",
  story: "For the first time in forty years, the Kelmscott ghost orchid was in flower. Crowds came to see its pale, floating petals through the glass of the Tropical House, which visitors may only peer into from outside.\n\nAt 3:30 PM on Sunday a keeper unlocked the door and found an empty pot and a scatter of compost.\n\nThe glasshouse door opens only with a staff code, and every entry is logged. The misting system that keeps the orchid alive has also kept a record of its own. Between them, they tell a story — if you read them together.",
  suspects: [
    { id: "s1", portrait: "portraits/22-s1.jpg", name: "Dr. Ruth Moss", avatar: "👩‍🌾", background: "Head gardener, about to be forced into retirement.", motive: "She is bitter that the board is pushing her out.", alibi: "I went in at 2:41 to adjust the thermostat and was out by 2:45.", personality: "Gruff, devoted and suspicious of the new board.", questions: [["Why did you go into the Tropical House?", "To adjust the thermostat, at twenty to three. I was out by quarter to and in my office by quarter to three."], ["You're being pushed into retirement.", "I'll go kicking. But I'd never harm that orchid — I've nursed it for forty years."], ["Did you see anyone near the glasshouse?", "Only Sally's husband, wandering toward the café with his hands in his pockets."]] },
    { id: "s2", portrait: "portraits/22-s2.jpg", name: "Sally Penn", avatar: "👩‍🏫", background: "Volunteer coordinator.", motive: "Overworked and passed over for a paid post.", alibi: "I was leading a school tour at the visitor centre from half two to half three.", personality: "Bubbly, organised, adored by children.", questions: [["Where were you this afternoon?", "Leading a school tour at the visitor centre from half two to half three. Twenty-four children."], ["Your code opened the door at 2:52.", "That's impossible — I was in front of the children. I may have mentioned my code at home once."], ["Who is Dr. Lark to you?", "My husband. We keep our own names professionally."]] },
    { id: "s3", portrait: "portraits/22-s3.jpg", name: "Dr. Hugo Lark", avatar: "🧑‍🔬", background: "Curator of the rival Ashworth Gardens.", motive: "Ashworth lost the bid for this orchid two years ago.", alibi: "I was in the garden café from about half past two.", personality: "Elegant, competitive, outwardly gracious.", questions: [["Where were you between half past two and three?", "In the garden café from about half past two, with a pot of tea."], ["Ashworth lost the bid for this orchid.", "We lost gracefully. Kelmscott deserved it — perhaps."], ["Do you know your wife's door code?", "Why would I know Sally's code? She's very careful."]] },
    { id: "s4", portrait: "portraits/22-s4.jpg", name: "Wei Tan", avatar: "🧑‍🎨", background: "Private collector who offered £50,000 for the orchid.", motive: "The garden refused to sell.", alibi: "I was sketching in the rose garden all afternoon.", personality: "Patient, polite and very rich.", questions: [["Where were you this afternoon?", "Sketching in the rose garden. The gardeners brought me a stool."], ["Your offer for the orchid was refused.", "Fifty thousand pounds. Refused politely. I collect beautiful things; I do not steal them."], ["Did you see the glasshouse from the rose garden?", "No, it is behind the yew hedge. I saw only roses."]] },
    { id: "s5", portrait: "portraits/22-s5.jpg", name: "Kai Rowe", avatar: "🧑", background: "Apprentice gardener dismissed last week.", motive: "Ruth Moss fired him for carelessness.", alibi: "I was playing football in Dunmore — miles away.", personality: "Sullen, sporty and hurt.", questions: [["Where were you on Sunday afternoon?", "Playing football in Dunmore. We lost three-nil, if you want the painful details."], ["Dr. Moss fired you.", "For leaving a hose running. Fair enough, really."], ["Could you still open the glasshouse?", "My card was cancelled last Monday, and I never knew anyone's code."]] }
  ],
  clues: [
    { id: "c1", icon: "📸", title: "Volunteer's Photo", text: "A photo taken through the glass at 2:30 PM shows the orchid in its pot." },
    { id: "c2", icon: "💧", title: "Misting System Log", text: "The misting nozzles soaked the central path from 3:00 to 3:10 PM.", links: ["c3"] },
    { id: "c3", photo: "evidence/22.jpg", icon: "👣", title: "Washed Footprints", text: "Muddy footprints lead to the orchid stand along the central path. They are smeared and half-dissolved by water — they were there before the misting began.", links: ["c2"] },
    { id: "c4", icon: "🔢", title: "Door Code Log", text: "Entries: 2:41 PM — code of R. Moss. 2:52 PM — code of S. Penn. No other entries until 3:30 PM.", links: ["c5", "c6"] },
    { id: "c5", icon: "🌡️", title: "Thermostat & Office", text: "The thermostat was adjusted at 2:43. Ruth Moss's office door log shows her entering at 2:46, on the other side of the garden, and staying until 4.", links: ["c4"] },
    { id: "c6", icon: "🧒", title: "School Tour", text: "Two teachers and twenty-four pupils confirm Sally never left the visitor centre between 2:30 and 3:30. She says she 'may have told her code to family once'.", links: ["c4", "c7"] },
    { id: "c7", icon: "🗂️", title: "Staff Records", text: "Sally Penn's emergency contact: 'Dr. H. Lark — husband'. The visitor pass Lark used on Sunday lists the same home address.", links: ["c6"] },
    { id: "c8", icon: "☕", title: "Café Receipt", text: "Hugo Lark's pot of tea was rung up at 2:59 PM. The café is a two-minute walk from the Tropical House door." },
    { id: "c9", icon: "⚽", title: "Elsewhere", text: "Kai's football club team sheet and match photos place him in Dunmore from 2 to 4. Rose-garden staff watched Wei Tan sketching there all afternoon, out of sight of the glasshouse." }
  ],
  challenges: [
    { type: "choice", skill: "Timeline Reconstruction", prompt: "Combining the photo, the misting log and the footprints — when was the orchid taken?", options: ["Between 2:30 and 3:00", "Between 3:00 and 3:10", "Between 3:10 and 3:30", "Before 2:30"], answer: 0, insight: "The orchid was there at 2:30, and the thief's prints were washed by the 3:00 misting — so the theft happened between 2:30 and 3:00." },
    { type: "match", skill: "Evidence Matching", prompt: "Match each exhibit to what it establishes.", left: ["Moss's 2:41 code entry", "Penn's 2:52 code entry", "The 2:59 café receipt", "Sally's staff record"], right: ["Moss was in her office from 2:46", "Sally herself was leading a school tour", "Lark was two minutes from the door just after 2:52", "Lark is Sally's husband"], answer: [0, 1, 2, 3], insight: "Sally's code was used while she was surrounded by children — by someone who could learn it at home, and who appeared at the café seven minutes later." },
    { type: "multi", skill: "Logical Elimination", prompt: "Which suspects are eliminated by combining the evidence?", options: ["Dr. Ruth Moss", "Sally Penn", "Dr. Hugo Lark", "Wei Tan", "Kai Rowe"], answer: [0, 1, 3, 4], insight: "Moss left before 2:46; Sally was with the tour; Tan was in the rose garden; Kai was in Dunmore. Lark alone could have entered at 2:52 with his wife's code." }
  ],
  motives: ["To claim the orchid for a rival garden after losing the bid", "To own the orchid after an offer was refused", "To take revenge for a forced retirement", "To get back at the person who fired them"],
  methods: ["Entered at 2:52 using a spouse's door code, took the orchid and walked to the café", "Lifted a glass panel from the roof", "Hid inside during the thermostat check and left behind the keeper at 3:30"],
  solution: {
    culprit: "s3", motive: 0, method: 0,
    summary: "Hugo Lark never forgave Kelmscott for winning the orchid. His wife, Sally Penn, had once mentioned her door code at home. On Sunday, while Sally led a school tour, Hugo entered the Tropical House at 2:52 with her code, lifted the orchid into a bag and walked two minutes to the café, where he bought tea at 2:59.\n\nHis muddy footprints were half-washed by the 3:00 misting — proof the theft came before three, when only two codes had been used.",
    innocent: { s1: "Moss's code was used at 2:41, but she was in her office across the garden from 2:46.", s2: "Sally's code was used, but twenty-six people watched her lead the tour. She had no idea her husband had used it.", s4: "Wei Tan was in the rose garden in full view of staff.", s5: "Kai was playing football in Dunmore." },
    keyClues: ["c3", "c4", "c6", "c7", "c8"],
    pitfalls: ["A door code identifies a code, not a person.", "Surnames hide relationships — check the records, not just the names."]
  }
},
{
  id: 23,
  title: "The Ransomed Manuscript",
  tier: "Advanced",
  category: "Blackmail",
  scene: "📖",
  sceneImage: "scenes/23.jpg",
  location: "Bramble Cottage, Wickham-on-Lea",
  time: "Thursday, 2:00–4:00 PM",
  incident: "A famous novelist's only manuscript was stolen and held for ransom.",
  story: "Beatrice Vane writes by hand, in fountain pen, and keeps no copies. Her final novel, The Salt Road, was finished on the kitchen table of Bramble Cottage.\n\nOn Thursday afternoon, while she judged the jam competition at the village fête, someone let themselves in with the key under the flowerpot and took the manuscript.\n\nOn Friday a typed note arrived: £100,000, or the pages burn. To prove they had it, the writer quoted the novel's final line — 'And the sea kept every promise it never made.'\n\nBeatrice went pale. That was the final line. Until Tuesday.",
  suspects: [
    { id: "s1", portrait: "portraits/23-s1.jpg", name: "Martin Vane", avatar: "🧔", background: "Beatrice's ex-husband, a failed novelist.", motive: "He claims he helped write her early books and deserves royalties.", alibi: "I haven't spoken to Bea in over a year. I was at home on Thursday.", personality: "Charming, self-pitying, quietly resentful.", questions: [["When did you last speak to Beatrice?", "I haven't spoken to Bea in over a year."], ["Where were you on Thursday afternoon?", "At home. Writing, or trying to."], ["You believe you're owed royalties.", "I gave her ideas for her first three books. A little gratitude wouldn't kill her."]] },
    { id: "s2", portrait: "portraits/23-s2.jpg", name: "Clara Holt", avatar: "👩‍💼", background: "Beatrice's literary agent.", motive: "Beatrice plans to leave the agency after this book.", alibi: "I was in London all Thursday afternoon in meetings.", personality: "Brisk, glamorous, always negotiating.", questions: [["Have you read the end of the new novel?", "Last month, from a photocopy. That final line about the sea made me cry."], ["Where were you on Thursday?", "In London, in meetings from one till five. My client and two editors will tell you."], ["Beatrice plans to leave your agency.", "I've heard. I'd rather win her back with a contract than a ransom note."]] },
    { id: "s3", portrait: "portraits/23-s3.jpg", name: "Neil Burton", avatar: "👨‍💼", background: "Her editor at the publishing house.", motive: "The publisher has staked its year on this novel — a ransom story would sell copies.", alibi: "I drove down for the fête and stayed all afternoon.", personality: "Anxious, bookish, devoted to Beatrice.", questions: [["Do you know the ending?", "Both of them. She rewrote the last chapter on Tuesday and emailed me the new pages on Wednesday."], ["Where was your car on Thursday?", "In the fête car park from noon till five. The attendant waved me in."], ["Would a ransom story sell books?", "Probably. I'd still rather have the manuscript."]] },
    { id: "s4", portrait: "portraits/23-s4.jpg", name: "Polly Reed", avatar: "👩‍🦳", background: "The typist who types up Beatrice's handwritten drafts.", motive: "She has typed every book for a pittance.", alibi: "I was at home typing chapters all afternoon.", personality: "Sharp, loyal, underpaid and proud of it.", questions: [["What do you type Beatrice's books on?", "My old manual, the same since 1958. The 'r' has been worn for decades."], ["Did you know about the new ending?", "I typed it up on Wednesday. Prettier than the old one."], ["Where were you on Thursday?", "At home, typing chapters. My neighbour complains about the clatter."]] },
    { id: "s5", portrait: "portraits/23-s5.jpg", name: "Sam Vane", avatar: "🧑", background: "Beatrice's nephew, who knows where the key is hidden.", motive: "He's always asking his aunt for money.", alibi: "I was running the tombola at the fête from one until five.", personality: "Cheerful, feckless, loved by everyone.", questions: [["Where were you on Thursday afternoon?", "Running the tombola at the fête from one until five, in front of half the village."], ["You know where the key is hidden.", "Everyone knows — it's been under that flowerpot since I was six. Aunt Bea even laughs about it at dinner."], ["Did you see anything unusual?", "A grey estate car crawling down the lane toward the cottage at about half past two."]] }
  ],
  clues: [
    { id: "c1", icon: "✏️", title: "The Rewritten Ending", text: "On Tuesday Beatrice rewrote the last chapter. The new final line is completely different. The old line exists only in earlier drafts.", links: ["c3"] },
    { id: "c2", icon: "📮", title: "The Postmark", text: "The ransom envelope is postmarked Thursday, 12:45 PM — over an hour before the cottage was burgled." },
    { id: "c3", icon: "👀", title: "Who Read What", text: "The old ending was read by: Clara (photocopy, last month), Polly (typed it), Neil (proofs). The NEW ending was seen only by Polly (typed Wednesday) and Neil (emailed Wednesday). Beatrice told Polly and Neil about the change; she told nobody else.", links: ["c1", "c4"] },
    { id: "c4", icon: "🍝", title: "The Restaurant Booking", text: "Last month, a table for two at Luigi's under 'Vane'. The waiter remembers Beatrice reading pages aloud to 'her ex-husband — they seemed to be making up'.", links: ["c3"] },
    { id: "c5", icon: "🚆", title: "Clara's Afternoon", text: "Clara's client and two editors confirm she was in a London office from 1 to 5 PM on Thursday." },
    { id: "c6", photo: "evidence/23.jpg", icon: "🚗", title: "The Grey Estate Car", text: "A neighbour saw a grey estate car parked in the lane at 2:30. Martin drives a grey estate. So does Neil — but the fête car-park attendant says Neil's car never moved from 12 until 5.", links: ["c7"] },
    { id: "c7", icon: "🎪", title: "The Fête", text: "Sam ran the tombola all afternoon in front of half the village. Neil was seen at the tea tent and the jam judging throughout.", links: ["c6"] },
    { id: "c8", icon: "⌨️", title: "Polly's Typewriter", text: "The note was typed on a modern electric typewriter. Polly types on a 1950s manual whose worn 'r' is visible on every page she produces — the note's 'r' is perfect." }
  ],
  challenges: [
    { type: "choice", skill: "Timeline Reconstruction", prompt: "What does the 12:45 PM postmark tell you?", options: ["The thief posted the note after the theft", "The note was written and posted before the theft — it was planned", "The note was posted by an accomplice in London", "The postmark is wrong"], answer: 1, insight: "The note was in the post before the cottage was entered. The writer was quoting the ending from memory — not from the stolen pages." },
    { type: "multi", skill: "Logical Elimination", prompt: "The blackmailer quoted the OLD line as proof — so they knew the old ending but didn't know it had changed. Who fits?", options: ["Martin Vane", "Clara Holt", "Neil Burton", "Polly Reed", "Sam Vane"], answer: [0, 1], insight: "Polly and Neil knew the ending had changed. Sam never read it. Clara read the old photocopy — and so did Martin, at Luigi's, despite saying he hadn't spoken to Beatrice in a year." },
    { type: "match", skill: "Evidence Matching", prompt: "Match each exhibit to the person it clears or implicates.", left: ["London office, 1–5 PM", "Car never left the fête car park", "Worn 'r' missing from the note", "Dinner at Luigi's last month"], right: ["Clara Holt", "Neil Burton", "Polly Reed", "Martin Vane"], answer: [0, 1, 2, 3], insight: "Clara, Neil and Polly are each cleared. The restaurant shows Martin lied — and knew the old ending." }
  ],
  motives: ["To force Beatrice to pay the 'royalties' they believed were owed", "To create publicity that would sell the book", "To punish Beatrice for leaving the agency", "To get money for debts"],
  methods: ["Posted a pre-written ransom note, then let themselves into the cottage with the hidden key during the fête", "Copied the manuscript during typing and invented the theft", "Took the pages while delivering the proofs"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Martin Vane believed his ex-wife's success was built on his ideas. Last month, at a dinner where they were 'making up', Beatrice read him her ending — and mentioned the key under the flowerpot hadn't moved in years.\n\nMartin typed his ransom note in advance, quoting the line he'd heard, and posted it at 12:45 on Thursday. At 2:30 he parked his grey estate in the lane, let himself in and took the manuscript. He never knew the ending had been rewritten on Tuesday. His proof of possession proved, instead, that he hadn't read what he stole.",
    innocent: { s2: "Clara knew the old ending but was in a London office all afternoon.", s3: "Neil knew the ending had changed, and his car never left the fête.", s4: "Polly knew about the change, and her worn typewriter doesn't match the note.", s5: "Sam never read the book and ran the tombola all afternoon." },
    keyClues: ["c2", "c3", "c4", "c6"],
    pitfalls: ["A note that quotes the book seems to prove possession — but here it proved the opposite.", "Martin's 'haven't spoken in a year' is a lie that only matters once you know who heard the old ending."]
  }
},
{
  id: 24,
  title: "Hands in the Dark",
  tier: "Advanced",
  category: "Jewel Theft",
  scene: "🕯️",
  sceneImage: "scenes/24.jpg",
  location: "Whitcombe Hall, the Blue Parlour",
  time: "Saturday, 9:00–9:12 PM",
  incident: "A diamond necklace was taken from a guest's neck during a candle-lit séance.",
  story: "Lady Whitcombe invited the famous medium Madame Zora to hold a séance. Six people sat in a circle, holding hands, and at 9 PM the candles were snuffed out.\n\nFor twelve minutes there were knocks, cold breezes and a voice that claimed to be Lady Whitcombe's grandmother. When the lights came up, Lady Whitcombe's diamond necklace was gone from her throat — the clasp neatly undone.\n\nIt was found minutes later in Madame Zora's 'spirit cabinet' behind her chair. Case closed? Every sitter swears they held both neighbours' hands throughout. Somebody's hands were busier than they claim.",
  suspects: [
    { id: "s1", portrait: "portraits/24-s1.jpg", name: "Professor Alastair Grey", avatar: "🧐", background: "Sceptic and psychical researcher, invited to observe.", motive: "He has spent years trying to expose Madame Zora as a fraud.", alibi: "I held Lady Whitcombe's hand and Madame Zora's hand throughout.", personality: "Precise, sardonic and utterly convinced of his own reason.", questions: [["Whose hands did you hold?", "Lady Whitcombe's on my left and Madame Zora's on my right, throughout."], ["Why did you come to the séance?", "To observe. Someone must keep the frauds honest."], ["Which hand wears your signet ring?", "My right. I've worn it for thirty years."]] },
    { id: "s2", portrait: "portraits/24-s2.jpg", name: "Madame Zora", avatar: "🔮", background: "Celebrated medium.", motive: "She was once accused of stealing during a séance.", alibi: "The spirits moved; my hands did not.", personality: "Theatrical, mysterious, wounded by accusations.", questions: [["Whose hands did you hold?", "The Professor's in my left, the Colonel's in my right. I never let go."], ["Why was the necklace in your cabinet?", "I have no idea how it got there. Someone wants me disgraced."], ["What did you feel in your left hand?", "The Professor's hand, with his heavy signet ring, the whole time."]] },
    { id: "s3", portrait: "portraits/24-s3.jpg", name: "Colonel Hugh Pratt", avatar: "🎖️", background: "Old friend of the family.", motive: "He has heavy gambling debts.", alibi: "I held Madame Zora's hand and Miss Lane's hand.", personality: "Bluff, loud, superstitious.", questions: [["Whose hands did you hold?", "Madame's right hand and Miss Lane's. I could hear Madame's bangles clinking."], ["You have gambling debts.", "My bookmaker knows me. My hostess's jewellery does not."], ["Did you notice anything in the dark?", "A breath of air past my face, as if someone leaned across the table. I put it down to the spirits."]] },
    { id: "s4", portrait: "portraits/24-s4.jpg", name: "Miss Eleanor Lane", avatar: "👩", background: "Lady Whitcombe's companion.", motive: "She's been left nothing in the will.", alibi: "I held the Colonel's hand and Mr. Dunn's.", personality: "Quiet, nervous, watchful.", questions: [["Whose hands did you hold?", "The Colonel's — I could feel his wedding ring — and Mr. Dunn's, with his cufflink."], ["You've been left nothing in the will.", "I've been paid fairly for twenty years. That's enough."], ["Where was the Professor sitting?", "Right beside the spirit cabinet's curtain, between Lady Whitcombe and Madame."]] },
    { id: "s5", portrait: "portraits/24-s5.jpg", name: "Edward Dunn", avatar: "🧑‍💼", background: "Lady Whitcombe's nephew.", motive: "He inherits the necklace eventually.", alibi: "I held Miss Lane's hand and my aunt's.", personality: "Smooth, bored and a little too relaxed.", questions: [["Whose hands did you hold?", "Miss Lane's lace glove and my aunt's hand — I could feel her rings."], ["You'll inherit the necklace one day.", "One day. I've no reason to hurry it into a cabinet."], ["What do you think of the Professor?", "He boasted at dinner that tonight would 'end Zora's career'."]] }
  ],
  clues: [
    { id: "c1", icon: "⭕", title: "The Seating Circle", text: "Clockwise: Lady Whitcombe, Professor Grey, Madame Zora, Colonel Pratt, Miss Lane, Mr. Dunn — and back to Lady Whitcombe. Lady Whitcombe sat on the Professor's LEFT; Madame Zora on his RIGHT.", links: ["c2", "c3"] },
    { id: "c2", icon: "💍", title: "Lady Whitcombe's Statement", text: "'I held the Professor's hand the whole time — a man's hand with a heavy signet ring.'", links: ["c4"] },
    { id: "c3", icon: "🖐️", title: "Madame Zora's Statement", text: "'My left hand held the Professor's. I felt his signet ring the entire time.'", links: ["c4"] },
    { id: "c4", photo: "evidence/24.jpg", icon: "📷", title: "Photograph Before the Séance", text: "A photo taken at 8:55 shows Professor Grey wears a single signet ring — on his RIGHT hand.", links: ["c2", "c3"] },
    { id: "c5", icon: "📿", title: "The Colonel's Statement", text: "'I held Madame's right hand — I could feel her bangles clinking all through it.' Madame Zora wears bangles on her right wrist only." },
    { id: "c6", icon: "🤝", title: "Miss Lane and Mr. Dunn", text: "Miss Lane felt 'the Colonel's wedding ring' and 'Edward's cufflink'. Mr. Dunn felt 'Miss Lane's lace glove' and 'Aunt's rings'. Each description matches the right person and the right hand." },
    { id: "c7", icon: "🗄️", title: "The Spirit Cabinet", text: "The necklace was found in the curtained cabinet behind Madame Zora's chair. The curtain is within arm's reach of both Zora's seat and Professor Grey's." },
    { id: "c8", icon: "📓", title: "The Professor's Notebook", text: "An entry dated last week: 'Saturday — the final proof. Zora will be caught with the jewels in her cabinet, and the world will see her for what she is.'" },
    { id: "c9", icon: "📰", title: "Zora's Old Scandal", text: "Ten years ago Madame Zora was accused of taking a ring during a séance. She was acquitted when the ring turned up in its owner's handbag." }
  ],
  challenges: [
    { type: "choice", skill: "Pattern Recognition", prompt: "Lady Whitcombe and Madame Zora both describe the Professor's signet ring. What follows?", options: ["Both held his right hand — so his left hand was free", "The Professor wore two rings", "One of them is lying", "Madame Zora's hand was free"], answer: 0, insight: "He wears one ring, on his right hand. Lady Whitcombe sat on his left, yet felt the ring. He'd slid his right hand across so both women held it — leaving his left hand free in the dark." },
    { type: "match", skill: "Evidence Matching", prompt: "Match each sitter's description to the hand it proves they held.", left: ["The Colonel: bangles", "Miss Lane: wedding ring", "Mr. Dunn: lace glove", "Lady Whitcombe: signet ring"], right: ["Madame Zora's right hand", "The Colonel's hand", "Miss Lane's hand", "The Professor's right hand"], answer: [0, 1, 2, 3], insight: "Everyone's description fits a genuine, separate hand — except Lady Whitcombe's, who was holding the hand that was supposed to be on the other side." },
    { type: "choice", skill: "Motive Analysis", prompt: "Why was the necklace found in the medium's cabinet?", options: ["Madame Zora hid it there to collect later", "It was planted there to frame Madame Zora", "It fell there by accident", "The Colonel threw it there"], answer: 1, insight: "The Professor's notebook reveals his aim: catch Zora 'with the jewels in her cabinet'. He didn't want the necklace — he wanted her ruined." }
  ],
  motives: ["To frame the medium and expose Madame Zora as a thief and a fraud", "To pay off gambling debts", "To bring forward an inheritance", "To steal jewels, as had happened at a séance before"],
  methods: ["Joined both neighbours' hands to one right hand, freed the left, unclasped the necklace and slipped it into the medium's cabinet", "Slipped away from the circle while the 'spirits' knocked", "Pulled the necklace off while pretending to faint"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Professor Grey had hunted Madame Zora for years. On Saturday he used one of the oldest séance tricks of all — against her. As the candles went out, he gave his right hand to Madame Zora and then quietly passed that same hand across to Lady Whitcombe, who took it trustingly.\n\nWith his left hand free, he unclasped the necklace and slipped it into Zora's cabinet, meaning her to be caught red-handed. Both women felt the same signet ring — on a hand that could only be on one side of him.",
    innocent: { s2: "The Colonel held her bangled right hand, and the Professor's own trick held her left. The cabinet was a frame.", s3: "Miss Lane and Madame Zora both held his hands, by description.", s4: "Her hands were held by the Colonel and Mr. Dunn, both correctly described.", s5: "Miss Lane and his aunt both held his hands." },
    keyClues: ["c1", "c2", "c3", "c4", "c8"],
    pitfalls: ["The necklace in the cabinet and Zora's old scandal are designed to convict the obvious suspect.", "A sceptic can be a schemer too — motive includes ruining someone, not only profit."]
  }
},
{
  id: 25,
  title: "The Poison Pen of Little Hadley",
  tier: "Advanced",
  category: "Anonymous Letters",
  scene: "🖋️",
  sceneImage: "scenes/25.jpg",
  location: "Little Hadley village",
  time: "March to May",
  incident: "Cruel anonymous letters have turned a village against its new vicar's friends.",
  story: "Since March, the village of Little Hadley has been receiving letters. They are written in disguised capitals, in violet ink, and every one is cruel. Each targets someone who has welcomed the new vicar, the Reverend Okafor — and each repeats some private gossip that only a handful of people could know.\n\nThree letters in particular have done real harm. One repeated a remark made at the Women's Institute meeting on 3 March. One quoted gossip from choir practice on 10 April. One revealed a matter discussed at the parish council on 2 May.\n\nWhoever writes them was in the room every time.",
  suspects: [
    { id: "s1", portrait: "portraits/25-s1.jpg", name: "Prudence Hale", avatar: "👵", background: "The old vicar's sister, still living in the village.", motive: "She thinks the new vicar has 'ruined' her late brother's church.", alibi: "I'd never stoop to anonymous letters. I say what I think to people's faces.", personality: "Sharp-tongued, nosy, the village's loudest gossip.", questions: [["Did you write the letters?", "I'd never stoop to anonymous letters. I say what I think to people's faces."], ["What pen do you use?", "A black biro. Fountain pens are an affectation."], ["What do you think of the new vicar?", "He's ruining my late brother's church, and I've told him so — to his face."]] },
    { id: "s2", portrait: "portraits/25-s2.jpg", name: "Arthur Toller", avatar: "👨‍🦳", background: "Church warden for thirty years.", motive: "The new vicar removed him as choirmaster.", alibi: "I'm far too busy with the church accounts for that sort of nonsense.", personality: "Pious, precise, quietly rigid.", questions: [["Did you write the letters?", "I'm far too busy with the church accounts for that sort of nonsense."], ["Were you at the WI meeting on 3 March?", "I'm not a member of the WI."], ["How did you feel when you lost the choir?", "The vicar has his reasons. Twenty-five years is a long time."]] },
    { id: "s3", portrait: "portraits/25-s3.jpg", name: "Mrs. June Pike", avatar: "👩‍🦰", background: "Postmistress who sees every letter in the village.", motive: "The vicar's wife opened a rival café selling stamps.", alibi: "I handle letters for a living. That doesn't mean I write nasty ones.", personality: "Busy, cheerful, knows everyone's business.", questions: [["Which meetings did you attend this spring?", "The WI in March and choir in April. I missed the council in May — the post office was busy."], ["The letters are on paper from your shop.", "Forty pads sold this year. Half the village writes on it."], ["Did anything odd happen at the WI meeting?", "Mr Toller came in at eight to collect the hall keys and stayed until the end, listening."]] },
    { id: "s4", portrait: "portraits/25-s4.jpg", name: "Dr. Nora Bell", avatar: "👩‍⚕️", background: "The village doctor's wife and a parish councillor.", motive: "She lost the council chair to a friend of the vicar.", alibi: "I have better things to do with my evenings.", personality: "Cool, competent, ambitious.", questions: [["Which meetings did you attend?", "The WI and the parish council. I don't sing."], ["You lost the council chair to a friend of the vicar.", "I lost a vote. I'll win the next one."], ["What do you write with?", "A black ballpoint. I sign council papers by the hundred."]] },
    { id: "s5", portrait: "portraits/25-s5.jpg", name: "Colonel Fitch", avatar: "🎖️", background: "Retired colonel and keen letter-writer to the newspapers.", motive: "He openly despises 'modern' clergy.", alibi: "When I have a complaint, I sign my name — in The Times.", personality: "Blustering, opinionated, oddly honest.", questions: [["Did you write the letters?", "When I have a complaint I sign my name, sir — in The Times."], ["Which meetings did you attend?", "Only the parish council. Women's Institute? Choir? Good heavens, no."], ["Who keeps the church register?", "Toller, the warden. Violet ink and those fussy Roman numerals for the months."]] }
  ],
  clues: [
    { id: "c1", icon: "📋", title: "Attendance Records", text: "WI meeting, 3 March: Prudence, Mrs. Pike, Dr. Bell. Choir practice, 10 April: Prudence, Toller, Mrs. Pike. Parish council, 2 May: Prudence, Toller, Dr. Bell, Colonel Fitch.", links: ["c2"] },
    { id: "c2", icon: "🔎", title: "A Closer Look at 3 March", text: "The WI minutes note: 'Mr. Toller called in at 8 PM to collect the hall keys and stayed for the end of the meeting.' His name was not on the WI members' list.", links: ["c1"] },
    { id: "c3", photo: "evidence/25.jpg", icon: "🟣", title: "Violet Ink", text: "Every letter is written in violet fountain-pen ink. The church register entries are written in violet ink — kept by the warden. Prudence uses black biro; Mrs. Pike, blue; Dr. Bell, black; the Colonel, blue-black.", links: ["c4"] },
    { id: "c4", icon: "📅", title: "Roman Numeral Dates", text: "Each letter is dated with the month in Roman numerals — '14.iii', '22.iv'. The church register uses the same style throughout, in the warden's hand.", links: ["c3"] },
    { id: "c5", icon: "📮", title: "The Postbox", text: "All letters were posted in the church-lane postbox. Everyone in the village passes it daily." },
    { id: "c6", icon: "🗣️", title: "Prudence's Outburst", text: "Prudence was heard telling the vicar at the fête: 'You'll get what's coming to you.' She later apologised in public." },
    { id: "c7", icon: "🎶", title: "The Choirmaster Post", text: "Parish minutes: in February the new vicar replaced Arthur Toller as choirmaster after twenty-five years. Every letter targets someone who later supported the decision." },
    { id: "c8", icon: "✉️", title: "Paper Supply", text: "The letters are on blue paper sold at the post office. Mrs. Pike's records show over forty pads sold this year to villagers including all five suspects." }
  ],
  challenges: [
    { type: "multi", skill: "Logical Elimination", prompt: "Using only the attendance records (exhibit on 3 March included), who was present at all three meetings?", options: ["Prudence Hale", "Arthur Toller", "Mrs. June Pike", "Dr. Nora Bell", "Colonel Fitch"], answer: [0, 1], insight: "Prudence attended all three. Toller wasn't a WI member — but he was in the room on 3 March collecting the keys. Mrs. Pike missed the council, Dr. Bell missed choir, the Colonel attended only the council." },
    { type: "choice", skill: "Evidence Matching", prompt: "Which pair of exhibits separates the two remaining suspects?", options: ["The postbox and the paper supply", "The violet ink and the Roman-numeral dates", "Prudence's outburst and the choirmaster post", "The attendance records and the paper supply"], answer: 1, insight: "Prudence writes in black biro. The violet ink and the Roman-numeral dating both match the warden's church register." },
    { type: "choice", skill: "Motive Analysis", prompt: "Prudence has an open grudge and made a threat. Why is she nonetheless the wrong answer?", options: ["Her motive is weaker", "Openly expressed anger is not evidence of secret letters — and the physical evidence points elsewhere", "She has an alibi for every evening", "She apologised"], answer: 1, insight: "Prudence says what she thinks to people's faces. The letters' ink, dating habit and targets all match the man quietly humiliated in February." }
  ],
  motives: ["Revenge for losing the post of choirmaster, by turning the village against the vicar's supporters", "To defend a late brother's legacy", "To ruin a business rival", "To win back the council chair"],
  methods: ["Wrote the letters in disguised capitals with the same violet ink and dating style used in the church register, after overhearing gossip at all three meetings", "Steamed open other people's post to gather gossip", "Dictated the letters to an accomplice"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Arthur Toller had led the choir for twenty-five years until the new vicar replaced him. He never complained aloud. Instead, he punished everyone who supported the decision.\n\nHe heard the WI gossip while collecting the hall keys, the choir gossip at practice and the council gossip at the council. He disguised his handwriting — but not his habits: the violet fountain-pen ink and the Roman-numeral months he has used in the church register for thirty years.",
    innocent: { s1: "Prudence attended all three meetings and made an open threat — but she writes in black biro and never dates in Roman numerals.", s3: "Mrs. Pike missed the parish council meeting.", s4: "Dr. Bell missed choir practice.", s5: "The Colonel attended only the council meeting, and signs his complaints openly." },
    keyClues: ["c1", "c2", "c3", "c4", "c7"],
    pitfalls: ["Membership lists aren't attendance — the warden was in the room on 3 March without being a member.", "The loudest grudge in the village is a red herring."]
  }
},

{
  id: 26,
  title: "The Masquerade Tiara",
  tier: "Advanced",
  category: "Hidden Identities",
  scene: "🎭",
  sceneImage: "scenes/26.jpg",
  location: "Ravensworth House, the Midwinter Masquerade",
  time: "Saturday, 11:30–11:50 PM",
  incident: "A diamond tiara vanished from the Duchess's dressing room during a masked ball.",
  story: "Two hundred guests in masks filled Ravensworth House for the Midwinter Masquerade. At 11:30 PM the Duchess of Ravensworth's maid checked the dressing room: the Lumière tiara sat in its open case. At 11:50 PM the case was empty.\n\nAt a masquerade, nobody is quite who they seem. A footman saw a Harlequin hurry up the back stairs at 11:38. The Duchess herself spent that half-hour dancing with a Raven.\n\nBut a costume is only a costume. Who was inside each one — and when — is the real puzzle.",
  suspects: [
    { id: "s1", portrait: "portraits/26-s1.jpg", name: "Tobias Ashby", avatar: "🐦‍⬛", background: "The Duchess's nephew, dressed as the Raven.", motive: "His uncle recently stopped his allowance; his debts are mounting.", alibi: "I was dancing with my aunt from half eleven until nearly midnight.", personality: "Charming, reckless, the life of every party.", questions: [["Where were you from half past eleven?", "Dancing with my aunt, from half past eleven until nearly midnight."], ["Why were you in the cloakroom with Miss Cole?", "Fixing a strap on her costume. It was coming apart."], ["Your uncle stopped your allowance.", "Temporarily. Uncles relent."]] },
    { id: "s2", portrait: "portraits/26-s2.jpg", name: "Delphine Cole", avatar: "🃏", background: "A young singer, dressed as the Harlequin.", motive: "She is struggling to pay for her training.", alibi: "I was at the punch bowl and then dancing. Ask anyone.", personality: "Playful, impulsive and fond of a joke.", questions: [["What happened in the cloakroom at quarter past eleven?", "Tobias and I swapped costumes for a bet. He said it would be hilarious."], ["Who did the Duchess dance with?", "Me! I was the Raven. She never guessed — though I did tread on her toe."], ["What was the bet?", "Tobias said he'd tell me afterwards. He hasn't yet."]] },
    { id: "s3", portrait: "portraits/26-s3.jpg", name: "Mr. Silas Graves", avatar: "🦊", background: "Financier dressed as the Fox.", motive: "He once tried to buy the tiara.", alibi: "I was at the card table from twenty past eleven.", personality: "Cold, calculating, rarely loses at cards.", questions: [["Where were you from twenty past eleven?", "At the card table, unmasked, until ten past twelve. Ask the three men whose money I took."], ["You once tried to buy the tiara.", "Openly, with a cheque. I don't do business in the dark."], ["Did you notice anything?", "The Harlequin dashed past the card room toward the back stairs wearing men's black brogues. Odd shoes for a harlequin."]] },
    { id: "s4", portrait: "portraits/26-s4.jpg", name: "Lady Iris Pell", look: "f", avatar: "🦢", background: "Society hostess dressed as the Swan.", motive: "A long rivalry with the Duchess.", alibi: "I was on the terrace with my husband.", personality: "Elegant, catty and very observant.", questions: [["Where were you during the theft?", "On the terrace with my husband. The photographer caught us twice, masks up."], ["You and the Duchess are rivals.", "We've hated each other for thirty years. It keeps us both young."], ["Did you see anything from the terrace?", "The Raven dancing inside looked rather small for Tobias Ashby."]] },
    { id: "s5", portrait: "portraits/26-s5.jpg", name: "Count Orsini", avatar: "🩺", background: "Foreign guest in a Plague Doctor's mask.", motive: "Rumours say he is a notorious jewel thief.", alibi: "I was in the library, admiring the first editions.", personality: "Suave, amused and deliberately mysterious.", questions: [["Where were you during the theft?", "In the library with the first editions and an excellent brandy. The butler brought two."], ["There are rumours you're a jewel thief.", "A gossip column printed that once and apologised the following week. I keep the apology framed."], ["Did you see anything?", "The library overlooks the back stairs. I heard hurried footsteps going up at about twenty to midnight."]] }
  ],
  clues: [
    { id: "c1", icon: "🧥", title: "Cloakroom Attendant", text: "At 11:15 the Raven and the Harlequin went into the cloakroom together, laughing. They came out at 11:20 — 'I assumed they were fixing a strap.'", links: ["c6"] },
    { id: "c2", icon: "💃", title: "The Duchess's Dance", text: "The Duchess: 'My Raven danced beautifully — though he trod on my toe with a heel, and seemed shorter than I remember Tobias being.'", links: ["c1"] },
    { id: "c3", icon: "👞", title: "The Footman on the Stairs", text: "At 11:38 the footman saw the Harlequin hurry up the back stairs toward the Duchess's rooms — 'in men's black brogues, which looked very odd with the costume.'", links: ["c1"] },
    { id: "c4", icon: "🃏", title: "Card Table", text: "The other three players confirm the Fox played every hand from 11:20 until 12:10, unmasked for the game: it was Silas Graves." },
    { id: "c5", icon: "📸", title: "Terrace Photograph", text: "A photographer snapped the Swan and her husband on the terrace at 11:35 and again at 11:48, masks raised — Lady Pell." },
    { id: "c6", icon: "💌", title: "Note in Delphine's Purse", text: "'D — swap costumes at quarter past eleven, for the bet. Don't tell a soul. Dance with Aunt as long as you can! — T.'", links: ["c1", "c2"] },
    { id: "c7", icon: "📚", title: "The Butler and the Count", text: "The butler served Count Orsini brandy in the library at 11:30 and 11:45 — and, more to the point, the 'jewel thief' rumour traces back to a gossip column that later printed an apology." },
    { id: "c8", photo: "evidence/26.jpg", icon: "💎", title: "Hidden in the Harlequin", text: "Later that night, the Harlequin costume was found in a guest bedroom used by Tobias. A diamond had scratched the lining of its inner pocket." }
  ],
  challenges: [
    { type: "order", skill: "Timeline Reconstruction", prompt: "Reconstruct the critical half-hour and a little before.", items: ["Raven and Harlequin enter the cloakroom", "They come out again", "The maid sees the tiara in its case", "The Harlequin is seen on the back stairs", "The terrace photographer's second picture", "The tiara is found missing"], insight: "The swap at 11:15–11:20 came before everything else. From then on, the 'Raven' and 'Harlequin' had new people inside them." },
    { type: "match", skill: "Evidence Matching", prompt: "Who was really inside each costume after 11:20?", left: ["The Raven dancing with the Duchess", "The Harlequin on the back stairs", "The Fox at the card table", "The Swan on the terrace"], right: ["Delphine Cole", "Tobias Ashby", "Silas Graves", "Lady Iris Pell"], answer: [0, 1, 2, 3], insight: "A heeled, shorter Raven was Delphine. A Harlequin in men's brogues was Tobias. The Fox and the Swan were unmasked and identified." },
    { type: "choice", skill: "Misleading Statement", prompt: "Tobias says he was 'dancing with my aunt from half eleven'. What is wrong with this alibi?", options: ["Nothing — the Duchess confirms it", "The Duchess confirms the Raven, not the person inside it", "The Duchess was not dancing", "Tobias was at the card table"], answer: 1, insight: "His alibi rests on a costume. The Duchess danced with a Raven who wore heels and stood shorter than Tobias — Delphine, carrying out the 'bet'." }
  ],
  motives: ["To pay off mounting debts after an allowance was stopped", "To pay for singing lessons", "To own a tiara they once tried to buy", "To humiliate a social rival"],
  methods: ["Swapped costumes with an unknowing friend, let the friend dance in their place, then climbed the back stairs as the Harlequin to take the tiara", "Climbed in through the dressing-room window from the terrace", "Bribed the maid to leave the case open"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Tobias Ashby needed money and knew exactly where his aunt's tiara would be. He told Delphine he had a bet: swap costumes at 11:15 and keep his aunt dancing as long as possible. Delphine, thinking it a lark, became the Raven.\n\nTobias, now the Harlequin, went up the back stairs at 11:38 in his own black brogues, took the tiara and hid it in the costume's pocket. His perfect alibi — dancing with the Duchess — was a girl in a bird mask.",
    innocent: { s2: "Delphine danced with the Duchess the whole time; she thought the swap was a harmless bet.", s3: "Graves played every hand unmasked at the card table.", s4: "Lady Pell was photographed on the terrace, mask raised, twice.", s5: "The butler served the Count in the library; the 'jewel thief' rumour was a retracted gossip item." },
    keyClues: ["c1", "c2", "c3", "c6"],
    pitfalls: ["At a masquerade, a witness identifies a costume — never assume they identified a person.", "Count Orsini's reputation is pure red herring."]
  }
},
{
  id: 27,
  title: "The Clean Room Leak",
  tier: "Advanced",
  category: "Industrial Espionage",
  scene: "🧬",
  sceneImage: "scenes/27.jpg",
  location: "Helix Biotech, Laboratory 3",
  time: "Wednesday, 8:00–11:00 PM",
  incident: "A secret vaccine formula was copied to a USB drive inside a sealed laboratory.",
  story: "Laboratory 3 at Helix Biotech is a clean room. Nobody enters without passing through an airlock that logs every badge, and the lab itself is split into two bays by an inner door that logs every crossing.\n\nOn Wednesday at 10:14 PM, the formula for Helix's new vaccine was copied from Workstation 3 onto a USB drive. The workstation was logged in as Dr. Grace Kim — who had left the building nine minutes earlier.\n\nThree days later, a rival company filed a patent with remarkably familiar chemistry. The logs saw everything. They just need reading carefully.",
  suspects: [
    { id: "s1", portrait: "portraits/27-s1.jpg", name: "Dr. Grace Kim", avatar: "👩‍🔬", background: "Lead scientist whose login was used.", motive: "A rival firm has openly tried to hire her.", alibi: "I left at 10:05. I must have forgotten to lock my screen.", personality: "Driven, scatter-brained about everything except science.", questions: [["When did you leave the lab?", "At five past ten. I must have left my screen unlocked — I always do."], ["Corvex tried to recruit you.", "In March. I said no in writing and sent the email straight to HR."], ["Who was still in the lab when you left?", "Lena at the spectrometer, and Owen was due in to restock the freezer."]] },
    { id: "s2", portrait: "portraits/27-s2.jpg", name: "Dr. Lena Novak", avatar: "🧑‍🔬", background: "Senior chemist on the project.", motive: "She is in a dispute over whose name goes first on the patent.", alibi: "I was running the mass spectrometer in Bay A all evening.", personality: "Methodical, prickly, territorial about credit.", questions: [["Where were you at 10:14?", "In Bay A, at the spectrometer, entering readings by hand."], ["Did you go into Bay B?", "Not once all evening. The inner door log will say the same."], ["Did you see anyone cross into Bay B?", "Owen went through at about twelve minutes past ten. I assumed he was fetching something."]] },
    { id: "s3", portrait: "portraits/27-s3.jpg", name: "Owen Ross", avatar: "🧑‍🔧", background: "Lab technician.", motive: "He was denied a promotion in the spring.", alibi: "I popped in at ten past ten to restock the freezer in Bay A. Ten minutes, then I left.", personality: "Friendly, reliable, everyone's favourite colleague.", questions: [["Why did you come into the lab at ten past ten?", "To restock the freezer in Bay A. Ten minutes, then I left."], ["Did you go into Bay B?", "Only for a moment, to look for supplies."], ["Where does your husband work?", "At another company. We don't talk shop at home."]] },
    { id: "s4", portrait: "portraits/27-s4.jpg", name: "Priya Ellis", avatar: "👩‍🎓", background: "Postdoctoral researcher.", motive: "Her contract will not be renewed.", alibi: "I left at about ten past nine.", personality: "Talented, anxious, already job-hunting.", questions: [["When did you leave?", "At about ten past nine. I'm job-hunting — I had an application to finish."], ["Your contract isn't being renewed.", "So I'd hardly sabotage the one reference I still need."], ["Did anyone mention Corvex?", "Owen's husband works there. Owen jokes they should merge the two labs."]] },
    { id: "s5", portrait: "portraits/27-s5.jpg", name: "Raj Patel", avatar: "👮", background: "Night security officer.", motive: "He can see and control every camera.", alibi: "I was at the security desk watching the monitors.", personality: "Easy-going, chatty, good at his job.", questions: [["Where were you all evening?", "At the security desk, watching the monitors. That desk is filmed and the footage goes off-site."], ["Can you see inside the lab?", "No cameras inside the clean room. Only the airlock doors."], ["Who went through the airlock late?", "Dr. Kim out at five past ten, Owen in at ten past and out at twenty past, Dr. Novak out at twenty to eleven."]] }
  ],
  clues: [
    { id: "c1", icon: "🚪", title: "Airlock Log", text: "Ellis IN 8:00 / OUT 9:10. Kim IN 9:00 / OUT 10:05. Novak IN 9:30 / OUT 10:40. Ross IN 10:10 / OUT 10:20. Patel never entered.", links: ["c2"] },
    { id: "c2", photo: "evidence/27.jpg", icon: "💾", title: "USB Copy Record", text: "Workstation 3 recorded a USB drive inserted at 10:13:40 and the formula files copied at 10:14. Workstation 3 stands in Bay B.", links: ["c1", "c3"] },
    { id: "c3", icon: "🔁", title: "Inner Door Log", text: "Bay A ↔ Bay B crossings that evening: Kim B→A 10:03 (on her way out). Ross A→B 10:12. Ross B→A 10:16. Novak: no crossings — she stayed in Bay A from 9:30 until she left.", links: ["c2"] },
    { id: "c4", icon: "🧊", title: "Freezer Inventory", text: "The Bay A freezer — the one Ross said he restocked — shows no change in stock since Tuesday. The Bay B freezer, beside Workstation 3, has not been opened either." },
    { id: "c5", icon: "📈", title: "Spectrometer Log", text: "Novak entered manual readings at the Bay A spectrometer at 10:08, 10:13 and 10:17." },
    { id: "c6", icon: "💍", title: "A Wedding Photograph", text: "On Ross's desk: a photo from his wedding last summer. His husband, Dan Mercer, is a project manager at Corvex Pharma — the rival that filed the patent." },
    { id: "c7", icon: "📧", title: "The Recruitment Email", text: "Corvex tried to recruit Dr. Kim in March. She declined in writing and forwarded the email to HR the same day." },
    { id: "c8", icon: "📹", title: "Security Desk", text: "The security desk camera — recorded off-site — shows Patel at his monitors throughout. Lab interiors are not filmed." }
  ],
  challenges: [
    { type: "multi", skill: "Alibi Verification", prompt: "Who was inside the lab (past the airlock) at 10:14 PM?", options: ["Dr. Grace Kim", "Dr. Lena Novak", "Owen Ross", "Priya Ellis", "Raj Patel"], answer: [1, 2], insight: "Kim left at 10:05 and Ellis at 9:10; Patel never entered. Only Novak and Ross were inside." },
    { type: "choice", skill: "Logical Elimination", prompt: "Workstation 3 is in Bay B. Which exhibit decides between Novak and Ross?", options: ["The airlock log", "The inner door log", "The freezer inventory", "The recruitment email"], answer: 1, insight: "Novak never crossed into Bay B. Ross crossed into Bay B at 10:12 and back at 10:16 — bracketing the 10:14 copy exactly." },
    { type: "match", skill: "Evidence Matching", prompt: "Match each exhibit to what it reveals.", left: ["Untouched Bay A freezer", "Spectrometer readings at 10:13", "Corvex email forwarded to HR", "The wedding photograph"], right: ["Ross's 'restocking' story is false", "Novak was busy at her instrument", "Kim rejected the rival", "Ross has a link to the rival"], answer: [0, 1, 2, 3], insight: "The obvious suspect, Dr. Kim, rejected Corvex. The quiet technician is married to one of its managers." }
  ],
  motives: ["To pass the formula to the rival company where their spouse works", "To take a job offered by the rival", "To win a patent-credit dispute", "To get revenge for a contract not renewed"],
  methods: ["Entered on a restocking pretext, crossed into Bay B and copied the files from Dr. Kim's unlocked workstation", "Copied the files remotely from the security desk", "Copied the files in person before leaving and blamed the timestamp"],
  solution: {
    culprit: "s3", motive: 0, method: 0,
    summary: "Owen Ross's husband works for Corvex Pharma. Owen had watched Dr. Kim leave her workstation unlocked a dozen times. On Wednesday he waited until she left at 10:05, came in at 10:10 on the pretext of restocking the Bay A freezer, and crossed into Bay B at 10:12.\n\nAt 10:13:40 he plugged a USB drive into Workstation 3 and copied the formula, then crossed back at 10:16 and left at 10:20. He never touched either freezer.",
    innocent: { s1: "Kim had left the lab nine minutes before the copy; she turned down Corvex in writing.", s2: "Novak never crossed into Bay B and was entering readings at 10:13.", s4: "Ellis left at 9:10.", s5: "Patel never entered and was filmed at the security desk." },
    keyClues: ["c1", "c2", "c3", "c6"],
    pitfalls: ["A login identifies an account, not a person.", "Dr. Kim's recruitment email is a red herring — read what she did with it."]
  }
},
{
  id: 28,
  title: "The Inverted Swan",
  tier: "Advanced",
  category: "Rare Stamp Swap",
  scene: "📮",
  sceneImage: "scenes/28.jpg",
  location: "National Philatelic Exhibition, Viewing Room 2",
  time: "Thursday, 9:30 AM – 12:30 PM",
  incident: "The world's rarest stamp was swapped for a forgery during expert valuation.",
  story: "Only one Inverted Swan exists — a printing error from 1890, with the swan upside-down. Before it goes on display, three experts must each examine it alone in Viewing Room 2 for an hour. Between sessions it travels in a numbered tamper-proof envelope carried by a courier.\n\nThe third expert gasped. The stamp in front of her was a superb forgery.\n\nEach expert photographed the stamp at the start of their session. Each envelope seal was logged. And at 11:20, halfway through the second session, someone set off the fire alarm.",
  suspects: [
    { id: "s1", portrait: "portraits/28-s1.jpg", name: "Dr. Henrik Sand", avatar: "👨‍🦳", background: "First examiner, 10:00–11:00.", motive: "He has privately said the stamp 'belongs in a museum, not a vault'.", alibi: "I handed it back in perfect condition.", personality: "Pedantic, gentle, obsessive about detail.", questions: [["What condition was the stamp in when you finished?", "Perfect. The little tear at the swan's wing — a genuine flaw — was there when I sealed it."], ["You've said the stamp belongs in a museum.", "It does. But I'd lobby the minister, not rob the vault."], ["Who could reach the viewing room?", "Anyone on the staff corridor, if the door was left open. Mrs. Cross's office is right next to it."]] },
    { id: "s2", portrait: "portraits/28-s2.jpg", name: "Marcus Webb", avatar: "🧑‍💼", background: "Second examiner, 11:00–12:00.", motive: "He has debts from a failed stamp auction business.", alibi: "When the alarm went, I left the stamp on the table and evacuated as instructed.", personality: "Smooth, defensive, a little sweaty.", questions: [["What did you do when the alarm sounded?", "Left the stamp on the table and evacuated to the car park, as I was told. A newspaper photographer even took my picture."], ["You have serious debts.", "From a failed auction business. That's why I follow every rule to the letter."], ["Was the stamp genuine when your session started?", "Yes — I photographed the tear at the swan's wing at eleven, as always."]] },
    { id: "s3", portrait: "portraits/28-s3.jpg", name: "Dr. Alice Fenwick", avatar: "👩‍🔬", background: "Third examiner, who found the forgery.", motive: "Her valuation decides the insurance figure.", alibi: "I raised the alarm the moment I saw it.", personality: "Sharp, confident, takes no nonsense.", questions: [["How did you spot the forgery?", "The tear at the swan's wing — the genuine stamp's flaw — wasn't there."], ["Was the envelope intact?", "Seal 4471, unbroken. Whatever happened, happened before Webb sealed it."], ["Your valuation decides the insurance.", "Which is why I photograph everything before I touch it."]] },
    { id: "s4", portrait: "portraits/28-s4.jpg", name: "Leo Hart", avatar: "🧑‍✈️", background: "Courier who carries the envelopes between sessions.", motive: "He is paid very little to carry a fortune.", alibi: "The envelope never left my hands, and every seal was intact.", personality: "Earnest, nervous, by-the-book.", questions: [["Did the envelope ever leave your hands?", "Never. Every seal was logged, and the guard countersigned every handover."], ["You're paid little to carry a fortune.", "I'm paid little to carry an envelope. I don't know what's in it."], ["Where were you during the alarm?", "At the front entrance with my sealed bag, by the fire marshal."]] },
    { id: "s5", portrait: "portraits/28-s5.jpg", name: "Diana Cross", avatar: "👩‍💼", background: "Exhibition organiser.", motive: "The exhibition is badly over budget.", alibi: "During the alarm I was at the front entrance getting people out.", personality: "Energetic, persuasive, permanently on the phone.", questions: [["Where were you when the alarm went off?", "At the front entrance, getting people out."], ["The alarm was pulled outside your office.", "Anyone could have pulled it. That corridor is busy."], ["The exhibition is over budget.", "Exhibitions always are. That's what sponsors are for."]] }
  ],
  clues: [
    { id: "c1", photo: "evidence/28.jpg", icon: "📸", title: "Start-of-Session Photos", text: "Each expert photographs the stamp at the start. Sand's 10:00 photo and Webb's 11:00 photo both show a tiny tear at the tip of the swan's wing — a known flaw of the genuine stamp. Fenwick's 12:00 photo shows no tear.", links: ["c2"] },
    { id: "c2", icon: "🔖", title: "Envelope Seal Log", text: "11:00 — Webb opened seal #4470 (applied by Sand). 12:00 — Webb sealed the stamp under #4471. 12:05 — Fenwick opened #4471, intact.", links: ["c1"] },
    { id: "c3", icon: "🚨", title: "Fire Alarm Record", text: "The alarm was triggered at 11:20 from the manual call point in the corridor outside the organiser's office. There was no fire.", links: ["c5"] },
    { id: "c4", icon: "🚪", title: "Viewing Room Door", text: "Webb confirms he left the room unlocked when he evacuated at 11:20 and returned at 11:30 when the all-clear sounded." },
    { id: "c5", icon: "📹", title: "Corridor Camera", text: "During the alarm, the corridor camera shows one person entering Viewing Room 2: Diana Cross, at 11:22, leaving at 11:24.", links: ["c3", "c7"] },
    { id: "c6", icon: "🧾", title: "Courier's Logbook", text: "Leo signed for each envelope with seal numbers and times; the security guard countersigned every handover." },
    { id: "c7", icon: "🚶", title: "Evacuation Head-Count", text: "The fire marshal's list ticked Diana Cross 'present at front entrance' at 11:31 — after the camera saw her leave Viewing Room 2.", links: ["c5"] },
    { id: "c8", icon: "💸", title: "Webb's Debts", text: "Webb's debts are real. But at 11:20–11:30 he was photographed in the car park assembly point by a newspaper photographer covering the exhibition." }
  ],
  challenges: [
    { type: "choice", skill: "Timeline Reconstruction", prompt: "When must the swap have happened?", options: ["During Sand's session", "Between Sand and Webb, in the courier's envelope", "During Webb's session", "Between Webb and Fenwick, in the envelope"], answer: 2, insight: "The genuine tear is visible at the start of Webb's session but not at Fenwick's — and seal #4471 between them was intact. The swap happened during Webb's hour." },
    { type: "multi", skill: "Logical Elimination", prompt: "During Webb's session the room was left unlocked from 11:20 to 11:30. Who is cleared for that window?", options: ["Dr. Henrik Sand", "Marcus Webb", "Dr. Alice Fenwick", "Leo Hart", "Diana Cross"], answer: [0, 1, 2, 3], insight: "Only one person entered the room during the alarm, on camera. Webb was photographed in the car park; the others never appear in the corridor." },
    { type: "choice", skill: "Contradiction Detection", prompt: "Which two exhibits together destroy the organiser's alibi?", options: ["The seal log and the courier's logbook", "The corridor camera and the alarm's call-point location", "The start photos and Webb's debts", "The head-count and the seal log"], answer: 1, insight: "The alarm was pulled outside her office, and two minutes later the camera shows her slipping into the empty viewing room. She reached the front entrance only at 11:31." }
  ],
  motives: ["To sell the genuine stamp and rescue the over-budget exhibition", "To pay off debts from a failed business", "To inflate an insurance valuation", "To put the stamp where they thought it belonged"],
  methods: ["Pulled the fire alarm, slipped into the empty viewing room and swapped the stamp for a forgery", "Swapped the stamp inside the courier's envelope", "Swapped it at the start of their own session and raised the alarm themselves"],
  solution: {
    culprit: "s5", motive: 0, method: 0,
    summary: "Diana Cross's exhibition was sinking in debt, and she controlled the schedule. At 11:20 she pulled the fire alarm outside her own office, knowing the examiner would evacuate and leave the room. At 11:22 she slipped into Viewing Room 2, replaced the Inverted Swan with a forgery and was out by 11:24.\n\nShe joined the crowd at the front entrance seven minutes later and claimed she'd been there all along. Webb unknowingly sealed the forgery into envelope #4471.",
    innocent: { s1: "Sand's session ended with the genuine stamp, as Webb's start photo shows.", s2: "Webb had debts and the stamp in his session — but he was photographed at the assembly point during the only unwatched minutes.", s3: "Fenwick received a forgery under an intact seal.", s4: "Every seal was intact and every handover countersigned." },
    keyClues: ["c1", "c2", "c3", "c5"],
    pitfalls: ["The examiner whose session contained the swap isn't necessarily the swapper.", "An evacuation list records when someone arrived, not where they'd been."]
  }
},
{
  id: 29,
  title: "The August Codicil",
  tier: "Advanced",
  category: "Forged Signatures",
  scene: "🖋️",
  sceneImage: "scenes/29.jpg",
  location: "Hart House & Pemberton Law Chambers",
  time: "June to September",
  incident: "A codicil leaving a fortune to the family nurse surfaced after a death.",
  story: "When Jonathan Hart died in July, his will left everything to his nephew. Then, in September, a codicil appeared — dated 14 June, signed by Jonathan, and properly witnessed by his housekeeper and his gardener. It left half the estate to his nurse, Margaret Shaw.\n\nThe nephew cried forgery. The witnesses insist the signatures are theirs. The handwriting expert says Jonathan's signature is a skilful tracing.\n\nThe nurse says she knew nothing about it. The paper, the dates and the witnesses will decide.",
  suspects: [
    { id: "s1", portrait: "portraits/29-s1.jpg", name: "Margaret Shaw", age: "in their late fifties", avatar: "👩‍⚕️", background: "Jonathan's live-in nurse for three years.", motive: "The codicil leaves her half the estate.", alibi: "I had no idea it existed until the solicitor wrote to me.", personality: "Kind, practical, visibly shocked.", questions: [["Did you know about the codicil?", "Not until the solicitor wrote to me. I was stunned."], ["Where have you been since July?", "Working at a nursing post in another county since the first of August."], ["Do you have family nearby?", "My son works in town, at a solicitors' firm. We don't talk about work."]] },
    { id: "s2", portrait: "portraits/29-s2.jpg", name: "Daniel Shaw-Lowe", avatar: "🧑‍💼", background: "Clerk at Pemberton Law Chambers, which held Jonathan's will.", motive: "He handles the firm's will archive.", alibi: "I just filed what I was given. I barely knew Mr. Hart.", personality: "Polite, ambitious, overly helpful.", questions: [["How did the codicil come to the firm?", "I just filed what I was given."], ["Did you know Mr Hart?", "Barely. I handled his paperwork, like hundreds of others."], ["Have you visited Hart House?", "Only once or twice, on firm business."]] },
    { id: "s3", portrait: "portraits/29-s3.jpg", name: "Alfred Hart", avatar: "🧔", background: "Jonathan's nephew and heir under the will.", motive: "Furious about the codicil; it halves his inheritance.", alibi: "Why would I forge a document that robs me?", personality: "Hot-tempered, wounded, suspicious of everyone.", questions: [["Why are you sure it's forged?", "Because Uncle Jonathan never mentioned it, and he told me everything."], ["Could you have forged it?", "A document that halves my own inheritance? I'd have to be mad."], ["Who handled Uncle's papers at the solicitors?", "A polite young clerk. Always very interested in the nurse's welfare."]] },
    { id: "s4", portrait: "portraits/29-s4.jpg", name: "Mrs. Edna Pole", avatar: "👵", background: "Housekeeper and first witness.", motive: "She resented the nurse's influence over Jonathan.", alibi: "I signed it on the day, in Mr. Hart's study. I remember it well.", personality: "Proud, rigid, fiercely loyal to Jonathan.", questions: [["Did you witness the codicil?", "I signed a paper of Mr Hart's in his study on 14 June. I remember it well."], ["What was the paper about?", "A single typed page about the greenhouse lease, as I recall."], ["What did you think of the nurse?", "Too close to Mr Hart for my liking. But she'd never forge anything."]] },
    { id: "s5", portrait: "portraits/29-s5.jpg", name: "Fred Cobb", avatar: "🧑‍🌾", background: "Gardener and second witness.", motive: "He was promised a cottage that never materialised.", alibi: "I signed when I was asked to sign. That's my signature, true as I'm standing here.", personality: "Slow-spoken, honest, uncomfortable with paperwork.", questions: [["When did you sign the codicil?", "I signed when I was asked to sign. That's my signature, true as I'm standing here."], ["Where were you in June?", "In Ireland, visiting my sister, from the tenth until the twentieth."], ["Who asked you to sign?", "The young clerk from the solicitors, in August. He said it was a copy for the files that Mr Hart had wanted done properly."]] }
  ],
  clues: [
    { id: "c1", photo: "evidence/29.jpg", icon: "📄", title: "The Watermark", text: "The codicil's paper carries a watermark from a batch the paper mill says it first shipped on 3 August — seven weeks after the date on the codicil, and after Jonathan's death." },
    { id: "c2", icon: "✈️", title: "Fred's Passport", text: "Fred Cobb was in Ireland visiting his sister from 10 to 20 June. He could not have witnessed a signing on 14 June.", links: ["c3"] },
    { id: "c3", icon: "🗣️", title: "Fred's Fuller Account", text: "Pressed, Fred says: 'The young clerk from the solicitors brought me a paper in August. Said it was a copy for the files that Mr. Hart had wanted done properly. I signed where he pointed.'", links: ["c2", "c5"] },
    { id: "c4", icon: "📝", title: "Edna's Memory", text: "Edna recalls signing 'a paper of Mr. Hart's' in his study in June — but describes it as a single typed page about the greenhouse lease, which the firm's archive shows was signed on 14 June.", links: ["c6"] },
    { id: "c5", icon: "🗃️", title: "The Archive Sign-Out", text: "Pemberton's archive log shows Daniel Shaw-Lowe signing out the Hart greenhouse lease — bearing Jonathan's and Edna's genuine signatures — on 9 August.", links: ["c3", "c4"] },
    { id: "c6", icon: "🔍", title: "Handwriting Report", text: "Jonathan's signature and Edna's signature on the codicil are both tracings — each an exact overlay of the signatures on the greenhouse lease. Only Fred's is freehand.", links: ["c4", "c5"] },
    { id: "c7", icon: "👪", title: "Birth Record", text: "A birth record lists Daniel Shaw-Lowe's mother as Margaret Shaw. Daniel took his stepfather's surname as a teenager; he has never mentioned the connection at work." },
    { id: "c8", icon: "📮", title: "Margaret's Letters", text: "Margaret's letters to a friend in August talk only of finding a new nursing post. She was working in another county from 1 August." }
  ],
  challenges: [
    { type: "choice", skill: "Timeline Reconstruction", prompt: "When was the codicil really created?", options: ["On 14 June, as dated", "Before Jonathan's death in July", "In August or later, after Jonathan's death", "It cannot be dated"], answer: 2, insight: "The paper didn't exist until 3 August, Fred only signed in August, and the lease used as a tracing source was signed out on 9 August." },
    { type: "match", skill: "Evidence Matching", prompt: "Match each signature on the codicil to its true origin.", left: ["Jonathan's signature", "Edna's signature", "Fred's signature"], right: ["Traced from the greenhouse lease", "Also traced from the greenhouse lease", "Genuine — obtained in August under a false pretext"], answer: [0, 1, 2], insight: "Two signatures were traced from a document only the archive clerk had out. The third was a real signature obtained by deceiving the gardener." },
    { type: "choice", skill: "Motive Analysis", prompt: "The codicil benefits Margaret. Why is she not the forger?", options: ["She had no access to the lease or the archive, was away from August, and the forger was protecting her interests without her knowledge", "She was too fond of Jonathan", "The nephew forged it to frame her", "She couldn't write"], answer: 0, insight: "The beneficiary isn't always the author. Her son had the access, the opportunity and a hidden reason to benefit her." }
  ],
  motives: ["To secure half the estate for a parent", "To inherit the whole estate", "To ruin the nurse's reputation", "To be given the promised cottage"],
  methods: ["Traced two signatures from an archived lease onto new paper and tricked the gardener into adding a genuine witness signature", "Persuaded Jonathan to sign while unwell", "Typed a new will on Jonathan's own typewriter"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Daniel Shaw-Lowe was Margaret Shaw's son, though nobody at the firm knew. When Jonathan died leaving everything to his nephew, Daniel decided to correct what he saw as an injustice to his mother.\n\nOn 9 August he signed out the greenhouse lease — which bore Jonathan's and Edna's genuine signatures dated 14 June — and traced both onto a codicil typed on new paper. Then he visited the gardener with a 'copy for the files'. The paper's watermark, the gardener's passport and the archive log expose an August forgery dressed as a June document.",
    innocent: { s1: "Margaret was working in another county and had no archive access; her son acted without her knowledge.", s3: "Alfred would never forge a document that halves his own inheritance.", s4: "Edna genuinely signed a document on 14 June — the greenhouse lease, whose signature was traced.", s5: "Fred's signature is genuine; he was tricked in August." },
    keyClues: ["c1", "c2", "c5", "c6", "c7"],
    pitfalls: ["Both witnesses are telling the truth about signing — just not about signing this document.", "Ask who benefits, then ask who could actually do it — and who is connected to whom."]
  }
},
{
  id: 30,
  title: "The Bell at Rookwood Abbey",
  tier: "Advanced",
  category: "Murder Mystery",
  scene: "🔔",
  sceneImage: "scenes/30.jpg",
  location: "Rookwood Abbey, the Chapel",
  time: "Friday, 8:45–10:00 PM",
  incident: "Sir Edmund Rook was found dead in his chapel; the nightly bell seemed to prove he was alive at ten.",
  story: "Every night of his life, Sir Edmund Rook rang the chapel bell ten times at ten o'clock. On Friday the whole household heard it, as usual. At 10:30 the butler found him in the chapel pew, dead. His heart had stopped from a massive dose of his own heart medicine.\n\nThe household was relieved, in a dreadful way: at ten o'clock most of them were together at the bridge table. If Sir Edmund rang the bell at ten, then none of them could have been with him.\n\nBut the police surgeon does not care about bells. And somebody in that house had a reason older than anyone remembers.",
  suspects: [
    { id: "s1", portrait: "portraits/30-s1.jpg", name: "Lady Helena Rook", avatar: "👩‍🦳", background: "Sir Edmund's wife of thirty years.", motive: "Rumours of an affair, and a marriage gone cold.", alibi: "I was in my sitting room with my maid until 9:40, then at bridge.", personality: "Regal, chilly, impossible to read.", questions: [["Where were you before bridge?", "In my sitting room with my maid until twenty to ten."], ["Your marriage was cold.", "Cold, not murderous. Thirty years teaches patience."], ["Did you hear the bell?", "At ten, as always. Edmund never missed it."]] },
    { id: "s2", portrait: "portraits/30-s2.jpg", name: "Julian Rook", avatar: "🧑", background: "Sir Edmund's son and heir.", motive: "Gambling debts; he inherits the estate.", alibi: "I was at the Rook & Crown pub until half nine, then came back for bridge.", personality: "Charming, careless, desperate for money.", questions: [["When did you get back to the house?", "From the Rook & Crown at about twenty to ten, just in time for bridge."], ["You inherit the estate.", "And my debts inherit me. I wasn't even here when Father had his cocoa."], ["Who was at the table at ten?", "Mother, Dr. Ward and me. We all heard the bell ring."]] },
    { id: "s3", portrait: "portraits/30-s3.jpg", name: "Miss Vera Crane", avatar: "👩‍💼", background: "Sir Edmund's private secretary.", motive: "Sir Edmund was about to dismiss her.", alibi: "I was on the telephone in the study to my mother.", personality: "Prim, efficient, fiercely private.", questions: [["Where were you after nine?", "On the telephone in the study to my mother, from nine until ten to ten."], ["You passed through the hall before nine.", "At about eight fifty-two, with letters for the post. The cocoa tray was on the table."], ["Sir Edmund was about to dismiss you.", "So I was told. I was looking for a new post, not a poison."]] },
    { id: "s4", portrait: "portraits/30-s4.jpg", name: "Dr. Philip Ward", avatar: "👨‍⚕️", background: "The family physician who prescribed Sir Edmund's heart medicine.", motive: "None that anyone knows of.", alibi: "I was reading in the library until bridge began at 9:40.", personality: "Kindly, calm, trusted by everyone.", questions: [["Where were you before bridge?", "Reading in the library from nine until twenty to ten."], ["When did you arrive at the Abbey?", "At about five to nine. I waited in the hall a minute for the footman."], ["Did you know Sir Edmund long?", "Long enough. I was his doctor for many years."]] },
    { id: "s5", portrait: "portraits/30-s5.jpg", name: "Hobbs", avatar: "🤵", background: "The butler, who made Sir Edmund's evening cocoa.", motive: "He was left out of Sir Edmund's will.", alibi: "After the cocoa I was in the kitchen with Cook until half ten.", personality: "Stoic, correct, grieving quietly.", questions: [["Tell me about the cocoa.", "I made it at quarter to nine and left the tray on the hall table while I fetched the biscuits. Ten minutes, no more."], ["Where were you after nine?", "In the kitchen with Cook until half past ten."], ["Was anything odd about the library tonight?", "The maid said it was dark and empty when she went to light the fire at twenty past nine."]] }
  ],
  clues: [
    { id: "c1", icon: "🔔", title: "The Ten O'Clock Bell", text: "Everyone heard the bell ring ten times at 10:00 PM — Sir Edmund's lifelong ritual.", links: ["c5"] },
    { id: "c2", icon: "🩺", title: "Police Surgeon's Report", text: "Sir Edmund drank his cocoa at about 9:05. The dose acts within 20–40 minutes. Death occurred between 9:25 and 9:45 PM — before the bell rang.", links: ["c1"] },
    { id: "c3", icon: "☕", title: "The Cocoa Tray", text: "Hobbs made the cocoa at 8:45 and left the tray on the hall table from 8:50 to 9:00 while he fetched biscuits. The medicine was found in the cup, not the jug.", links: ["c4"] },
    { id: "c4", icon: "🚶", title: "Passing Through the Hall", text: "Between 8:50 and 9:00 the footman saw two people in the hall: Miss Crane, crossing with letters for the post at 8:52, and Dr. Ward, who arrived at 8:55 and waited alone by the hall table 'for a minute or two'.", links: ["c3"] },
    { id: "c5", photo: "evidence/30.jpg", icon: "🕯️", title: "The Bell Rope", text: "At the bell rope's cleat: a scorched length of thread, drips of wax and the stub of a household candle — the kind that burns for about half an hour. A weighted thread, burnt through, would let the rope swing.", links: ["c1", "c6"] },
    { id: "c6", icon: "📚", title: "The Dark Library", text: "The maid looked into the library at 9:20 to light the fire: the room was dark and empty. The lamp had not been lit all evening.", links: ["c5"] },
    { id: "c7", icon: "☎️", title: "Telephone Exchange", text: "The exchange records a call from the Abbey study to Miss Crane's mother from 9:00 to 9:50 PM. The study is at the far end of the house from the chapel." },
    { id: "c8", icon: "🍺", title: "Other Alibis", text: "The Rook & Crown landlord confirms Julian until 9:35. Lady Rook's maid was with her until 9:40. Cook confirms Hobbs in the kitchen from 9:00 to 10:30." },
    { id: "c9", icon: "📜", title: "An Old Letter", text: "In Dr. Ward's bag: a yellowed letter, 1998, from Henry Fenton to his son Philip: 'Edmund Rook has ruined us.' Dr. Ward's birth certificate reads Philip Ward-Fenton. Henry Fenton died bankrupt that year." }
  ],
  challenges: [
    { type: "choice", skill: "Contradiction Detection", prompt: "The surgeon says Sir Edmund died before 9:45. What does that mean for the bell?", options: ["The surgeon is wrong", "Someone else rang the bell, or arranged for it to ring", "Sir Edmund rang it before he died", "The household misheard the time"], answer: 1, insight: "A dead man cannot ring a bell at ten. The bell was a false time-stamp, set up to give the killer an alibi." },
    { type: "order", skill: "Timeline Reconstruction", prompt: "Reconstruct what really happened.", items: ["Hobbs leaves the cocoa tray on the hall table", "Dr. Ward waits alone beside the tray", "Sir Edmund drinks his cocoa", "The maid finds the library dark and empty", "Bridge begins", "The bell rings ten times", "Hobbs finds Sir Edmund"], insight: "Ward was alone with the tray, then 'in the library' when the library was empty — in time to set a half-hour candle in the chapel and arrive for bridge at 9:40." },
    { type: "multi", skill: "Logical Elimination", prompt: "Who had the opportunity both to poison the cup AND to set up the bell around 9:30?", options: ["Lady Helena Rook", "Julian Rook", "Miss Vera Crane", "Dr. Philip Ward", "Hobbs"], answer: [3], insight: "Only Crane and Ward passed the tray. Crane was on a logged telephone call far from the chapel from 9:00 to 9:50. Ward's library alibi is false." },
    { type: "choice", skill: "Motive Analysis", prompt: "Dr. Ward seemed to have no motive. What did the evidence reveal?", options: ["He wanted to inherit", "He was secretly the son of the business partner Sir Edmund ruined", "He was having an affair with Lady Rook", "He was owed medical fees"], answer: 1, insight: "Philip Ward-Fenton had carried his father's ruin for over twenty years. A hidden relationship is a hidden motive." }
  ],
  motives: ["Revenge for a father's ruin twenty years earlier", "To inherit the estate and clear gambling debts", "To prevent a dismissal", "To be free of a cold marriage"],
  methods: ["Doctored the cocoa on the hall table, then rigged a candle to burn through a thread and ring the bell at ten while sitting at bridge", "Poisoned the cocoa jug in the kitchen", "Rang the bell in person and slipped out of the bridge game"],
  solution: {
    culprit: "s4", motive: 0, method: 0,
    summary: "Philip Ward was born Philip Ward-Fenton. Twenty years ago Sir Edmund ruined his father, who died bankrupt. Philip became the family's trusted doctor and waited.\n\nOn Friday he arrived at 8:55, stood alone by the cocoa tray for a minute and added a massive dose of the heart medicine he himself prescribed. Then, instead of reading in the library, he went to the chapel, tied the bell rope with a weighted thread and set a half-hour candle beneath it. Sir Edmund died around 9:30. At 9:40 Ward sat down to bridge, and at ten the candle burnt through the thread — ringing a dead man's bell and giving the doctor an alibi.",
    innocent: { s1: "Lady Rook was with her maid until 9:40 and never went near the tray.", s2: "Julian was in the pub until 9:35 — after the cocoa was drunk.", s3: "Miss Crane passed the tray, but she was on a logged call at the far end of the house while the bell was rigged.", s5: "Hobbs made the cocoa, but the poison was in the cup, added while he was away; he was then in the kitchen with Cook." },
    keyClues: ["c2", "c4", "c5", "c6", "c9"],
    pitfalls: ["The bell is the killer's alibi — never let a clue that 'proves' a time go unchecked against the physical evidence.", "'No known motive' only means no motive is known yet."]
  }
},

/* ================================ EXPERT ================================ */
{
  id: 31,
  title: "The Sour Note",
  tier: "Expert",
  category: "Deceptive Alibi",
  scene: "⛪",
  sceneImage: "scenes/31.jpg",
  location: "Rees & Marsh Goldsmiths, Chapel Row",
  time: "Tuesday, 8:00–8:30 PM",
  incident: "A goldsmith's safe was emptied while the only other keyholder was on a recorded video call across town.",
  story: "Samuel Rees has made jewellery on Chapel Row for forty years, in a narrow workshop wedged against the old church of St. Bride's. On Tuesday evening, while Samuel was at the opera, someone switched off the workshop cameras at 8:05 and opened the safe at 8:14 with the correct code.\n\nOnly two people know that code: Samuel, and his partner Leon Marsh. Leon has the best alibi in the city — a recorded video call with a client in Singapore, from eight until half past.\n\nThe recording is genuine. Leon is in it the whole time. Listen carefully.",
  suspects: [
    { id: "s1", portrait: "portraits/31-s1.jpg", name: "Leon Marsh", avatar: "🧑‍🎨", background: "Samuel's business partner for twelve years.", motive: "He wants to buy Samuel out but can't raise the money.", alibi: "I was on a video call with a client in Singapore from eight until half past. It's recorded.", personality: "Calm, articulate, meticulous.", questions: [["Where were you between eight and half past?", "On a video call with a client in Singapore, from eight until half past. It's recorded."], ["Where did you take the call from?", "From a quiet room with a good connection. Clients like a tidy bookshelf behind you."], ["Do you know the safe code?", "Samuel and I are the only two. We've shared it for twelve years."]] },
    { id: "s2", portrait: "portraits/31-s2.jpg", name: "Nina Rees", avatar: "👩", background: "Samuel's daughter.", motive: "Serious debts, and an argument with her father last week.", alibi: "I was at home alone. I know how that sounds.", personality: "Defensive, tearful, quick to anger.", questions: [["Where were you on Tuesday evening?", "At home alone. I know how that sounds."], ["Do you know your father's safe code?", "He's never told me. He doesn't trust me with the car keys, let alone the safe."], ["You argued with your father last week.", "About money. We always argue about money. I'd never rob him."]] },
    { id: "s3", portrait: "portraits/31-s3.jpg", name: "Pete Lowry", avatar: "🧑‍🔧", background: "Security contractor who installed the cameras.", motive: "He knows exactly how the cameras can be switched off.", alibi: "I was at the pub quiz at the Anchor.", personality: "Cheerful, chatty, proud of his systems.", questions: [["Where were you on Tuesday evening?", "At the pub quiz at the Anchor. I wrote every answer sheet — badly."], ["Can the cameras be switched off remotely?", "Not on that system. Someone has to flick the switch in the workshop office by hand."], ["Who could hear St. Bride's bells?", "Anyone on Chapel Row. That cracked third bell sours every quarter-hour."]] },
    { id: "s4", portrait: "portraits/31-s4.jpg", name: "Ada Finn", avatar: "👩‍🎓", background: "Apprentice goldsmith.", motive: "Samuel refuses to give her a pay rise.", alibi: "I had my evening metalwork class.", personality: "Shy, talented, hard-working.", questions: [["Where were you on Tuesday evening?", "At my evening metalwork class from seven until nine."], ["Samuel won't give you a pay rise.", "He will one day. I'd rather earn it than steal it."], ["What do you know about the workshop office?", "Mr Marsh's journals are on the shelf in there — that row of red Goldsmiths' Journals."]] },
    { id: "s5", portrait: "portraits/31-s5.jpg", name: "Gregor Vass", avatar: "🧔", background: "Rival jeweller across the city.", motive: "Samuel's designs keep beating his.", alibi: "I was in my own shop with customers.", personality: "Brusque, competitive, sour.", questions: [["Where were you on Tuesday evening?", "In my own shop, serving customers. My till proves it."], ["Samuel's designs keep beating yours.", "Then I'll design better. Stealing his stock wouldn't improve my sketchbook."], ["Who would know the workshop well enough?", "Only his partner, and the cameras' installer. Nobody else gets past the counter."]] }
  ],
  clues: [
    { id: "c1", icon: "🎚️", title: "Camera Switch", text: "The cameras were turned off at 8:05 using the manual switch inside the workshop office — not remotely. Someone was physically inside." },
    { id: "c2", icon: "🔐", title: "The Safe Code", text: "Samuel confirms only he and Leon know the code. He was at the opera with his wife from 7:30 until 10:30." },
    { id: "c3", icon: "🎥", title: "The Call Recording", text: "At 8:15 on the recording, faint chimes sound behind Leon: four quarter-hour notes, the third distinctly flat and sour.", links: ["c4"] },
    { id: "c4", icon: "🔔", title: "The Bell-Ringer", text: "St. Bride's third bell is cracked, giving the chime its famous sour note. The church stands twenty metres from the workshop. Leon's flat in Harbour Quay is over a mile from any church bell.", links: ["c3", "c5"] },
    { id: "c5", icon: "🌐", title: "Video Platform Records", text: "The client's video platform logs the connection Leon joined from. It belongs to the internet line registered to Rees & Marsh, Chapel Row.", links: ["c4"] },
    { id: "c6", photo: "evidence/31.jpg", icon: "📚", title: "The Background", text: "Behind Leon on the call is a shelf of red-bound 'Goldsmiths' Journal' volumes. A photograph of the workshop office shows the same red row, in the same order.", links: ["c5"] },
    { id: "c7", icon: "🍻", title: "Pub Quiz", text: "Pete's team answer sheets for every round from 8:00 to 8:45 are in his handwriting; a team photo is stamped 8:10." },
    { id: "c8", icon: "🧾", title: "Other Alibis", text: "Ada's class register is signed at 7:00 and her tutor confirms her until 9. Gregor's till shows sales at 8:05 and 8:20 with customers who remember him." },
    { id: "c9", icon: "📞", title: "Nina's Evening", text: "Nina has no witnesses. But Samuel insists he never told her the code, and the safe shows no forced or failed attempts — only one correct entry." }
  ],
  challenges: [
    { type: "choice", skill: "Misleading Statement", prompt: "Leon says: 'I was on a video call with a client in Singapore from eight until half past.' How should you treat this statement?", options: ["It is false — there was no call", "It is true, and it proves he was at home", "It is true, but it says nothing about where he was", "It is true only until 8:15"], answer: 2, insight: "The call really happened and Leon really was on it. His statement simply never says where he was — and he lets you assume 'at home'." },
    { type: "match", skill: "Evidence Matching", prompt: "Match each exhibit to what it proves.", left: ["The sour third chime", "The platform connection record", "The red journals in the background", "The manual camera switch"], right: ["He was within earshot of St. Bride's", "He used the workshop's internet line", "He was sitting in the workshop office", "The thief was physically inside the workshop"], answer: [0, 1, 2, 3], insight: "Sound, network and image independently place Leon's call inside the workshop itself — where the cameras were switched off by hand." },
    { type: "multi", skill: "Logical Elimination", prompt: "Who can be eliminated?", options: ["Leon Marsh", "Nina Rees", "Pete Lowry", "Ada Finn", "Gregor Vass"], answer: [1, 2, 3, 4], insight: "Nina has no alibi but no code, and the safe shows one correct entry. Pete, Ada and Gregor are all confirmed elsewhere. Leon is the only codeholder who could be inside." }
  ],
  motives: ["To raise the money to buy out a business partner by stealing the stock", "To pay off serious debts", "To ruin a rival's business", "To get a refused pay rise"],
  methods: ["Took a recorded call from the workshop office, switched off the cameras and opened the safe mid-call", "Disabled the cameras remotely from the pub", "Forced the safe open after guessing the code"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Leon Marsh scheduled the Singapore call for exactly when Samuel would be at the opera. He took it not from his flat but from the workshop office, framing the camera so only the bookshelf showed behind him.\n\nAt 8:05 he flicked off the cameras by hand; at 8:14, with the client looking at a spreadsheet, he stepped aside and opened the safe. The recording he offered as an alibi was a confession: St. Bride's cracked bell chimed the quarter behind him, the platform logged the workshop's own line, and the journals on the shelf were the workshop's.",
    innocent: { s2: "Nina had motive and no alibi, but didn't know the code; the safe opened at the first try.", s3: "Pete's quiz sheets and photo place him at the Anchor throughout.", s4: "Ada was in class until nine.", s5: "Gregor was serving customers in his own shop." },
    keyClues: ["c1", "c3", "c4", "c5"],
    pitfalls: ["An alibi can be perfectly genuine and still not cover where someone was.", "Nina's lack of an alibi is not evidence — the code requirement clears her."]
  }
},
{
  id: 32,
  title: "The House That Stayed Home",
  tier: "Expert",
  category: "Burglary",
  scene: "🏠",
  sceneImage: "scenes/32.jpg",
  location: "Linden Close, Numbers 12 and 14",
  time: "Tuesday, 9:00–10:30 PM",
  incident: "A coin collection was stolen next door to a man whose smart home 'proves' he never left.",
  story: "Ruth Calder went out to dinner at 8:30 on Tuesday. When she came home at 10:30, her back-door pane was smashed and her cabinet of Roman coins was empty.\n\nA doorbell camera across the street captured the sound of breaking glass at 9:38 PM. The thief came through the back garden — through a gate Ruth shares with her neighbour, Max Lennox.\n\nMax is unbothered. 'I was home all evening,' he says. 'My house logs everything.' And it does: lights, television, heating, the lot. Machines never lie. But they do exactly what they are told.",
  suspects: [
    { id: "s1", portrait: "portraits/32-s1.jpg", name: "Max Lennox", avatar: "🧑‍💻", background: "Ruth's next-door neighbour, a home-automation consultant.", motive: "He offered to buy the coins last year and is behind on his mortgage.", alibi: "I was home all evening. My house logs everything — check it.", personality: "Relaxed, clever and a little smug.", questions: [["Where were you on Tuesday evening?", "At home all evening. My house logs everything — check it."], ["Did you use your phone during the evening?", "Now and then. Everyone does."], ["What happened to your doorbell footage?", "I tidy my clips most nights. Storage fills up fast."]] },
    { id: "s2", portrait: "portraits/32-s2.jpg", name: "Callum Calder", avatar: "🧑", background: "Ruth's son.", motive: "He'll inherit the coins and has borrowed money from his mother.", alibi: "I was watching the match at the Red Lion.", personality: "Easy-going, broke, affectionate.", questions: [["Where were you on Tuesday evening?", "Watching the match at the Red Lion. The landlord took a photo of us at quarter to ten."], ["You've borrowed from your mother.", "And paid most of it back. I'd hardly rob her coin cabinet."], ["Who knew the garden gate was shared?", "Everyone in the close. Max helped Mum install the smart lock on her front door."]] },
    { id: "s3", portrait: "portraits/32-s3.jpg", name: "Joy Barnes", avatar: "🐕", background: "Dog walker who has a key to Ruth's house.", motive: "She has a key and knows Ruth's routine.", alibi: "I was at my sister's birthday party.", personality: "Bubbly, reliable, loves animals.", questions: [["Where were you on Tuesday evening?", "At my sister's birthday party from eight till eleven. There are a hundred photos of me with cake."], ["You have a key to Ruth's house.", "For walking the dog. If I'd wanted in, I wouldn't have needed to break the glass."], ["Did you notice anything about Max's house?", "Funny thing — Max's lights always come on at the same minutes every night. Like clockwork."]] },
    { id: "s4", portrait: "portraits/32-s4.jpg", name: "Dennis Hart", avatar: "🧰", background: "Handyman who repaired the coin cabinet's lock last week.", motive: "He knows exactly how the cabinet opens.", alibi: "I started my night shift at the warehouse at nine.", personality: "Taciturn, steady, hard-working.", questions: [["Where were you on Tuesday evening?", "Night shift at the warehouse from nine. My forklift scans in every ten minutes."], ["You repaired the cabinet lock.", "Which is why I know it was forced, not opened."], ["Your shoes match the garden prints.", "Size ten. So does half the street."]] },
    { id: "s5", portrait: "portraits/32-s5.jpg", name: "Lena Fox", avatar: "👩‍🦰", background: "Ruth's former partner.", motive: "She claims half the coins were bought with her money.", alibi: "I was at the cinema for the nine o'clock showing.", personality: "Intense, aggrieved, articulate.", questions: [["Where were you on Tuesday evening?", "At the cinema for the nine o'clock showing. My friend sat beside me the whole film."], ["You claim half the coins.", "I'll claim them in court. Breaking a window isn't my style."], ["How well do you know Max?", "He offered to buy the coins last year and Ruth refused. He took it badly."]] }
  ],
  clues: [
    { id: "c1", icon: "🔊", title: "Breaking Glass", text: "A doorbell camera across the street recorded the sound of breaking glass at 9:38 PM." },
    { id: "c2", icon: "💡", title: "Max's Smart-Home Log (Tuesday)", text: "Living-room lights ON 9:12. Kitchen lights ON 9:47. Bedroom lights ON 10:23. TV streaming 9:00–11:00. Thermostat set to 21° at 9:40.", links: ["c3", "c4", "c5"] },
    { id: "c3", icon: "📆", title: "Max's Logs (Sunday & Monday)", text: "On both previous nights: living-room lights ON 9:12, kitchen 9:47, bedroom 10:23 — to the minute. The system's 'Holiday Presence' schedule uses exactly these times.", links: ["c2"] },
    { id: "c4", icon: "🌡️", title: "Thermostat Command Source", text: "The 9:40 thermostat change is logged as 'source: mobile app — remote connection'. Commands made inside the house are logged as 'wall panel' or 'voice'.", links: ["c2"] },
    { id: "c5", icon: "📺", title: "Streaming Record", text: "The TV autoplayed six episodes of a series back to back. No pause, rewind or menu activity was recorded all evening.", links: ["c2"] },
    { id: "c6", icon: "🗑️", title: "Deleted Doorbell Clips", text: "Max's own doorbell camera has no clips between 9:15 and 10:10. The account log shows those clips were deleted at 10:31 PM by the account owner." },
    { id: "c7", photo: "evidence/32.jpg", icon: "👟", title: "Garden Footprints", text: "Muddy size-10 trainer prints cross from the shared gate to Ruth's back door. Max and Dennis both wear size 10." },
    { id: "c8", icon: "🏭", title: "Warehouse Records", text: "Dennis clocked in at 8:58 PM. His forklift logged a scan every ten minutes all night. The warehouse is a twenty-minute drive away." },
    { id: "c9", icon: "📍", title: "Everyone Else", text: "The Red Lion landlord and a photo at 9:45 place Callum at the pub. Joy appears in her sister's party photos from 8 until 11. A cinema usher and Lena's friend confirm Lena sat through the whole 9 PM film." }
  ],
  challenges: [
    { type: "choice", skill: "Pattern Recognition", prompt: "What do the identical light times on three nights reveal?", options: ["Max has a very regular routine", "The lights were run by the automatic 'Holiday Presence' schedule, not a person", "The log is corrupted", "Someone else was in Max's house"], answer: 1, insight: "Lights switching at 9:12, 9:47 and 10:23 to the minute, night after night, is a schedule. It shows the house was busy — not that Max was in it." },
    { type: "multi", skill: "Evidence Matching", prompt: "Which entries in Max's log could have happened with nobody at home?", options: ["The lights switching on", "The TV autoplaying episodes", "The thermostat change via the mobile app", "None — they all need someone present"], answer: [0, 1, 2], insight: "Scheduled lights, autoplaying TV and a remote app command all work with an empty house. Every 'proof' of presence is automatic or remote." },
    { type: "choice", skill: "Misleading Statement", prompt: "Max says 'My house logs everything — check it.' What does the deleted-clip record add?", options: ["Nothing; cameras fail sometimes", "The one device that could show him leaving was the one he wiped", "It proves Dennis was in the garden", "It shows Ruth staged the burglary"], answer: 1, insight: "Max invited you to check the logs that help him — and erased the only recording that could show his own front door between 9:15 and 10:10." },
    { type: "multi", skill: "Logical Elimination", prompt: "Who is eliminated?", options: ["Max Lennox", "Callum Calder", "Joy Barnes", "Dennis Hart", "Lena Fox"], answer: [1, 2, 3, 4], insight: "Callum, Joy and Lena are confirmed elsewhere by witnesses. Dennis shares Max's shoe size, but his forklift logged him every ten minutes, miles away." }
  ],
  motives: ["To pay mortgage arrears with coins they had failed to buy", "To get an inheritance early", "To recover money they say they put into the coins", "To profit from knowing how the cabinet lock worked"],
  methods: ["Set their own house to its automatic presence schedule, slipped through the shared gate, broke the back pane and later wiped their doorbell footage", "Let themselves in with a key and staged a break-in", "Picked the repaired cabinet lock during a quiet shift break"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Max Lennox builds smart homes for a living, and he built himself an alibi. On Tuesday he switched his house to its 'Holiday Presence' schedule and set a series autoplaying. Around 9:30 he went out through the shared gate, broke Ruth's back pane at 9:38 and emptied the cabinet. At 9:40, from his phone, he even nudged the thermostat for good measure.\n\nAt 10:31 he deleted his own doorbell clips. But the lights kept the same timetable as every other night, the thermostat logged a remote command, and the TV played on unwatched.",
    innocent: { s2: "The landlord and a 9:45 photo place Callum in the Red Lion.", s3: "Joy is in party photos all evening; besides, the door was broken, not unlocked.", s4: "Dennis shares Max's shoe size but was clocked and scanned at the warehouse throughout.", s5: "An usher and a friend confirm Lena at the cinema." },
    keyClues: ["c3", "c4", "c5", "c6"],
    pitfalls: ["Activity in a house is not presence in a house.", "A suspect who points you to evidence is choosing which evidence you see."]
  }
},
{
  id: 33,
  title: "Every Word True",
  tier: "Expert",
  category: "Auction House Theft",
  scene: "🥚",
  sceneImage: "scenes/33.jpg",
  location: "Hallam & Rye Auctioneers, Strongroom & Cataloguing Room",
  time: "Thursday, 3:00–4:00 PM",
  incident: "A jewelled egg vanished from a pass-through drawer between a strongroom and a cataloguing room.",
  story: "The Winter Egg — gold, enamel and three hundred diamonds — was due to be photographed for the catalogue at 4 PM. At 3 PM the strongroom keeper placed it in the pass-through drawer, a steel box set in the strongroom wall that opens into the cataloguing room on the other side.\n\nAt 4 PM the photographer opened the drawer. It was empty.\n\nThe investigators interviewed every member of staff, and something strange happened: every statement checked out. Nobody, it seems, has told a single lie. Which means someone has told the truth very carefully.",
  suspects: [
    { id: "s1", portrait: "portraits/33-s1.jpg", name: "Ian Doyle", avatar: "💂", background: "Strongroom keeper, the last to handle the egg.", motive: "He has heavy debts and the code to everything.", alibi: "I put the egg in the drawer at three, as scheduled, and locked up the strongroom.", personality: "Plain-spoken, anxious, by-the-book.", questions: [["What did you do at three o'clock?", "Put the egg in the pass-through drawer as scheduled, then locked and alarmed the strongroom at four minutes past."], ["Did you go back in?", "No. The alarm wasn't touched until half past four."], ["You have debts.", "I do. But I can't reach that drawer from the outside without the cataloguer's key."]] },
    { id: "s2", portrait: "portraits/33-s2.jpg", name: "Felix Marlow", avatar: "🧑‍💼", background: "Chief cataloguer. His desk stands beside the drawer's outer door.", motive: "He has been privately valuing pieces for a collector 'on the side'.", alibi: "I haven't been inside the strongroom all week. You can check the door log.", personality: "Urbane, witty, exquisitely careful with words.", questions: [["Have you been inside the strongroom?", "I haven't been inside the strongroom all week. You can check the door log."], ["Who holds the key to the drawer's outer door?", "The chief cataloguer — that's me. It never leaves my keyring."], ["What do you do outside your job?", "A little private valuation work. Perfectly common in the trade."]] },
    { id: "s3", portrait: "portraits/33-s3.jpg", name: "Sophie Lake", avatar: "👩‍🎓", background: "Cataloguing intern who shares the room with Felix.", motive: "Badly paid and openly envious of the lots she handles.", alibi: "I was in the cataloguing room all afternoon, apart from a ten-minute tea break.", personality: "Eager, chatty and very honest.", questions: [["Where were you this afternoon?", "In the cataloguing room all afternoon, apart from a ten-minute tea break at quarter past three."], ["Who was in the room during your break?", "Only Mr Marlow. He was at his desk beside the drawer when I left."], ["Do you envy the lots you handle?", "Every day. Envy isn't theft."]] },
    { id: "s4", portrait: "portraits/33-s4.jpg", name: "Aaron Pike", avatar: "📸", background: "Freelance catalogue photographer.", motive: "He was refused a permanent contract.", alibi: "I arrived at four and found the drawer empty.", personality: "Laid-back, creative, easily distracted.", questions: [["When did you arrive?", "At two minutes to four, for the four o'clock shoot."], ["What did you find?", "The drawer was empty. Not even the velvet stand's dust."], ["You were refused a permanent contract.", "Which is why I'd never jeopardise the freelance one."]] },
    { id: "s5", portrait: "portraits/33-s5.jpg", name: "Helen Rye", avatar: "👩‍💼", background: "Managing director.", motive: "The egg is insured for more than its estimate.", alibi: "The egg never left the building. I'm certain of it.", personality: "Formidable, proud and controlling.", questions: [["Where is the spare drawer key?", "In my office safe. It wasn't opened on Thursday."], ["The egg is insured above its estimate.", "That's standard for an important lot. I'd rather sell it than claim for it."], ["Could the egg have left the building?", "I'm certain it didn't. We searched every bag at five."]] }
  ],
  clues: [
    { id: "c1", icon: "⚖️", title: "Drawer Weight Sensor", text: "The drawer's sensor logged weight added at 3:00 PM and removed at 3:19 PM. Nothing else until the photographer opened it, empty, at 4:00.", links: ["c2", "c3"] },
    { id: "c2", icon: "🚪", title: "Strongroom Door Log", text: "Ian Doyle exited the strongroom at 3:04 PM and set the alarm. Nobody entered the strongroom again until 4:30. Felix Marlow has no entries all week.", links: ["c1"] },
    { id: "c3", icon: "☕", title: "Room Door Log", text: "Sophie left the cataloguing room at 3:15 and returned at 3:25. Felix remained in the room from 2:00 until 4:00. Aaron arrived at 3:58.", links: ["c1"] },
    { id: "c4", icon: "🗝️", title: "The Outer Drawer Key", text: "The drawer's cataloguing-room side has a lock. The key is held by the chief cataloguer. The only spare is in the director's safe, which was not opened on Thursday." },
    { id: "c5", photo: "evidence/33.jpg", icon: "🧵", title: "Velvet Fibres", text: "Blue velvet fibres matching the egg's stand were found in the lining of Felix's briefcase, which he took home at five." },
    { id: "c6", icon: "📧", title: "A Private Client", text: "A deleted email on Felix's work computer: 'Your buyer is ready the moment the Winter Egg leaves the catalogue schedule.'", links: ["c5"] },
    { id: "c7", icon: "💳", title: "Ian's Debts", text: "Ian's debts are real — but the strongroom alarm, set at 3:04, was not disarmed until 4:30. Anyone opening the drawer from inside would have had to be inside." },
    { id: "c8", icon: "🛡️", title: "The Director's Remark", text: "Helen's statement — 'the egg never left the building' — was made before the search of staff bags at 5 PM. Felix left at 4:55, before the search began." }
  ],
  challenges: [
    { type: "choice", skill: "Timeline Reconstruction", prompt: "When was the egg removed, and from which side?", options: ["At 3:04, from inside the strongroom", "At 3:19, from the cataloguing-room side", "At 4:00, by the photographer", "At 3:00, before it was placed"], answer: 1, insight: "The weight disappeared at 3:19. The strongroom was locked and alarmed from 3:04 to 4:30, so it was taken from the outer side." },
    { type: "multi", skill: "Alibi Verification", prompt: "Who was in the cataloguing room at 3:19?", options: ["Ian Doyle", "Felix Marlow", "Sophie Lake", "Aaron Pike", "Helen Rye"], answer: [1], insight: "Sophie was on her tea break from 3:15 to 3:25 and Aaron arrived at 3:58. Felix was alone in the room with the only key to the outer drawer." },
    { type: "choice", skill: "Misleading Statement", prompt: "All statements are true. Which one is designed to mislead?", options: ["Ian: 'I put the egg in the drawer at three.'", "Felix: 'I haven't been inside the strongroom all week.'", "Sophie: 'Apart from a ten-minute tea break.'", "Aaron: 'I found the drawer empty.'"], answer: 1, insight: "Felix never needed to enter the strongroom — the drawer opens into his room. A true statement, offered to answer a question nobody needed to ask." },
    { type: "choice", skill: "Motive Analysis", prompt: "Ian and Helen both have motives. Why don't they matter here?", options: ["Their motives are weaker", "Neither had the opportunity: the strongroom was alarmed and the spare key untouched", "They are senior staff", "They have no motive at all"], answer: 1, insight: "A motive without an opportunity is just a feeling. Ian couldn't reach the drawer once he'd left; Helen's spare key never left the safe." }
  ],
  motives: ["To sell the egg to a private buyer they were secretly working for", "To pay off heavy debts", "To claim insurance above the estimate", "To get back at the firm for refusing a contract"],
  methods: ["Opened the drawer from the cataloguing room with the outer key during the intern's break, and took the egg home in a briefcase", "Removed it from inside the strongroom and reset the alarm", "Swapped the egg for a replica during photography"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Felix Marlow had a buyer waiting. He knew the egg would sit in the pass-through drawer before photography, and he held the only working key to its outer door. At 3:15, when Sophie went for tea, he was alone. At 3:19 he unlocked the drawer, lifted out the egg and slipped it into his briefcase, leaving velvet fibres in the lining.\n\nAsked about the strongroom, he gave a perfectly true answer — he hadn't been inside it all week. He never needed to be.",
    innocent: { s1: "Ian left and alarmed the strongroom at 3:04; the egg was removed at 3:19 from the other side.", s3: "Sophie's ten-minute tea break covers exactly the moment of removal.", s4: "Aaron arrived at 3:58, long after the egg was gone.", s5: "Helen's spare key never left the safe; her certainty was simply wrong." },
    keyClues: ["c1", "c2", "c3", "c4"],
    pitfalls: ["A true statement can be a deliberate answer to the wrong question.", "Debts and insurance are motives, not opportunities."]
  }
},
{
  id: 34,
  title: "The Professor Who Vanished",
  tier: "Expert",
  category: "Staged Disappearance",
  scene: "🎓",
  sceneImage: "scenes/34.jpg",
  location: "Thornfield College, Professor Marsh's Study",
  time: "Friday night, about 11 PM",
  incident: "A renowned professor vanished from his study, leaving signs of a violent struggle.",
  story: "Professor Edwin Marsh, eminent geologist, worked late every Friday. At about 11 PM a neighbour heard a crash and shouting from his ground-floor study. By the time the porters arrived, the window was open, a chair lay on its side and the professor's spectacles lay smashed on the rug.\n\nHe has not been seen since. The newspapers say kidnapping. His wife says a rival has finally done something terrible. His department is in uproar — on Monday, an audit of his research grants was due to begin.\n\nA disappearance needs a culprit. It does not always need a victim.",
  suspects: [
    { id: "s1", portrait: "portraits/34-s1.jpg", name: "Prof. Edwin Marsh", age: "in their early sixties", avatar: "👨‍🏫", background: "The missing man. Celebrated geologist, 61.", motive: "An audit of his research grants was due to begin on Monday.", alibi: "— Missing since Friday night. —", personality: "Charismatic, vain, brilliant at fieldwork and at fundraising." },
    { id: "s2", portrait: "portraits/34-s2.jpg", name: "Clare Marsh", age: "in their early sixties", avatar: "👩‍🦳", background: "His wife.", motive: "His life insurance is substantial.", alibi: "I was at home asleep. He often worked until midnight.", personality: "Composed, private, distraught in a controlled way.", questions: [["Where were you on Friday night?", "At home, asleep. Edwin often worked until midnight."], ["Was anything missing from home?", "His passport. He never took it to the office."], ["Had Edwin been worried lately?", "He'd been drawing out cash and wouldn't tell me why. And on Wednesday he came home grey."]] },
    { id: "s3", portrait: "portraits/34-s3.jpg", name: "Dr. Simon Pryce", avatar: "🧔", background: "Rival geologist in the same department.", motive: "Marsh blocked his promotion twice.", alibi: "I was at a dinner party until well after midnight.", personality: "Sardonic, bitter, very clever.", questions: [["Where were you on Friday night?", "At a dinner party until half past twelve. Eight witnesses, one very bad soufflé."], ["Edwin blocked your promotion twice.", "And I've complained loudly both times. Loud people don't kidnap."], ["What do you know about the audit?", "That it was due on Monday, and that Edwin's grants have always had curious expenses."]] },
    { id: "s4", portrait: "portraits/34-s4.jpg", name: "Amy Cho", avatar: "👩‍🎓", background: "Marsh's research assistant.", motive: "He has taken credit for her work for years.", alibi: "I left the lab at nine and went to my boyfriend's.", personality: "Quiet, loyal, increasingly resentful.", questions: [["Where were you on Friday night?", "I left the lab at nine and went to my boyfriend's. A delivery driver saw me arrive."], ["He took credit for your work.", "For years. I'd have reported him, not abducted him."], ["Did he act strangely before Friday?", "He took his good reading glasses home every night that week, and left an old pair in his desk."]] },
    { id: "s5", portrait: "portraits/34-s5.jpg", name: "Graham Ellis", avatar: "🧑‍💼", background: "University auditor leading Monday's investigation.", motive: "He has been accused of bullying staff during audits.", alibi: "I was at home preparing the audit files.", personality: "Dry, relentless, unpopular.", questions: [["Where were you on Friday night?", "At home, emailing audit files until twenty to midnight."], ["What did the audit find?", "Three hundred and eighty thousand pounds that can't be traced to any fieldwork."], ["When did Professor Marsh learn of it?", "On Wednesday. I told him myself."]] }
  ],
  clues: [
    { id: "c1", photo: "evidence/34.jpg", icon: "👓", title: "The Smashed Spectacles", text: "The optician confirms the broken spectacles have a prescription from ten years ago. Marsh's current pair — which he needs to read — is missing, along with its case." },
    { id: "c2", icon: "🪑", title: "The 'Struggle'", text: "The chair lay on its side, but the papers on the desk beside it were in neat stacks, and his laptop and its charger are both gone." },
    { id: "c3", icon: "🛂", title: "Missing Passport", text: "Marsh's passport is missing from the desk drawer where he kept it. His wife says he 'never took it to the office'.", links: ["c7"] },
    { id: "c4", icon: "🏦", title: "Bank Statements", text: "Over the past six weeks, £40,000 was withdrawn from Marsh's personal account in cash — never more than £1,000 at a time.", links: ["c8"] },
    { id: "c5", icon: "🌷", title: "Footprints Under the Window", text: "One set of footprints leads from the window across the flowerbed — a size 9, the professor's size — with an even, walking stride. There are no drag marks and no second set." },
    { id: "c6", icon: "📢", title: "The Neighbour", text: "The neighbour heard a crash and 'one voice shouting — like someone arguing with himself'. She heard no second voice and no car." },
    { id: "c7", icon: "⛴️", title: "Ferry Booking", text: "A one-way ferry ticket for Saturday's 6 AM sailing was booked by phone in the name 'E. Shale' — and paid in cash at the port office by a grey-bearded man with a field rucksack.", links: ["c3"] },
    { id: "c8", icon: "📑", title: "The Audit Brief", text: "The auditor's draft notes that £380,000 of grant money 'cannot be traced to any fieldwork'. Marsh was informed on Wednesday.", links: ["c4"] },
    { id: "c9", icon: "✔️", title: "The Others", text: "Pryce's dinner hosts confirm him until 12:30. Amy's boyfriend and a delivery driver confirm her from 9:20. Clare's neighbour saw her bedroom light off from 10:30. Ellis emailed audit files continuously from home until 11:40." }
  ],
  challenges: [
    { type: "multi", skill: "Pattern Recognition", prompt: "Which details are inconsistent with a real abduction?", options: ["An old pair of spectacles was smashed while the current pair is missing", "Neat stacks of papers beside the 'overturned' chair", "A single set of walking footprints", "The missing passport and laptop", "The open window"], answer: [0, 1, 2, 3], insight: "Kidnappers don't pack your reading glasses, passport and laptop, or leave your papers tidy. An open window fits any story. The rest is staging." },
    { type: "order", skill: "Timeline Reconstruction", prompt: "Put the professor's last six weeks in order.", items: ["Cash withdrawals begin, £1,000 at a time", "Marsh is told about the audit's findings", "A one-way ferry ticket is booked as 'E. Shale'", "The 'struggle' in the study at 11 PM", "A grey-bearded man pays cash at the port", "The audit is due to begin"], insight: "Weeks of quiet cash withdrawals, then Wednesday's warning, then a ticket under a false name — the disappearance was planned long before Friday night." },
    { type: "choice", skill: "Logical Elimination", prompt: "If this was a staged disappearance, who staged it?", options: ["Clare Marsh, for the insurance", "Dr. Simon Pryce, to frame Marsh", "Professor Marsh himself", "Graham Ellis, to cover an audit mistake"], answer: 2, insight: "Only the professor needed his current glasses, his passport and his laptop. His own size-9 prints walk calmly away; the neighbour heard one voice." },
    { type: "choice", skill: "Motive Analysis", prompt: "Several people had motives to harm Marsh. Why do they fall away?", options: ["Their motives are all weak", "There was no harm — every sign of violence was staged, and each has a confirmed alibi", "They had already forgiven him", "The auditor is the real victim"], answer: 1, insight: "Motives to hurt a man only matter if someone hurt him. Here the 'victim' left on foot, carrying his essentials." }
  ],
  motives: ["To escape the exposure of grant fraud by faking an abduction", "To collect on a life-insurance policy", "To clear the way for a promotion", "To take revenge for stolen credit"],
  methods: ["Staged a struggle with an old pair of glasses, shouted alone, climbed out of the window and left on a ferry under a false name", "Was abducted through the window and driven away", "Was lured out by a colleague and held somewhere on campus"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Professor Marsh had spent £380,000 of grant money on things that were not fieldwork. Six weeks ago, sensing trouble, he began drawing out cash in small amounts. On Wednesday he was told what the audit had found.\n\nOn Friday night he staged his own abduction: he knocked over a chair, smashed an old pair of spectacles, shouted at nobody, and climbed out of the window with his laptop, passport and current glasses. His footprints walk calmly across the flowerbed. At dawn a grey-bearded man with a field rucksack paid cash for a ferry ticket in the name of 'E. Shale'.",
    innocent: { s2: "Clare was at home with her light out; there is no death, so no insurance.", s3: "Pryce was at a dinner party until 12:30.", s4: "Amy was confirmed at her boyfriend's from 9:20.", s5: "Ellis was emailing audit files from home until 11:40." },
    keyClues: ["c1", "c4", "c5", "c7", "c8"],
    pitfalls: ["Don't assume a crime has the shape the scene presents — first ask whether the scene is real.", "Several strong motives to harm someone are irrelevant if nobody was harmed."]
  }
},
{
  id: 35,
  title: "Two Hands at the Feast",
  tier: "Expert",
  category: "Layered Mystery",
  scene: "🏛️",
  sceneImage: "scenes/35.jpg",
  location: "St. Aldric's College, Great Hall",
  time: "Founders' Feast, 8:30–9:30 PM",
  incident: "The Master fell ill at the feast, and in the confusion the college's medieval salt cellar vanished.",
  story: "The Founders' Feast at St. Aldric's is four hundred years old, and so is its centrepiece: the Aldric Salt, a silver-gilt salt cellar worth more than the college library.\n\nAt 8:45 PM, halfway through the soup, the Master turned grey and was helped from the hall, violently unwell. In the confusion, the guests were ushered into the Combination Room while the hall was cleared. When the hall was reopened at 9:30, the Aldric Salt was gone.\n\nBy midnight, one Fellow had confessed to tampering with the Master's soup. Case closed, said the Bursar. But a confession can be the truth and still not be the whole truth.",
  suspects: [
    { id: "s1", portrait: "portraits/35-s1.jpg", name: "Dr. Ambrose Finch", avatar: "🧑‍🏫", background: "Fellow in Classics.", motive: "The Master was about to force through a vote to raise student fees.", alibi: "I confess I put something in his soup to make him miss the vote. I didn't touch the salt.", personality: "Idealistic, impulsive, ashamed.", questions: [["What did you put in the Master's soup?", "A mild emetic, to make him miss the fees vote. It was stupid, and I've confessed it."], ["Did you touch the Salt?", "Never. I was in the Combination Room from ten to nine until half past."], ["Did you see anyone near the high table?", "Only Sykes, clearing it as we were ushered out."]] },
    { id: "s2", portrait: "portraits/35-s2.jpg", name: "Gerald Penn", avatar: "👨‍💼", background: "College Bursar.", motive: "He arranged a large insurance revaluation of the Salt last month.", alibi: "I was in the Combination Room with everyone else.", personality: "Smooth, numerical, quick to close a case.", questions: [["Where were you after the Master fell ill?", "In the Combination Room with everyone else."], ["Why revalue the Salt last month?", "The insurer demanded it after a market survey. The policy pays the college, not me."], ["Is the case closed now that Finch confessed?", "I'd have liked it to be. Finch confessed to the soup, though, not the Salt."]] },
    { id: "s3", portrait: "portraits/35-s3.jpg", name: "Mr. Sykes", avatar: "🤵", background: "Head Butler for twenty years.", motive: "Quietly passed over for a pension increase.", alibi: "I cleared the high table and locked the hall at 8:55. The Salt was still on the table when I locked up.", personality: "Dignified, correct, unreadable.", questions: [["When did you lock the hall?", "At five to nine, once I'd cleared the high table."], ["Was the Salt still there?", "It was on the table when I locked up. I'm certain of it."], ["Your sister deals in silver.", "She has a shop. Many families have a shop."]] },
    { id: "s4", portrait: "portraits/35-s4.jpg", name: "Rev. Mary Ash", avatar: "👩‍🦳", background: "College Chaplain.", motive: "She has argued that the Salt should be sold to fund scholarships.", alibi: "I was in the Combination Room trying to calm everyone down.", personality: "Warm, principled, outspoken.", questions: [["Where were you after the Master was taken ill?", "In the Combination Room, calming nerves and pouring tea."], ["You argued for selling the Salt.", "In public, at a college meeting. Thieves don't campaign first."], ["Did anyone take photographs?", "A visiting guest photographed the hall doorway while we waited to be led out."]] },
    { id: "s5", portrait: "portraits/35-s5.jpg", name: "Dr. Ruth Lyle", avatar: "👩‍⚕️", background: "College doctor and Fellow.", motive: "The Master overruled her on a staffing matter.", alibi: "I helped the Master to his rooms and stayed with him.", personality: "Brisk, practical, trusted.", questions: [["Where were you from quarter to nine?", "With the Master in his rooms until half past nine. He was very unwell."], ["Was his illness dangerous?", "No. Unpleasant, but mild — exactly what Finch described."], ["Did you pass the hall?", "We went straight out through the screens passage. The table was still being cleared."]] }
  ],
  clues: [
    { id: "c1", icon: "🧪", title: "The Soup", text: "The Master's soup contained a mild emetic. Finch's confession matches: he bought it at a chemist's on Tuesday. The emetic is not dangerous, and the Master has recovered." },
    { id: "c2", icon: "📸", title: "Speech Photograph", text: "A photograph taken at 8:42 for the college magazine shows the Aldric Salt in its place at the centre of the high table." },
    { id: "c3", icon: "🚶", title: "Porter's Log", text: "8:45 — Master taken ill. Dr. Lyle and the porter take him to his rooms, arriving 8:48. Dr. Lyle stayed with him until 9:30." },
    { id: "c4", icon: "🛋️", title: "The Combination Room", text: "From 8:50 to 9:30, guests confirm that Finch, Penn and Rev. Ash were all in the Combination Room. Nobody left." },
    { id: "c5", icon: "📱", title: "A Guest's Phone Photo", text: "A visiting guest photographed the hall doorway at 8:53 while waiting to be led out. The high table behind is already bare — no Salt visible.", links: ["c6"] },
    { id: "c6", icon: "🔑", title: "The Hall Key", text: "Sykes locked the hall at 8:55 and held the only key until he unlocked it at 9:30, in front of the Bursar.", links: ["c5"] },
    { id: "c7", photo: "evidence/35.jpg", icon: "🧳", title: "The Pantry", text: "In the butler's pantry: a felt-lined travelling case shaped exactly to fit the Aldric Salt. It is empty. The college has no record of owning such a case." },
    { id: "c8", icon: "📇", title: "A Family Connection", text: "Sykes's sister runs an antiques business specialising in silver, and recently advertised for 'important early pieces, private sale, discretion assured'." },
    { id: "c9", icon: "📄", title: "The Revaluation", text: "The Bursar's revaluation was required by the insurer after a market survey. The new policy pays the college, not any individual." }
  ],
  challenges: [
    { type: "choice", skill: "Motive Analysis", prompt: "Finch confessed to tampering with the soup. What does his confession explain?", options: ["Both the illness and the theft", "Only the illness — the theft is a separate act", "Neither — he is lying to protect someone", "The theft, but not the illness"], answer: 1, insight: "There were two acts that night. Finch caused the illness; someone else used the confusion it created." },
    { type: "order", skill: "Timeline Reconstruction", prompt: "Order the events of the evening.", items: ["Photograph shows the Salt on the high table", "The Master is taken ill", "The Master reaches his rooms", "Guests move to the Combination Room", "A guest's photo shows the high table already bare", "Sykes locks the hall", "The hall is reopened and the Salt is missing"], insight: "Between 8:50 and 8:55 the hall held only Sykes. The table was bare by 8:53 — before the lock he claims secured the Salt." },
    { type: "choice", skill: "Contradiction Detection", prompt: "Which exhibit contradicts Sykes's statement?", options: ["The porter's log", "The guest's 8:53 phone photo", "The revaluation papers", "The speech photograph"], answer: 1, insight: "Sykes says the Salt was on the table when he locked up at 8:55. Two minutes earlier, the table was already bare." },
    { type: "multi", skill: "Logical Elimination", prompt: "Who could not have taken the Salt?", options: ["Dr. Ambrose Finch", "Gerald Penn", "Mr. Sykes", "Rev. Mary Ash", "Dr. Ruth Lyle"], answer: [0, 1, 3, 4], insight: "Finch, Penn and Ash were in the Combination Room; Lyle was in the Master's rooms. Only Sykes was in the hall, and only he held the key." }
  ],
  motives: ["To sell the Salt privately through a sibling's business", "To stop a vote on student fees", "To profit from the insurance revaluation", "To sell it for scholarships"],
  methods: ["Used the confusion of the Master's illness to pack the Salt into a hidden case while clearing the table, then locked an empty hall", "Poisoned the Master to create a distraction and took the Salt in the confusion", "Took the Salt from the Combination Room after it was moved there"],
  solution: {
    culprit: "s3", motive: 0, method: 0,
    summary: "Two people acted that night, and only one of them meant to steal. Dr. Finch put an emetic in the Master's soup to stop a vote — a foolish, confessed act. Mr. Sykes simply took the chance it gave him.\n\nAt 8:50, with the guests ushered out and the Master gone, Sykes was alone in the hall. He packed the Aldric Salt into the felt-lined case waiting in his pantry — his sister had a buyer — and by 8:53 the table was bare. He locked the hall at 8:55 and swore the Salt was still there. A guest's phone photo, taken two minutes before he locked the door, shows it wasn't.",
    innocent: { s1: "Finch's confession is true but limited to the soup; he was in the Combination Room throughout.", s2: "Penn was in the Combination Room; the revaluation was ordered by the insurer and pays only the college.", s4: "The Chaplain argued for selling the Salt in public debate — and never left the Combination Room.", s5: "Dr. Lyle was with the Master in his rooms." },
    keyClues: ["c1", "c5", "c6", "c7"],
    pitfalls: ["A confession closes one question. Make sure it is the question you are actually investigating.", "Don't let the first wrongdoer you find absorb every wrong in the case."]
  }
},

{
  id: 36,
  title: "The Vanishing Clause",
  tier: "Expert",
  category: "Contract Fraud",
  scene: "🖊️",
  sceneImage: "scenes/36.jpg",
  location: "Hollis & Grant Solicitors, Meeting Room B",
  time: "Signing on 2 June; discovered 30 June",
  incident: "A handwritten pension clause disappeared from every copy of a signed sale contract.",
  story: "When old Walter Brennan sold his family boatyard to the developer Victor Crane, he insisted on one condition: a pension for every worker who had served twenty years. Crane resisted, but at the signing meeting Walter refused to sign without it. Crane's lawyer wrote the clause by hand into all three copies, everyone initialled it, and the deal was done.\n\nFour weeks later, Walter took out his copy to show his workers. The clause was gone — the page blank where the ink had been, the initials still beside it. The other two copies are blank too.\n\nCrane says the clause was never agreed. Nobody, he says, can show him a word of it. Ink does not simply evaporate. Unless it was chosen to.",
  suspects: [
    { id: "s1", portrait: "portraits/36-s1.jpg", name: "Victor Crane", avatar: "🕴️", background: "Property developer who bought the boatyard.", motive: "The pension clause would cost his company over £2 million.", alibi: "I never wrote a single word on that contract. Ask my lawyer — she wrote it.", personality: "Affable, relaxed, never seems surprised.", questions: [["Did you write the pension clause?", "I never wrote a single word on that contract. Ask my lawyer — she wrote it."], ["Did you know Walter would demand a clause?", "His lawyer may have mentioned it."], ["What pens does your company buy?", "Stationery is beneath my notice."]] },
    { id: "s2", portrait: "portraits/36-s2.jpg", name: "Sara Hollis", avatar: "👩‍⚖️", background: "Crane's solicitor, who wrote the clause by hand.", motive: "Crane is her firm's biggest client.", alibi: "I wrote the clause with the pen that was on the table at my seat.", personality: "Precise, proud, mortified by the accusation.", questions: [["Which pen did you use?", "The slim black pen that was on the table at my seat."], ["Did you bring your own pen?", "Normally I do. That morning there was already one waiting at my place, so I used it."], ["Crane is your biggest client.", "Which is why I'm furious he's made me look like a fool."]] },
    { id: "s3", portrait: "portraits/36-s3.jpg", name: "Martin Doyle", avatar: "👨‍💼", background: "Walter's solicitor.", motive: "He has been quietly offered work by Crane's company.", alibi: "I read the clause and initialled it. That's all I did.", personality: "Genial, slow-moving, a little lazy.", questions: [["What did you do at the signing?", "I read the clause and initialled it. That's all I did."], ["Were you offered work by Crane's company?", "In July, after the signing. I declined in writing."], ["Did you warn Crane's team about the clause?", "On the thirtieth of May. I told them Walter would insist on it in writing, at the table."]] },
    { id: "s4", portrait: "portraits/36-s4.jpg", name: "Kieran Brennan", avatar: "🧑", background: "Walter's son, who opposed selling the yard.", motive: "If the contract is void, the sale could collapse — which he wanted.", alibi: "I wasn't even at the signing. I refused to go.", personality: "Angry, loyal to the workers, impulsive.", questions: [["Were you at the signing?", "I refused to go. I didn't want Dad selling the yard at all."], ["Would you benefit if the contract fell apart?", "I'd be glad. But I'd never cheat the workers out of their pensions to do it."], ["Where was your father's copy kept?", "In the glovebox of his car. It's been a hot month."]] },
    { id: "s5", portrait: "portraits/36-s5.jpg", name: "Dr. Iris Fenn", avatar: "🧑‍⚖️", background: "Notary who witnessed and sealed the signing.", motive: "None obvious — but she supplied the room.", alibi: "I applied my seals. I didn't write anything.", personality: "Formal, neutral, meticulous.", questions: [["What did you do at the signing?", "I applied my seals. I didn't write anything."], ["Did you see who prepared the table?", "Mr Crane was in the room early, walking round the table before anyone sat down."], ["Is the clause legally binding without the ink?", "That is a question for a court, not a notary."]] }
  ],
  clues: [
    { id: "c1", icon: "🔬", title: "Ink Analysis", text: "Faint traces show the clause was written in thermo-sensitive erasable ink. It becomes invisible when warmed above about 60°C — for example by an iron, a photocopier's fuser, or a sealed car on a hot day." },
    { id: "c2", icon: "🌡️", title: "Where the Copies Went", text: "Walter kept his copy in his car's glovebox. Crane's office ran its copy through a heated laminator 'for safe keeping'. Hollis's file copy went through the firm's archive scanner, which warms each page." },
    { id: "c3", icon: "✍️", title: "Everything Else", text: "The typed contract, all signatures, and every set of initials beside the clause are in ordinary permanent ink — and all still visible." },
    { id: "c4", photo: "evidence/36.jpg", icon: "📹", title: "Meeting Room Camera", text: "At 10:52, eight minutes before the signing, the room camera shows Victor Crane walk round the table and lay a slim black pen at Sara Hollis's place. Hollis arrives at 10:58 and picks it up.", links: ["c5"] },
    { id: "c5", icon: "🧾", title: "Stationery Receipt", text: "Crane's company card bought a pack of 'Erase-It' thermo-erasable pens on 31 May — two days before the signing.", links: ["c4"] },
    { id: "c6", icon: "📄", title: "The Draft Agenda", text: "Walter's solicitor had warned Crane's team on 30 May that Walter would demand a pension clause 'in writing, at the table'.", links: ["c5"] },
    { id: "c7", icon: "🙅", title: "Kieran's Absence", text: "Kieran was at the boatyard all day with thirty workers, and never touched any copy of the contract." },
    { id: "c8", icon: "🪪", title: "Doyle's Offer", text: "Doyle did receive an approach from Crane's company — in July, after the signing. He declined in writing." }
  ],
  challenges: [
    { type: "choice", skill: "Pattern Recognition", prompt: "Why did only the clause vanish, while everything around it survived?", options: ["The clause was written last", "It was the only text written in heat-erasable ink", "Someone scratched it out", "The paper was different"], answer: 1, insight: "The typed text, the signatures and the initials are permanent ink. Only the handwritten clause used a pen designed to disappear with heat." },
    { type: "choice", skill: "Misleading Statement", prompt: "Crane says: 'I never wrote a single word on that contract.' How is this misleading?", options: ["He did write the clause", "It's true — but he chose the pen that wrote it", "It's false — he initialled it", "It's true and fully clears him"], answer: 1, insight: "Crane didn't write the clause. He made sure the person who did would write it in ink that wouldn't last." },
    { type: "order", skill: "Timeline Reconstruction", prompt: "Order the events.", items: ["Crane's team is warned a clause will be demanded at the table", "Erasable pens are bought on Crane's company card", "Crane lays a pen at his lawyer's seat", "Hollis writes the clause into all three copies", "The copies are heated — glovebox, laminator, scanner", "Walter finds his clause gone"], insight: "Warned on 30 May, the pens bought on 31 May, the pen laid out on 2 June. The disappearance was prepared before anyone sat down." },
    { type: "multi", skill: "Logical Elimination", prompt: "Who is cleared of planning the fraud?", options: ["Victor Crane", "Sara Hollis", "Martin Doyle", "Kieran Brennan", "Dr. Iris Fenn"], answer: [1, 2, 3, 4], insight: "Hollis used the pen she found at her seat. Doyle's job offer came later and he refused it. Kieran wasn't there. The notary only applied seals." }
  ],
  motives: ["To avoid paying over £2 million in workers' pensions", "To keep a valuable client happy", "To collapse a sale they opposed", "To win future work from the buyer"],
  methods: ["Laid a heat-erasable pen at the lawyer's seat so the clause written with it would vanish once the copies were warmed", "Swapped the signed pages for blank copies", "Bribed the notary to alter the copies"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Victor Crane knew from 30 May that Walter would insist on a handwritten pension clause. On 31 May he bought a pack of thermo-erasable pens. On 2 June, eight minutes before the signing, he laid one at his own lawyer's seat.\n\nSara Hollis wrote the clause in good faith. Every copy then met some heat — a hot glovebox, Crane's laminator, the firm's scanner — and the clause faded away, leaving the initials beside empty paper. Crane's boast that he never wrote a word was true. He just chose the pen.",
    innocent: { s2: "Hollis used the pen she found at her place; the camera shows Crane putting it there.", s3: "Doyle's approach from Crane's company came in July and he declined it.", s4: "Kieran wasn't at the signing and never touched a copy.", s5: "The notary applied seals in permanent ink and wrote nothing." },
    keyClues: ["c1", "c4", "c5", "c6"],
    pitfalls: ["The person whose hand did the deed isn't always the person who planned it.", "A statement can be perfectly accurate while hiding the decisive act."]
  }
},
{
  id: 37,
  title: "The Prodigal Heir",
  tier: "Expert",
  category: "Hidden Identity",
  scene: "🧒",
  sceneImage: "scenes/37.jpg",
  location: "Ashcombe Hall",
  time: "This summer; events of 1990 recalled",
  incident: "A man claiming to be a long-lost heir knew family secrets he could only have been coached in.",
  story: "In 1990, seven-year-old Thomas Ashcombe vanished on a beach holiday and was presumed drowned. This June a man walked into the family solicitor's office and said, simply: 'I'm Tom.'\n\nHe knew things. The blue-boat wallpaper in the nursery. The hiding place under the back stairs. The lullaby his mother sang. The name of his childhood dog. The family wept — all but one.\n\nDNA tests take months. In the meantime, one small slip has convinced investigators that 'Tom' is an impostor, and that someone close to the family taught him everything he knows. Identify the teacher.",
  suspects: [
    { id: "s1", portrait: "portraits/37-s1.jpg", name: "Garrick Pell", avatar: "👨‍⚖️", background: "The Ashcombe family solicitor and trustee of the estate.", motive: "As trustee for a returned heir, he would control the estate for years.", alibi: "I never told that man a single family secret. He came to me already knowing them.", personality: "Silver-haired, reassuring, steeped in the family's affairs.", questions: [["Did you teach this man family secrets?", "I never told that man a single family secret. He came to me already knowing them."], ["Where is your copy of the first proof?", "Somewhere in my files. I may have lent it to a client."], ["Why did you visit the old nanny?", "Estate business. She likes visitors."]] },
    { id: "s2", portrait: "portraits/37-s2.jpg", name: "Annie Brook", avatar: "👵", background: "Former housekeeper, now writing a memoir of the family.", motive: "A returned heir would make her book a bestseller.", alibi: "I've barely spoken to the man. My book isn't even published yet.", personality: "Sentimental, talkative, devoted to the family's memory.", questions: [["Have you spoken to the claimant?", "Barely. My book isn't even published yet."], ["What was the dog's name?", "Bramble. The first proof misprinted it as 'Bramley' — I corrected it in red the day it arrived."], ["Who else saw the first proof?", "Only the family solicitor, for his legal reading."]] },
    { id: "s3", portrait: "portraits/37-s3.jpg", name: "Lionel Ashcombe", avatar: "🧔", background: "Cousin who inherits everything if Thomas is dead.", motive: "He has the most to lose — and he despises the claimant.", alibi: "I'd sooner burn the house down than help that fraud.", personality: "Prickly, proud, openly hostile.", questions: [["Do you believe the claimant?", "Not for a second. I'd sooner burn the house down than help that fraud."], ["You lose everything if he's accepted.", "Exactly why I've demanded DNA tests in six letters."], ["Who has dealt with him most?", "Pell. Pell's been handling 'Tom' like a favourite nephew."]] },
    { id: "s4", portrait: "portraits/37-s4.jpg", name: "Kate Linden", avatar: "👩‍💼", background: "Editor at the publisher of Annie's memoir.", motive: "Publicity from a returned heir would sell the book.", alibi: "I've only ever worked on the digital file.", personality: "Brisk, efficient, publicity-minded.", questions: [["Have you seen the printed proofs?", "No. I only ever worked on the digital file."], ["When was the dog's name corrected?", "The morning after the first proof was printed. My file has said 'Bramble' ever since."], ["Would a returned heir help sales?", "Enormously. That's why I'd want him to be real."]] },
    { id: "s5", portrait: "portraits/37-s5.jpg", name: "Ida Finch", avatar: "🧓", background: "Thomas's old nanny, now in a care home.", motive: "She has always blamed herself for the boy's disappearance.", alibi: "— Elderly and confused; rarely leaves her room. —", personality: "Gentle, forgetful, quietly grieving.", questions: [["Do you remember little Thomas?", "Tommy. Such a sweet boy. He loved his boats on the nursery wall."], ["What was his dog called?", "Bramble. Always Bramble. Muddy paws on my clean floors."], ["Has anyone visited you lately?", "The kind solicitor came three times. He asked so many questions about Tommy."]] }
  ],
  clues: [
    { id: "c1", photo: "evidence/37.jpg", icon: "🐕", title: "The Dog's Name", text: "Asked about his dog, 'Tom' said fondly: 'Bramley.' The dog's vet records, its collar tag and every family photo say 'Bramble'.", links: ["c2"] },
    { id: "c2", icon: "📕", title: "The First Proof", text: "Annie's memoir misprinted the dog's name as 'Bramley' in its first printed proof only. Exactly two copies of that proof were printed: one for Annie, one for the family solicitor's legal review. The digital file was corrected the next morning.", links: ["c1", "c3"] },
    { id: "c3", icon: "🖍️", title: "Annie's Copy", text: "Annie's own copy of the first proof has 'Bramley' crossed out and 'BRAMBLE!' written in red ink beside it, dated the day it arrived.", links: ["c2"] },
    { id: "c4", icon: "🏥", title: "Care Home Visitors' Book", text: "Ida Finch had three visits this spring — all from Garrick Pell, 'on estate business'. Staff say she spoke for hours about 'little Tommy' and always called the dog Bramble." },
    { id: "c5", icon: "🔖", title: "Kate's Workflow", text: "The publisher confirms Kate works only on the digital file, which was corrected before she ever opened it. No printed proof was sent to her." },
    { id: "c6", icon: "💷", title: "The Claimant's Bank", text: "Since March, 'Tom' has received monthly payments from a company whose sole director is Garrick Pell's brother." },
    { id: "c7", icon: "📝", title: "Lionel's Letters", text: "Lionel has written six furious letters to the family, calling the claimant a fraud and demanding DNA tests. He has never met Annie's publisher or seen any proof." },
    { id: "c8", icon: "🗂️", title: "The Proof's Whereabouts", text: "Pell's copy of the first proof is missing from his office files. His secretary remembers him 'lending it to a client' in April." }
  ],
  challenges: [
    { type: "choice", skill: "Pattern Recognition", prompt: "Why is the claimant's use of 'Bramley' so important?", options: ["It shows a child's poor memory", "It reproduces a printing error, so his 'memory' came from that document", "It proves he is not English", "It shows he never had a dog"], answer: 1, insight: "A real memory would say Bramble. 'Bramley' existed only in a misprint — so the claimant learned it from the first proof." },
    { type: "multi", skill: "Logical Elimination", prompt: "Who had access to an uncorrected copy of the first proof?", options: ["Garrick Pell", "Annie Brook", "Lionel Ashcombe", "Kate Linden", "Ida Finch"], answer: [0, 1], insight: "Only two copies existed: Annie's and Pell's. Kate only worked on the corrected file; Lionel and Ida never saw a proof." },
    { type: "choice", skill: "Evidence Matching", prompt: "Annie had a proof too. What clears her?", options: ["She is too old", "Her copy was corrected to 'BRAMBLE!' the day it arrived — she'd have taught the right name", "She never met the claimant", "She is the victim"], answer: 1, insight: "Annie caught the mistake immediately. Anyone she coached would have learned 'Bramble'." },
    { type: "choice", skill: "Misleading Statement", prompt: "Pell says: 'I never told that man a single family secret.' What's the problem?", options: ["He told him many secrets", "He didn't need to tell him — he lent him the proof and gathered extra detail from the nanny", "The statement is irrelevant", "Pell never met the claimant"], answer: 1, insight: "Pell let the book do the talking — and topped it up with three long visits to the nanny. Nothing needed to be 'told'." }
  ],
  motives: ["To control the estate for years as trustee of a 'returned' heir", "To make a memoir a bestseller", "To keep the inheritance", "To ease guilt over the boy's loss"],
  methods: ["Lent the claimant the uncorrected proof, gathered further detail from the nanny, and paid the claimant through a sibling's company", "Wrote the claimant a script from a corrected copy of the proof", "Gave the claimant access to the publisher's digital file"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Garrick Pell had managed the Ashcombe estate for decades. A returned heir — a grateful, dependent one — would keep the estate in his trust for years. So he found a man of the right age and gave him an education.\n\nHe lent 'Tom' his legal-review copy of Annie's first proof, full of nursery details. He visited the old nanny three times to collect more. And his brother's company paid the claimant every month. But the proof had one misprint, corrected everywhere else: the dog's name. When 'Tom' smiled and said 'Bramley', he named his teacher.",
    innocent: { s2: "Annie's proof was corrected to 'Bramble' the day it arrived.", s3: "Lionel loses everything if the claim succeeds and has fought it from the start.", s4: "Kate worked only on the corrected digital file.", s5: "Ida always said 'Bramble'; she was used as a source without understanding why." },
    keyClues: ["c1", "c2", "c3", "c6", "c8"],
    pitfalls: ["The most hostile person is rarely the coach.", "An error can be more revealing than a truth — copied mistakes point to their source."]
  }
},
{
  id: 38,
  title: "The Ghost Payroll",
  tier: "Expert",
  category: "Financial Deception",
  scene: "👻",
  sceneImage: "scenes/38.jpg",
  location: "Meridian Hospital Trust, Payroll Office",
  time: "Over the past two years",
  incident: "Six employees who don't exist have been paid salaries for two years.",
  story: "An internal audit at Meridian Hospital Trust found six porters on the payroll whom nobody has ever met. They have staff numbers, bank accounts and tidy sickness records. They have never worked a single shift. Between them they've been paid £410,000.\n\nThe ghosts are well made. Somebody who understood the Trust's hiring rules, payroll timings and audit habits built each one carefully — and then hid behind someone else's authority.\n\nThe patterns in their records are the only fingerprints the builder left.",
  suspects: [
    { id: "s1", portrait: "portraits/38-s1.jpg", name: "Diane Reeve", avatar: "👩‍💼", background: "Head of HR, who signs off all new staff.", motive: "She is under pressure over spending targets.", alibi: "Every one of those hires went through the system with proper approvals.", personality: "Commanding, defensive, a stickler for process.", questions: [["Did you approve these hires?", "Every one of them went through the system with proper approvals."], ["Where were you on the hire dates?", "On annual leave, I've since discovered. Every single one."], ["Who holds your authority when you're away?", "My deputy, Owen. It's delegated automatically."]] },
    { id: "s2", portrait: "portraits/38-s2.jpg", name: "Owen Pritchard", avatar: "🧑‍💼", background: "Deputy HR manager.", motive: "He has a gambling habit colleagues whisper about.", alibi: "I process what Diane approves. I don't hire anyone.", personality: "Friendly, obliging, always eager to help.", questions: [["Did you approve the ghost porters?", "I process what Diane approves. I don't hire anyone."], ["Who has access to the audit manual?", "HR managers and the auditor. It's not something I read for fun."], ["Do you have family in Calder Court?", "My brother manages a building somewhere. I don't keep track of his addresses."]] },
    { id: "s3", portrait: "portraits/38-s3.jpg", name: "Rita Okafor", avatar: "👩‍💻", background: "Payroll clerk who runs the monthly pay cycle.", motive: "She's the one who presses 'pay'.", alibi: "I pay whoever is on the system. I don't create staff records.", personality: "Careful, quiet, very by-the-book.", questions: [["Do you create staff records?", "I can't. My access lets me run payroll, nothing more."], ["Who created these records?", "The user name was HR_DELEGATE. That's the acting head's login."], ["Did anything about the ghosts look odd?", "Every one of them took exactly two sick days a year. Real porters are never that tidy."]] },
    { id: "s4", portrait: "portraits/38-s4.jpg", name: "Neil Ashby", avatar: "🧑‍🔧", background: "Head porter, under whom the ghosts were listed.", motive: "His department budget would hide extra salaries.", alibi: "I've never heard of any of them. I'd know my own porters!", personality: "Gruff, loyal to his team, outraged.", questions: [["Do you know these six porters?", "Never heard of them. I'd know my own porters!"], ["Could they be on a different shift?", "Every shift is on my handwritten rota. None of them is on it, ever."], ["Who decides who's on your budget?", "HR. I just get told what my department costs."]] },
    { id: "s5", portrait: "portraits/38-s5.jpg", name: "Marcus Hale", avatar: "🕵️", background: "Internal auditor for the past five years.", motive: "Two years of clean audits looks careless — or worse.", alibi: "I audited what I was given, by the usual sampling.", personality: "Dry, methodical, defensive about his reputation.", questions: [["How did the ghosts pass two audits?", "I audited by the usual sampling rules. They never tripped a single one."], ["What are the sampling rules?", "Pay changes over five per cent, or fewer than one or more than four sick days a year."], ["Who knows those rules?", "HR managers and me. It's in the audit manual."]] }
  ],
  clues: [
    { id: "c1", icon: "📅", title: "Hire Dates", text: "All six ghosts were approved for hire on days when Diane Reeve was on annual leave. On those days, approvals are made under 'HR Head (delegated)' by the deputy manager.", links: ["c2"] },
    { id: "c2", icon: "📝", title: "Owen's Statement, Re-Examined", text: "Owen: 'I process what Diane approves.' The delegation log shows that on each hire date, Owen himself held the HR Head's delegated authority.", links: ["c1"] },
    { id: "c3", photo: "evidence/38.jpg", icon: "🏦", title: "Bank Accounts", text: "All six salaries are paid into accounts at the same small building society branch, opened within one month of each other." },
    { id: "c4", icon: "🗓️", title: "Sickness Records", text: "Each ghost logs exactly two sick days per year — never more, never less. Audit rules flag any porter with fewer than one or more than four sick days for a personal check.", links: ["c6"] },
    { id: "c5", icon: "🏠", title: "Home Addresses", text: "The ghosts' addresses are all real flats in Calder Court — a block where Owen Pritchard's brother is the building manager and handles residents' post." },
    { id: "c6", icon: "📏", title: "The Audit Sampling Rule", text: "The audit manual says the auditor samples staff whose pay changes by more than 5% in a year. None of the ghosts' pay ever changed by more than 4%. The manual is available only to HR managers and the auditor.", links: ["c4"] },
    { id: "c7", icon: "👷", title: "Neil's Rotas", text: "Neil's handwritten shift rotas for two years list every real porter by name. None of the six ghosts appears on any rota." },
    { id: "c8", icon: "💻", title: "Rita's Access", text: "Rita's system access allows her to run payroll but not to create or edit staff records. The ghosts' records were created by the user 'HR_DELEGATE'." }
  ],
  challenges: [
    { type: "choice", skill: "Pattern Recognition", prompt: "Why do the ghosts always have exactly two sick days and pay rises under 5%?", options: ["They were healthy and underpaid", "They were designed to sit just inside the audit's blind spots", "It's a coincidence", "The payroll system rounds numbers"], answer: 1, insight: "Fewer than one or more than four sick days triggers a check; pay changes over 5% trigger sampling. The ghosts were tuned to the audit manual." },
    { type: "multi", skill: "Logical Elimination", prompt: "Who could have created the ghost records?", options: ["Diane Reeve", "Owen Pritchard", "Rita Okafor", "Neil Ashby", "Marcus Hale"], answer: [1], insight: "The records were created by HR_DELEGATE on days Diane was away — when Owen held delegated authority. Rita can't create records, Neil can't access HR, and the auditor has no write access." },
    { type: "choice", skill: "Misleading Statement", prompt: "Owen says: 'I process what Diane approves.' Why is this misleading?", options: ["He never processes anything", "On the hire dates, the 'HR Head' approval was his own, under delegation", "Diane approved them in person", "It's an honest mistake"], answer: 1, insight: "The approvals look like the Head of HR's — but on those days, the Head of HR's authority was in Owen's hands." },
    { type: "match", skill: "Evidence Matching", prompt: "Connect each pattern to who it points to.", left: ["Hires only during Diane's leave", "Calder Court addresses", "Knowledge of the audit manual", "No ghost on any rota"], right: ["The delegated approver", "Owen's brother's building", "An HR manager or the auditor", "Neil never knew them"], answer: [0, 1, 2, 3], insight: "Timing, addresses and inside knowledge converge on Owen; the rotas clear the man the ghosts were filed under." }
  ],
  motives: ["To fund a hidden gambling habit", "To hit spending targets by hiding costs", "To inflate a department's budget", "To cover up careless audits"],
  methods: ["Created ghost porters under delegated authority while the boss was on leave, tuned their records to dodge the audit and collected their post through a sibling", "Paid fake staff by editing the monthly payroll run", "Approved the hires in person and forged the paperwork"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Owen Pritchard had a gambling habit and access to the audit manual. Each time Diane Reeve went on leave, Owen held her delegated authority — and each time, he quietly created a porter who didn't exist.\n\nHe tuned every ghost to the audit's blind spots: exactly two sick days a year, pay rises under 5%. Their bank cards and letters went to flats in Calder Court, where his brother manages the post. When questioned he said, accurately, that he 'processes what Diane approves'. On those days, Diane's approval was his.",
    innocent: { s1: "Diane was on leave on every hire date; her authority was delegated to Owen.", s3: "Rita can run payroll but cannot create staff records.", s4: "Neil's rotas never contained the ghosts; they were filed under his department to hide them.", s5: "Hale audited by the manual's rules — which the ghosts were designed to slip past." },
    keyClues: ["c1", "c2", "c4", "c5", "c8"],
    pitfalls: ["An approval in someone's name may not be an approval by that person.", "When records look too perfect, ask who knew what 'perfect' needed to look like."]
  }
},
{
  id: 39,
  title: "The Tide Doesn't Lie",
  tier: "Expert",
  category: "Deceptive Alibi",
  scene: "🎻",
  sceneImage: "scenes/39.jpg",
  location: "Carrow Bay School of Music & Wrackle Beach",
  time: "Saturday, around 3 PM",
  incident: "A priceless violin was stolen from a music school while its teacher posted photos from the beach.",
  story: "The Carrow Bay School of Music owns one great treasure: the 'Contessa', a violin made in 1721. On Saturday afternoon it vanished from its locked case in Studio 1. The theft happened between 2:40 and 3:20 PM, when the caretaker found the case empty.\n\nHalf the staff were away. Violin teacher Julian Farr was the obvious person to ask: he holds a key to the case. But Julian was ten miles away on Wrackle Beach, and he has the photographs — time-stamped 3:02 PM, posted online within the hour.\n\nA camera records what is in front of it. It does not always know what time it is.",
  suspects: [
    { id: "s1", portrait: "portraits/39-s1.jpg", name: "Julian Farr", avatar: "🧑‍🎤", background: "Violin teacher with a key to the Contessa's case.", motive: "He has been secretly in talks to sell 'a fine Italian violin' to a dealer.", alibi: "I was on Wrackle Beach all afternoon. Look at my photos — 3:02 PM.", personality: "Charming, artistic, careless with money.", questions: [["Where were you on Saturday afternoon?", "On Wrackle Beach all afternoon. Look at my photos — two minutes past three."], ["Has your camera's clock ever been wrong?", "Possibly. I've never been good with settings."], ["Who was the dealer messaging you?", "A friend who buys and sells instruments. We talk shop."]] },
    { id: "s2", portrait: "portraits/39-s2.jpg", name: "Beatrix Holm", avatar: "👩‍🏫", background: "Head of the school.", motive: "The school is in debt; the violin is insured.", alibi: "I was chairing the governors' meeting from two until four.", personality: "Steely, dignified, under strain.", questions: [["Where were you on Saturday afternoon?", "Chairing the governors' meeting from two until four. Twelve witnesses."], ["The school is in debt.", "Which is why I need the Contessa on our walls, not insured and gone."], ["Who can open the Contessa's case?", "Julian, with his key, or me, with the spare in my safe — which wasn't opened."]] },
    { id: "s3", portrait: "portraits/39-s3.jpg", name: "Pavel Dranko", avatar: "🧑‍🎓", background: "Gifted student who plays the Contessa at concerts.", motive: "He was told he could no longer borrow it after a scratch.", alibi: "I was practising in Studio 4 — you could hear me down the corridor.", personality: "Intense, sensitive, devastated.", questions: [["Where were you on Saturday afternoon?", "Practising in Studio 4 all afternoon. Three students heard every wrong note."], ["You were banned from borrowing the violin.", "Because of one scratch. I'd give anything to play her again — I'd never take her."], ["Did you notice anything?", "Mr Farr's car was in the car park for a little while before three."]] },
    { id: "s4", portrait: "portraits/39-s4.jpg", name: "Frank Ollis", avatar: "🧹", background: "School caretaker who found the empty case.", motive: "He has keys to every room.", alibi: "I was fixing the boiler in the basement until I did my rounds at 3:20.", personality: "Cheerful, practical, a bit of a gossip.", questions: [["Where were you before your rounds?", "Fixing the boiler in the basement, half two to quarter past three. It's logged on the engineer's system."], ["What did you find at twenty past three?", "The Contessa's case shut, but empty."], ["Who has keys to Studio 1?", "I do, as caretaker. But the violin's case has its own key."]] },
    { id: "s5", portrait: "portraits/39-s5.jpg", name: "Lena Vasquez", avatar: "🎹", background: "Piano teacher.", motive: "She resents the money spent insuring the violin instead of new pianos.", alibi: "I was teaching a lesson in Studio 2.", personality: "Outspoken, funny, fiercely practical.", questions: [["Where were you on Saturday afternoon?", "Teaching a piano lesson in Studio 2. My pupil's mother sat in."], ["You resent the violin's insurance.", "I resent the pianos falling apart. I complain about it loudly."], ["Did you see Julian that day?", "He told me on Friday he'd be at the beach first thing Saturday, for the morning light."]] }
  ],
  clues: [
    { id: "c1", photo: "evidence/39.jpg", icon: "🖼️", title: "The Beach Photo", text: "Julian's photo, stamped 3:02 PM, shows Wrackle Beach with the sea right up against the foot of the Gull Rocks, which are half-submerged.", links: ["c2"] },
    { id: "c2", icon: "🌊", title: "Tide Table", text: "Wrackle Beach, Saturday: high tide 9:06 AM, low tide 3:14 PM. The harbourmaster notes that at low tide the Gull Rocks stand fully clear, with fifty metres of sand in front of them.", links: ["c1", "c3"] },
    { id: "c3", icon: "🌞", title: "The Shadows", text: "The beach faces west. In the photo, the rocks' shadows fall toward the sea. The beach guide notes that on Wrackle Beach, shadows point seaward only in the morning.", links: ["c2"] },
    { id: "c4", icon: "📷", title: "Camera Settings", text: "Julian's camera clock is set six hours ahead — 'I never changed it back after a tour,' he says. Photos are uploaded to his phone and posted from there." },
    { id: "c5", icon: "🗝️", title: "Case Key", text: "Only two keys open the Contessa's case: one held by Julian, one in the head's office safe, which was not opened on Saturday." },
    { id: "c6", icon: "🚗", title: "Car Park Camera", text: "The school car park camera shows Julian's car arriving at 2:41 PM and leaving at 2:58 PM. Julian says he 'lent the car to a friend', whom he will not name.", links: ["c5"] },
    { id: "c7", icon: "🎶", title: "Everyone Else", text: "Twelve governors confirm Beatrix in the meeting. Lena's pupil and his mother confirm the lesson. Pavel's practice was heard continuously by three students. Frank's boiler repair is logged on the engineer's remote fault-tracker from 2:30 to 3:15." },
    { id: "c8", icon: "💬", title: "The Dealer's Message", text: "A message on Julian's phone from a violin dealer: 'Collect Sunday as agreed. Cash ready for the Italian.'" }
  ],
  challenges: [
    { type: "multi", skill: "Pattern Recognition", prompt: "Which exhibits show the beach photo was NOT taken at 3:02 PM?", options: ["The sea against half-submerged rocks", "The shadows pointing seaward", "The six-hour camera clock error", "The posting time online"], answer: [0, 1, 2], insight: "At 3:02 the tide was almost at its lowest and the rocks would be fully clear; seaward shadows mean morning; and the camera's clock is unreliable. Posting time only shows when he uploaded it." },
    { type: "choice", skill: "Timeline Reconstruction", prompt: "When was the photo most likely taken?", options: ["Around 3 PM, as stamped", "Around 9 AM, near high tide", "At sunset", "The day before"], answer: 1, insight: "High water at 9:06 AM, morning shadows — the photo was taken around nine and its stamp means nothing." },
    { type: "choice", skill: "Misleading Statement", prompt: "Julian says he was 'on Wrackle Beach all afternoon — look at my photos'. What is the deception?", options: ["The photos are faked", "The photos are real but from the morning; he offers them as proof of the afternoon", "He was never at the beach", "The photos were taken by a friend"], answer: 1, insight: "He really was on the beach — in the morning. The photographs are genuine; the time he attaches to them is not." },
    { type: "multi", skill: "Logical Elimination", prompt: "Who is eliminated?", options: ["Julian Farr", "Beatrix Holm", "Pavel Dranko", "Frank Ollis", "Lena Vasquez"], answer: [1, 2, 3, 4], insight: "Each of the others is confirmed elsewhere throughout the theft window, and the only other key never left the safe." }
  ],
  motives: ["To sell the violin to a dealer for cash", "To claim the insurance and rescue the school's finances", "To keep playing a violin they had been banned from", "To free up money for new pianos"],
  methods: ["Went to the beach in the morning, drove to the school at 2:41 and took the violin with a case key, then used the morning photos as an afternoon alibi", "Had a friend take the violin while away at the beach", "Swapped the violin for a cheap copy weeks ago"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Julian Farr had already agreed to sell 'the Italian' to a dealer. On Saturday morning he went to Wrackle Beach at high tide and took photographs — knowing his camera's clock was six hours wrong, so a 9 AM photo would carry a 3 PM stamp.\n\nAt 2:41 PM he drove into the school car park, opened the case with his key, took the Contessa and left at 2:58. Then he posted his 'afternoon' pictures. But at 3 PM the tide was out, the Gull Rocks stood on dry sand, and the shadows were pointing the wrong way.",
    innocent: { s2: "Twelve governors confirm Beatrix; the safe with the spare key was never opened.", s3: "Pavel was heard practising throughout; he had no key.", s4: "Frank's boiler work is logged remotely until 3:15.", s5: "Lena was teaching a lesson with witnesses." },
    keyClues: ["c1", "c2", "c3", "c6"],
    pitfalls: ["A timestamp is just a setting. Check it against something that can't be set — like the sea.", "A genuine photograph can still carry a false alibi."]
  }
},
{
  id: 40,
  title: "The Wrong Glass",
  tier: "Expert",
  category: "Murder Mystery",
  scene: "🍷",
  sceneImage: "scenes/40.jpg",
  location: "Hawthorne College, High Table",
  time: "Commemoration Dinner, 7:30–9:00 PM",
  incident: "The college Master died from a poisoned glass at high table — but was he the intended victim?",
  story: "Hawthorne College's Commemoration Dinner began, as always, with wine poured from a single decanter into glasses already set at each place. At 8:50 PM, during the toasts, the Master, Sir Gideon Wray, collapsed at his seat. He could not be saved.\n\nThe poison was in his glass alone. Every other glass, and the decanter itself, was clean.\n\nThe Master had enemies, and the first of them was already under suspicion. But the investigators keep returning to one small change made at 8:30, just before the guests came in. A poisoner can be very sure of their target — and still be wrong.",
  suspects: [
    { id: "s1", portrait: "portraits/40-s1.jpg", name: "Dr. Imelda Shaw", avatar: "👩‍🏫", background: "Senior Tutor, publicly feuding with the Master.", motive: "The Master was blocking her bid to succeed him.", alibi: "I was in the Combination Room until 8:30, then I rearranged the place cards for the speech.", personality: "Formidable, sharp-tongued, openly ambitious.", questions: [["Why did you move the place cards?", "At half past eight, so the Master would sit at the centre for his speech."], ["Who knew about the change?", "Only the Master and the Bursar. I told no one else."], ["You were feuding with the Master.", "Publicly. If I'd wanted him gone, I'd have beaten him at the next election."]] },
    { id: "s2", portrait: "portraits/40-s2.jpg", name: "Peter Graves", avatar: "🧑‍💼", background: "Deputy Bursar.", motive: "The Master had no quarrel with him — as far as anyone knew.", alibi: "I borrowed the hall key briefly to check the lectern microphone before dinner.", personality: "Mild, eager, perpetually anxious.", questions: [["Why did you borrow the hall key?", "To check the lectern microphone before dinner."], ["Was the Bursar unhappy with you?", "We had a few questions about the accounts. Routine."], ["What did you say when the Master collapsed?", "I don't remember. Something foolish — I was in shock."]] },
    { id: "s3", portrait: "portraits/40-s3.jpg", name: "Lady Constance Wray", avatar: "👒", background: "The Master's wife.", motive: "She inherits his considerable private fortune.", alibi: "I was at the drinks reception in the Fellows' Garden.", personality: "Gracious, reserved and very hard to read.", questions: [["Where were you before dinner?", "At the reception in the Fellows' Garden from half past seven."], ["You inherit your husband's fortune.", "I would gladly give it back for him."], ["Did you notice anyone at the table?", "Mr Graves went white the moment Gideon sat down at the Bursar's place."]] },
    { id: "s4", portrait: "portraits/40-s4.jpg", name: "Chef Marco Bellandi", avatar: "👨‍🍳", background: "Head of the college kitchen.", motive: "The Master wanted to replace him with outside caterers.", alibi: "I laid the high table at 7:15 and went straight back to my kitchen.", personality: "Volatile, passionate, proud.", questions: [["When did you lay the high table?", "At quarter past seven, every glass polished and empty. Then back to my kitchen."], ["The Master wanted to replace you.", "With caterers who can't make gravy. I'd have won that fight with my cooking."], ["Who went into the hall after you?", "Only someone with the key. The hall was locked from half past seven."]] },
    { id: "s5", portrait: "portraits/40-s5.jpg", name: "Professor Alan Rusk", avatar: "👨‍🦳", background: "Fellow in History and the Master's oldest rival.", motive: "The Master once ruined his chance of a professorship.", alibi: "I was at the reception and came in with everyone else.", personality: "Acerbic, bitter, wonderfully indiscreet.", questions: [["Where were you before dinner?", "At the reception, talking indiscreetly, as usual."], ["The Master ruined your professorship.", "Twenty years ago. I've enjoyed hating him far too much to stop now."], ["Did you see the seating plan?", "Everyone got it at six. The Bursar at seat five, the Master at three."]] }
  ],
  clues: [
    { id: "c1", photo: "evidence/40.jpg", icon: "🧪", title: "The Glass at Seat 5", text: "The poison was in the empty glass already set at seat 5 before wine was poured at 8:45. The Master was sitting at seat 5.", links: ["c2"] },
    { id: "c2", icon: "🗺️", title: "The Printed Seating Plan", text: "The plan printed and circulated at 6 PM shows: seat 3 — the Master; seat 5 — the Bursar, Dr. Lionel Hale.", links: ["c1", "c3"] },
    { id: "c3", icon: "🪧", title: "The 8:30 Change", text: "At 8:30, the butler watched Dr. Shaw swap the place cards for seats 3 and 5 so the Master would sit at the centre for his speech. She told only the Master and the Bursar.", links: ["c2"] },
    { id: "c4", icon: "🗝️", title: "Hall Key Log", text: "The hall was locked from 7:30 to 8:30. The key was signed out once: Peter Graves, 7:50–8:05, 'to check the lectern microphone'.", links: ["c5"] },
    { id: "c5", icon: "🎙️", title: "The Sound Technician", text: "The technician tested the lectern microphone at 7:00 and left it working. 'Nobody needed to check it again — nobody asked me to.'", links: ["c4"] },
    { id: "c6", icon: "📧", title: "The Bursar's Email", text: "At 5 PM the Bursar emailed Peter Graves: 'Tomorrow I take the accounts to the Governing Body. Your discrepancies will need explaining.'" },
    { id: "c7", icon: "🥂", title: "The Reception", text: "Photographs place Lady Wray, Professor Rusk and Dr. Shaw at the Garden reception or in the Combination Room from 7:30 until 8:30. Chef Bellandi's kitchen staff confirm he never left the kitchen after 7:20." },
    { id: "c8", icon: "😨", title: "The Words at the Table", text: "When the Master collapsed, a guest heard Peter Graves whisper: 'No — no, that's not his seat.'" }
  ],
  challenges: [
    { type: "choice", skill: "Logical Elimination", prompt: "The poisoned glass was set at seat 5 before 8:30. According to the printed plan, who was meant to sit there?", options: ["The Master", "The Bursar, Dr. Hale", "Dr. Shaw", "Lady Wray"], answer: 1, insight: "Until 8:30, seat 5 was the Bursar's. The poison was prepared for him — the Master only moved there at the last minute." },
    { type: "multi", skill: "Motive Analysis", prompt: "Who knew, before the meal, that the Master would sit at seat 5?", options: ["Dr. Imelda Shaw", "Peter Graves", "Lady Wray", "The Bursar, Dr. Hale", "Professor Rusk"], answer: [0, 3], insight: "Only Dr. Shaw (who made the change) and the Bursar were told. A poisoner who knew would never target seat 5 by mistake — and a poisoner aiming at the Master would have used seat 3 before 8:30." },
    { type: "order", skill: "Timeline Reconstruction", prompt: "Order the evening.", items: ["The Bursar emails Graves about the discrepancies", "The seating plan is circulated", "The chef lays the high table", "Graves borrows the hall key", "Dr. Shaw swaps the place cards", "Wine is poured", "The Master collapses"], insight: "Graves learned at 5 PM that the Bursar would expose him the next day. He was alone in the locked hall at 7:50 — before the card swap he knew nothing about." },
    { type: "choice", skill: "Contradiction Detection", prompt: "Which exhibit undermines Graves's reason for borrowing the hall key?", options: ["The seating plan", "The sound technician's statement", "The reception photographs", "The kitchen staff's account"], answer: 1, insight: "The microphone had been tested and left working at 7:00. Nobody needed it checked — Graves needed fifteen minutes alone with the glasses." }
  ],
  motives: ["To silence the Bursar before the discrepancies were exposed", "To clear the way to become Master", "To inherit a private fortune", "To keep a position in the kitchen"],
  methods: ["Poisoned the glass at the Bursar's printed seat while alone in the locked hall, unaware the place cards would be swapped", "Poisoned the Master's glass while swapping the place cards", "Poisoned the decanter during the toasts"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Peter Graves had been taking money from the college, and at 5 PM the Bursar told him the game was up. Graves studied the printed seating plan: the Bursar at seat 5. At 7:50 he borrowed the hall key with a story about the microphone and poisoned the empty glass at seat 5.\n\nHe never knew that at 8:30 Dr. Shaw would swap the cards to put the Master at the centre. The Master took the Bursar's seat — and the Bursar's glass. 'That's not his seat,' Graves whispered, and in that moment gave himself away.",
    innocent: { s1: "Dr. Shaw knew the Master would be at seat 5 — so if she'd wanted him dead she'd have had no reason to doctor that glass before the swap; she was in the Combination Room until 8:30.", s3: "Lady Wray was photographed at the reception and never had the hall key.", s4: "The chef laid untainted glasses at 7:15 and never left his kitchen afterwards.", s5: "Professor Rusk was at the reception and had no access to the locked hall." },
    keyClues: ["c2", "c3", "c4", "c6", "c8"],
    pitfalls: ["Don't assume the victim was the target. Ask who the trap was set for.", "The person with the loudest grudge against the victim had no reason to poison that glass."]
  }
},

/* =========================== MASTER DETECTIVE =========================== */
{
  id: 41,
  title: "The Sealed Studio",
  tier: "Master Detective",
  category: "Locked-Room Art Theft",
  scene: "🖌️",
  sceneImage: "scenes/41.jpg",
  location: "Voss House, the North Studio",
  time: "Friday night, midnight to 7 AM",
  incident: "A painter's final masterpiece vanished from a studio locked with the only key at her bedside.",
  story: "Elena Voss finished 'The Drowned Orchard' on Friday — the painting her dealer calls the best of her career. At midnight she locked the North Studio, carried the only key upstairs and put it on her bedside table, as she has every night for twenty years.\n\nAt seven on Saturday morning the key was exactly where she had left it. The studio door was still locked. The barred window was untouched. The easel was empty.\n\nFive people were in or near Voss House that night. Each will tell you, truthfully, that they could not have opened that door. One of them never needed to.",
  suspects: [
    { id: "s1", portrait: "portraits/41-s1.jpg", name: "Mara Quinn", avatar: "👩‍🎨", background: "Elena's live-in studio assistant; her room is next to the studio.", motive: "She believes Elena takes credit for her work on the backgrounds.", alibi: "I've never touched a tool in my life. I couldn't take a door apart if I tried.", personality: "Devoted, quiet, intensely private.", questions: [["Could you have opened the studio?", "I've never touched a tool in my life. I couldn't take a door apart if I tried."], ["Who asked for the studio door to be rehung?", "Elena wanted it opening outward. I only signed the work order on her behalf."], ["Did you hear anything in the night?", "Nothing. I sleep very soundly."]] },
    { id: "s2", portrait: "portraits/41-s2.jpg", name: "Felix Voss", avatar: "🧑", background: "Elena's nephew, staying in the guest wing.", motive: "He's in debt and stands to inherit the studio's contents.", alibi: "I was asleep in the guest wing all night.", personality: "Charming, idle and always short of money.", questions: [["Where were you last night?", "Asleep in the guest wing all night. My sleep tracker's very boring reading."], ["You inherit the studio's contents.", "One day. I'd rather inherit a painting than steal one."], ["How would you reach the studio from the guest wing?", "Across the landing — past the motion light that blinds you every time."]] },
    { id: "s3", portrait: "portraits/41-s3.jpg", name: "Tomas Brandt", avatar: "🧑‍🔧", background: "Village carpenter who rehung the studio door last month.", motive: "Elena hasn't paid his last invoice.", alibi: "I was at the pub quiz and then home with my wife.", personality: "Big, gentle, proud of his workmanship.", questions: [["Why was the studio door rehung?", "The work order said to make it open outward, per Ms Voss. Signed by Miss Quinn."], ["Where were you last night?", "At the pub quiz until half twelve, then home with my wife."], ["Is it hard to take that door off?", "Not if you know how. I showed Miss Quinn how the pins tap out — thirty seconds."]] },
    { id: "s4", portrait: "portraits/41-s4.jpg", name: "Dominic Hale", avatar: "🕴️", background: "Elena's dealer, who visited for dinner.", motive: "He's been pushing Elena to sell the painting privately.", alibi: "I left by taxi at eleven.", personality: "Smooth, persuasive, impatient.", questions: [["When did you leave Voss House?", "By taxi at two minutes past eleven. The receipt's in my wallet."], ["You wanted Elena to sell privately.", "To a collector I'd introduce, for a fee. Not to a thief."], ["Who else wanted the painting?", "A collector emailed me asking whether anyone in the house might 'arrange' a private sale. I said no."]] },
    { id: "s5", portrait: "portraits/41-s5.jpg", name: "Odile Marchand", avatar: "👩‍🦱", background: "Rival painter staying at the village inn.", motive: "She and Elena have feuded for decades.", alibi: "I never left the inn.", personality: "Grand, theatrical and endlessly bitter.", questions: [["Where were you last night?", "At the village inn. The night porter guards the only door like a dragon."], ["You and Elena have feuded for decades.", "Forty years of glorious hatred. Stealing her painting would end the fun."], ["Who knows Elena's studio best?", "Her assistant. The girl paints Elena's backgrounds and never gets a word of credit."]] }
  ],
  clues: [
    { id: "c1", icon: "🔑", title: "The Locked Room", text: "The studio door was locked, its only key on Elena's bedside table. The window bars are cemented in and untouched. There is no other way in." },
    { id: "c2", photo: "evidence/41.jpg", icon: "🔩", title: "The Hinges", text: "The studio door opens outward, so its hinges are on the corridor side. All three hinge pins show fresh scratches and a smear of graphite grease. A door whose pins are lifted out can be removed whole, lock and all.", links: ["c1", "c3"] },
    { id: "c3", icon: "📋", title: "The Work Order", text: "Last month's work order reads: 'Rehang studio door to open OUTWARD — per Ms Voss. Signed M. Quinn (on behalf).' Elena says she never asked for any such change.", links: ["c2", "c9"] },
    { id: "c4", icon: "🛢️", title: "Tomas's Grease", text: "The graphite grease is the brand Tomas uses. He left a tin in the studio cupboard after the job; it is now half empty. Tomas was at the pub quiz until 12:30, then at home — his wife and a neighbour confirm." },
    { id: "c5", icon: "💡", title: "Motion Sensors", text: "Sensor A, covering the studio door, triggered at 1:42 and 1:58 AM. Sensor B, on the landing between the guest wing and the studio corridor, did not trigger all night.", links: ["c6"] },
    { id: "c6", icon: "🗺️", title: "House Plan", text: "The studio corridor holds only two rooms: the studio and Mara's bedroom. Anyone coming from the guest wing or the stairs must pass Sensor B.", links: ["c5"] },
    { id: "c7", icon: "⌚", title: "Felix's Watch", text: "Felix's sleep tracker records him asleep from 11:30 PM to 7:05 AM, with a steady resting heart rate." },
    { id: "c8", icon: "🚕", title: "The Visitors", text: "Dominic's taxi receipt shows an 11:02 PM pick-up and a hotel drop-off 40 minutes away. The inn's night porter sat at the only door all night and says Odile never came down." },
    { id: "c9", icon: "🗣️", title: "The Carpenter Remembers", text: "Tomas: 'Miss Quinn asked how the pins came out. Took me thirty seconds to show her — you just tap them up from below.'", links: ["c3"] },
    { id: "c10", icon: "📧", title: "A Collector's Email", text: "On Mara's laptop: 'Delivery of the Orchard on Sunday, as discussed. Funds on receipt. Discretion assured.'" }
  ],
  challenges: [
    { type: "choice", skill: "Logical Elimination", prompt: "How was the 'locked room' entered?", options: ["With a copy of the key", "Through the barred window", "By lifting the whole door off its outward-facing hinges", "The painting was taken before midnight"], answer: 2, insight: "The lock never needed opening. With the hinges on the corridor side, tapping out three pins lets the door come away, lock and all." },
    { type: "multi", skill: "Alibi Verification", prompt: "Sensor A fired at the studio door, but Sensor B never fired. Who could have reached the studio door that night?", options: ["Mara Quinn", "Felix Voss", "Tomas Brandt", "Dominic Hale", "Odile Marchand"], answer: [0], insight: "Anyone coming from the guest wing or the stairs would have triggered Sensor B. Only someone already in the studio corridor — Mara, in the room next door — could reach it unseen." },
    { type: "match", skill: "Evidence Matching", prompt: "Match each exhibit to what it establishes.", left: ["The work order", "The carpenter's memory", "The half-empty grease tin", "The collector's email"], right: ["The hinge change was Mara's idea, not Elena's", "Mara learned how to remove the pins", "The grease came from the studio cupboard, not Tomas's van", "Mara had a buyer waiting"], answer: [0, 1, 2, 3], insight: "Preparation, knowledge, means and motive all lead to the same person." },
    { type: "choice", skill: "Misleading Statement", prompt: "Mara says: 'I've never touched a tool in my life.' What does this hide?", options: ["Nothing — it clears her", "That a carpenter did the skilled work for her a month earlier, and lifting hinge pins needs no real tools", "That she is a trained carpenter", "That Tomas stole the painting"], answer: 1, insight: "She arranged for a professional to set up the trick, and had him teach her the only step left: tapping out three pins." }
  ],
  motives: ["To sell the painting to a private collector, feeling their own work had gone uncredited", "To inherit and sell the studio's contents", "To get paid for an outstanding invoice", "To ruin a lifelong rival"],
  methods: ["Had the door rehung to open outward weeks earlier, then lifted it off its hinges at night, took the painting and rehung the door", "Copied the key from Elena's bedside", "Climbed in through the window and replaced the bars"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Mara Quinn had painted the backgrounds of Elena's best pictures for years, unseen and unthanked. When a collector offered to buy 'The Drowned Orchard', she prepared carefully. A month ago she signed a work order 'on behalf' of Elena to have the studio door rehung to open outward, putting its hinges in the corridor — and asked the carpenter to show her how the pins came out.\n\nAt 1:42 AM she stepped from her room to the studio door, greased and tapped out the pins with the carpenter's own tin, lifted the locked door aside, took the painting and rehung the door by 1:58. The key never left Elena's bedside. Mara never needed it.",
    innocent: { s2: "Felix would have triggered the landing sensor, and his tracker shows him asleep.", s3: "Tomas did the work in good faith from a forged work order and was home with his wife.", s4: "Dominic left by taxi at 11:02.", s5: "The inn's night porter watched its only door all night." },
    keyClues: ["c2", "c3", "c5", "c6", "c9"],
    pitfalls: ["A locked door only protects a room if it can't be removed.", "The carpenter's grease points at him — but grease left in a cupboard can be used by anyone."]
  }
},
{
  id: 42,
  title: "The Whispering Guides",
  tier: "Master Detective",
  category: "Museum Mystery",
  scene: "🎧",
  sceneImage: "scenes/42.jpg",
  location: "Royal Albion Museum, Egyptian Galleries 8–10",
  time: "Sunday, 2:45–3:30 PM",
  incident: "A gold funerary mask vanished from a gallery closed for refurbishment.",
  story: "Gallery 9 of the Royal Albion Museum is closed for refurbishment, its treasures still in their cases behind a contractor's door. At 2:45 PM on Sunday the contractor locked that door and went on his break. At 3:30 he came back. The small gold mask of Lady Merit-Ra was gone; the door's broken latch, he admits, can be slipped with a card.\n\nEvery visitor carries an audio guide. Every guide quietly logs which gallery it is in, twice a minute. Those logs have already exposed two people as liars.\n\nThe trouble is, lying isn't the same as stealing.",
  suspects: [
    { id: "s1", portrait: "portraits/42-s1.jpg", name: "Hugh Dane", avatar: "🧔", background: "Museum patron and trustee.", motive: "He recently lost a fortune on bad investments.", alibi: "I was in the café with Mrs. Ross from two until four.", personality: "Genial, worldly, suddenly evasive.", questions: [["Where were you this afternoon?", "In the café with Mrs Ross from two until four."], ["The café has no record of you.", "Then we were… elsewhere. Somewhere private. It's nobody's business."], ["Did you go near Gallery 9?", "Never. We didn't leave the dark the entire afternoon."]] },
    { id: "s2", portrait: "portraits/42-s2.jpg", name: "Clara Ross", avatar: "👩", background: "Fellow trustee, married — though not to Mr. Dane.", motive: "She has argued the museum should sell 'duplicate' pieces.", alibi: "I was in the café with Mr. Dane the whole afternoon.", personality: "Poised, cool, protective of her reputation.", questions: [["Where were you this afternoon?", "In the café with Mr Dane, the whole afternoon."], ["Your audio guide was in the cinema.", "Very well. We were in the documentary cinema. Please don't tell my husband."], ["You want the museum to sell duplicates.", "I've argued it at every trustees' meeting. Openly."]] },
    { id: "s3", portrait: "portraits/42-s3.jpg", name: "Bob Kemp", avatar: "👷", background: "Refurbishment contractor working in Gallery 9.", motive: "His firm is behind on payments.", alibi: "I was on my break at the loading bay.", personality: "Blunt, practical, embarrassed about the latch.", questions: [["When did you lock Gallery 9?", "At quarter to three, after my usual photo of the room. Then lunch at the loading bay."], ["Is the latch secure?", "It's broken. A card slips it. I've reported it twice."], ["Who could get into Gallery 9 from Gallery 8?", "Anyone standing right by the door, once I'd gone."]] },
    { id: "s4", portrait: "portraits/42-s4.jpg", name: "Iris Lowe", avatar: "🧑‍🏫", background: "Volunteer at the information desk.", motive: "She has a key card for staff corridors.", alibi: "I was at the information desk all afternoon.", personality: "Kind, chatty and slightly deaf.", questions: [["Where were you this afternoon?", "At the information desk. Fourteen enquiries between half two and half three."], ["You have a staff corridor card.", "It opens staff doors, not refurbishment doors. Bob's padlock is on those."], ["Anything unusual?", "A visiting Egyptologist asked me twice which galleries were Egyptian. He wanted to see 'all of them'."]] },
    { id: "s5", portrait: "portraits/42-s5.jpg", name: "Dr. Stefan Kord", avatar: "🧑‍🔬", background: "Visiting Egyptologist.", motive: "He has published letters arguing the mask was taken unlawfully and must be returned.", alibi: "I spent the afternoon in the Egyptian galleries.", personality: "Intense, principled, very persuasive.", questions: [["Where were you this afternoon?", "In the Egyptian galleries."], ["You believe the mask should be returned.", "I have written so publicly. It was taken unlawfully, and the world should know it."], ["What was in your bag at the exit?", "Books, and a large exhibition catalogue. Scholars carry a great deal of paper."]] }
  ],
  clues: [
    { id: "c1", icon: "📸", title: "The Contractor's Photo", text: "Bob photographed Gallery 9 at 2:45 PM before locking up, as he does every break. The mask is in its case." },
    { id: "c2", icon: "📡", title: "How the Guides Log", text: "Each gallery has a beacon. Guides record the nearest beacon every 30 seconds. Gallery 9's beacon is switched off during the refurbishment, so a guide inside Gallery 9 records nothing.", links: ["c3"] },
    { id: "c3", icon: "📈", title: "Dr. Kord's Guide", text: "Gallery 8 until 2:52 PM. No records from 2:52 to 3:21. Gallery 10 from 3:21 PM.", links: ["c2", "c4"] },
    { id: "c4", icon: "🗺️", title: "Gallery Layout", text: "Galleries 8 and 10 are joined directly only through Gallery 9. The other route runs through the central atrium, whose beacon would record any guide passing.", links: ["c3"] },
    { id: "c5", icon: "🎬", title: "The Trustees' Guides", text: "Hugh Dane's and Clara Ross's guides both sit in Gallery 3 — the darkened documentary cinema — continuously from 2:10 to 3:55.", links: ["c6"] },
    { id: "c6", icon: "☕", title: "Café Till Roll", text: "The café recorded no order from either trustee on Sunday. Confronted, both admit they 'spent the afternoon together somewhere private' and lied to protect their marriages.", links: ["c5"] },
    { id: "c7", icon: "🚚", title: "Loading Bay Camera", text: "Bob Kemp is visible on the loading bay camera from 2:46 to 3:29, eating lunch and on his phone." },
    { id: "c8", icon: "ℹ️", title: "Information Desk", text: "Iris logged fourteen visitor enquiries between 2:30 and 3:30, one every few minutes." },
    { id: "c9", photo: "evidence/42.jpg", icon: "👜", title: "Exit Search", text: "At 4:10 the exit guard checked Kord's tote bag: 'just books and a big exhibition catalogue'. That evening a hollowed-out catalogue with gold-leaf flecks was found in a bin outside the museum." }
  ],
  challenges: [
    { type: "choice", skill: "Motive Analysis", prompt: "Dane and Ross lied about being in the café. What does their lie tell you?", options: ["They stole the mask together", "They had something to hide — but the guide logs show what it was, and it wasn't theft", "Their guides were swapped", "One of them is covering for the other"], answer: 1, insight: "A lie reveals a secret, not necessarily a crime. Their guides never left the cinema; their secret was each other." },
    { type: "choice", skill: "Pattern Recognition", prompt: "What does the 29-minute gap in Dr. Kord's log mean?", options: ["His guide's battery died", "He was inside Gallery 9, where the beacon is off", "He went to the atrium", "He handed his guide to someone else"], answer: 1, insight: "Gallery 8 and Gallery 10 meet only through Gallery 9 — and any other route would show the atrium beacon. Silence means Gallery 9." },
    { type: "multi", skill: "Alibi Verification", prompt: "Who is confirmed elsewhere from 2:52 to 3:21?", options: ["Hugh Dane", "Clara Ross", "Bob Kemp", "Iris Lowe", "Dr. Stefan Kord"], answer: [0, 1, 2, 3], insight: "The trustees were in the cinema, Bob at the loading bay, Iris at her desk. Only Dr. Kord has an unexplained half hour." },
    { type: "choice", skill: "Misleading Statement", prompt: "Kord says: 'I spent the afternoon in the Egyptian galleries.' Why is this true but misleading?", options: ["He was in the Roman galleries", "Gallery 9 is an Egyptian gallery too — the one he doesn't mention", "He left the museum", "It's fully honest"], answer: 1, insight: "Galleries 8, 9 and 10 are all Egyptian. His statement covers the closed gallery without naming it." }
  ],
  motives: ["To return the mask to where they believed it had been unlawfully taken from", "To sell the mask to recover investment losses", "To prove the museum should sell 'duplicate' pieces", "To cover a firm's debts"],
  methods: ["Slipped the broken latch from Gallery 8, took the mask during the contractor's break and smuggled it out inside a hollowed catalogue", "Took the mask during the cinema screening using a staff key card", "Removed it while working and hid it in the loading bay"],
  solution: {
    culprit: "s5", motive: 0, method: 0,
    summary: "Dr. Stefan Kord had spent years arguing that Lady Merit-Ra's mask was taken unlawfully and should be returned. On Sunday, he decided to return it himself.\n\nWhen the contractor went on break at 2:45, Kord waited in Gallery 8, slipped the broken latch at 2:52 and entered Gallery 9, where the dead beacon left his guide silent. He took the mask, hid it in a hollowed exhibition catalogue and walked out into Gallery 10 at 3:21. The two trustees who lied that afternoon were only hiding an affair.",
    innocent: { s1: "Dane lied about the café, but his guide never left the cinema.", s2: "Ross shared Dane's lie and his alibi; her guide shows the cinema throughout.", s3: "Bob's lunch is on the loading bay camera from 2:46 to 3:29.", s4: "Iris logged enquiries every few minutes at the desk." },
    keyClues: ["c2", "c3", "c4", "c9"],
    pitfalls: ["Catching a liar is not the same as catching a thief — find out what the lie was protecting.", "Silence in a log can be the loudest evidence of all."]
  }
},
{
  id: 43,
  title: "The Blackmailer's Ledger",
  tier: "Master Detective",
  category: "Blackmail",
  scene: "📒",
  sceneImage: "scenes/43.jpg",
  location: "No. 9 Laurel Crescent & the Albion Club",
  time: "Tuesday, 9:00–10:30 PM",
  incident: "A blackmailer's safe was opened and his evidence stolen — by one of his five victims.",
  story: "Silas Crowe made his living from other people's secrets. On Tuesday night, while he dined at the Albion Club, someone opened the safe in his study at No. 9 Laurel Crescent and took every photograph, letter and negative he owned.\n\nCrowe, with remarkable nerve, reported the burglary. The police found what he hadn't meant them to: a photocopy of his pocket ledger, hidden in a drawer, listing five clients in a simple code, with payments, dates and — for one of them — a meeting that very evening.\n\nThe safe was opened at the first attempt. Whoever did it knew the combination. Crowe swears he told no one. He may not have needed to.",
  suspects: [
    { id: "s1", portrait: "portraits/43-s1.jpg", name: "Lady Ottoline Marsh", avatar: "👒", background: "Society hostess with a scandal in her past.", motive: "Crowe holds letters that could end her marriage.", alibi: "I was in Bath for the week.", personality: "Grand, brittle and fiercely proud.", questions: [["Where were you on Tuesday?", "In Bath for the whole week. The hotel will confirm every night."], ["Crowe had letters of yours.", "Letters that could end my marriage. I paid him to keep them quiet, not to steal them back."], ["Who else did Crowe meet?", "He boasted of 'a dinner on Tuesday' with a builder who'd 'pay handsomely'."]] },
    { id: "s2", portrait: "portraits/43-s2.jpg", name: "Judge Barnaby Kerr", avatar: "👨‍⚖️", background: "Senior judge.", motive: "Crowe has photographs from his youth that would end his career.", alibi: "I was at a Law Society dinner until eleven.", personality: "Imposing, cautious, deeply rattled.", questions: [["Where were you on Tuesday evening?", "At the Law Society dinner until eleven, under a portrait of myself."], ["Your payment was the largest.", "Because my secret was the worst. Fear isn't the same as opportunity."], ["How did Crowe keep his records?", "In a little black book. He'd tap it at you, smiling."]] },
    { id: "s3", portrait: "portraits/43-s3.jpg", name: "Dr. Fiona Ashe", avatar: "👩‍⚕️", background: "Hospital consultant.", motive: "Crowe knows about an old prescribing error.", alibi: "I was on night duty from eight.", personality: "Capable, exhausted, guarded.", questions: [["Where were you on Tuesday evening?", "On night duty from eight, with two nurses beside me."], ["What did Crowe hold over you?", "An old prescribing error. I've reported it myself since."], ["Did you know his safe combination?", "No. He hinted it was a date that 'started everything'."]] },
    { id: "s4", portrait: "portraits/43-s4.jpg", name: "Rev. Hugh Tolland", avatar: "⛪", background: "Parish vicar.", motive: "Crowe knows about a gambling debt paid from church funds — since repaid.", alibi: "I led evensong and then the parish meeting until half ten.", personality: "Gentle, ashamed, honest to a fault.", questions: [["Where were you on Tuesday evening?", "Evensong, then the parish meeting until half past ten. Thirty parishioners."], ["What did Crowe know about you?", "A gambling debt I paid from church funds — and repaid, every penny."], ["Do you know where Crowe lives?", "No. 9 Laurel Crescent. One of his victims lives on the same street, I'm told."]] },
    { id: "s5", portrait: "portraits/43-s5.jpg", name: "Ned Quarry", avatar: "🧑‍💼", background: "Property developer.", motive: "Crowe has evidence of bribes Ned paid to a planning officer.", alibi: "I had a drink with Crowe at the club, left at 9:40 and went straight home.", personality: "Bluff, self-made, used to winning.", questions: [["Where were you on Tuesday evening?", "I had a drink with Crowe at the club, left at twenty to ten and went straight home."], ["Where is home?", "Laurel Crescent."], ["Did Crowe show you anything at dinner?", "He waved his little notebook about. Men like Crowe enjoy an audience."]] }
  ],
  clues: [
    { id: "c1", photo: "evidence/43.jpg", icon: "📒", title: "The Ledger Copy", text: "PN — £500 — paid 3 Jan.  CL — £2,000 — paid 14 Feb.  GB — £300 — paid 2 Mar.  IU — £800 — paid 9 Mar.  OR — £1,200 — MEETING Tue 9 PM, Albion.", links: ["c2"] },
    { id: "c2", icon: "🔤", title: "Crowe's Habit", text: "A letter in Crowe's hand to an old associate: 'I never write a name. I just move each letter one step along — nobody ever thinks to try.'", links: ["c1"] },
    { id: "c3", icon: "🔢", title: "The Combination", text: "Under questioning Crowe admits his safe combination is 'the date of my first payment' — written as day and month, four digits.", links: ["c1", "c5"] },
    { id: "c4", icon: "🔐", title: "Safe Log", text: "The safe's electronic lock records one entry, correct at the first attempt, at 10:05 PM." },
    { id: "c5", icon: "🍷", title: "The Waiter", text: "At the Albion at about 9:15, the waiter saw Crowe take a small black book from his pocket, open it at the first page and show it to his companion, laughing.", links: ["c3"] },
    { id: "c6", icon: "🏘️", title: "Laurel Crescent", text: "The club is fifteen minutes' walk from No. 9 Laurel Crescent. Ned Quarry lives at No. 14 Laurel Crescent." },
    { id: "c7", icon: "🧾", title: "The Club Book", text: "The Albion's book shows Crowe and Ned Quarry dining from 9:00; Quarry signed out at 9:40. Crowe stayed until 10:45." },
    { id: "c8", icon: "✔️", title: "Other Alibis", text: "Lady Marsh's Bath hotel confirms her all week. The Law Society seating plan and photos place Judge Kerr at dinner. The hospital rota and two nurses confirm Dr. Ashe. Thirty parishioners saw Rev. Tolland chair the meeting until 10:30." },
    { id: "c9", icon: "💰", title: "The Judge's Payment", text: "The largest payment in the ledger — £2,000 — belongs to the code 'CL'. A large payment shows desperation, but not opportunity." }
  ],
  challenges: [
    { type: "match", skill: "Pattern Recognition", prompt: "Move each letter one step back to decode the ledger. Match each code to the victim.", left: ["PN", "CL", "GB", "IU", "OR"], right: ["Ottoline Marsh", "Barnaby Kerr", "Fiona Ashe", "Hugh Tolland", "Ned Quarry"], answer: [0, 1, 2, 3, 4], insight: "P→O, N→M: Ottoline Marsh. C→B, L→K: Barnaby Kerr. G→F, B→A: Fiona Ashe. I→H, U→T: Hugh Tolland. O→N, R→Q: Ned Quarry." },
    { type: "choice", skill: "Evidence Matching", prompt: "What was the safe combination, and who could have learned it?", options: ["1402 — the Judge, who paid the most", "0301 — whoever saw the ledger's first page", "0903 — the vicar", "It can't be worked out"], answer: 1, insight: "The first payment was 3 January: 0301. The waiter watched Crowe show the first page of his ledger to his dinner companion." },
    { type: "order", skill: "Timeline Reconstruction", prompt: "Order Tuesday evening.", items: ["Crowe and Quarry sit down to dinner", "Crowe shows the first page of his ledger", "Quarry signs out of the club", "The safe at No. 9 is opened", "Crowe leaves the club"], insight: "Quarry left at 9:40; a fifteen-minute walk puts him in Laurel Crescent by 9:55 — ten minutes before the safe opened at the first attempt." },
    { type: "choice", skill: "Misleading Statement", prompt: "Quarry says he 'went straight home' after the club. What makes this misleading?", options: ["He went to a bar", "Home is on the same street as Crowe's house", "He went to Bath", "He never went to the club"], answer: 1, insight: "No. 14 Laurel Crescent is a few doors from No. 9. 'Straight home' took him straight past the safe." }
  ],
  motives: ["To destroy evidence of the bribes Crowe was using against them", "To recover letters that could end a marriage", "To protect a position on the bench", "To end payments over an old church-funds debt"],
  methods: ["Learned the combination when Crowe showed off the ledger's first page at dinner, then walked home to Laurel Crescent and opened the safe", "Hired a safecracker while at a dinner", "Bribed Crowe's housekeeper for the combination"],
  solution: {
    culprit: "s5", motive: 0, method: 0,
    summary: "Ned Quarry was summoned to the Albion on Tuesday to make his payment. Over dinner, Crowe gloated — he opened his little black book at the first page and showed Quarry his list. Quarry noticed the first date: 3 January. And Crowe, vain as ever, had joked about his combination before.\n\nQuarry signed out at 9:40 and walked fifteen minutes home to Laurel Crescent — past No. 9. At 10:05 he entered 0301 and the safe opened first time. He took everything. When he said he'd gone 'straight home', it was true: he just didn't mention whose house he called at on the way.",
    innocent: { s1: "Lady Marsh was in Bath all week.", s2: "Judge Kerr's large payment shows desperation, but he was at the Law Society dinner.", s3: "Dr. Ashe was on night duty with two nurses.", s4: "Thirty parishioners saw Rev. Tolland chair the meeting until 10:30." },
    keyClues: ["c1", "c2", "c3", "c5", "c6"],
    pitfalls: ["The biggest payer has the biggest fear — but fear needs opportunity.", "A code that seems hard is often one simple rule applied consistently."]
  }
},
{
  id: 44,
  title: "The Psalter of St. Cuthbald",
  tier: "Master Detective",
  category: "Historical Artefact Theft",
  scene: "⛪",
  sceneImage: "scenes/44.jpg",
  location: "St. Cuthbald's Abbey, the Library",
  time: "Thursday, 3:15–8:20 PM",
  incident: "A 12th-century illuminated psalter was replaced by a guesthouse hymnal.",
  story: "The monks of St. Cuthbald's have guarded their psalter for nine hundred years. Its gold-leaf pages are kept in a locked box in the abbey library, and Brother Anselm, the librarian, checks it twice a day.\n\nAt 3:15 PM on Thursday the psalter lay in its box. At 8:20 PM Brother Anselm lifted the lid and found a cheap hymnal from the guesthouse, stamped 'Room 4'.\n\nFour guests were on retreat at the abbey, and one brother was in the infirmary. The abbey's day runs by the bells of its services, and so does its security. To find the thief, you'll need to know where the key goes when the monks go to pray.",
  suspects: [
    { id: "s1", portrait: "portraits/44-s1.jpg", name: "Julius Penhaligon", avatar: "🧐", background: "Retreat guest, Room 1 — a famous collector of medieval books.", motive: "He once offered the abbey a fortune for the psalter.", alibi: "I read the lesson aloud at Vespers. The whole church heard me.", personality: "Pompous, scholarly and greedy for beautiful books.", questions: [["Where were you during Vespers?", "Reading the lesson aloud. The whole church heard me."], ["You once offered a fortune for the psalter.", "Openly, by letter. Collectors offer; we don't pilfer."], ["Who wasn't at Vespers?", "I didn't see Miss Carey in the pews. Then again, I was reading."]] },
    { id: "s2", portrait: "portraits/44-s2.jpg", name: "Helen Carey", avatar: "👩", background: "Retreat guest, Room 2 — says she is 'recovering from burnout'.", motive: "Unknown — she is reticent about her life.", alibi: "I attended Vespers. My name is in the register.", personality: "Quiet, watchful, polite to a fault.", questions: [["Did you attend Vespers?", "Yes. My name is in the register."], ["What brings you to the abbey?", "I'm recovering from burnout. Silence helps."], ["Do you know anyone in the book trade?", "My family has dealt in books for years. It's a common enough business."]] },
    { id: "s3", portrait: "portraits/44-s3.jpg", name: "Mrs. Agatha Hart", avatar: "👵", background: "Retreat guest, Room 4 — a widow on her annual retreat.", motive: "The hymnal in the box came from her room.", alibi: "I sat in the front pew at Vespers, as I always do.", personality: "Devout, kindly, a little deaf.", questions: [["Where were you during Vespers?", "In the front pew, as I always am."], ["Your hymnal was found in the psalter box.", "My hymnal? It was on my bedside table this morning. The guest rooms are never locked."], ["Did you notice anything in the church?", "I'm a little deaf, dear, but I always look around. I didn't see Miss Carey."]] },
    { id: "s4", portrait: "portraits/44-s4.jpg", name: "Oliver Lowe", avatar: "🧑", background: "Retreat guest, Room 3 — a choral singer.", motive: "He has been in financial trouble since losing his job.", alibi: "I sang with the brothers in the choir at Vespers.", personality: "Earnest, musical, anxious.", questions: [["Where were you during Vespers?", "Singing with the brothers in the choir."], ["You've had money troubles.", "Since I lost my job. Singing is free."], ["Who uses the sacristy?", "The brothers bring vestments in through the cloister door. It's never locked."]] },
    { id: "s5", portrait: "portraits/44-s5.jpg", name: "Brother Jude", avatar: "🧑‍🦲", background: "Young monk confined to the infirmary with a fever.", motive: "He has privately questioned whether he should stay in the order.", alibi: "I was in bed in the infirmary.", personality: "Restless, troubled, sincere.", questions: [["Where were you on Thursday evening?", "In bed in the infirmary, with a fever. Brother Infirmarian sat with me."], ["You've doubted your vocation.", "I have. Doubt isn't theft."], ["Where does Brother Anselm keep the library key?", "On him, always — except during services. The Rule forbids keys in church, so it hangs in the sacristy."]] }
  ],
  clues: [
    { id: "c1", photo: "evidence/44.jpg", icon: "🗝️", title: "The Library Key", text: "Brother Anselm carries the library key at all times — except during services, when the Rule forbids keys in church, and he hangs it on a hook in the sacristy.", links: ["c2"] },
    { id: "c2", icon: "🔔", title: "Thursday's Services", text: "None 3:00–3:15. Vespers 6:00–6:20. Compline 8:00–8:20 — which Brother Anselm missed with a chill, keeping the key on him in his cell.", links: ["c1"] },
    { id: "c3", icon: "📜", title: "The Vespers Register", text: "Guests sign a register at the church door, using the chained pen kept there. Signatures for Vespers: Penhaligon, Carey, Hart, Lowe.", links: ["c4"] },
    { id: "c4", icon: "🖊️", title: "The Ink", text: "The chained pen writes in black. Three Vespers signatures are in black ink. Helen Carey's is in blue ballpoint — and the infirmarian saw her 'signing something by the church door' at about 6:25, after the service.", links: ["c3"] },
    { id: "c5", icon: "👁️", title: "In the Church", text: "The brothers confirm Penhaligon read the lesson at 6:10; Lowe sang in the choir throughout; Mrs. Hart was in the front pew. Nobody remembers seeing Ms. Carey." },
    { id: "c6", icon: "🚪", title: "The Sacristy Door", text: "The sacristy has a second door to the cloister, unlocked, used by the brothers to bring in vestments. From there the library is a two-minute walk." },
    { id: "c7", icon: "📕", title: "The Hymnal", text: "Guest rooms are never locked. The Room 4 hymnal was on Mrs. Hart's bedside table on Thursday morning, the cleaner says." },
    { id: "c8", icon: "🛏️", title: "The Infirmary", text: "The infirmarian sat with Brother Jude from 5 PM until 9 PM; he slept most of that time." },
    { id: "c9", icon: "📞", title: "A Call from the Guesthouse", text: "The guesthouse payphone log shows a call at 6:40 PM to a rare-book dealer's private number in London. The dealer's surname is Carey." }
  ],
  challenges: [
    { type: "choice", skill: "Timeline Reconstruction", prompt: "Combine the key's movements with Thursday's services. When could the psalter have been taken?", options: ["During None", "During Vespers, 6:00–6:20", "During Compline, 8:00–8:20", "Any time between 3:15 and 8:20"], answer: 1, insight: "The psalter was checked after None. During Compline the key was in Brother Anselm's cell. Only during Vespers did it hang unattended in the sacristy." },
    { type: "choice", skill: "Pattern Recognition", prompt: "Four names appear in the Vespers register. Which signature doesn't fit?", options: ["Penhaligon's", "Carey's — the only one not in the chained pen's black ink", "Hart's", "Lowe's"], answer: 1, insight: "Everyone who signed on the way in used the chained black pen. Carey's blue ballpoint signature was added after the service, as the infirmarian saw." },
    { type: "multi", skill: "Alibi Verification", prompt: "Who is confirmed inside the church during Vespers?", options: ["Julius Penhaligon", "Helen Carey", "Agatha Hart", "Oliver Lowe", "Brother Jude"], answer: [0, 2, 3], insight: "Penhaligon read the lesson, Hart sat in the front pew, Lowe sang. Brother Jude was in the infirmary — elsewhere, but cleared by the infirmarian. Nobody saw Carey." },
    { type: "choice", skill: "Motive Analysis", prompt: "Why was a hymnal from Room 4 left in the box?", options: ["Mrs. Hart swapped the books", "To match the psalter's weight and point suspicion at an unlocked guest room", "It was put there by mistake months ago", "Penhaligon wanted to frame Lowe"], answer: 1, insight: "Rooms are never locked. The thief took a book of similar size from someone else's room — making Mrs. Hart, in the front pew, the first suspect." }
  ],
  motives: ["To deliver the psalter to a family rare-book business", "To add it to a private collection after an offer was refused", "To pay off debts after losing a job", "To fund a new life outside the order"],
  methods: ["Skipped Vespers, took the key from the sacristy hook, swapped the psalter for a hymnal from another guest's room, then signed the register afterwards", "Used the key during Compline while the brothers prayed", "Picked the library lock during None"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Helen Carey's 'burnout' was a cover. She is the daughter of a London rare-book dealer, and she came to St. Cuthbald's to learn its routine. On Thursday, while the brothers sang Vespers, she slipped into the sacristy through the cloister door, took the library key from its hook, and swapped the psalter for the Room 4 hymnal she'd taken from Mrs. Hart's unlocked room.\n\nBy 6:20 the key was back on its hook. At 6:25 she signed the Vespers register in her own blue pen, and at 6:40 she rang her father. She never knew the register's pen was chained and black.",
    innocent: { s1: "Penhaligon read the lesson to the whole church; his collector's greed is a red herring.", s3: "Mrs. Hart was in the front pew; her hymnal was taken from her unlocked room.", s4: "Lowe sang in the choir throughout Vespers.", s5: "The infirmarian sat with Brother Jude the whole evening." },
    keyClues: ["c1", "c2", "c4", "c9"],
    pitfalls: ["An attendance register proves a name was written — not when or by whom.", "Planted evidence points to its own victim; ask who could have taken it from them."]
  }
},
{
  id: 45,
  title: "The Twin Signatures",
  tier: "Master Detective",
  category: "Forged Signatures",
  scene: "🗿",
  sceneImage: "scenes/45.jpg",
  location: "Marr Gallery & Morrow Bronze Foundry",
  time: "Over the past year",
  incident: "Two unauthorised bronze casts were sold with forged certificates from a dead sculptor.",
  story: "When the sculptor Ines Lane died, she left instructions: her bronze 'The Listener' was to be cast in an edition of six, and no more. Six certificates of authenticity were signed and issued.\n\nThis spring, a collector bought 'The Listener, 7/8'. Then another surfaced: '8/8'. Both came with certificates bearing Ines's signature.\n\nThe experts made a startling discovery. The two signatures are not merely similar. Laid one on the other, they are identical — every curve, every dot. Nobody signs their name twice the same way. Somewhere there is a third signature they were both copied from.",
  suspects: [
    { id: "s1", portrait: "portraits/45-s1.jpg", name: "Céline Marr", avatar: "👩‍💼", background: "Owner of the gallery that represented Ines.", motive: "The gallery has had a bad year.", alibi: "The gallery never ordered extra casts. I'd stake my reputation on it.", personality: "Elegant, commanding, fiercely protective of the gallery.", questions: [["Did the gallery order extra casts?", "Never. I'd stake my reputation on it."], ["Where were you in early March?", "At the Basel art fair, from the first to the eighth. No access to our office email."], ["Who keeps the certificate paper?", "Our registrar orders and stores it."]] },
    { id: "s2", portrait: "portraits/45-s2.jpg", name: "Toby Fenn", avatar: "🧑‍💼", background: "Gallery registrar who manages records and certificates.", motive: "He was refused a share of the gallery's profits.", alibi: "I've never even been to the foundry.", personality: "Meticulous, polite, quietly ambitious.", questions: [["Have you been to the foundry?", "I've never even been to the foundry."], ["Who sends the gallery's records emails?", "The registrar's account. Mine. Along with a hundred other people's requests."], ["Where do you live?", "A flat in Elm Row. Small, but mine."]] },
    { id: "s3", portrait: "portraits/45-s3.jpg", name: "Ruth Lane", avatar: "👩‍🦳", background: "Ines's widow and heir.", motive: "She is short of money and controls the estate.", alibi: "I would never betray Ines's wishes.", personality: "Grieving, dignified, careful with money.", questions: [["Would you allow more casts?", "Ines asked for six. I would never betray her wishes."], ["Where is your copy of the 2019 contract?", "In my desk. A biographer photographed it last year — very poor photographs."], ["Do you need money?", "I'm short, yes. But not short of principles."]] },
    { id: "s4", portrait: "portraits/45-s4.jpg", name: "Paul Greer", avatar: "👨‍⚖️", background: "Lawyer for the estate.", motive: "He was overruled by Ruth on several decisions.", alibi: "I simply hold the legal documents.", personality: "Dry, pedantic, sure of his own importance.", questions: [["Where is the estate's copy of the contract?", "Sealed in a bank deposit box since 2021."], ["You were overruled by Mrs Lane.", "Frequently. I sulk; I don't forge."], ["How unusual is a double-crossed 't'?", "Ines signed that way exactly once, on the 2019 contract. I remember remarking on it."]] },
    { id: "s5", portrait: "portraits/45-s5.jpg", name: "Gus Morrow", avatar: "🧑‍🏭", background: "Manager of the bronze foundry.", motive: "His foundry is paid per cast.", alibi: "We cast what we're ordered to cast, by the client who orders it.", personality: "Gruff, honest, proud of his craft.", questions: [["Who ordered casts seven and eight?", "An email from the gallery's registrar address, with a purchase order on gallery letterhead."], ["Where did you deliver them?", "By courier, to the address on the order: a flat in Elm Row, not the gallery."], ["Didn't that seem odd?", "Galleries ask for strange things. A paying client is a paying client."]] }
  ],
  clues: [
    { id: "c1", icon: "🔍", title: "The Overlay", text: "The signatures on certificates 7/8 and 8/8 overlay perfectly. A genuine signature always varies slightly; both must have been traced from one original." },
    { id: "c2", icon: "📑", title: "The Source", text: "Both traced signatures match, exactly, Ines's signature on the 2019 gallery representation contract — including a unique double-crossed 't' she used only that once.", links: ["c1", "c3"] },
    { id: "c3", icon: "🗄️", title: "Copies of the 2019 Contract", text: "Three originals exist: the gallery's file (accessed only by Céline and Toby), the estate lawyer's file, and Ruth's copy.", links: ["c2"] },
    { id: "c4", icon: "🏭", title: "Foundry Order", text: "The foundry received an order for casts 7 and 8 by email from 'registrar@marrgallery' — the gallery's records address — with a purchase order on gallery letterhead.", links: ["c5"] },
    { id: "c5", photo: "evidence/45.jpg", icon: "🚚", title: "Courier Log", text: "The foundry shipped both casts by courier — not to the gallery, but to a private flat at 22 Elm Row. The flat's tenant is Toby Fenn.", links: ["c4"] },
    { id: "c6", icon: "📂", title: "The Lawyer's File", text: "Paul Greer's original is sealed in a bank deposit box; the bank confirms it hasn't been opened since 2021." },
    { id: "c7", icon: "📁", title: "Ruth's Copy", text: "Ruth's copy was lent to a biographer last year and returned with every page photographed — but the biographer's scans are low-resolution, too coarse to trace a signature from." },
    { id: "c8", icon: "📅", title: "Céline's Absence", text: "The order email was sent on 4 March at 10:12 AM. Céline spent 1–8 March at an art fair in Basel, with no access to the gallery's email system, which is office-only." },
    { id: "c9", icon: "📜", title: "Certificate Paper", text: "The forged certificates are printed on the gallery's official watermarked stock, which Toby orders and keeps in the records room." }
  ],
  challenges: [
    { type: "choice", skill: "Pattern Recognition", prompt: "Why are two identical signatures stronger proof of forgery than one imperfect one?", options: ["Because forgers are careless", "Because no one signs exactly the same twice — identical signatures must share a traced source", "Because the ink is different", "Because they were signed after death"], answer: 1, insight: "Real signatures wobble. Perfect copies of each other mean a single master was traced twice." },
    { type: "multi", skill: "Logical Elimination", prompt: "Which copies of the 2019 contract could NOT have been the tracing source?", options: ["The gallery's file", "The lawyer's sealed file", "Ruth's copy (via the biographer's scans)"], answer: [1, 2], insight: "The lawyer's original hasn't left the bank since 2021, and the biographer's scans are too coarse. The gallery's own file is the source." },
    { type: "match", skill: "Evidence Matching", prompt: "Match each exhibit to what it shows.", left: ["Order from the registrar's email", "Courier delivery to 22 Elm Row", "Céline in Basel", "Watermarked certificate stock"], right: ["The order came from the records account", "The casts went to Toby's flat", "Céline couldn't send the email", "Certificate paper controlled by the registrar"], answer: [0, 1, 2, 3], insight: "Every step — the source signature, the order, the paper, the delivery — runs through the registrar." },
    { type: "choice", skill: "Misleading Statement", prompt: "Toby says: 'I've never even been to the foundry.' Why doesn't that clear him?", options: ["He has been to the foundry", "He didn't need to go — he ordered by email and had the casts couriered to his flat", "It proves Céline did it", "It's irrelevant to casting"], answer: 1, insight: "True — and pointless. The foundry came to him." }
  ],
  motives: ["To profit privately after being refused a share of the gallery's profits", "To rescue the gallery after a bad year", "To raise money from the estate", "To earn more from additional casts"],
  methods: ["Traced Ines's signature from the gallery's contract onto official certificate stock, ordered two casts from the records email and had them delivered to a private flat", "Asked the foundry to cast extra pieces off the books", "Forged the signatures freehand from memory"],
  solution: {
    culprit: "s2", motive: 0, method: 0,
    summary: "Toby Fenn kept the gallery's records — including its copy of the 2019 contract, with Ines's unusual double-crossed 't'. When Céline refused him a profit share, he made his own.\n\nWhile Céline was in Basel, Toby emailed the foundry from the registrar's account with a purchase order for casts 7 and 8 and asked for delivery to his private flat. He traced Ines's signature twice onto watermarked certificate stock that only he ordered. Two perfect signatures gave him away: no living hand — and no dead one — signs the same way twice.",
    innocent: { s1: "Céline was in Basel when the order was sent, with no access to the office-only email.", s3: "Ruth's copy only exists as coarse scans, useless for tracing.", s4: "Greer's original has been sealed in a bank box since 2021.", s5: "Gus cast what a legitimate-looking gallery order asked for." },
    keyClues: ["c1", "c2", "c4", "c5", "c8"],
    pitfalls: ["Looking 'too perfect' is itself a clue.", "The person who orders a crime doesn't need to visit the scene."]
  }
},

{
  id: 46,
  title: "The Snowbound Witness",
  tier: "Master Detective",
  category: "Mysterious Disappearance",
  scene: "🏔️",
  sceneImage: "scenes/46.jpg",
  location: "Høgfjell Mountain Lodge",
  time: "Wednesday night, after 11 PM",
  incident: "A key witness vanished from a snowbound lodge the night before she was due to testify.",
  story: "Nadia Clare was the star witness in a fraud hearing against the ski company Alpenline. On Thursday morning she was to give evidence by video link from the Høgfjell Lodge, where she had been sent to stay safely out of reach.\n\nAt 7 AM her room was empty, her bed unslept in. A search team found her two hours later, locked inside an equipment hut half a mile up the slope — frozen, frightened, but alive. She'd been lured outside by a note saying her daughter had called, then pushed into the hut and the door bolted.\n\nShe never saw who did it. The snow did.",
  suspects: [
    { id: "s1", portrait: "portraits/46-s1.jpg", name: "Gareth Lyle", avatar: "🧔", background: "Guest in Room 3, on holiday with his wife.", motive: "No obvious connection to the case.", alibi: "I was in bed with my wife all night. Ask her.", personality: "Friendly, sporty, a little too keen to help the search.", questions: [["Where were you last night?", "In bed with my wife all night. Ask her."], ["Why did you choose this lodge?", "Good snow, quiet rooms. We booked on impulse."], ["Do you have any connection to Alpenline?", "I ski. Everyone skis on Alpenline lifts."]] },
    { id: "s2", portrait: "portraits/46-s2.jpg", name: "Emma Lyle", avatar: "👩", background: "Guest in Room 3, Gareth's wife.", motive: "None known.", alibi: "I went to bed at half ten and slept right through.", personality: "Warm, chatty and genuinely shaken.", questions: [["Where were you last night?", "I went to bed at half past ten and slept right through."], ["Do you sleep well at altitude?", "Only with my tablet. I take one every night at half ten."], ["Is your family connected to Alpenline?", "Gareth's sister married their chief executive. Lovely wedding."]] },
    { id: "s3", portrait: "portraits/46-s3.jpg", name: "Tor Hansen", avatar: "🧑‍🦰", background: "Lodge manager.", motive: "Alpenline is the lodge's biggest client.", alibi: "I locked up at eleven and went to my flat behind the kitchen.", personality: "Taciturn, efficient, fiercely protective of the lodge.", questions: [["Where were you after eleven?", "In my flat behind the kitchen. My door has its own log — shut from five past eleven."], ["Alpenline is your biggest client.", "And Nadia was my guest. I protect my guests."], ["Who can use the boot-room door at night?", "Only guests, with their room keycards."]] },
    { id: "s4", portrait: "portraits/46-s4.jpg", name: "Pia Moreau", avatar: "⛷️", background: "Ski instructor living in the staff annexe.", motive: "She used to work for Alpenline and left on bad terms.", alibi: "I was in the annexe watching films with two other instructors.", personality: "Bold, outspoken, restless.", questions: [["Where were you last night?", "In the staff annexe watching films with two other instructors until one."], ["You left Alpenline on bad terms.", "And I'd testify against them myself. I'd hardly silence their accuser."], ["Who borrowed snowshoes?", "Nobody signed for any. Pair six were soaking wet in the morning, though."]] },
    { id: "s5", portrait: "portraits/46-s5.jpg", name: "Dr. Samuel Okeke", avatar: "👨‍⚕️", background: "Retired doctor on a walking holiday.", motive: "He was overheard asking Nadia about the hearing.", alibi: "I read in the lounge until midnight, then slept.", personality: "Courteous, curious and very talkative.", questions: [["Where were you last night?", "Reading by the lounge fire until ten past twelve, then bed."], ["You asked Nadia about the hearing.", "Professional curiosity. I've given evidence in court myself."], ["What size boots do you wear?", "Forty-five. A big man needs big boots."]] }
  ],
  clues: [
    { id: "c1", icon: "🌨️", title: "Snowfall", text: "Heavy snow stopped at 11:00 PM. Every track found on the slope lies on top of the fresh snow — all made after eleven.", links: ["c2"] },
    { id: "c2", icon: "👣", title: "Tracks to the Hut", text: "Two sets go up to the hut: Nadia's boots, and a set of snowshoe prints beside them. Only the snowshoe prints come back down — to the lodge's boot-room door.", links: ["c1", "c3"] },
    { id: "c3", photo: "evidence/46.jpg", icon: "🎿", title: "The Snowshoe Rack", text: "The lodge's snowshoes are numbered. Pair #6 was wet and caked with snow at 7 AM. Nothing is written on the sign-out sheet. Pair #6's bindings are set for a boot size 45.", links: ["c2", "c4"] },
    { id: "c4", icon: "🥾", title: "Boot Sizes", text: "From the boot-room register: Gareth Lyle 45, Emma Lyle 38, Tor Hansen 43, Pia Moreau 39, Dr. Okeke 45.", links: ["c3"] },
    { id: "c5", icon: "🔑", title: "Door Card Log", text: "The boot-room door opens only with a room keycard. It logged: Room 3 card — out 11:20 PM, in 12:05 AM. Room 7 (Dr. Okeke) — no use after 6 PM.", links: ["c6"] },
    { id: "c6", icon: "💊", title: "Emma's Night", text: "Emma takes a prescribed sleeping tablet every night at 10:30 'or I don't sleep at altitude'. She woke at seven to Gareth already dressed.", links: ["c5"] },
    { id: "c7", icon: "🛋️", title: "The Lounge", text: "The night porter saw Dr. Okeke reading by the fire until 12:10 AM, then go upstairs. The lounge doesn't connect to the boot room." },
    { id: "c8", icon: "🧾", title: "A Family Tie", text: "A wedding photo on Gareth's phone shows his sister marrying Alpenline's chief executive. Gareth booked the lodge three days after the witness's location was shared with Alpenline's lawyers." },
    { id: "c9", icon: "✔️", title: "Staff Alibis", text: "Tor's flat has its own door with a separate log: shut from 11:05 PM to 6:30 AM. Pia's two flatmates confirm films until 1 AM." }
  ],
  challenges: [
    { type: "multi", skill: "Evidence Matching", prompt: "Who could have worn snowshoe pair #6?", options: ["Gareth Lyle", "Emma Lyle", "Tor Hansen", "Pia Moreau", "Dr. Samuel Okeke"], answer: [0, 4], insight: "The bindings are set for size 45 — Gareth and Dr. Okeke." },
    { type: "choice", skill: "Alibi Verification", prompt: "Of the two size-45 suspects, who could actually leave by the boot-room door after eleven?", options: ["Dr. Okeke", "Gareth Lyle"], answer: 1, insight: "The boot room only opens with a keycard. Room 7's was never used; Room 3's went out at 11:20 and back at 12:05 — and Dr. Okeke was seen in the lounge until 12:10." },
    { type: "choice", skill: "Misleading Statement", prompt: "Emma says she slept right through. Gareth says 'Ask her.' What is wrong with relying on Emma?", options: ["Emma is lying to protect him", "Emma is honest — but asleep on a sleeping tablet, she can't know whether he left", "Emma used the keycard herself", "Emma was awake"], answer: 1, insight: "Gareth's alibi rests on a witness who was asleep. She's telling the truth about her night, not about his." },
    { type: "choice", skill: "Motive Analysis", prompt: "Gareth appeared to have no motive. What changes that?", options: ["He works for the court", "His sister is married to Alpenline's chief executive, and he booked after the witness's location was shared", "He is in debt to the lodge", "He knew Nadia from school"], answer: 1, insight: "A hidden family tie to the defendant, and a booking that followed the leak of the witness's location." }
  ],
  motives: ["To stop the witness testifying against a brother-in-law's company", "To protect the lodge's biggest client", "To settle a score with a former employer", "To learn about the case out of curiosity"],
  methods: ["Lured the witness out with a fake message, followed in snowshoes from the boot room using a room card, and bolted the witness in the hut", "Carried the witness to the hut on a sledge from the kitchen", "Locked the witness in from the staff annexe using a master key"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Gareth Lyle's sister is married to the head of Alpenline. When the witness's hiding place reached the company's lawyers, Gareth booked a 'holiday' at the same lodge.\n\nOn Wednesday, after his wife had taken her sleeping tablet, he slipped a note under Nadia's door saying her daughter had called. At 11:20 he left through the boot room with his room card, took snowshoes #6, followed Nadia up the slope, pushed her into the equipment hut and bolted the door. He was back by 12:05 and in bed beside a wife who never woke.",
    innocent: { s2: "Emma slept on her tablet; her small boots don't fit pair #6.", s3: "Tor's flat door was shut all night, and his boot size doesn't fit.", s4: "Pia was watching films with two flatmates until 1 AM.", s5: "Dr. Okeke fits the snowshoes, but his card was never used and the porter saw him in the lounge." },
    keyClues: ["c2", "c3", "c5", "c6", "c8"],
    pitfalls: ["A sleeping witness is honest and useless.", "The doctor who asked awkward questions is a red herring: curiosity isn't a crime."]
  }
},
{
  id: 47,
  title: "The Phantom Bidder",
  tier: "Master Detective",
  category: "Auction Fraud",
  scene: "🔨",
  sceneImage: "scenes/47.jpg",
  location: "Venn & Hollis Auctioneers, the Great Saleroom",
  time: "Thursday evening sale, Lot 34",
  incident: "A painting's price was driven up by a telephone bidder who doesn't exist.",
  story: "Lot 34, a seascape by Ivo Danek, was expected to fetch two million. It sold for £4.2 million to a collector in the room — after a breathless duel with 'Bidder 77', a telephone bidder who matched every move and then, at £4.1 million, simply stopped.\n\nThe next morning the auction house tried to contact Bidder 77. The name was false, the address a car park, and the deposit paid by a prepaid card.\n\nSomeone pushed that price up nearly two million pounds without ever intending to buy. The phone bank, the saleroom and a hotel room across the street each hold part of the answer.",
  suspects: [
    { id: "s1", portrait: "portraits/47-s1.jpg", name: "Danny Price", avatar: "🧑‍💼", background: "Phone-bank clerk who took Bidder 77's bids on Line 3.", motive: "Phone-bank staff earn a small bonus tied to the hammer price of lots they handle.", alibi: "I just relayed what the caller told me. That's the job.", personality: "Quick, likeable, a natural talker.", questions: [["How did you handle Bidder 77's bids?", "I just relayed what the caller told me. That's the job."], ["How quickly did the caller answer?", "Quickly. Some bidders know exactly what they want."], ["Do you earn anything from high prices?", "A tiny bonus. Everyone in the phone bank gets it."]] },
    { id: "s2", portrait: "portraits/47-s2.jpg", name: "Lord Haverford", avatar: "🎩", background: "The painting's seller.", motive: "Every extra pound of hammer price goes to him.", alibi: "I sat in the front row of the saleroom all evening, in full view.", personality: "Aristocratic, bored, deep in debt.", questions: [["Where were you during Lot 34?", "In the front row, in full view. I may have dozed."], ["You gain from a higher price.", "Every seller does. I didn't lift a finger, or a phone."], ["Who is Bidder 77?", "No idea. I assumed some Swiss gentleman."]] },
    { id: "s3", portrait: "portraits/47-s3.jpg", name: "Clara Venn", avatar: "👩‍💼", background: "Auctioneer who conducted the sale.", motive: "The house earns a percentage of the price.", alibi: "I was on the rostrum, taking bids from every direction.", personality: "Commanding, quick-witted, a showwoman.", questions: [["How did you take Bidder 77's bids?", "From Line 3's clerk, signalling me. I can't hear the phones from the rostrum."], ["How fast did the phone bids come?", "Line 3 answered faster than any phone I've ever taken — two seconds, every time."], ["Does the house benefit from a higher price?", "Our commission is fixed by contract. Lawyers checked it."]] },
    { id: "s4", portrait: "portraits/47-s4.jpg", name: "Felix Ambrose", avatar: "🧐", background: "The collector who bought the painting.", motive: "He claims he was cheated.", alibi: "I bid from my seat. I'm the victim here.", personality: "Prickly, proud, very rich.", questions: [["Did you bid for Lot 34?", "From my seat, with my paddle, all the way to four point two million."], ["Do you feel cheated?", "I was bidding against a ghost. Of course I feel cheated."], ["Did you notice anything about the phone bank?", "The Line 3 clerk barely put the phone to his ear."]] },
    { id: "s5", portrait: "portraits/47-s5.jpg", name: "Marta Novak", avatar: "👩", background: "Underbidder until £1.9m, a rival dealer.", motive: "She'd like to see Ambrose overpay.", alibi: "I dropped out at £1.9 million and sat there watching.", personality: "Sardonic, shrewd, competitive.", questions: [["When did you stop bidding?", "At one point nine million. Then I sat back and enjoyed Ambrose suffering."], ["You'd like Ambrose to overpay.", "I'd enjoy it. I wouldn't arrange it."], ["Did you see anything during the duel?", "The clerk on Line 3 was nodding along before the auctioneer had finished speaking."]] }
  ],
  clues: [
    { id: "c1", icon: "⏱️", title: "Bid Timing", text: "Video timestamps show Bidder 77 answered each of Ambrose's bids within 2 seconds. Other phone bidders that evening took 8–15 seconds per bid, as clerks relayed the auctioneer's words and waited for answers.", links: ["c3"] },
    { id: "c2", icon: "📺", title: "The Livestream", text: "The online livestream runs 40 seconds behind the room. A remote bidder watching it couldn't react to a room bid for at least 40 seconds." },
    { id: "c3", photo: "evidence/47.jpg", icon: "☎️", title: "Line 3 Call Record", text: "Line 3's incoming call came from the switchboard of the Hotel Marlow across the street — Room 512 — and lasted 41 minutes. The hotel says the room's phone was found off the hook, with nobody in the room.", links: ["c1", "c4"] },
    { id: "c4", icon: "🏨", title: "Room 512", text: "Room 512 was booked for one night under the name 'S. Price', paid in cash. Danny Price's sister is Sophie Price.", links: ["c3"] },
    { id: "c5", icon: "💷", title: "The Clerk's Bonus", text: "Phone-bank clerks receive 0.1% of the hammer price on lots where they handled a bid. On Lot 34 that bonus rose from roughly £2,000 to £4,200." },
    { id: "c6", icon: "👀", title: "Haverford in the Room", text: "Cameras show Lord Haverford never touched a phone or gestured during Lot 34. He dozed for part of it." },
    { id: "c7", icon: "🎙️", title: "The Auctioneer's Record", text: "Clara took bids as clerks signalled them; she has no way to hear the phone calls. The house's commission is fixed by contract with the seller and was reviewed by lawyers." },
    { id: "c8", icon: "🧾", title: "Prepaid Card", text: "Bidder 77's deposit was paid with a prepaid card bought at a newsagent two streets away — the same newsagent where Danny buys his morning paper, the owner says." },
    { id: "c9", icon: "🪑", title: "The Others", text: "Ambrose bid by raising his paddle from his seat; Marta stopped bidding at £1.9m and made no further move or call." }
  ],
  challenges: [
    { type: "choice", skill: "Pattern Recognition", prompt: "Why are Bidder 77's 2-second responses so revealing?", options: ["They prove Bidder 77 was a fast thinker", "No real caller could hear and respond that fast through a relaying clerk — so the clerk was inventing the bids", "They prove Bidder 77 was in the room", "They show the livestream was early"], answer: 1, insight: "Every other phone bidder took 8–15 seconds. A 2-second reply means no question was ever put to a caller." },
    { type: "choice", skill: "Logical Elimination", prompt: "If Bidder 77 was watching online, could they have bid that fast?", options: ["Yes, easily", "No — the stream is 40 seconds behind the room", "Only on a fast connection", "Only for the last bid"], answer: 1, insight: "The livestream delay makes rapid replies impossible from outside. Bidder 77's bids came from inside the phone bank." },
    { type: "match", skill: "Evidence Matching", prompt: "Connect each exhibit to what it proves.", left: ["Line 3's 41-minute call", "Room 512's phone off the hook", "Booking under 'S. Price'", "The 0.1% bonus"], right: ["The line was kept open from the hotel", "Nobody was actually on the call", "Linked to Danny's sister", "Danny's personal gain"], answer: [0, 1, 2, 3], insight: "An open, silent line gave Danny cover to 'relay' bids that nobody made." },
    { type: "multi", skill: "Motive Analysis", prompt: "Several people benefit from a higher price. Who among them had the means to create the phantom bids?", options: ["Danny Price", "Lord Haverford", "Clara Venn", "Felix Ambrose", "Marta Novak"], answer: [0], insight: "Haverford, Venn and Novak might all have liked a higher price — but only the clerk on Line 3 could speak for Bidder 77." }
  ],
  motives: ["To inflate a hammer-price bonus", "To raise the sale price of a painting they were selling", "To increase the house's commission", "To make a rival overpay"],
  methods: ["Had a silent call held open from a hotel room booked by a sibling, and invented Bidder 77's bids", "Signalled bids to the auctioneer from the front row", "Bid against Ambrose through an online account"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Danny Price's bonus rose with every bid on a lot he handled. He registered 'Bidder 77' with a false name and a prepaid card bought at his newsagent, and had his sister book Room 512 across the street. Before Lot 34 she dialled Line 3 and left the phone off the hook.\n\nWith a silent line open, Danny 'relayed' bids that nobody was making, answering Ambrose within two seconds every time — far too fast for any real caller. At £4.1 million he let Bidder 77 fall silent.",
    innocent: { s2: "Haverford benefited but never touched a phone or signalled; he dozed.", s3: "Clara takes bids as clerks signal them and can't hear the calls.", s4: "Ambrose bid from his seat and was the one cheated.", s5: "Marta stopped at £1.9m and made no further move." },
    keyClues: ["c1", "c2", "c3", "c4", "c5"],
    pitfalls: ["The person who profits most is not necessarily the person with the means.", "A phone call can be real while the voice on it is imaginary."]
  }
},
{
  id: 48,
  title: "The Dunmore Crown",
  tier: "Master Detective",
  category: "Historical Artefact Theft",
  scene: "👑",
  sceneImage: "scenes/48.jpg",
  location: "Dunmore Castle, the Jewel Room",
  time: "Saturday, 1:12 AM",
  incident: "A medieval crown was taken from a case opened with a copied key.",
  story: "The Dunmore Crown has sat in its glass case in the castle's Jewel Room for three hundred years. Three keys open that case: one held by the Laird, one by the Steward and one by the Curator.\n\nAt 1:12 AM on Saturday the case's sensor logged it being opened with a key. No alarm sounded, because a key is permitted. By morning the crown was gone — and all three keys were exactly where their holders had left them.\n\nSomewhere in Scotland, there is now a fourth key. Copying a key leaves traces: in wax, in a locksmith's order book, and in somebody's diary.",
  suspects: [
    { id: "s1", portrait: "portraits/48-s1.jpg", name: "Duncan Shaw", avatar: "🧔", background: "Castle Steward for fifteen years.", motive: "He was told his post will be cut next spring.", alibi: "On Thursday afternoon I was at the dentist in Inverness, and on Friday night I was asleep in the Steward's Lodge.", personality: "Steady, respected, quietly bitter.", questions: [["Where were you on Thursday afternoon?", "At the dentist in Inverness, on Thursday afternoon."], ["Did you visit the Curator's office this week?", "Briefly, on Tuesday, looking for the estate seal. She was at lunch."], ["Where were you early on Saturday?", "Asleep in the Steward's Lodge."]] },
    { id: "s2", portrait: "portraits/48-s2.jpg", name: "Dr. Morag Bell", avatar: "👩‍🔬", background: "Castle Curator.", motive: "She has argued the crown should be loaned abroad, against the Laird's wishes.", alibi: "My key never left my office.", personality: "Scholarly, absent-minded, devoted to the collection.", questions: [["Where is your key kept?", "In my office cabinet. It never leaves the castle."], ["Who came into your office this week?", "Duncan, on Tuesday at lunchtime, looking for the estate seal. He waited inside."], ["You want the crown loaned abroad.", "For scholarship, through proper channels. Not through a window."]] },
    { id: "s3", portrait: "portraits/48-s3.jpg", name: "Hamish Dunmore", avatar: "🎩", background: "The Laird, owner of the castle.", motive: "The estate is in debt and the crown is insured.", alibi: "I was in my private apartments all night.", personality: "Proud, old-fashioned, short of money.", questions: [["Where were you on Friday night?", "In my private apartments. The door log will show it shut from ten."], ["The estate is in debt.", "Deeply. But a stolen crown can't be sold, and the insurer will fight me for years."], ["Who uses the blue sealing wax?", "Only the estate office — the Steward and my secretary."]] },
    { id: "s4", portrait: "portraits/48-s4.jpg", name: "Ailsa Grant", avatar: "👩‍💼", background: "Estate secretary.", motive: "She manages the castle's accounts and knows how bad they are.", alibi: "I was shopping in Inverness on Thursday and at my sister's on Friday night.", personality: "Efficient, discreet, observant.", questions: [["Where were you on Thursday?", "Shopping in Inverness, with receipts. Then my sister's on Friday night."], ["Do you use the blue sealing wax?", "Every week, for estate documents. So does Duncan."], ["Did you see anyone in Inverness?", "Duncan's car outside the dentist's at half past two, and later near the locksmith on Bridge Street."]] },
    { id: "s5", portrait: "portraits/48-s5.jpg", name: "Rory Kerr", avatar: "🧑", background: "Tour guide.", motive: "He knows the Jewel Room better than anyone.", alibi: "I was at the ceilidh in the village until two.", personality: "Funny, popular and always broke.", questions: [["Where were you on Friday night?", "At the village ceilidh until two. Twenty people watched me dance badly."], ["You know the Jewel Room better than anyone.", "I know the stories. I don't know where the keys are."], ["Anything odd at the castle lately?", "The Steward's car went out of the Lodge gate after midnight on Saturday. I saw its lights on my way home."]] }
  ],
  clues: [
    { id: "c1", icon: "🔒", title: "Case Sensor", text: "The case was opened with a mechanically correct key at 1:12 AM. All three genuine keys were in their usual places that morning." },
    { id: "c2", photo: "evidence/48.jpg", icon: "🕯️", title: "Wax in the Grooves", text: "Traces of blue sealing wax were found in the grooves of the Curator's key — the sign of an impression being taken.", links: ["c3", "c5"] },
    { id: "c3", icon: "🟦", title: "Blue Sealing Wax", text: "The castle uses blue sealing wax only for estate documents. It is kept in the estate office, used by the Steward and the secretary.", links: ["c2"] },
    { id: "c4", icon: "🔧", title: "The Locksmith's Book", text: "An Inverness locksmith cut a key 'from a wax impression' for a 'Mr. Black', who paid cash and collected it at 4 PM on Thursday. 'A big bearded man,' the locksmith says.", links: ["c6"] },
    { id: "c5", icon: "📓", title: "The Curator's Diary", text: "Dr. Bell's key hangs in her office cabinet while she's at lunch, 12–1 daily. Her diary notes: 'Tues — Duncan popped in at 12:30 looking for the estate seal; I was at lunch, he waited in my office.'", links: ["c2"] },
    { id: "c6", icon: "🦷", title: "Dentist's Record", text: "The Steward's appointment in Inverness was 2:30–3:15 PM on Thursday. The dentist's surgery is a ten-minute walk from the locksmith.", links: ["c4"] },
    { id: "c7", icon: "🚗", title: "Lodge Gate Camera", text: "The camera at the estate gate shows the Steward's car leaving the Lodge at 12:50 AM on Saturday and returning at 1:40 AM. The Jewel Room is four minutes' drive from the Lodge." },
    { id: "c8", icon: "🛍️", title: "Ailsa's Thursday", text: "Ailsa's shopping receipts in Inverness are timed 1:10, 2:05 and 3:30 PM. She is slight, barely five feet tall. Her sister confirms she stayed with her on Friday night." },
    { id: "c9", icon: "✔️", title: "The Laird and the Guide", text: "The Laird's apartments have one door, logged — shut from 10 PM. Twenty villagers saw Rory dance at the ceilidh until two." }
  ],
  challenges: [
    { type: "choice", skill: "Evidence Matching", prompt: "The blue wax on the Curator's key narrows the field. To whom?", options: ["Anyone in the castle", "Those with access to the estate office's wax: the Steward and the secretary", "The Curator herself", "The tour guide"], answer: 1, insight: "Blue sealing wax is kept and used only in the estate office — by the Steward and the secretary." },
    { type: "choice", skill: "Logical Elimination", prompt: "The key was collected by 'a big bearded man' at 4 PM on Thursday in Inverness. Which of the two fits?", options: ["Ailsa Grant", "Duncan Shaw"], answer: 1, insight: "The locksmith describes a big bearded man. That rules out Ailsa and fits the Steward, who was in Inverness that afternoon." },
    { type: "choice", skill: "Misleading Statement", prompt: "The Steward says he was 'at the dentist in Inverness on Thursday afternoon'. Why doesn't that help him?", options: ["He wasn't at the dentist", "The appointment ended at 3:15, and the locksmith is ten minutes away — he was free at 4", "The dentist is in Edinburgh", "He was at the locksmith during the appointment"], answer: 1, insight: "A true alibi for 2:30–3:15 says nothing about 4 PM — it simply explains why he was in town." },
    { type: "order", skill: "Timeline Reconstruction", prompt: "Reconstruct the theft.", items: ["Duncan waits alone in the Curator's office at lunchtime", "Duncan's dentist appointment ends", "'Mr. Black' collects the key", "Duncan's car leaves the Lodge", "The case is opened with a key", "Duncan's car returns"], insight: "Impression on Tuesday, key on Thursday, theft early Saturday — the gate camera brackets 1:12 AM exactly." }
  ],
  motives: ["Resentment at a post being cut, and money from the crown's sale", "To force a loan abroad", "To claim insurance and clear estate debts", "To clear personal debts"],
  methods: ["Took a wax impression of the Curator's key while waiting in the Curator's office, had a copy cut in Inverness and opened the case at night", "Borrowed the Laird's key while the Laird slept", "Picked the case lock with a tour-guide's tools"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Duncan Shaw had served Dunmore for fifteen years and was being cut loose. On Tuesday he 'popped in' to the Curator's office at lunchtime, found her key in the cabinet and pressed it into blue estate wax.\n\nOn Thursday he kept a genuine dentist's appointment in Inverness — which conveniently explained his trip — then walked ten minutes to a locksmith and collected the copy as 'Mr. Black' at 4 PM. At 12:50 AM on Saturday he drove from the Lodge, opened the case at 1:12 and was home by 1:40.",
    innocent: { s2: "Her key was copied, not used; she was at lunch when the impression was taken.", s3: "The Laird's apartment door was shut all night.", s4: "Ailsa had wax access and was in Inverness, but she is not a big bearded man, and her sister confirms Friday night.", s5: "Twenty villagers watched Rory at the ceilidh." },
    keyClues: ["c2", "c3", "c4", "c5", "c7"],
    pitfalls: ["An alibi that explains why someone was nearby can be part of the plan.", "The keyholder whose key was copied is a victim, not a suspect."]
  }
},
{
  id: 49,
  title: "The Marigold Went Down",
  tier: "Master Detective",
  category: "Insurance Fraud",
  scene: "🚢",
  sceneImage: "scenes/49.jpg",
  location: "The North Sea & the port of Hullmouth",
  time: "The night of 12 November",
  incident: "A cargo ship sank with £6 million of 'electronics' — that turned out to be bricks.",
  story: "On the night of 12 November the freighter Marigold sent a Mayday: engine failure, taking on water, position given clearly over the radio. Rescue boats raced to the spot. They found the crew in their lifeboat — miles from where the Mayday said.\n\nThe ship's cargo — £6 million of electronics insured through Brightline Traders — went to the bottom. Insurers paid. Then divers found the wreck, sixty miles from the reported position, and opened the containers.\n\nBricks. Neat pallets of bricks. Somebody planned this sinking long before the storm. One voice on that radio knew exactly where the ship really was.",
  suspects: [
    { id: "s1", portrait: "portraits/49-s1.jpg", name: "Captain Ilse Brandt", avatar: "👩‍✈️", background: "Master of the Marigold for six years.", motive: "Her salary hasn't risen in years.", alibi: "I followed procedure in an emergency and saved my crew.", personality: "Calm, commanding, unflappable.", questions: [["What happened on the night of the sinking?", "Engine failure in heavy seas. I followed procedure in an emergency and saved my crew."], ["Who gave the Mayday position?", "I did, from the chart. In a storm, positions drift."], ["Who is Piet Brandt?", "My husband. He runs a small trading company."]] },
    { id: "s2", portrait: "portraits/49-s2.jpg", name: "Hector Vane", avatar: "🧑‍💼", background: "Owner of the ship.", motive: "A sinking might be a way out of a costly vessel.", alibi: "I was asleep at home in Hullmouth when the call came.", personality: "Anxious, indebted, defensive.", questions: [["Did you benefit from the sinking?", "I lost my only ship. My hull cover was far below her value — nearly two million gone."], ["Where were you that night?", "Asleep in Hullmouth when the call came."], ["Who owned the cargo?", "Brightline Traders. Not me. I only carry it."]] },
    { id: "s3", portrait: "portraits/49-s3.jpg", name: "Kofi Mensah", avatar: "🧑‍✈️", background: "First Mate.", motive: "He was passed over for his own command.", alibi: "I was on deck with the crew, getting the lifeboat ready.", personality: "Loyal, careful, uneasy.", questions: [["What did you hear on the radio?", "The captain giving our position. I knew it was wrong — we were miles from there."], ["Why didn't you say so?", "She told me, 'Leave the radio to me and look after the men.' I didn't argue then."], ["What happened in the engine room?", "The seacocks were open. They don't open themselves."]] },
    { id: "s4", portrait: "portraits/49-s4.jpg", name: "Gwen Talbot", avatar: "👩‍💼", background: "Port agent who signed the cargo manifest.", motive: "She is paid per container loaded.", alibi: "I signed off the paperwork I was given. That's all.", personality: "Brisk, busy, by-the-book.", questions: [["Did you sign the cargo manifest?", "From Brightline's paperwork. I sign what I'm given."], ["Do you check the weighbridge?", "That's not my department. The printout gets filed."], ["Is the weight on the printout odd?", "Now you mention it, far too heavy for electronics."]] },
    { id: "s5", portrait: "portraits/49-s5.jpg", name: "Leo Marsh", avatar: "🕴️", background: "Insurance broker who arranged the cargo cover.", motive: "He earned a large commission.", alibi: "I write policies. I don't load ships.", personality: "Smooth, smiling, slippery.", questions: [["You arranged the cargo cover.", "For Brightline Traders. I write policies; I don't load ships."], ["Did your commission depend on the claim?", "No. I was paid when the policy was issued, before she sailed."], ["Who signed for Brightline?", "A Mr Piet Brandt. Quiet fellow, paid promptly."]] }
  ],
  clues: [
    { id: "c1", icon: "⚖️", title: "Port Weighbridge", text: "The Marigold's containers weighed in at Hullmouth heavier than declared electronics would — consistent with bricks. The weighbridge printout was filed but never checked against the manifest." },
    { id: "c2", icon: "📡", title: "Coastguard Direction-Finding", text: "Coastguard radio stations triangulated the Mayday signal itself. It came from a point sixty miles from the position spoken — exactly where the wreck was later found.", links: ["c3"] },
    { id: "c3", icon: "🎙️", title: "The Mayday Recording", text: "The voice giving the false position is identified by the crew and coastguard as Captain Brandt's.", links: ["c2", "c4"] },
    { id: "c4", icon: "🗣️", title: "The First Mate's Statement", text: "Kofi: 'I heard the captain give our position and I knew it was wrong. She told me, \"Leave the radio to me and look after the men.\" I didn't argue — not then.'", links: ["c3"] },
    { id: "c5", icon: "🏢", title: "Brightline Traders", text: "The cargo — and its insurance payout — belongs to Brightline Traders, not the shipowner. Brightline's sole director is a Mr. Piet Brandt.", links: ["c6"] },
    { id: "c6", icon: "💍", title: "Ship's Papers", text: "Captain Brandt's next-of-kin on the crew list: 'Piet Brandt — husband'.", links: ["c5"] },
    { id: "c7", icon: "📉", title: "The Owner's Loss", text: "Hector Vane's hull insurance was far below the ship's value. The sinking cost him his only vessel and nearly £2 million." },
    { id: "c8", icon: "📄", title: "Agent & Broker", text: "Gwen signed the manifest from Brightline's paperwork; she has no access to weighbridge checks. Leo's commission was paid on the policy before sailing and is unaffected by the claim." },
    { id: "c9", photo: "evidence/49.jpg", icon: "🔧", title: "Engine Room", text: "Divers found the Marigold's seacocks — valves in the hull — opened by hand. They cannot open by themselves in an engine failure." }
  ],
  challenges: [
    { type: "multi", skill: "Pattern Recognition", prompt: "Which exhibits show the sinking was deliberate, not an accident?", options: ["The bricks in the containers", "The seacocks opened by hand", "The false position in the Mayday", "The first mate's lifeboat drill"], answer: [0, 1, 2], insight: "A fake cargo, valves opened by hand and a lie about the position all mean planning. Preparing the lifeboat is just good seamanship." },
    { type: "choice", skill: "Logical Elimination", prompt: "Why give a false position in the Mayday?", options: ["To confuse other ships", "To keep rescuers and divers away from the wreck, so nobody would discover the bricks", "Because the GPS was broken", "To get to a closer port"], answer: 1, insight: "The rescuers found the crew, but searching the wrong area for the wreck would protect the secret in its containers." },
    { type: "match", skill: "Evidence Matching", prompt: "Connect each exhibit to what it reveals.", left: ["Coastguard triangulation", "The voice on the recording", "Brightline's director", "The owner's hull insurance"], right: ["The spoken position was false", "The captain gave it", "The captain's husband", "Vane lost money"], answer: [0, 1, 2, 3], insight: "The money flows to Brightline — and Brightline is the captain's husband." },
    { type: "choice", skill: "Motive Analysis", prompt: "The shipowner seems the obvious beneficiary. Why isn't he?", options: ["He's too honest", "The cargo payout went to Brightline, and his own underinsured ship sank — he lost nearly £2 million", "He was at sea", "He was paid off"], answer: 1, insight: "Follow the payout: the owner lost his ship; the cargo insurance went to the captain's husband's company." }
  ],
  motives: ["To collect £6 million of cargo insurance through a spouse's company", "To escape the costs of an expensive ship", "To get revenge for being passed over", "To earn a commission on the policy"],
  methods: ["Loaded the ship with bricks declared as electronics, opened the seacocks and broadcast a false Mayday position to keep searchers away from the wreck", "Bribed the port agent to swap containers", "Sank the ship by running it onto rocks in the storm"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "Captain Ilse Brandt and her husband's company, Brightline Traders, insured a £6 million cargo of 'electronics' that was really pallets of bricks. The weighbridge noticed the weight; no one read it.\n\nOn 12 November, in a convenient storm, the captain opened the seacocks by hand and gave a Mayday position sixty miles from where the ship was. The crew were rescued, but nobody was meant to look for the wreck in the right place. The coastguard's direction-finding heard where the signal really came from — and the payout led straight to Mr. Piet Brandt.",
    innocent: { s2: "Vane's underinsured ship sank, costing him nearly £2 million.", s3: "Kofi knew the position was wrong and was ordered away from the radio.", s4: "Gwen signed paperwork supplied by Brightline and never sees the weighbridge.", s5: "Leo's commission was fixed before sailing and gained nothing from the claim." },
    keyClues: ["c2", "c3", "c5", "c6", "c9"],
    pitfalls: ["The obvious beneficiary may be a victim — follow where the money actually goes.", "Calm competence in a crisis can be rehearsal."]
  }
},
{
  id: 50,
  title: "The Unsolved",
  tier: "Master Detective",
  category: "Murder & Cold Case",
  scene: "🕵️",
  sceneImage: "scenes/50.jpg",
  location: "Locke House, the Birthday Dinner",
  time: "Saturday, 7:00–9:30 PM — and a summer night in 1996",
  incident: "A retired detective was poisoned at her birthday dinner on the night she meant to name a thief from thirty years ago.",
  story: "Superintendent Harriet Locke retired with one regret: the Midsummer Jewels, stolen from a ball at Moss Hall in 1996 and never recovered. At her seventieth birthday dinner, she tapped her glass and announced that she had finally solved it. 'After dessert,' she smiled, 'I'll tell you who.'\n\nShe never got to dessert. At 9:10 she collapsed, her heart racing. The doctor at the table kept her alive until the ambulance came; she is recovering, but cannot yet speak.\n\nThe pills in her Saturday-evening pill box were not her pills. A page is missing from her notebook. And one of the guests at that table was at Moss Hall on Midsummer's night, thirty years ago.",
  suspects: [
    { id: "s1", portrait: "portraits/50-s1.jpg", name: "Richard Moss", avatar: "👨‍🦳", background: "Harriet's old friend, and host of the 1996 Midsummer Ball at Moss Hall.", motive: "None, he says — he lost the most when the jewels were stolen.", alibi: "I've never hidden anything about that night. I was photographed dancing at eleven, when the jewels were taken.", personality: "Genial, generous, the perfect host.", questions: [["Where were you when the jewels were stolen in 1996?", "I've never hidden anything about that night. I was photographed dancing at eleven, when the jewels were taken."], ["Why did you go to the cloakroom tonight?", "To fetch my scarf. The dining room was cold."], ["What medicine do you take?", "A heart tablet. Most men my age do."]] },
    { id: "s2", portrait: "portraits/50-s2.jpg", name: "Edward Hale", avatar: "👮", background: "Harriet's sergeant in 1996, now retired.", motive: "Harriet once reported him for cutting corners.", alibi: "In 1996 I was on duty at the gate. Tonight I was at the table all evening.", personality: "Gruff, loyal, quick to take offence.", questions: [["Where were you in 1996?", "On duty at the gate. I logged every car in and out by radio."], ["Why did you go to the cloakroom tonight?", "For my cigarettes, at twenty past seven. Harriet hated me smoking."], ["Harriet once reported you.", "For cutting corners. She was right, and we made up years ago."]] },
    { id: "s3", portrait: "portraits/50-s3.jpg", name: "Leonard Price", age: "in their mid-thirties", avatar: "🧑‍💻", background: "Journalist writing Harriet's biography.", motive: "The solution would make his book a bestseller — if he revealed it first.", alibi: "I've been through her notebooks, yes. That's my job.", personality: "Eager, nosy, charming.", questions: [["You've read Harriet's notebooks.", "With her permission, for the biography. I photographed the pages she showed me."], ["Why did you visit the cloakroom?", "My phone charger, at about half past seven."], ["Were you at the 1996 ball?", "I was six years old in 1996. My mother kept me home."]] },
    { id: "s4", portrait: "portraits/50-s4.jpg", name: "Fiona Locke", avatar: "👩", background: "Harriet's niece and heir.", motive: "She inherits Locke House.", alibi: "I never left the dining room.", personality: "Warm, nervous, devoted to her aunt.", questions: [["Where were you this evening?", "In the dining room, all evening. I never went near the cloakroom."], ["You inherit Locke House.", "And I'd rather have Aunt Harriet."], ["Did your aunt say anything before dinner?", "That a band's diary had finally told her what a photograph couldn't."]] },
    { id: "s5", portrait: "portraits/50-s5.jpg", name: "Dr. Grace Adeyemi", avatar: "👩‍⚕️", background: "Harriet's doctor, and a guest.", motive: "She prescribes the drug that was used.", alibi: "I was at the table, and I'm the one who kept her alive.", personality: "Calm, precise, deeply shaken.", questions: [["Where were you this evening?", "At the table throughout. I'm the one who kept her alive."], ["Who has the drug that was used?", "I prescribe it to exactly two people here: Richard Moss and Edward Hale."], ["Will Harriet recover?", "Yes. She'll be able to tell us herself, in time."]] }
  ],
  clues: [
    { id: "c1", photo: "evidence/50.jpg", icon: "💊", title: "The Pill Box", text: "Harriet's Saturday-evening compartment held two pills that look like her own but are a different heart drug, at a dangerous dose for her. She took them at 9:00, as she always does." },
    { id: "c2", icon: "🧥", title: "The Cloakroom", text: "Harriet's handbag, with the pill box inside, hung in the cloakroom from 7:00 to 8:15. The attendant saw three guests go in: Edward at 7:20 (cigarettes from his coat), Leonard at 7:35 (phone charger), Richard at 7:50 (his scarf).", links: ["c3"] },
    { id: "c3", icon: "📋", title: "Who Has That Drug", text: "Dr. Adeyemi prescribes the substituted drug to exactly two people at the table: Richard Moss and Edward Hale.", links: ["c2"] },
    { id: "c4", icon: "📓", title: "The Torn Notebook", text: "A page has been torn from Harriet's notebook. Rubbing the page beneath reveals the pressed-through words: '1996 — the band was on break at eleven. So —ARD's dancing alibi is a lie.'", links: ["c6", "c7"] },
    { id: "c5", icon: "💎", title: "The 1996 File", text: "The Midsummer Jewels were taken from an upstairs room at Moss Hall at about 11 PM. Richard Moss's alibi was a photograph of him dancing in the ballroom, with the ballroom clock behind him showing eleven." },
    { id: "c6", icon: "🎷", title: "The Bandleader's Diary", text: "From the 1996 bandleader's diary: 'Moss Hall — set one 9:00–10:50, BREAK 10:50–11:20, set two 11:20–1:00.'", links: ["c4", "c8"] },
    { id: "c7", icon: "📻", title: "The Sergeant's 1996 Log", text: "Edward Hale's 1996 radio log places him at the Moss Hall gate from 10:45 to 11:30, logging cars in and out every few minutes.", links: ["c4"] },
    { id: "c8", icon: "🕰️", title: "The Ballroom Clock", text: "A 1996 statement from a Moss Hall maid: 'Mr. Moss told me to leave the ballroom clock alone that night — he'd set it himself.'", links: ["c5", "c6"] },
    { id: "c9", icon: "✔️", title: "The Others Tonight", text: "Leonard was six years old in 1996 and wasn't at the ball; his notebook photos were taken with Harriet's permission. Fiona and Dr. Adeyemi never left the dining room, and neither went near the cloakroom." }
  ],
  challenges: [
    { type: "multi", skill: "Logical Elimination", prompt: "Who could have swapped the pills — someone who went to the cloakroom AND has access to the substituted drug?", options: ["Richard Moss", "Edward Hale", "Leonard Price", "Fiona Locke", "Dr. Grace Adeyemi"], answer: [0, 1], insight: "Edward, Leonard and Richard went to the cloakroom. Only Richard and Edward are prescribed the drug." },
    { type: "choice", skill: "Pattern Recognition", prompt: "The notebook names '—ARD'. Which of the two fits?", options: ["Both Richard and Edward", "Neither", "Only Richard", "Only Edward"], answer: 0, insight: "Both RichARD and EdwARD end in '-ard'. The fragment narrows the field — you need the 1996 alibis to decide which of them relied on dancing." },
    { type: "choice", skill: "Contradiction Detection", prompt: "Which 1996 exhibit destroys one of their alibis?", options: ["The sergeant's radio log", "The bandleader's diary — the band was on break at eleven, so nobody was dancing", "The jewels' file", "The cloakroom record"], answer: 1, insight: "Richard's photograph shows him dancing to the band at 'eleven' — but at eleven the band was on its break. The photo was taken at another time." },
    { type: "choice", skill: "Misleading Statement", prompt: "Richard says he was 'photographed dancing at eleven'. How can a genuine photograph lie?", options: ["It was edited", "It's genuine — but he had set the ballroom clock himself, so the clock in the picture showed a false time", "It shows someone else", "It was taken in 1997"], answer: 1, insight: "The photograph is real, the clock in it is real — and the time on it was set by Richard, who had told the maid to leave it alone." }
  ],
  motives: ["To stop Harriet revealing who stole the Midsummer Jewels in 1996", "To inherit Locke House", "To beat Harriet to the solution for a book", "To repay an old grudge over a disciplinary report"],
  methods: ["Swapped Harriet's evening pills for a personal heart medicine during a visit to the cloakroom", "Added the drug to Harriet's wine at the table", "Poisoned Harriet through a prescription issued that week"],
  solution: {
    culprit: "s1", motive: 0, method: 0,
    summary: "In 1996 Richard Moss stole the Midsummer Jewels from his own ball. Before the guests arrived, he set the ballroom clock wrong and later had himself photographed dancing 'at eleven'. For thirty years that photograph was his alibi.\n\nHarriet finally noticed what nobody else had: at eleven the band was on its break. When she announced at dinner that she would name the thief, Richard went to the cloakroom at 7:50 'for his scarf', swapped her Saturday-evening pills for two of his own heart pills, and tore the page from her notebook. He missed the impression it left behind.\n\nThe notebook could mean Richard or Edward. Edward's 1996 radio log puts him at the gate. Richard's photograph puts him on a dance floor where nobody was dancing.",
    innocent: { s2: "Edward had the drug and visited the cloakroom, but his 1996 radio log places him at the gate during the theft; he had no secret to protect.", s3: "Leonard visited the cloakroom but has no access to the drug, and was six years old in 1996.", s4: "Fiona inherits, but never left the dining room.", s5: "Dr. Adeyemi prescribes the drug, never went near the cloakroom, and saved Harriet's life." },
    keyClues: ["c2", "c3", "c4", "c6", "c8"],
    pitfalls: ["A fragment of evidence can point at two people — you need a second, independent fact to decide.", "The most trusted alibi in a cold case can be the oldest lie.", "Every case is solvable when you test each 'fact' against something that cannot be changed — a band's set list, the tide, a bell, the snow."]
  }
}
];

const may = [
  {
    prompt: "During Atomic Bomb Awareness Month, what do the students do when a drill begins?",
    answer: "They crouch under their desks and put their hands over their heads.",
    distractors: [
      "They line up along the hallway wall and cover their ears.",
      "They walk to the basement and sit with their backs to the windows.",
      "They leave by the nearest door and meet the teacher on the playing field.",
    ],
  },
  {
    prompt: "How do the eighth graders keep teasing Holling in the gym?",
    answer: "They put shaving cream in his locker, knot his shoelaces, and hang his shorts from the rafters or soak them.",
    distractors: [
      "They cover his locker with race results, hide his sneakers, and replace his shorts with a baseball uniform.",
      "They cover his shoes with shaving cream, change his locker combination, and hide his shorts in the coach's office.",
      "They tie his shorts to a bench, lock his sneakers in the equipment room, and leave his jacket in the showers.",
    ],
  },
  {
    prompt: "What news about Kowalski and Associates puts Mr. Hoodhood in a bad mood?",
    answer: "The rival firm has landed the multimillion-dollar job of renovating Yankee Stadium.",
    distractors: [
      "The rival firm has replaced him as the architect of the new junior high school.",
      "The rival firm has been hired to build offices for Columbia University.",
      "The rival firm has bought his business partner's share of Hoodhood and Associates.",
    ],
  },
  {
    prompt: "What does Mr. Hoodhood buy to cheer himself up?",
    answer: "A new Ford Mustang convertible.",
    distractors: ["A season ticket to Yankee Stadium.", "A new station wagon for the family.", "A speedboat for summer weekends."],
  },
  {
    prompt: "How does Heather respond, immediately and later, when her father refuses to let her go to Columbia?",
    answer: "She throws her food, stops coming down for supper, and eventually sets off for California with Chit to find herself.",
    distractors: [
      "She leaves the table quietly, takes a second job, and eventually pays her own tuition without telling her father.",
      "She throws her food, stays with Meryl Lee, and eventually agrees to work for her father throughout the summer.",
      "She stops coming down for supper, writes to Columbia, and eventually takes a train there with Holling.",
    ],
  },
  {
    prompt: "What is Danny anxious about, and how do Meryl Lee, Mai Thi, and Holling help him?",
    answer: "He is worried about his bar mitzvah. His friends listen while he practices the passage he will read at the service.",
    distractors: [
      "He is worried about his bar mitzvah. His friends arrange for another student to read the passage in his place.",
      "He is worried about speaking at graduation. His friends help him rewrite and memorize his speech.",
      "He is worried about qualifying for a race. His friends run beside him while he practices after school.",
    ],
  },
  {
    prompt: "How does Mrs. Baker react to the Wednesday afternoon bomb drill, and what does she decide to do?",
    answer: "She thinks the drill is ridiculous and decides to take Holling on a field trip.",
    distractors: [
      "She thinks the drill is important and decides to make Holling demonstrate it to the class.",
      "She believes the alarm is real and decides to take Holling to shelter at the church.",
      "She thinks the drill is badly timed and decides to finish the Shakespeare lesson under the desks.",
    ],
  },
  {
    prompt: "How does Mrs. Baker give herself and Holling a reason to leave the classroom for their trip?",
    answer: "She deliberately spills cider and tells Mrs. Sidman that the room smells like a brewery.",
    distractors: [
      "She spills paint and tells Mrs. Sidman that the room's windows must stay open all afternoon.",
      "She hides the drill instructions and asks Mrs. Sidman to let them collect a new copy.",
      "She tells Mrs. Sidman that the coach has requested Holling's help at another school.",
    ],
  },
  {
    prompt: "Which itinerary matches Mrs. Baker and Holling's tour of local history?",
    answer: "The Quaker meetinghouse, Hicks Park, Saint Paul's Episcopal School, Temple Emmanuel, the first abolitionist school, and Saint Adelbert's.",
    distractors: [
      "The Quaker meetinghouse, Salisbury Park, Saint Paul's Episcopal School, Temple Emmanuel, Columbia University, and Saint Adelbert's.",
      "The Quaker meetinghouse, Hicks Park, Camillo Junior High, Yankee Stadium, the first abolitionist school, and Saint Adelbert's.",
      "The Quaker meetinghouse, Salisbury Park, Saint Paul's Episcopal School, Yankee Stadium, the first abolitionist school, and Columbia University.",
    ],
  },
  {
    prompt: "How does learning the history of the town's buildings change Holling's view of his home?",
    answer: "He feels as if he is seeing the town for the first time. Its links to the Revolution and abolition make him feel responsible for its history.",
    distractors: [
      "He decides that the town's important history is all over. He hopes to move somewhere where people can still make a difference.",
      "He sees the buildings mainly as an architect would. Their designs convince him that he wants to take over his father's firm.",
      "He feels proud that he already knew the town's history. He offers to teach Mrs. Baker what its buildings mean to his family.",
    ],
  },
  {
    prompt: "How does Mrs. Baker explain why people hold atomic bomb drills?",
    answer: "Practicing gives people some comfort when they feel there is nothing else they can do.",
    distractors: [
      "Practicing under desks guarantees that a school can survive a direct hit.",
      "Practicing helps officials decide which local buildings need to be rebuilt first.",
      "Practicing gives students enough time to reach their families before a bomb falls.",
    ],
  },
  {
    prompt: "What does Holling pray for at Saint Adelbert's?",
    answer: "He prays that no bomb will fall on his school or the places he visited. He also prays for Lieutenant Baker, Danny, and Heather.",
    distractors: [
      "He prays that the school will cancel its drills and that his father will get the stadium job. He also prays for Danny and his coach.",
      "He prays that no bomb will fall on the stadium or Columbia. He also prays for the Yankees, Mr. Kowalski, and Mrs. Sidman.",
      "He prays that his family will move out of town and that his father will buy a new house. He also prays for Chit and the track team.",
    ],
  },
  {
    prompt: "Heather calls from Minneapolis without enough money to get home. How does Holling help?",
    answer: "He cashes in his savings bond and sends her the money for bus fare to New York.",
    distractors: [
      "He sells his baseball glove and sends her a prepaid train ticket to New York.",
      "He borrows money from Mrs. Baker and has her buy Heather a plane ticket home.",
      "He persuades his father to drive the Mustang to Minneapolis and pick Heather up.",
    ],
  },
  {
    prompt: "How does Heather's return change the emptiness Holling felt after she left?",
    answer: "He feels that he and Heather are no longer empty and that their house no longer feels empty either.",
    distractors: [
      "He feels that the house is full again but that Heather will always be a stranger to him.",
      "He feels relieved about Heather but decides that his own life would be better if he left home.",
      "He feels that Heather has found herself but that the house feels even emptier than before.",
    ],
  },
  {
    prompt: "Why can't Mrs. Baker open the telegram, who reads it, and what news does it bring?",
    answer: "She fears bad news. Mrs. Sidman reads the telegram, which says that Lieutenant Baker is coming home.",
    distractors: [
      "She fears bad news. Holling reads the telegram, which says that Lieutenant Baker has been sent to another post.",
      "She fears bad news. Mrs. Bigio reads the telegram, which says that the search for Lieutenant Baker has ended without news.",
      "She thinks it is for the principal. Mrs. Sidman reads the telegram, which says that the school has canceled the drills.",
    ],
  },
];

export default may;

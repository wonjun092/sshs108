// TWW_June, Comprehension 1–16. The two parts of question 15 can be graded separately.
const june = [
  {
    prompt: "What did Mrs. Baker dislike about camping?",
    answer: "She pictured damp ground, mosquitoes, rocks to sleep on, and morning dew.",
    distractors: [
      "She dreaded the steep climb, the heavy food packs, and the long trip home.",
      "She feared deep water, sudden thunderstorms, and getting lost on the mountain.",
      "She disliked cooking outside, gathering firewood, and washing dishes in the river.",
    ],
  },
  {
    prompt: "How did Lieutenant Baker survive after his helicopter was shot down?",
    answer: "He jumped before it crashed and hid in the jungle for three months until he was rescued.",
    distractors: [
      "He landed the damaged helicopter in a clearing and waited there three days for another pilot.",
      "He stayed with the wreckage for three months, using its radio to guide a rescue crew.",
      "He jumped into a river and was picked up that same night by a passing patrol boat.",
    ],
  },
  {
    prompt: "How could the students tell during class that Mrs. Baker was happy about her husband's rescue?",
    answer: "She kept smiling as she taught.",
    distractors: [
      "She sang as she marked their papers.",
      "She read his letter aloud in every class.",
      "She cancelled their lessons for the week.",
    ],
  },
  {
    prompt: "Why did the shooting of Robert Kennedy especially upset Holling and Heather?",
    answer: "They had hoped he would become president and end the war.",
    distractors: [
      "They had hoped he would win a Senate seat and protect their school.",
      "They had expected him to visit their class and meet Lieutenant Baker.",
      "They had expected him to hire their father to design a new building.",
    ],
  },
  {
    prompt: "Which supplies did Mrs. Baker give Holling to carry up the mountain?",
    answer: "Four large cans of chili and all the cooking utensils.",
    distractors: [
      "Four jugs of orange drink and all the drinking cups.",
      "Four bags of hamburger patties and all the plates.",
      "Four loaves of bread and all the jars of honey.",
    ],
  },
  {
    prompt: "Why was a spoon the only utensil left when the group reached camp?",
    answer: "The seams of Holling's old pack split, and the other utensils fell out without him noticing.",
    distractors: [
      "The utensils slid into the river when Holling stopped on the bank to refill his water bottle.",
      "Holling left the other utensils at the foot of the mountain to make his pack easier to carry.",
      "The supplies had been divided among several packs, and another group took the one with the utensils.",
    ],
  },
  {
    prompt: "How did Mrs. Sidman both cut and burn her fingers while making dinner?",
    answer: "She cut them on chili cans smashed open with rocks and burned them cooking patties with only a spoon.",
    distractors: [
      "She cut them while trimming sticks to stir the eggs and burned them pulling bread out of the fire.",
      "She cut them on a broken plate and burned them when a pot of boiling water tipped over.",
      "She cut them on the can opener and burned them taking hot chili cans out of the coals.",
    ],
  },
  {
    prompt: "What did the students do with their sleeping bags after Mrs. Sidman's warning about snakes?",
    answer: "They turned the bags inside out, shook them, climbed in, and zipped them over their heads.",
    distractors: [
      "They rolled the bags up, hung them from branches, and settled down around the campfire.",
      "They shook the bags, laid them on flat rocks, and slept on top with their shoes on.",
      "They tied the bags together, spread them beside the river, and took turns keeping watch.",
    ],
  },
  {
    prompt: "What stopped the campers from staying around the fire all night?",
    answer: "It started raining.",
    distractors: [
      "They used up the firewood.",
      "They saw a snake by the fire.",
      "The wind blew the fire out.",
    ],
  },
  {
    prompt: "What did the campers actually have for breakfast on their second day?",
    answer: "Scrambled eggs with bits of bark from the stirring sticks, muddy orange Kool-Aid, and soggy bread with honey.",
    distractors: [
      "Scrambled eggs fried with chili, clear orange Kool-Aid, and dry toast with honey.",
      "Hamburger patties with bits of pine bark, muddy orange Kool-Aid, and bread toasted over the fire.",
      "Chili and eggs stirred together, orange juice from Mrs. Bigio, and bread dipped in the stew.",
    ],
  },
  {
    prompt: "How did the students spend most of the morning and afternoon on the second day at camp?",
    answer: "They swam, dived, and played in the water.",
    distractors: [
      "They climbed to the ridge and explored the woods.",
      "They gathered firewood and dried their sleeping bags.",
      "They hiked back down the trail to find the lost utensils.",
    ],
  },
  {
    prompt: "Which four tactics did the campers try against the mosquitoes before Mrs. Bigio arrived?",
    answer: "They splashed water, swatted with pine branches, ran toward the fire, and took turns in the middle of a group.",
    distractors: [
      "They splashed water, swatted with pine branches, put out the fire, and stood far apart along the bank.",
      "They splashed water, covered themselves in mud, ran toward the fire, and split into pairs along the trail.",
      "They hid in sleeping bags, swatted with pine branches, shared insect repellent, and took turns in the middle of a group.",
    ],
  },
  {
    prompt: "What did Mrs. Bigio cook for the campers?",
    answer: "Thit Bo Kho, a Vietnamese beef stew.",
    distractors: [
      "A pot of chili topped with cheese.",
      "Hamburger patties with fried onions.",
      "Chicken soup with rice noodles.",
    ],
  },
  {
    prompt: "What sight caught Holling's attention on the third morning of the camping trip?",
    answer: "Bright water came rushing down from the mountains.",
    distractors: [
      "A helicopter came into view above the mountain ridge.",
      "The stars were reflected in a perfectly still river.",
      "A flock of birds rose from the mist above the waterfall.",
    ],
  },
  {
    prompt: "Why did Danny's bar mitzvah impress Holling?",
    answer: "Holling felt he had seen Danny become a man by choosing to take on the responsibilities of the service.",
    distractors: [
      "Holling had never heard Danny sing a solo that he had written himself.",
      "Holling thought Danny had announced a decision to become a rabbi.",
      "Holling admired Danny for promising to work for his father's business.",
    ],
  },
  {
    prompt: "Why did Holling's father disagree with him about what Danny's bar mitzvah meant?",
    answer: "His father believed that getting a job and supporting a family made someone a man.",
    distractors: [
      "His father believed that finishing school and moving away from home made someone a man.",
      "His father believed that a religious ceremony counted only if the boy led it entirely on his own.",
      "His father believed that choosing a career at thirteen mattered more than the ceremony itself.",
    ],
  },
  {
    prompt: "When Holling thinks of Meryl Lee as a jewel that even the world could hardly buy, what does the metaphor suggest?",
    answer: "To Holling, Meryl Lee is precious beyond any price.",
    distractors: [
      "Holling is planning to buy Meryl Lee a piece of jewelry.",
      "Holling thinks Meryl Lee values gifts more than friendship.",
      "Holling believes Meryl Lee's father should pay him a reward.",
    ],
  },
  {
    prompt: "What happens in the final scene of The Wednesday Wars?",
    answer: "The class brings boxes of strawberries to the airport and sees Lieutenant Baker step off the plane.",
    distractors: [
      "Holling brings strawberries to the bus station and waits for Heather to return from California.",
      "The class takes strawberries back to school, where Lieutenant Baker is waiting in their classroom.",
      "Mrs. Baker and Holling bring strawberries to the campsite and share them with Danny's family.",
    ],
  },
];

export default june;

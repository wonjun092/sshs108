// Original reading passages based on the February–June class slides.
const clozePassages = {
  february: [
    {
      passage: "The Hoodhoods are dressed for an evening at the Kiwanis Club when a crash comes from downstairs. The new plaster has fallen onto the piano, and pieces of the mirror lie on the carpet. Mr. Hoodhood wants the people who did the work to come over the next morning. He expects more than an apology. He wants ____ for the damage to his home.",
      answer: "restitution",
    },
    {
      passage: "Holling has a suggestion for Romeo and Juliet. Why do they listen to their parents when they could leave Verona and live together? Mrs. Baker sees the play differently. To her, the two young people have so little say over their lives that their deaths are all the more ____. Meryl Lee, meanwhile, sees something romantic in their love.",
      answer: "tragic",
    },
    {
      passage: "Mr. Hoodhood wants to leave his son a successful business. For that to happen, the firm has to do more than pay this month's bills. It has to ____ for years to come, winning work and drawing new clients in a growing town. Landing the contract for the new school would bring that future a little closer.",
      answer: "thrive",
    },
    {
      passage: "Holling might have stayed home while the school board looked at the architects' models. His father, however, treats the meeting as part of his son's education. Mr. Hoodhood has already chosen a ____ for Holling. He takes the boy along so that he can see one part of an architect's job that drawing lessons alone would never teach him.",
      answer: "profession",
    },
    {
      passage: "At the school board meeting, Mr. Hoodhood thinks he knows what his competitor is about to show. Mr. Kowalski has been working on a design quite different from his own. When the model is finally presented, Mr. Hoodhood is ____. What shocks him is how closely the other architect's new design resembles the one he himself has prepared.",
      answer: "astounded",
    },
    {
      passage: "Meryl Lee took home the placemat on which Holling had sketched his father's school design. Later, at the school board meeting, Holling recognized much of that design in her father's model. The two friends eventually spoke again. Mr. Kowalski decided to ____ his firm's bid, taking it out of the running for the new school contract.",
      answer: "withdraw",
    },
  ],
  march: [
    {
      passage: "A row of ceiling tiles ought to lie flat. These tiles have begun to ____ downward, as though somebody above the classroom were pressing on them. Mr. Vendleri has to deal with whatever has collected up there. When he takes out a tile, Holling has the bad luck to be standing below the rat-chewed bits that come pouring out.",
      answer: "bulge",
    },
    {
      passage: "Holling looks ahead to the date made famous by Julius Caesar. He thinks he knows when the school board will come to see Mrs. Baker teach, and he makes a prediction about the cross-country tryouts as well. When events bear him out, his teacher teases him about his talent for ____. He seems able to tell the future.",
      answer: "prophecy",
    },
    {
      passage: "Mr. Vendleri brings a mallet to deal with the trouble above the classroom. Mrs. Baker questions his choice of tool. In answer, he does more than hold it down at his side. He starts to ____ it, waving it in the air as he talks about how big a rat might get in five months. Holling thinks of Julius Caesar.",
      answer: "brandish",
    },
    {
      passage: "When Mrs. Baker gives Holling advice about running, she talks about the way he holds his head and hands and controls his breathing. Cross-country calls for ____ because the runner must keep going long after a short burst of speed would have worn off. It makes sense to practice a way of moving that can last the whole course.",
      answer: "endurance",
    },
    {
      passage: "Holling has given Mrs. Baker a piece of advice for the school board's visit. When a student does something well, she should let that student know. Later, a visitor asks Holling to recite Shakespeare. Mrs. Baker gives him a word of ____ in a code they both understand. An outsider hearing the name of a flower might miss the compliment entirely.",
      answer: "encouragement",
    },
    {
      passage: "There are plenty of reasons to run well at a school tryout. A student might want a place on the team or the satisfaction of setting a record. Holling finds quite a different source of ____. The escaped rats are after him. As long as they keep up the chase, he needs nobody on the sidelines to urge him on.",
      answer: "motivation",
    },
  ],
  april: [
    {
      passage: "Holling learns that passing the eighth graders at practice can have consequences that have little to do with speed. Once, after he got ahead of them, they pulled his shorts down around his ankles. He felt ____ in front of the other runners. The memory bothers him enough that he now takes care where he falls in line.",
      answer: "humiliated",
    },
    {
      passage: "Coach Quatrini has a particular time in mind for his varsity runners. Holling set it when two rats gave him a reason to hurry. Matching that time will no longer satisfy the coach. Now each runner must ____ it by thirty-five seconds. In a race against the clock, that means finishing in less time, however fast the old record seemed.",
      answer: "beat",
    },
    {
      passage: "Near the end of his race, Holling hears people cheering and begins to ____ he is somewhere else. In his mind he has hit a ball deep into the outfield and is racing from base to base. The applause fits both scenes. It belongs to a cross-country crowd in the park, but Holling can almost hear the fans at Yankee Stadium.",
      answer: "pretend",
    },
    {
      passage: "On the trip to Yankee Stadium, Mrs. Baker notices a temporary structure that a baseball fan watching the game might overlook. The ____ gives workers a place to stand while reaching parts of the stadium high above the ground. When she asks what it is for, Joe explains that the stadium needs repairs and the owner is looking for an architect.",
      answer: "scaffolding",
    },
    {
      passage: "Watching Danny's race means watching more than one runner. At one point Danny is among a ____ of boys, many of them bigger than he is. They are bunched so close together that it is hard to pick out one set of legs from the next. Seeing him finish near the back leaves Holling wondering what happened inside that group.",
      answer: "clump",
    },
    {
      passage: "Holling imagines the end of his cross-country race as a great moment on a baseball diamond. Yet one small detail belongs unmistakably to the people waiting for him in the park. Meryl Lee hands him a flower. He has to take care with its ____ stem because a careless squeeze could leave one of its sharp points in his finger.",
      answer: "thorny",
    },
  ],
  may: [
    {
      passage: "At Camillo Junior High the students practice the same movements during each atomic bomb drill. They get under their desks and cover their heads with their hands. By now Holling knows the ____ so well that he can follow every step without asking a question. Knowing what to do when the signal sounds still leaves him wondering how much protection a desk can offer.",
      answer: "procedure",
    },
    {
      passage: "Holling asks Mrs. Baker why people keep practicing the drills. Her answer has more to do with how people feel than with the strength of a school desk. Being able to do something, even something small, can bring a little ____ when the danger is frightening and the people who face it can think of nothing else to do.",
      answer: "comfort",
    },
    {
      passage: "Mr. Hoodhood had spoken as if the rival architecture firm could hardly survive. Then the Kowalskis got the chance to renovate Yankee Stadium. Work on such a famous building could do more than bring in money. It could also build the firm's ____, changing what future clients would think of it before they had even met one of its architects.",
      answer: "reputation",
    },
    {
      passage: "At Saint Adelbert's, Holling thinks about people who are facing very different difficulties. Lieutenant Baker, Danny and Heather are all in his prayers. His ____ for them shows in the way his thoughts keep turning from his own problems to their safety and happiness. None of them needs to be standing beside him for him to care what happens to them.",
      answer: "concern",
    },
    {
      passage: "A Wednesday drill gives Mrs. Baker an idea for getting Holling out to see the town. She spills cider and tells Mrs. Sidman how the classroom smells. An ordinary accident might call for someone to ____ up the spill with a cloth. On this occasion, though, the smell gives the teacher a reason to take her student outside.",
      answer: "mop",
    },
    {
      passage: "Heather wants to attend Columbia University. Mr. Hoodhood thinks his daughter should stay with the job she already has, and he expects his word to settle the matter. When he tries to ____ that decision on her, he leaves no room for her own plans. Their argument over college becomes one of the reasons the house grows so quiet at supper.",
      answer: "impose",
    },
  ],
  june: [
    {
      passage: "Holling carries four large cans of chili and the utensils for the camping trip in an old backpack. The weight pulls at the fabric as he walks. Eventually the seams begin to ____, opening along the lines where the pieces of cloth were sewn together. No amount of adjusting the shoulder straps will stitch those edges back together.",
      answer: "split",
    },
    {
      passage: "For Heather and Holling, Robert Kennedy represented the possibility of an end to the war. Before he could run for president in the general election, though, his party first had to choose him as its candidate. The shooting cut short his campaign for that ____. It also took away a future the brother and sister had allowed themselves to imagine.",
      answer: "nomination",
    },
    {
      passage: "By the time the campers get back, Mrs. Sidman has had plenty to put up with. Things get worse when she tries to empty the battered chili cans and cuts her fingers on their uneven edges. It is easy to see why someone in her position might ____, muttering complaints all the way through a job that was supposed to be simple.",
      answer: "grumble",
    },
    {
      passage: "As the campers sit around the fire, the tall flames gradually die down. The wood still gives off light, though. Pieces down among the ashes continue to ____, shining blue and gold in the darkness. Holling watches the colors that remain after the leaping tongues of fire, which had been the brightest part of the scene, have nearly disappeared.",
      answer: "glow",
    },
    {
      passage: "The rain changes the sound of an ordinary walk through the woods. Puddles cover the ground where the campers put their feet. With each step their shoes ____ through the mud, making a soft sucking noise as they pull free. The sleeping bags were not the only part of the trip to end up thoroughly wet that night.",
      answer: "squelch",
    },
    {
      passage: "Holling wonders how Mrs. Baker can speak of hope for a character whose happy ending is still out of sight. She thinks it takes courage to choose what to do without knowing the result. If there were a ____ of success, there would be much less need for courage. The difficulty is that nobody can promise in advance how the story will turn out.",
      answer: "guarantee",
    },
  ],
};

export default clozePassages;

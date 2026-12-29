/**
 * Short pieces, newest first. Same arrangement as the research entries: the
 * page and the search index read this one file.
 *
 * House style: one concrete thing, what is known about it, and how sure anyone
 * is. Then a small, specific remark about what I got wrong or do not know. Name
 * the study where there is one. No verdicts on humanity, no closing aphorism,
 * nothing the piece has not earned. If a last line sounds quotable, cut it.
 * Every figure is checked against a source. No em dashes.
 */

export type Thought = {
  /** anchor, so search can deep-link to a single piece */
  id: string
  date: string
  title: string
  body: string[]
}

export const THOUGHTS: Thought[] = [
  {
    id: 'the-bright-part',
    date: 'October 10, 2026',
    title: 'How early it is',
    body: [
      'The universe is about 13.8 billion years old. Stars are expected to go on forming for something like a hundred trillion years, and the smallest red dwarfs burn slowly enough that some of the ones alive now will outlast the Sun by a very long way.',
      'Cosmologists call this period the [[stelliferous-era|stelliferous era]], the age of stars. If the whole of it were a single year, we would be a little over an hour into the first of January.',
      'I had always pictured the universe as old, probably because its age is the number people quote. Next to how long stars will last, it is young. I had never thought to compare the two.',
    ],
  },
  {
    id: 'the-night-nothing-happened',
    date: 'September 26, 2026',
    title: 'Five missiles',
    body: [
      'Just after midnight on 26 September 1983, a Soviet early-warning satellite reported that the United States had launched a missile, and then four more. Stanislav Petrov was the officer on duty, and his job was to pass the report up the chain.',
      'He reported a malfunction instead. The system was new and he did not trust it, and ground radar showed nothing. He also thought a real first strike would be larger. "When people start a war," he said years later, "they don\'t start it with only five missiles." The satellite had mistaken sunlight on high clouds for rocket exhaust.',
      'He later said he had not been certain. I would like to think I could make a call like that, but I usually trust the instrument, and most days that is the right habit.',
      'There is also a problem with judging how close it was. We can only study the close calls that ended well, an effect sometimes called the [[anthropic-shadow|anthropic shadow]].',
    ],
  },
  {
    id: 'the-horse-that-could-count',
    date: 'September 15, 2026',
    title: 'The horse that could count',
    body: [
      'In Berlin in 1904 a horse named Hans appeared to add, subtract, tell the time and spell, tapping out answers with a hoof. His owner, Wilhelm von Osten, was a retired teacher and sincerely believed in him. A commission looked for a trick and found none.',
      'A psychologist, Oskar Pfungst, then tested Hans with people who did not know the answers. When the questioner knew, Hans got 50 out of 56 right. When they did not, he got 2 out of 35.',
      'Hans was reading posture. Questioners tensed as the taps approached the right number and relaxed when he reached it, without knowing they were doing it.',
      'The [[clever-hans|same problem]] comes up in machine learning, and I think it applies to me when I use a language model. I often know the answer I am hoping for, and it probably shows in how I ask. Asking someone else to word the question would be a fair test. I have not done it yet.',
    ],
  },
  {
    id: 'which-part-of-you-is-the-same',
    date: 'September 5, 2026',
    title: 'How old your cells are',
    body: [
      'People say every cell in your body is replaced every seven years. It is not quite true, and I liked how it was checked.',
      'Nuclear tests in the 1950s and 60s nearly doubled the carbon-14 in the air, and after the test ban the level fell away steadily. A cell\'s DNA keeps the level from the year the cell was made. In 2005 Jonas Frisén\'s group in Stockholm used this [[bomb-pulse|bomb pulse]] to estimate the ages of cells in adults.',
      'The lining of the gut lasts days. Red blood cells last about four months. Muscle between the ribs averaged around fifteen years. Neurons in the cortex were about as old as the person.',
      'So there is no single number, and seven years was only ever an average of very different things. I had repeated the original claim a few times without asking how anyone would measure it.',
    ],
  },
  {
    id: 'less-than-a-pixel',
    date: 'August 29, 2026',
    title: 'Less than a pixel',
    body: [
      'On 14 February 1990, Voyager 1 turned its camera back and photographed the Earth from about six billion kilometres away. Carl Sagan had been asking for the picture for years.',
      'It had little scientific value, and pointing the camera toward the Sun carried some risk to it. In the result the Earth is [[pale-blue-dot|less than one pixel]], sitting in a band of scattered sunlight.',
      'The first time I saw it I had to be told where to look. I think of that more than the scale. The picture needs a caption, and without one it looks like a flaw in the image.',
      'I take a lot of photographs, and I tend to assume the good ones explain themselves. This one does not, and I still think it was worth taking.',
    ],
  },
  {
    id: 'counting-from-the-middle',
    date: 'August 15, 2026',
    title: 'Counting from the middle',
    body: [
      'In 1969 Richard Gott visited the Berlin Wall, which was then eight years old, and tried to guess how long it would last. He assumed only that he was not seeing it at a special moment, near its very start or its very end. That gave even odds of somewhere between two and two-thirds and twenty-four more years. It came down twenty years later.',
      'The same reasoning can be applied to people. Around 117 billion have been born so far. If I am a typical one, I am unlikely to be among the first few percent, which limits how many are likely to follow. This is the [[doomsday-argument|doomsday argument]].',
      'Most philosophers who have written about it think it is wrong, and they disagree about where. One objection is that it depends on who you count as a person. Another is that being born is not a random draw.',
      'I cannot find the mistake myself. I am comfortable using the method on a wall and uncomfortable using it on people, and I am not sure that difference is a good reason.',
    ],
  },
  {
    id: 'two-triangles-and-a-circle',
    date: 'August 2, 2026',
    title: 'Two triangles and a circle',
    body: [
      'In 1944 Fritz Heider and Marianne Simmel showed students a short silent film in which [[heider-simmel|two triangles and a circle]] move around a box with a door.',
      'Asked to describe it, almost everyone told a story. The large triangle was a bully, the other two were a couple, and someone was trapped in a room. Very few people described shapes moving.',
      'I tried watching it as geometry and lasted a few seconds.',
      'It has made me a little more careful with chatbots. If I read moods into triangles, I will certainly read them into something that writes in full sentences. That does not tell me what the program is or is not doing. It only tells me that my impression is weak evidence.',
    ],
  },
  {
    id: 'the-machine-wants-things',
    date: 'July 18, 2026',
    title: 'We keep saying the machine wants things',
    body: [
      'In 1966 Joseph Weizenbaum wrote a program called [[eliza|ELIZA]], which mostly took your sentence, turned it around and handed it back as a question. People confided in it. His secretary, who had watched him build it, asked him to leave the room so she could talk to it in private.',
      'Language models are far better at producing sentences, and it has become normal to say that they want things, or are trying, or know. I say it several times a day, mostly because the alternatives are longer.',
      'The opposite phrase, that a model only predicts the next word, is accurate about how it is trained. I am not sure it settles much about what it has learned from doing that.',
      'For now I try to use the plainer verb when there is one. A model returned an answer. It did not decide to help me. I forget about half the time.',
    ],
  },
  {
    id: 'how-fast-are-you-moving',
    date: 'July 5, 2026',
    title: 'How fast are you moving, sitting still?',
    body: [
      'Near the equator, the ground turns at about 1,600 kilometres an hour. The Earth goes around the Sun at roughly 107,000. The Sun goes around the centre of the galaxy at something like 800,000, and the galaxy is being pulled toward a concentration of mass called the [[great-attractor|Great Attractor]].',
      'We feel almost none of this, because the motion is very nearly steady and what a body notices is acceleration.',
      'My first instinct was to add the numbers up, which does not work. Each one is measured against something different: the Earth\'s axis, the Sun, the centre of the galaxy. A speed only means something once you say what it is relative to.',
      'I knew this from first-year mechanics and still reached for the sum.',
    ],
  },
  {
    id: 'every-generation-thinks-the-next-is-worse',
    date: 'June 21, 2026',
    title: 'Every generation thinks the next one is worse',
    body: [
      'There is a quote attributed to Socrates about how children now love luxury, have bad manners and contradict their parents. Socrates did not say it. It comes from a Cambridge dissertation of 1907, in which a student was summarising complaints from several ancient sources.',
      'The complaint itself does turn up in many periods. David Finkelhor named it [[juvenoia|juvenoia]]. One explanation is that we compare our memory of being young with what we see of young people now, and memory leaves a lot out.',
      'I had believed the Socrates version because it fitted something I already thought was true. I checked it only when I wanted to use it.',
    ],
  },
  {
    id: 'the-micromort',
    date: 'June 8, 2026',
    title: 'A unit for one in a million',
    body: [
      'Ronald Howard proposed a unit for small risks, because they are hard to compare in words. One [[micromort|micromort]] is a one in a million chance of dying.',
      'Driving a couple of hundred miles is roughly one. A general anaesthetic is somewhere around five, and a single skydive about eight. These are averages over many people, and the estimates vary with who is counting.',
      'The unit is useful for putting things in order. Flying comes in well below driving the same distance, for example.',
      'I know this and I am still more nervous on a plane than in a car. The number has helped me decide things. It has not changed how they feel.',
    ],
  },
  {
    id: 'the-great-silence',
    date: 'May 24, 2026',
    title: 'Where everybody is',
    body: [
      'There are at least a hundred billion stars in this galaxy, and it is more than ten billion years old. Even at speeds well below that of light, something could have crossed it many times by now. Enrico Fermi is supposed to have asked, over lunch, [[fermi-paradox|where everybody is]].',
      'There are many proposed answers. Life may be rare. It may be common and short-lived. It may be there and hard to detect.',
      'It is easy to forget how little we have checked. Radio searches have covered a small part of the sky, for a short time, over a limited range of frequencies. That is some evidence, and not very much.',
      'I do not have a favourite answer. I would like to know how much more searching it would take before the silence told us something definite.',
    ],
  },
  {
    id: 'a-brain-built-for-a-village',
    date: 'May 11, 2026',
    title: 'About a hundred and fifty people',
    body: [
      'Robin Dunbar noticed that in primates the size of the neocortex goes with the size of the group, and extended the line to humans. It gave [[dunbar-number|about 150]], as a rough limit on how many people you can know well.',
      'The figure is widely quoted and it is contested. A 2021 reanalysis found the uncertainty so wide that no single number could be supported.',
      'I looked it up because it seemed to match my own experience, and then realised I had never counted. When I tried, I was not sure who to include. Someone I speak to every week and someone I have not seen for two years are both people I would say I know.',
      'I suspect the difficulty of counting is part of why the number is hard to pin down.',
    ],
  },
  {
    id: 'the-planes-that-came-back',
    date: 'April 27, 2026',
    title: 'The planes that came back',
    body: [
      'During the Second World War, the American military recorded where returning bombers had been hit. Most of the damage was to the wings and fuselage, so it seemed sensible to put armour there.',
      'Abraham Wald, a statistician working in New York, pointed out that these were the planes that had survived. Hits to the engines were rare in the data because planes hit there tended not to come back. His advice was to armour the places with the fewest holes.',
      'The military\'s data was accurate. What it left out was [[survivorship-bias|decided by the thing being studied]].',
      'Since reading about it I try to ask what a dataset could not contain. It is a hard question to remember when the data in front of you looks complete.',
    ],
  },
  {
    id: 'everyone-is-at-the-centre',
    date: 'April 12, 2026',
    title: 'Everyone is at the centre',
    body: [
      'The universe is about 13.8 billion years old, so I assumed we could see 13.8 billion light years in each direction. The figure is closer to 46 billion. Space expanded while the light was travelling, so the things that emitted the oldest light are now much further away.',
      'That distance is the radius of the [[observable-universe|observable universe]], and it is centred on whoever is looking. Someone in a distant galaxy has a different one, which may partly overlap with ours.',
      'It is not an edge. As far as we can tell, space carries on past it in much the same way.',
      'I had the wrong number in my head for years. It was a reasonable guess, which may be why I never checked it.',
    ],
  },
  {
    id: 'thirty-eight-witnesses',
    date: 'March 29, 2026',
    title: 'The story about the thirty-eight witnesses',
    body: [
      'In 1964 Kitty Genovese was murdered in Queens, and the New York Times reported that thirty-eight people had watched and none had called the police. The story has been in psychology textbooks ever since.',
      'Much of it was wrong. Later work found that the number was not supported, that few people had a clear view of what was happening, and that some did call for help.',
      'The case led Darley and Latané to run controlled experiments, and those found that [[bystander-effect|people are less likely to act when others are present]]. So the research has better support than the story that prompted it.',
      'She is usually mentioned only as the start of an effect. It seems worth getting the facts of that night right for her sake too, and I had not thought of that until I read the corrections.',
    ],
  },
]

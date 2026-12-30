// All the words live here. voices: [quotation, who, SEP entry, note]; the first opens the chapter. Quotations are checked against the local SEP archive (../sep-tools/data/html).
const SEP = s => `https://plato.stanford.edu/entries/${s}/`;
const HOURS = [
{
  id: "matins",
  name: "Matins",
  art: ["Hans Holbein, The Duchess, about 1526","https://clevelandart.org/art/1929.167","Death comes for a duchess in the night and pulls off her covers."],
  alt: "Woodcut: a duchess sits up in a canopied bed as two skeletons pull at the covers",
  q: "Eighty-eight men without a watch",
  h1: "What you lose besides the money",
  h2: "Find out what your job is holding up",
  story: [
    "Around 1930 the textile mill in Marienthal, a village near Vienna, closed down. Three families in every four lost wages because of it. A team of young researchers went out to see what happens to people when the work stops, and one of them moved in for six weeks.",
    "You’d think that men with nothing but free time would get a lot done. The researchers found the opposite. People did less than before, expected less, and lost track of the days until Sunday felt the same as any other. When they were asked to fill in a sheet saying how they spent each hour, most of them couldn’t do it. The team checked a hundred men and found that eighty-eight had stopped wearing a watch.",
    "Being short of money doesn’t explain that. They already owned the watches. They’d stopped wearing them because nobody was expecting them anywhere."],
  problem: [
    "Lie awake over your job and you’ll tell yourself it’s the money. Some of it is. The rest has no name at three in the morning, so it all gets charged to the bills, and you can save every penny you earn and still wake up frightened.",
    "Two philosophers, Anca Gheaus and Lisa Herzog, gave the rest of it names. Work is where people get good at something. It’s where they’re useful, where they have company, and where somebody notices what they’ve done. Marienthal adds one more, a reason to know what time it is.",
    "Nobody asked whether you wanted all of that kept in one building that belongs to somebody else. It ended up there because you did. Now a manager you’ve met twice can finish off your friendships, your pride and the shape of your mornings in a ten-minute call, and thank you for your service while doing it. You’d never have signed that contract if you’d seen it written down. You’ve been living under it for years."],
  turn: [
    "So go in and count what’s yours while you still have a key. Each candle below is one thing your job gives you. Set it by what you get today, whatever it used to be. A good many people find that the pride went out years ago and they’ve been commuting to a wage.",
    "Then take the job away and look at what’s still burning. Whatever goes dark has to be lit somewhere else, in a choir, a workshop or a friend’s kitchen, and you have to start while you’re still tired from work and would rather sit down. The men of Marienthal had all the time in the world to do it afterwards. They did less and less with it."],
  steps: ["When you can’t sleep",["Write the fear down as a full sentence. “I’m scared about the future” is too vague to do anything with. “We can’t pay the rent after June” is a problem you can work on.","Mark whether it’s about money or about one of the other five. They need different answers.","Write down one thing you can do about it tomorrow, such as making a call or filling in a form.","Then get out of bed for a while. Lying there going over it again won’t produce a better plan."]],
  against: "Gheaus and Herzog think a job is still the best place to find these things, because work eats most of our waking hours, and that a country which lets good work disappear has wronged the people who did it. It has. Say so, as loudly as you like. You’ll still need somebody expecting you on Tuesday.",
  voices: [
    ["The stage sets collapse. Rising, streetcar, four hours in the office or the factory, meal, streetcar, four hours of work, meal, sleep, and Monday Tuesday Wednesday Thursday Friday Saturday and Sunday according to the same rhythm …","Albert Camus, The Myth of Sisyphus","camus","This is Camus on how the routine of a working life can suddenly stop making sense."],
    ["The workplace is the single most important site of cooperative interaction and sociability among adult citizens outside the family.","Cynthia Estlund","work-labor",""],
    ["A sense of social recognition or identity can be rooted in domains of human life besides employment, such as volunteer work, family life, religion, or friendship.","Stanford Encyclopedia, Work and Labor","work-labor",""]]
},
{
  id: "lauds",
  name: "Lauds",
  art: ["Hans Holbein, The Merchant, about 1526","https://clevelandart.org/art/1922.251","Death drags a merchant away from his goods just as his ships come in."],
  alt: "Woodcut: Death drags a merchant away from his bales of goods beside the ships",
  q: "You’re going to get cheaper",
  h1: "Your price was never about you",
  h2: "Decide what you’re worth before they tell you",
  story: [
    "In 1802 a handloom weaver in England earned about 21 shillings a week. It was good money and there was plenty of work. By 1809 the average was down to 14 shillings.",
    "The weavers were as good as they’d ever been. But the good pay had drawn in far too many people, and employers could always find somebody who’d do it for less. In 1807 more than 130,000 people signed a petition for a minimum wage, and Parliament turned the idea down. Then the power loom spread, and a boy with no training could weave three and a half pieces in the time a skilled man took to weave one."],
  problem: [
    "If a machine is learning to do what you do, this is coming for you. You’ll do the same work as well as you ever did, and somebody across a table will offer you half. They’ll be sorry about it. And on the way home you’ll start to wonder what’s wrong with you.",
    "Nothing is wrong with you. But Thomas Hobbes wrote in 1651 that a person’s worth is their price, whatever somebody else will pay for the use of them, and most of us have quietly taken his side. We say we don’t believe it. Then a pay rise comes and we walk taller for a week. If you let the money tell you that you were somebody on the way up, you’ll have to listen to it on the way down."],
  turn: [
    "Immanuel Kant’s answer ought to be nailed over the door of every recruitment office. Some things have a price, he said, because something else just as good can be put in their place. An hour of weaving can be replaced. Your sister can’t be, and neither can the man who sweeps the station. Kant called that dignity, and he meant it for every human being alive, including the ones who are no use to anyone.",
    "Make up your mind about that while things are going well. After eleven rejections you won’t have the strength to work it out, and you’ll fall back on whatever you believed before.",
    "Then think what would really be gone on the day nobody wanted to pay you. An hour of your work would sell for less, and your job title would go. Everything you’ve ever learned would still be in your head. Every promise you’ve kept would still have been kept. The person who loves you most would look up when you came through the door, exactly as they did the day before."],
  steps: ["How to stop thinking like Hobbes",["Listen to how you talk about people in badly paid jobs. Whatever you think of them now, you’ll think of yourself if you ever join them.","When a stranger asks what you do, tell them about something you aren’t paid for. It feels strange, and noticing how strange it feels will teach you a lot.","For one week, write down each thing you did that somebody was glad of and nobody paid for. If the list is empty at the end, you’ve found something to fix."]],
  against: "Comfortable people love telling poor people about their dignity, because it’s cheaper than paying them. Dignity doesn’t feed a child. Simone Weil left her teaching job in 1934 to work in factories, and she knew her philosophy as well as anybody living. What she brought home was humiliation. Hold on to your worth, and fight for the wages as well.",
  voices: [
    ["The value or worth of a man is, as of all other things, his price—that is to say, so much as would be given for the use of his power …","Thomas Hobbes, Leviathan","respect",""],
    ["As an end in himself he possesses a dignity by which he exacts respect for himself from all other beings in the world.","Immanuel Kant, The Metaphysics of Morals","respect","This covers everybody, whatever they earn."],
    ["There is as much dignity in tilling a field as in writing a poem.","Booker T. Washington, Up from Slavery","work-labor","Washington ran a college where students learned trades as well as books."]]
},
{
  id: "prime",
  name: "Prime",
  art: ["Hans Holbein, The Rich Man, about 1526","https://clevelandart.org/art/1929.161","Death helps himself to a rich man’s gold, in a vault with bars on the window."],
  alt: "Woodcut: a rich man cries out in a barred vault while Death scoops up his coins",
  q: "How long can you say no?",
  h1: "Your bills decide who can push you around",
  h2: "Work out your own number",
  story: [
    "Epicurus thought pleasure was the point of life, and he has been called a glutton for it ever since. What he mostly ate was bread, with water to drink. In one letter he asks a friend to send him a small pot of cheese, so that he can have a feast when he feels like it.",
    "He’d worked out something that most well-paid people never do. If you need a lot to be happy, then anyone who can take it away from you owns you. If a bit of cheese is a feast, there’s very little left that people can threaten you with."],
  problem: [
    "Hardly anybody decides to need three thousand a month. It grows in the dark. You get a raise, you’re worn out, you’ve earned something nice, and a year later the something nice is a direct debit. Every one of those payments is a promise to go on earning at least this much. Make enough of them and you’ll swallow anything: the insult in the meeting, the work you’re ashamed of, the phone call on Sunday night.",
    "People lie awake asking how much they’ve got. There’s no bottom to that question, because somebody always has more. Ask how many months you could go on saying no. A household with a hundred thousand saved that spends five thousand a month can hold out for less than two years. If it spends two thousand, it can hold out for more than four, on exactly the same savings. That’s two more years of looking a bad offer in the face and turning it down, and it was paid for by driving the old car."],
  turn: [
    "Put your own figures in. The ones there now are for a family of three with a hundred thousand in savings. Pensions and benefits are left out on purpose. Don’t stake your children’s home on a promise that somebody else can break.",
    "Cut a few things and see how little most of them were doing for you. Then move the slider for sharing your home, and watch it beat all the others put together. Nobody wants to hear that. We’ve been taught that a front door of our own is what success looks like, and we give up decades to pay for it. Epicurus bought a house and a garden outside Athens and filled it with his friends. People told filthy stories about them for centuries, and they sat in the shade and ate their bread."],
  steps: ["How to need less without hating your life",["Begin with housing, food, heating and transport. That’s where the money goes. Giving up coffee will annoy you every day and save you almost nothing.","Drop something for a month before deciding. If you’ve forgotten about it by the end, it can go for good. If you’ve missed it every day, put it back and stop feeling guilty about it.","Look hard at anything you buy so that other people will see it.","Keep paying for the dentist, your medicine and having friends round. You’ll pay more later if you cut those.","Agree it with the people you live with. If you impose a budget on your family, they’ll be hiding receipts within a fortnight."]],
  against: "The rich have been preaching simplicity to the poor for as long as there have been rich people, and it has always been a cheap way to treat them. Be suspicious of anybody who recommends frugality from a warm room. Choosing to live on little can set you free. Shivering because you can’t pay for heat is an injury, and nobody should dress it up as wisdom.",
  voices: [
    ["The greatest benefit of self-sufficiency is freedom.","Epicurus, Vatican Sayings","epicurus",""],
    ["Epicurus was famously content with little, since on such a diet a small delicacy is as good as a feast.","Stanford Encyclopedia, Epicurus","epicurus",""],
    ["One should keep the level of one’s resources high enough to secure the leisure necessary for such a life, but not so high that one’s external equipment becomes a burden and a distraction rather than an aid to living well.","Stanford Encyclopedia, Aristotle’s Ethics","aristotle-ethics","The life he had in mind was a philosopher’s."]]
},
{
  id: "labours",
  name: "Labours",
  art: ["Albrecht Dürer, The Repose in Egypt, about 1501","https://clevelandart.org/art/1959.99.15","A family far from home. One cuts timber, one sews, and the children pick up the chips."],
  alt: "Woodcut: a family at work outdoors, one shaping timber, one sewing beside a cradle, children gathering wood chips",
  q: "Being poor takes skill",
  h1: "Cheap living is a lot of work",
  h2: "Learn what your house needs",
  story: [
    "In 1896 Jane Addams went to Russia to meet her hero. She ran Hull House in Chicago, which gave poor immigrants classes, childcare and a place to go. Leo Tolstoy, who was a count, had given up fine living to work in the fields like a peasant, and she admired him enormously.",
    "Tolstoy took hold of her sleeve, pulled it out to its full width, and told her there was enough cloth in it to make a frock for a little girl. Then he asked who fed her. When she admitted that her money came from a farm she didn’t work on, he called her an absentee landlord. She left feeling awful, and decided that when she got home she would spend two hours every morning baking bread.",
    "She got home and found people waiting to see her as soon as she’d finished breakfast, along with piles of letters. They needed help and they couldn’t eat her principles. She gave up on the baking."],
  problem: [
    "Addams could put the bread down, because she had other work to do. If your income falls a long way, you won’t get to choose. People who’ve never been short of money imagine poverty as a kind of peace and quiet. It’s a second job. You cross town for the cheaper shop. You lose a day waiting for a repairman who doesn’t come. You learn how the sink works lying on your back with a torch in your mouth, because the person who knows costs a week’s food.",
    "There’ll be more of it. Companies sell to whatever customers have got, and when millions of people have no money and long days, their days are what will be taken. You’ll assemble it, queue for it, mend it and wait on hold for it. Be furious, and learn how to do it anyway. A family that can keep itself warm, feed itself and patch itself up is very hard to frighten."],
  turn: [
    "What Addams had to ask in the end was who the bread was for. She’d wanted it for her conscience. Plenty of people still do, and they’ll spend four hundred pounds on equipment so that they can be photographed with a jar of jam. Learn what keeps your own people warm, fed and well, and leave the jam to the photographers.",
    "The economist Amartya Sen pointed out that a bicycle is only useful to somebody who can ride it. Give two families a sack of dried beans each. One of them has a month of dinners, and the other has a sack of dried beans. What the first family knows can’t be repossessed. It goes with them through every redundancy, every move and every bad winter, and their children will have it after them.",
    "Take one skill this season and learn it until you could do it half asleep. Somebody within walking distance already knows how. Knock on the door and ask. Most people have gone years without anybody wanting to know what they know."],
  steps: null,
  against: "Doing everything yourself sounds noble until you ask who’s actually doing it. In house after house it’s one woman, who was tired before any of this began. Put the list on the wall with names against it, and change the names. And keep your neighbours close. Nobody in history has been self-sufficient, and a household that tries will break its own back.",
  voices: [
    ["Work is of two kinds: first, altering the position of matter at or near the earth’s surface relatively to other such matter; second, telling other people to do so.","Bertrand Russell, In Praise of Idleness","work-labor","He adds that the first kind is unpleasant and ill paid, and the second is pleasant and highly paid."],
    ["The materials of action are indifferent, but the use we make of them is not indifferent.","Epictetus, Discourses","epictetus",""],
    ["… were these all to be pushed aside and asked to wait while I saved my soul by two hours’ work at baking bread?","Jane Addams, Twenty Years at Hull-House","addams-jane","This is Addams explaining why she dropped Tolstoy’s idea."]]
},
{
  id: "terce",
  name: "Terce",
  art: ["Hans Holbein, Adam Tilling the Ground, about 1526","https://clevelandart.org/art/1929.145","Adam digs with Death beside him while Eve feeds the baby."],
  alt: "Woodcut: Adam digs up roots beside Death while Eve nurses a baby",
  q: "Free time can eat you alive",
  h1: "The fifty-hour day",
  h2: "Put three kinds of work in your week",
  story: [
    "In the fourth century a man called Evagrius went to live as a monk in the Egyptian desert. He had no boss, no bills and nobody bothering him, which is roughly what most of us say we want. He found that it nearly drove people mad.",
    "He wrote a description of it. From about ten in the morning the sun seems to stop moving, and the day feels fifty hours long. The monk keeps looking out of the window. He goes outside to see how long it is until dinner. He starts to hate the place, and his work, and he decides that nobody there really likes him. Then it comes to him that he’d do much better if he lived somewhere else. Evagrius had met plenty of temptations by then, and he called this one the worst of the lot."],
  problem: [
    "If you’ve ever lost a day to your phone, you’ve met his demon. You didn’t rest. You’d have got up feeling better if you had. You stood at a window for nine hours, waiting for something to come down the road and make you want to live your life.",
    "We talk as if the job is what stops us living as we’d like. For a great many people it’s the only thing getting them out of bed, and when it goes they don’t take up painting. They sleep late, pick up the phone, hate themselves for it, and pick up the phone. Don’t call that laziness. Some of the cleverest people alive are paid to keep you at that window, and you’re up against them in your dressing gown with no plan for Thursday."],
  turn: [
    "So build a week, and build it as if somebody were trying to take it from you, because they are. Hannah Arendt sorted what human beings do into three kinds. We keep ourselves alive, by cooking and washing and cleaning, and it’s never finished. We make things that will still be standing when we’ve gone. And we come together with other people to begin something, out loud, with no idea how it will end.",
    "She thought modern life had fed the second and the third to the first. You’ll know what she meant if your days go on clearing things away so that they can fill up again.",
    "The week below belongs to somebody who has lost. Take it back for them, hour by hour. Get all three kinds into most of the days, and defend the rest as hard as the work. Rest is a nap, a river, a long bath. The phone has never once been rest."],
  steps: ["How to keep a week from falling apart",["Get up and eat at the same times every day. If you only keep one rule, keep this one.","Do the hard thing first. By mid-afternoon you’ll have thought of a reason not to.","Make fixed plans with named people. At work you met people without trying. That’s over, and if you wait to feel sociable you’ll see nobody for weeks.","Charge your phone in a room you don’t like sitting in."]],
  against: "Arendt took much of this from ancient Athens, where men were free to argue in the square because women and slaves were at home cooking their dinner. If your new week looks glorious, go and see who’s paying for it in the kitchen.",
  voices: [
    ["“Those mini-fish coming from there and cruising around, relaxed and unhurried, are fish at leisure.” … “You are not a fish; from whence do you know the leisure of fish?”","Zhuangzi and his friend Hui Shi, on a bridge","zhuangzi","Zhuangzi and Hui Shi were friends, and they spent their free time arguing about things like this."],
    ["… in carrying out deliberately and faithfully the hundred little purposes which every man’s genius must have suggested to him.","Henry David Thoreau, Wild Fruits","thoreau","Thoreau says this is how we ought to be spending much of our time."],
    ["Labor is judged by its ability to sustain human life … work is judged by its ability to build and maintain a world fit for human use, and action is judged by its ability to disclose the identity of the agent.","Stanford Encyclopedia, Hannah Arendt","arendt",""]]
},
{
  id: "sext",
  name: "Sext",
  art: ["Albrecht Dürer, Man Drawing a Lute, 1525","https://commons.wikimedia.org/wiki/File:The_Draughtsman_of_the_Lute_MET_DP816495.jpg","Two men use a device to draw a perfect lute. Neither of them is playing it."],
  alt: "Woodcut: two men use a frame, a string and a weight to plot the outline of a lute",
  q: "Be bad at something",
  h1: "Would you do it if nobody paid?",
  h2: "Choose something and stay bad at it for a while",
  story: [
    "On 11 May 1997, in New York, Garry Kasparov resigned after nineteen moves. He was the world chess champion, and he’d just lost a match to a computer. The last game took less than an hour. He said afterwards that he’d lost his fighting spirit.",
    "That should have been the end of chess. No human was ever going to be the best at it again, and today a phone can beat anyone alive. Yet in 2025 a single chess website passed two hundred million members. All of those people know that the machine would beat them, and they play anyway."],
  problem: [
    "Those people understand something that a lot of successful professionals don’t. The philosopher Alasdair MacIntyre explains it with a child who’s learning chess. You bribe the child with sweets to play, and as long as the child is playing for sweets, cheating makes perfect sense. If all goes well, there comes a day when the child wants to play well for its own sake. Cheating is useless then, because it would get you the win and spoil the thing you came for.",
    "A salary is an enormous bag of sweets. After twenty years of it you may honestly have no idea whether you like your work. That’s why it’s so bitter when a machine learns to do it. The sweets stop, and you look down at the board and find that you never cared about the game."],
  turn: [
    "You need one thing in your life that you’d go on doing if a machine did it better, nobody paid you and nobody ever found out. The last of those is the hard one. We’ve been trained to hold up everything we love to be marked by strangers, until a walk in the woods feels wasted without a photograph of it.",
    "Let it be hard enough to last you ten years, and cheap enough that nobody can take it away. You’ll be terrible at it. Be terrible at it. Sing flat, burn the loaf, lose to a nine-year-old. No employer gave you this, and a machine that does it better has no more to do with you than a fast car has to do with somebody out for a run.",
    "Put the things you do through the three questions below, and don’t be kind about it."],
  steps: ["How to begin",["Pick one. If you pick four, you’ll use each of them as an excuse to avoid the others.","Ask somebody who’s good at it what to learn first. They’ll save you months.","Do twenty minutes a day. You can’t make up for a lost week on a Sunday.","Leave the guitar, or the paints, or the running shoes where you’ll trip over them.","After a month or two you’ll notice how bad you are. That means your taste has improved, and your hands will take longer to catch up. Most people quit at this point."]],
  against: "Susan Wolf would say that loving something isn’t enough, and that it also has to deserve it. Somebody could give thirty years to a perfect collection of beer mats and die happy, and she’d still say that something had been missed. You don’t have to agree with her. But ten years of your life are going into this, and you should be able to say why.",
  voices: [
    ["The question is not who will hit the ring, but who will make the best runs at it.","Michel de Montaigne, Essays","montaigne","He’s writing about a sport in which you ride at a hanging ring with a lance."],
    ["Playing a game is the voluntary attempt to overcome unnecessary obstacles.","Bernard Suits, The Grasshopper","sport","In golf, for example, it would be much easier to carry the ball to the hole."],
    ["We cannot hire others to sunbathe for us or enjoy a musical performance for us …","Stanford Encyclopedia, Work and Labor","work-labor",""],
    ["The struggle itself toward the heights is enough to fill a man’s heart. One must imagine Sisyphus happy.","Albert Camus, The Myth of Sisyphus","camus","The gods punished Sisyphus by making him push a boulder uphill for ever."]]
},
{
  id: "none",
  name: "None",
  art: ["Lucas Cranach the Elder, The Tournament with Lances, 1509","https://clevelandart.org/art/1927.204","Knights crash into each other at a tournament, packed so close that few of them can move."],
  alt: "Woodcut: a packed crowd of knights on horseback crash together with lances while onlookers watch",
  q: "Twenty-three million applicants",
  h1: "When everyone tries harder",
  h2: "Know what you came for",
  story: [
    "In 2018 Indian Railways advertised about 90,000 jobs. Many of them were for helpers and track maintainers, which means hard work outdoors in the heat. More than twenty-three million people applied.",
    "That’s about 255 people for every job. Now imagine you’re one of them, and you do what everybody tells you to do. You study harder. You take a course, and you get up at five to practise the test. Perhaps it works and you get in ahead of somebody else. There are still 90,000 jobs, and the person you beat goes home and starts getting up at four."],
  problem: [
    "The economist Fred Hirsch described this in the 1970s with a crowd watching a parade. If you stand on tiptoe, you see better. When everybody stands on tiptoe, nobody sees any better than before and now their legs hurt.",
    "Most career advice is advice about standing on tiptoe, and it comes from people who can see the parade. They believe that effort got them there, and they’re half right. They never hear from the millions who worked as hard and got nothing, because nobody invites those people to give a talk. With 255 people for every place, 254 will go home with nothing whatever they do. To tell them they should have believed in themselves is an obscenity."],
  turn: [
    "Suppose a hundred people want five places, so each of them has a one in twenty chance. Now they all put in a hundred extra hours. The chance is still one in twenty. Ten thousand hours of human life have gone into the ground to keep it there, and not one of those hours was spent with anybody’s children.",
    "You’ll have to stand in some of these lines. You need to eat, and if there’s a decent job going then go and fight for it. But walk in knowing the amount you came for, and when you’ve got it, walk out. The people who are ruined by this came for a living and stayed for the ranking.",
    "Ask of anything you’re chasing whether you’d still want it if everybody on your street had one. You’d want a dry house. You’d want a friend, and a healthy child. If you’d stop wanting the car, then it was never the car. You wanted to be looked at by the neighbours, who are standing at their own windows wanting the same from you."],
  steps: ["Before you apply for anything",["Find out how many others are applying. Most people never check, and they blame themselves when they lose.","Set a date or a number of tries, and tell someone what it is. When you get there you’ll want to try once more, and they can remind you what you said.","Tell people you know that you’re looking. Small jobs often go to a friend of a friend and are never advertised, so helping your neighbour move house may do more for you than another certificate."]],
  against: "This could be twisted into telling people to know their place. If you look at the people who own everything and feel angry, somebody will come along to tell you that it’s envy. Envy wants what they have. You can want none of it, not the house or the boat or the island, and still say that the way they got it was wrong. That’s a judgement, and you’re entitled to make it.",
  voices: [
    ["A perpetual and restless desire of power after power, that ceases only in death.","Thomas Hobbes, on what drives people","montaigne","Hobbes thought that this was true of the whole human race."],
    ["It is a “rat race” in which everyone keeps the same relative position if everyone moves up by the same amount.","Stanford Encyclopedia, Markets","markets","This is the Encyclopedia’s account of the same problem."],
    ["It is a mark precisely of those desires that are neither natural nor necessary that they are hard to satisfy.","Stanford Encyclopedia, Epicurus","epicurus","Epicurus thought hunger was easy to satisfy, and that the wish to be admired never ended."]]
},
{
  id: "vespers",
  name: "Vespers",
  art: ["Hans Holbein, The Councillor, about 1526","https://clevelandart.org/art/1929.156","An official listens to a rich man while a poor man pulls at his sleeve."],
  alt: "Woodcut: a robed official talks to a rich man and turns his back on a poor man tugging his sleeve",
  q: "The trouble with a kind landlord",
  h1: "Kindness can be withdrawn",
  h2: "Give fewer people that power",
  story: [
    "In the 1880s George Pullman, who made railway carriages, built a town for his workers near Chicago. It had a park, a library and well-made houses, and visitors came to admire it. Pullman owned all of it, and he was proud of how well he looked after people.",
    "In 1893 the economy crashed. He cut wages by something like a quarter and left the rents as they were. Some of the workers who complained were dismissed. In May 1894 the rest went on strike, and it ended with the government sending in troops.",
    "Jane Addams was living in Chicago at the time, and she compared him to King Lear, an old man who has been generous and can’t understand why nobody’s grateful. He had been generous. Every good thing in that town was his to give, and when business went bad he took it back."],
  problem: [
    "Nobody was a fool for taking one of those houses. They were better than most. But the same man paid the wages and collected the rent, so when he cut their pay, families ended up in debt to the person who’d cut it. They’d been living inside his good mood, and they didn’t know it until it ended.",
    "Joseph Priestley saw the same problem in 1769 about Britain’s American colonies. London thought the colonists were whining, because the tax they paid was tiny. Priestley said the amount was beside the point. “By the same power, by which the people of England can compel them to pay one penny,” he wrote, “they may compel them to pay the last penny they have.”",
    "Philosophers like Philip Pettit say that you’re unfree whenever somebody could interfere with you as they pleased, even if they never do. You’ve seen it happen in a room when a certain kind of boss walks in. He’s done nothing wrong. Everybody laughs a little too quickly, and nobody mentions the day off they need until they’ve had a look at his face. These are grown men and women, with children who think they’re afraid of nothing."],
  turn: [
    "You’re about to be offered a great deal of kindness by people who own things. There’ll be free services, easy terms, perhaps even free money. Take it if you need it, and feel no shame. But ask what you’d do if it stopped on Friday. If you’ve got no answer, you’re living in Pullman’s town, however nice the park is.",
    "Write down the people and companies you depend on. Mark the ones that could drop you, the ones you couldn’t easily leave and the ones that never ask what you think. Leave out how nice they are. Pullman was nice.",
    "Some of these holds you can break alone, with savings and somewhere else to go. The rest you can’t, and you were never meant to try it by yourself. One tenant who complains is a nuisance. Forty tenants on the same staircase are a power, and the landlord knows it before they do. Arendt thought that all power is made like this, by people acting together, and that it drains out of rulers on the day those people stop."],
  steps: ["How to be harder to push around",["Keep your own copies of your photos, documents and contacts. If a company can lock you out of your own life, it has too much of it.","Read your lease and your work contract this week. Find out how much notice you’d get, while it’s still only a matter of interest.","Set up a second source of income, even a tiny one. The first fifty pounds from somewhere else changes how you talk to your boss.","Join the union, the tenants’ group or the credit union. If there isn’t one, ask two neighbours whether they’d start one with you."]],
  against: "Some people take this too far. They trust nobody, owe nobody anything and grow old alone with a cellar full of tins. You’ll always depend on people, and you should want to. With a friend it runs both ways. Each of you could hurt the other, and every day you both decide against it. No company has ever been in that position with you.",
  voices: [
    ["Look others in the eye without reason for the fear or deference that a power of interference might inspire.","Philip Pettit, On the People’s Terms","domination","This is his test of whether you’re free."],
    ["It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest.","Adam Smith, The Wealth of Nations","markets","He meant it as good news about trade. It’s also a reason not to rely on a company’s kindness."],
    ["Power springs up whenever people get together and act in concert …","Hannah Arendt, Crises of the Republic","arendt",""]]
},
{
  id: "habit",
  name: "Habit",
  art: ["Albrecht Dürer, St Jerome in His Cell, 1511","https://clevelandart.org/art/1934.345","St Jerome bends over his desk, writing by hand, with his lion asleep on the floor."],
  alt: "Woodcut: an old bearded man writes at a desk in a small room while a lion lies in front of him",
  q: "Whose words are you using?",
  h1: "Coming round to whoever is above you",
  h2: "Anger, and what it eats",
  story: [
    "A team of researchers went through more than 700,000 hours of podcasts to see how people talk when they aren’t reading from a script. After ChatGPT came out, some of its favourite words, such as “delve” and “meticulous”, suddenly became more common in ordinary conversation.",
    "Then they ran an experiment on 496 people. A short chat with a chatbot was enough to get people using its words as if they were their own.",
    "They’re only words, but they got in without knocking. If one conversation with a machine can put words in your mouth, think what gets put there by hearing every day, from everyone who’s doing well out of it, that this is progress and you’re standing in its way."],
  problem: [
    "In the 1500s Montaigne’s closest friend, Étienne de La Boétie, asked why millions of people obey one tyrant when they could easily refuse. He was writing about kings, but it’s true wherever a few people hand out the good jobs. He thought it worked like a rope. Five or six favourites do well out of the tyrant. Six hundred do well out of those six, and six thousand out of the six hundred, until half the country is hanging on to the rope, each of them afraid of losing some small thing.",
    "You’ll see it with AI. A man whose own trade is being gutted will tell you how marvellous it is. He isn’t stupid. His boss may be in the room, or the last of his work may hang on it. And it’s so hard to be hurt by something you can’t stop that many people would sooner fall in love with it. The philosopher Jon Elster tells it as the old fable of the fox, who can’t reach the grapes and decides that he never wanted them.",
    "Then his eyes change. If the winners deserved to win, the losers must have had it coming, and so the neighbour who was laid off should have adapted faster. Adam Smith, whom nobody could call an enemy of business, said that people foolishly and unjustly admire the rich and despise the poor. This man does both, and he’s getting poorer every year.",
    "His friends hear it in his voice. They stop telling him when things are bad. He goes on praising people who will never learn his name, in phrases he picked up from their machine, and at his own table nobody quite knows how to talk to him any more."],
  turn: [
    "If you’re angry, good. You’ve noticed something. But watch what the anger lives on. You read about it every day. Soon it’s all you talk about, and then it’s choosing your friends, and one morning you find you’d be lost if somebody put the thing right, because you’ve let the injury become your name.",
    "By then the machine is running you as surely as it runs the man who sells it. You wake up to it and you go to bed with it. Its owners won’t feel a thing, and your children will grow up in a house where it was always on.",
    "Like a motorway somebody built past your house, it will roar all night whether you hate it or not. Other people get where they’re going and you get the noise. Say so. Fight the next one with everything you’ve got. Take the road yourself on the night your child has to get to the hospital, and owe nobody an explanation. Then shut the window and go back to the table, where your own people are talking.",
    "And talk to them in your own voice. A chatbot praises every question and agrees with everyone, and it can afford to, because it has no neighbours. You’ll see yours in the morning. Say what you think, in the words you grew up with. Say “I don’t know” when you don’t. Tell a friend they’re wrong, and stay for dinner."],
  steps: null,
  cases: ["When it comes up",[["A friend tells you how much it’s done for them","Believe them, because it probably has. You can be pleased for them and still say, “It cost me my work, so I see it differently.” Say it once, without a speech, and then ask about their children."],["Somebody who’s losing by it tells you it’s wonderful","Leave the argument alone and ask how work’s going. People change their minds around friends who didn’t make them feel stupid. If their job goes too, they’ll need somebody to ring, and you want them to be able to ring you."],["You’re made to use it, at work or to fill in a form","Use it, finish the task and go home. Doing what you have to do isn’t a betrayal of anybody. Just don’t pretend to love it, because the next thing you’ll be asked to do is say so to somebody who’s about to be let go."],["It would really help you with something","Decide it the way you’d decide about any tool. Who gets the benefit? What are you handing over? Is there a skill you’d lose and want back? If you use it, you don’t have to defend it, and if you don’t, you don’t have to tell everyone."],["You hear yourself defending it","Ask what it would cost you to say the opposite out loud. If the answer is your wages, that’s a good reason to keep quiet at work. It isn’t a reason to believe it."],["You’ve been furious about it for weeks","Pick one thing to do, such as going to a union meeting or writing to somebody who has a vote on it, and give it one evening a week. Stay away from the news about it for the other six. Your anger does nothing to the owners while you’re sitting on the sofa with it."]]],
  against: "There’s a good case for making an identity out of an injury. Unions and tenants’ groups started when people looked at each other and said, “This is being done to us.” And when people are told to be calm and practical, it’s often by somebody who’d like them to go away. So don’t go away. Find the others, say “us”, and mean it. Then go home and dig the garden and teach your daughter to swim, because those are the things you were fighting for.",
  voices: [
    ["He who lets the world, or his own portion of it, choose his plan of life for him has no need of any other faculty than the ape-like one of imitation.","John Stuart Mill, On Liberty","mill-moral-political",""],
    ["… nature may lead people, foolishly and unjustly, to admire the rich and despise the poor.","Stanford Encyclopedia, Adam Smith’s Moral and Political Philosophy","smith-moral-political","This is the Encyclopedia’s summary of what worried him."],
    ["… forced smile which we put on in company where we do not feel at ease in answer to conversation which does not interest us.","Ralph Waldo Emerson, Self-Reliance","emerson","Emerson counted this as a way of giving yourself up. He also disliked what he called “the foolish face of praise”."]]
},
{
  id: "examen",
  name: "Examen",
  art: ["Albrecht Dürer, Christ Taking Leave of His Mother, about 1504","https://clevelandart.org/art/1959.99.17","A son tells his mother that he’s leaving. She has sunk to the ground, and another woman is holding her up."],
  alt: "Woodcut: Christ raises a hand in farewell while his mother kneels, held up by another woman, with a walled town behind",
  q: "Your mother or the war",
  h1: "Everybody values everything",
  h2: "Look at one question through each value in turn",
  story: [
    "During the Second World War a student came to Jean-Paul Sartre for advice. The Germans had killed his older brother in 1940, and he wanted to get to England, join the Free French and fight. But he lived alone with his mother. Her marriage had gone bad and her eldest son was dead, and he was the only thing keeping her going. If he left, and especially if he died, it would destroy her.",
    "He was choosing between two good things and he could only have one. If he stayed, he’d help one person and could be sure it was working. If he went, he might help a whole country, or he might spend the war in an office filling in forms.",
    "Sartre’s advice was “You are free, therefore choose.”"],
  problem: [
    "If somebody hands you a list of values and asks which of them matter to you, you’ll tick family, honesty, freedom and kindness, and so will nearly everybody else. That’s the trouble with most of the tests online. You say yes to everything and get told you’re a caring person who loves adventure.",
    "You find out what you value when two of those things want opposite answers. The psychologist Milton Rokeach built his survey around that. He gave people eighteen values and made them put the whole lot in order, so that something had to come last. It’s uncomfortable to do. Putting safety above freedom, or your work above your friends, feels like owning up to something.",
    "Sartre went further. He said the student couldn’t find out how much he loved his mother by looking into his heart, because the only proof would be to have stayed with her. That’s hard to hear, and it goes for you as well. Say what matters most to you, and then say what it has cost you. If it has never cost you anything, you’ve only been admiring it from across the street."],
  turn: [
    "So choose five values out of twelve, and then give them up, one at a time, until a single one is left. You’ll hate it. You make these choices every week already, when you answer the phone at dinner or take the extra shift. Here you’ll have to watch yourself do it.",
    "Then take a real decision and look at it through each of your five, starting from the top, the way an optician drops one lens after another in front of your eye. The highest one that gives you a clear yes or no decides it. Any below it that disagree are telling you what it will cost. A list of pros and cons can’t do this. It counts everything the same, and ten small conveniences will outvote your children.",
    "If the answer turns your stomach, trust your stomach. Your order is wrong, and you’ve found out before you sold the house."],
  steps: ["What to do with your order",["Ask the person you live with to do it separately, then compare. Many arguments about money turn out to be about this.","Check it against last month. Go through your bank statement and your calendar and work out which value they’d put first.","Do it again after anything big, such as a birth, a death or a lost job. The order can change, and there’s nothing dishonest about that."]],
  against: "Elizabeth Anderson would object to all of this. She thinks it’s a mistake to put the things we care about on one scale, because we owe different things to a mother, a friend and a cause, and the job is to give each of them its due. She has a point. A strict order can go badly wrong, since it lets a tiny gain at the top beat a disaster lower down. Use yours to get your thinking started, and ignore it if it ever tells you to do something cruel.",
  voices: [
    ["There are no excuses behind us nor justifications before us.","Jean-Paul Sartre, Existentialism Is a Humanism","existentialism","This comes from the same lecture as the story about the student."],
    ["… choices concerning those goods or their continued existence do not generally require that we rank their values on a common scale and choose the more valuable good; they require that we give each good its due","Elizabeth Anderson","value-pluralism","This is her case against exercises like the one above."],
    ["The greater part of what my neighbors call good I believe in my soul to be bad.","Henry David Thoreau, Walden","thoreau","It’s worth asking which of your five you chose, and which you were handed."]]
},
{
  id: "compline",
  name: "Compline",
  art: ["Albrecht Dürer, The Last Supper, 1510","https://clevelandart.org/art/1926.112","The Last Supper, with everyone crowded round one table."],
  alt: "Woodcut: a crowded supper table under a vaulted ceiling",
  q: "They tried to poison the abbot",
  h1: "Rules for tired people",
  h2: "Write your own",
  story: [
    "About fifteen hundred years ago some monks in Italy lost their abbot and asked a hermit called Benedict to take over. He warned them that they wouldn’t like how he did things. They insisted. He came, he was strict with them, and they put poison in his wine.",
    "The story, as Pope Gregory told it, is that Benedict blessed the glass and it shattered. He forgave them, told them to find somebody more to their taste, and went back to living alone.",
    "Later he tried again with other monks, and he wrote down a set of rules for living together. Monks still live by them, and they’re surprisingly gentle. He allows them wine, and admits that he’s uneasy about deciding how much another man should drink. He tells them to take off their knives before bed so they don’t cut themselves in their sleep."],
  problem: [
    "You’ve made big promises to yourself before. They get made at midnight by somebody on fire, and they have to be kept on a wet Tuesday by somebody who isn’t. Willpower was supposed to cover the distance, and it never has.",
    "Benedict had no illusions about people. Some of them had tried to kill him. His rules take it for granted that everyone will be tired, late, greedy and sick of the sight of each other, and they say when to get up anyway. Nobody has to feel holy. The bell goes, and a houseful of people who’d rather be asleep get out of bed together, as they’ve been doing for fifteen hundred years."],
  turn: [
    "The page below is the first draft of a rule for your own house, made out of what you’ve said in the other chapters. Go at it. Change every word that doesn’t sound like you, and strike out anything you already know you won’t do. Three rules you keep are worth more than a page of them that you feel guilty about.",
    "Start with the three names. Everything here is easier with other people and close to impossible alone. Epicurus thought about happiness all his life, and he put friendship above everything else on the list. Ask them to dinner. Don’t wait until the house is tidy or the news is better.",
    "Nobody knows how the next twenty years will go, and the people who sound surest are usually selling something. But who eats at your table is up to you. So is what your hands know how to do, and how little you can be threatened with, and whose voice comes out when you open your mouth. The people who own the machines have no say in any of it."],
  steps: ["How to make it stick",["Print it and put it somewhere you’ll see it every day, such as next to the kettle.","Read it on Sundays with the people you live with. If you’ve broken the same rule three weeks in a row, change the rule.","Start with the easiest one, tomorrow.","If you’ve been sleeping badly or feeling hopeless for weeks, see a doctor and tell a friend. This is common, it can be treated, and a list of rules won’t fix it."]],
  against: "Dinner with your friends won’t change who owns the machines, and anybody who tells you it will is lying to you. But the people who’ve sat in each other’s kitchens are the ones who lend each other money, start unions and stand on the stairs when somebody’s being evicted. That’s where it has always begun, with somebody putting on a bigger pan.",
  voices: [
    ["Friendship goes dancing round the world, announcing to all of us to wake up to happiness.","Epicurus, Vatican Sayings","epicurus",""],
    ["It is better that two should be together than one; for they have the advantage of their society. If one fall he shall be supported by the other.","Ecclesiastes","solidarity",""],
    ["To feel one’s ties to a land, one’s love for certain men, to know there is always a place where the heart can find rest—these are already many certainties for one man’s life.","Albert Camus, Nuptials","camus",""],
    ["Many philosophers hold that hope, properly understood, is independent of probability assessments.","Stanford Encyclopedia, Hope","hope","You can hope for something without thinking it’s likely."]]
}];
// Values: key, name, what it means, the question it asks of a decision (yes always means "do it")
const LENS=[
["family","Family","The people who depend on you","Would it be good for the people who depend on me?"],
["friends","Friendship","The people you chose","Would I see more of my friends?"],
["freedom","Freedom","Nobody being able to push you around","Would it be harder for anyone to push me around?"],
["safety","Safety","Being able to cope when things go wrong","If it went badly, would we still be all right?"],
["honesty","Honesty","Having nothing to hide","Could I tell everybody the truth about it?"],
["skill","Skill","Getting good at something hard","Would I get better at something worth doing?"],
["use","Usefulness","Somebody being better off because of you","Would anybody be better off because of it?"],
["pleasure","Pleasure","Enjoying your ordinary days","Would I enjoy my ordinary days more?"],
["fair","Fairness","Nobody else paying for what you get","Would I still agree to it if I were the other person?"],
["respect","Respect","The good opinion of people you admire","Would the people I admire think well of it?"],
["faith","Faith","Something larger than your own life","Does it fit with what I believe is bigger than me?"],
["new","Adventure","Trying things while you still can","Would I be sorry if I never tried it?"]];
const ASK=["Should we move somewhere cheaper?","Should I take work I don’t respect because the money’s good?","Should I work less and live on less?","Should we share a home with other people?","Should I stay close to my parents?"];
// Labours: need, what matters most, start here, leave alone, good enough when
const BREAK=[
["Heat","Stopping the warm air getting out. After that, keeping people warm, which is far cheaper than warming rooms.","On a windy day, wet the back of your hand and go round the doors and windows. Stuff or seal wherever you feel cold. Then choose one room to be the warm one this winter, and bring the lamps in.","New heating systems, until the gaps are done. Never cover a vent or a flue, and leave mains wiring to an electrician.","You can sit and read for an hour in January without getting cold."],
["Space","Getting two uses out of a room. Most rooms are empty for most of the day.","Walk round and write down when each room is used. The spare room and the dining table are usually the least used.","Buying storage. If you haven’t touched something for a year, sell it or give it away.","You could give a friend a bed tonight at an hour’s notice."],
["Food","Having about ten cheap meals you can make without a recipe.","Make one big pot of beans or lentils and see how many different suppers you get out of it. Dried kidney beans need soaking and then ten minutes of hard boiling, or they’ll make you properly ill.","Growing your own potatoes to save money. They’re cheap already. Herbs, salad and soft fruit are the ones that pay.","There’s nothing in the fridge and you can still feed four people."],
["Medicine","The dull things that work: sleep, walking, clean teeth, vaccinations and not smoking.","Make a page for each person in the house, with what they take, what they’re allergic to and what’s normal for them. Stick it inside a cupboard door.","Diagnosing people. For chest pain, a face that droops on one side, trouble breathing, a stiff neck with a fever, or a hot, floppy baby, get help straight away.","You’d notice quickly if someone wasn’t right, because you know what they’re usually like."],
["Repair","Taking photographs as you take the thing to bits, so that you can get it back together.","Start with something that’s already broken and doesn’t matter. Look for a repair café, or a neighbour who fixes things.","Microwaves, gas, and anything on mains electricity, until someone who knows what they’re doing has stood next to you and shown you.","When something breaks, your first thought is to open it up."],
["Purpose","Being needed by somebody.","Invite one person to dinner on a particular day. Offer to teach somebody a thing you know, even if it’s only how to do fractions.","Searching for your purpose by thinking about it. Go and help someone, and pay attention to which kinds of help you’d do again.","If you didn’t turn up, someone would ring to ask why."]];
const GOODS=[
["wage","A wage","Money to live on"],
["mastery","Mastery","Getting good at something"],
["use","Usefulness","Someone’s glad you did it"],
["company","Company","People you didn’t have to arrange to see"],
["standing","Standing","Being known for something"],
["shape","A shape to the day","A reason to get up"]];
// Revision: [question, answer]. An answer can be the name of a sum in app.js, written "=name".
const REVISE={
lauds:[
["What did the researchers in Marienthal notice about a hundred men?","Eighty-eight of them weren’t wearing a watch, because nobody was expecting them anywhere."],
["Apart from the wage, what can a job give you?","You get good at something, you’re useful, you have company, people recognise what you do, and you have a reason to know what time it is."],
["The weavers were as good as ever. Why did their pay fall?","Too many people had joined the trade, so employers could always find somebody cheaper. Later the power loom did the same work faster."],
["What did Kant think was the difference between a price and dignity?","A thing has a price if you can swap it for something just as good. Nobody can be swapped like that, so everybody has dignity, whatever they earn."]],
none:[
["How much do you need to find each month?","=gap"],
["Epicurus could make a feast out of a pot of cheese. What did that protect him from?","Anyone who might have threatened to take his comforts away. He needed so little that there wasn’t much to threaten."],
["Which household skill did you say you’d learn first?","=skill"],
["What are Hannah Arendt’s three kinds of activity?","Keeping everyone alive, making things that last, and starting something in public with other people."],
["What would you keep doing if nobody paid you, a machine did it better and nobody ever saw?","=practice"]]};
const COSTS=[
["Roof",1100,1,1],
["Food you cook",520,1],
["Heat, light and water",200,1,1],
["Getting about",160,1],
["Teeth, eyes, medicine",90,1],
["Phone and internet",60,1],
["Friends at your table",80,1],
["Tools for your practice",40,1],
["Travel",200,1],
["Takeaways and convenience",180,1],
["Upgrades and looking the part",180,1],
["Subscriptions",60,1]];
// need, name, note, £ saved a month, hours a week, £ to start, index of the cost it can reduce, on at first
const LABOURS=[
["Heat","Seal the draughts","Doors, floorboards, the letterbox. Leave vents alone and fit a carbon monoxide alarm.",20,0.5,120,2,1],
["Heat","Warm the person, not the house","One warm room, wool, and a heated throw, which costs about as much to run as an old light bulb.",35,1,120,2,1],
["Heat","Make some of your own power","Used solar panels and a battery. Read up on it, then pay an electrician to connect it.",40,0.5,1800,2,0],
["Space","Give every room two jobs","Beds that fold away, benches with lids. The saving comes when you find you can manage in a smaller place.",150,3,500,0,0],
["Space","Own the big things in common","Nobody needs their own drill. Share one, and a sewing machine and a big freezer, between a few houses.",20,2,100,7,0],
["Food","Cook from dry stores","Beans, lentils, oats, rice, and a pressure cooker if you can find one second-hand.",160,6,100,1,1],
["Food","Grow what costs a lot","Herbs, salad, raspberries. Hens, if you have the space.",45,6,300,1,0],
["Food","Bake, pickle and store","Bread to begin with. For anything sealed in a jar, follow a tested recipe and don’t improvise.",35,3,80,1,0],
["Medicine","Know your numbers","A blood pressure cuff, a thermometer, and a page for each person. Saves nothing, and could matter more than the rest.",0,0.5,80,4,1],
["Medicine","Learn first aid and home nursing","Take a class in person, where you can practise on a dummy.",0,0.5,120,4,0],
["Medicine","Walk, lift, sleep, clean your teeth","Free, and better for you than nearly anything you can buy.",15,5,40,4,0],
["Repair","Mend bikes, clothes and machines","Old tools are often better than new ones, and people give them away.",60,3,200,3,0],
["Repair","Keep a shelf of useful books","A home repair manual, a big plain cookbook, a first aid book. They still work when the power’s off.",5,1,40,11,0],
["Purpose","Teach one thing every week","To your own children, or to anybody who wants to learn.",0,2,0,-1,0],
["Purpose","Keep an open table","One night a week, for whoever turns up. This one costs money.",-40,4,0,-1,0]];
const BRUSH=[
["care","Keeping us alive"],
["make","Making and learning"],
["act","With other people"],
["rest","Real rest"],
["paid","Paid hours"],
["feed","The phone"]];

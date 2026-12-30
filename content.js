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
    "When you lie awake worrying about your job, you probably think you’re worrying about money. Some of it is money. The rest is harder to name, so it all gets blamed on the bills, and then no amount of saving makes the fear go away.",
    "Two philosophers, Anca Gheaus and Lisa Herzog, made a list of what people get from work apart from wages. You get good at something. You’re useful to somebody. You have company, and other people recognise what you do. Marienthal adds a fifth, which is a reason to know what time it is.",
    "Most of us never chose to get those things from an employer. We were at work all day, so that’s where we found them. That’s a dangerous way to arrange a life, because it means one phone call from a manager can take away your friends, your pride and your mornings along with your salary."],
  turn: [
    "So work out what you’d lose before somebody else decides it for you. Each candle below is one thing a job can give you. Set it by how much you get from your job now, and be honest, because plenty of people discover that the pride and the company went years ago and they’ve been turning up for the wage alone.",
    "Then take the job away and look at what’s left. Anything that goes out is something you need to start getting from somewhere else, and it’s far easier to join a choir or make a friend while you still have a salary than it is six months after losing one."],
  steps: ["When you can’t sleep",["Write the fear down as a full sentence. “I’m scared about the future” is too vague to do anything with. “We can’t pay the rent after June” is a problem you can work on.","Mark whether it’s about money or about one of the other five. They need different answers.","Write down one thing you can do about it tomorrow, such as making a call or filling in a form.","Then get out of bed for a while. Lying there going over it again won’t produce a better plan."]],
  against: "Gheaus and Herzog would say this lets society off too lightly. They think a job is still the best place to find these things, since work takes up most of our waking hours, and that a country which lets good jobs disappear has wronged the people who had them. They have a point. You can agree with it and still need something to do on Monday.",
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
    "If you’re good at something a machine is learning to do, this is likely to happen to you. You’ll do the same work to the same standard and be offered less for it. And unless you’re careful, you’ll take it personally.",
    "Thomas Hobbes would have told you to. He wrote in 1651 that a person’s worth is their price, meaning whatever somebody else would pay for the use of them. Most people say they disagree with that. Then they get a pay rise and walk around for a week feeling like a better person, which shows that they believed Hobbes all along. If you let a high salary prove you’re valuable, you’ve already agreed that a low one will prove you’re not."],
  turn: [
    "Immanuel Kant gave the best reply to Hobbes. Some things have a price, he said, because you can swap them for something else just as good. An hour of weaving is like that. A person isn’t, because nobody can be swapped for your sister or your oldest friend, however good the replacement is at the job. Kant’s word for what people have was dignity, and he thought every human being has it in full, including the ones who are no use to anyone.",
    "You have to make up your mind about this while things are going well. Once you’ve been turned down for eleven jobs in a row, you’ll be in no state to work out a theory of human worth, and you’ll fall back on whatever you already believed.",
    "Think about what would really change on the day nobody wanted to pay you. An hour of your work would sell for less, and your job title would go. You’d still understand everything you’d ever learned. The promises you’d kept would still be kept, and your closest friend would still want to hear from you."],
  steps: ["How to stop thinking like Hobbes",["Listen to how you talk about people in badly paid jobs. Whatever you think of them now, you’ll think of yourself if you ever join them.","When a stranger asks what you do, tell them about something you aren’t paid for. It feels strange, and noticing how strange it feels will teach you a lot.","For one week, write down each thing you did that somebody was glad of and nobody paid for. If the list is empty at the end, you’ve found something to fix."]],
  against: "Comfortable people love telling poor people about their dignity, mostly because it’s cheaper than paying them. Dignity doesn’t feed anyone. Simone Weil left her teaching job in 1934 to work in factories, and what she wrote about afterwards was humiliation. She understood the philosophy perfectly well and the place still ground her down.",
  voices: [
    ["The value or worth of a man is, as of all other things, his price—that is to say, so much as would be given for the use of his power …","Thomas Hobbes, Leviathan","respect",""],
    ["As an end in himself he possesses a dignity by which he exacts respect for himself from all other beings in the world.","Immanuel Kant, The Metaphysics of Morals","respect","This covers everybody, whatever they earn."],
    ["There is as much dignity in tilling a field as in writing a poem.","Booker T. Washington, Up from Slavery","work-labor","Washington was born into slavery and went on to run a college."]]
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
    "Almost nobody decides to need three thousand a month. It creeps up. You get a raise, you’re tired, you’ve earned a treat, and a year later the treat is a direct debit. None of it was stupid at the time. But every regular payment is a promise that you’ll go on earning at least this much, and once you’ve made enough of those promises you’ll put up with nearly anything from the person who pays you.",
    "This is why the usual question about money is the wrong one. People ask how much they’ve got, and the answer always seems too small because somebody else has more. A better question is how many months you could go on turning down a bad offer. A household with a hundred thousand saved that spends five thousand a month can hold out for less than two years. Another with the same savings that spends two thousand can hold out for more than four, and it’s a lot harder to bully."],
  turn: [
    "Put your own figures in below. The ones already there are an example for a family of three with a hundred thousand in savings. Pensions, benefits and other help are left out on purpose. You may get some, but it would be foolish to bet the house on it.",
    "Try cutting a few things and see how little most of them matter. Then try the slider for sharing your home, which matters more than all the others put together. Hardly anyone wants to hear that. Epicurus did it anyway: he bought a house and garden outside Athens and lived there with his friends, and people told filthy stories about them for centuries."],
  steps: ["How to need less without hating your life",["Begin with housing, food, heating and transport. That’s where the money goes. Giving up coffee will annoy you every day and save you almost nothing.","Drop something for a month before deciding. If you’ve forgotten about it by the end, it can go for good. If you’ve missed it every day, put it back and stop feeling guilty about it.","Look hard at anything you buy so that other people will see it.","Keep paying for the dentist, your medicine and having friends round. You’ll pay more later if you cut those.","Agree it with the people you live with. If you impose a budget on your family, they’ll be hiding receipts within a fortnight."]],
  against: "If you wanted to pay people less, you’d tell them to want less, and the rich have been preaching that sermon to the poor for a very long time. Choosing to live simply can make you free. Sitting in a cold house because you can’t afford to heat it just makes you cold, and anyone who calls that wisdom should try it.",
  voices: [
    ["The greatest benefit of self-sufficiency is freedom.","Epicurus, Vatican Sayings","epicurus",""],
    ["Epicurus was famously content with little, since on such a diet a small delicacy is as good as a feast.","Stanford Encyclopedia, Epicurus","epicurus",""],
    ["One should keep the level of one’s resources high enough to secure the leisure necessary for such a life, but not so high that one’s external equipment becomes a burden and a distraction rather than an aid to living well.","Stanford Encyclopedia, Aristotle’s Ethics","aristotle-ethics","Aristotle was writing about the life of a philosopher, but the advice works for the rest of us."]]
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
    "Addams already had useful work to do. If your income falls a long way, you may not have a choice about the bread. People who’ve never been short of money imagine that being poor is simple. In fact it’s a second job. You travel further to the cheaper shop, you wait in all day for a repairman who doesn’t come, and you have to learn how the boiler works because you can’t afford the person who knows.",
    "Expect more of this. Companies sell to whatever customers have got, and if millions of people end up with little money and plenty of time, then their time is what they’ll be charged. You’ll assemble it, queue for it and fix it yourself. You can resent that or you can get good at it, and the second one is warmer."],
  turn: [
    "What Addams got right was asking what the bread was for. She’d wanted to bake so that she could feel better about herself. There’s a lot of that around, and you’ll know it when you see somebody spend four hundred on equipment to make their own jam. Learn the things that will keep your own house warm, fed and healthy, and ignore the ones that only look good.",
    "The economist Amartya Sen pointed out that a bicycle is only useful to somebody who can ride it. A sack of dried beans works the same way. To one family it’s a month of dinners and to another it’s a sack of dried beans, and the difference is whether anyone knows how to cook them.",
    "So pick one skill and learn it properly this season. Find somebody nearby who already does it and ask them to show you. Most people are never asked about the things they’re good at, and they’ll be happy that you did."],
  steps: null,
  against: "Doing everything yourself sounds noble until you ask who is actually doing it. In a lot of homes the extra work lands on one woman who was already tired. Write down who does what, and swap when it’s unfair. And stay on good terms with the neighbours, because nobody has ever really been self-sufficient, and a household that tries will wear itself out.",
  voices: [
    ["Work is of two kinds: first, altering the position of matter at or near the earth’s surface relatively to other such matter; second, telling other people to do so.","Bertrand Russell, In Praise of Idleness","work-labor","He adds that the first kind is unpleasant and ill paid, and the second is pleasant and highly paid."],
    ["The materials of action are indifferent, but the use we make of them is not indifferent.","Epictetus, Discourses","epictetus","Epictetus had been a slave in Rome before he became a teacher."],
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
    "If you’ve ever lost a whole day to your phone, you know what he was talking about. You weren’t resting, because you’d have felt better afterwards if you were. You were looking out of the window for hours, waiting for something to turn up and make you want to do something.",
    "We tend to think of a job as the thing that stops us living the way we’d like. For many people it’s also the only thing getting them out of bed. Take it away and they don’t start painting. They sleep late, pick up the phone, feel bad about it and pick up the phone again. This has nothing to do with being lazy. Deciding what to do with every single hour is hard work, and a job used to do it for you."],
  turn: [
    "So you need to build a week, and it helps to know what goes in one. Hannah Arendt sorted human activity into three kinds. The first keeps you alive, like cooking and washing up, and it’s never finished. The second makes something that lasts, like a table or a book. The third happens when people get together to start something in public, where they might disagree and nobody can be sure how it will end.",
    "She thought modern life had swollen the first kind until it swallowed the others. That will sound familiar if your day is spent clearing things so that they can fill up again.",
    "Below is a week that has gone badly wrong. Colour it in until it looks like one you’d want. Try to get some of all three kinds into most days, and leave room for proper rest, which means a nap or a walk and doesn’t mean the phone."],
  steps: ["How to keep a week from falling apart",["Get up and eat at the same times every day. If you only keep one rule, keep this one.","Do the hard thing first. By mid-afternoon you’ll have thought of a reason not to.","Make fixed plans with named people. At work you met people without trying. That’s over, and if you wait to feel sociable you’ll see nobody for weeks.","Charge your phone in a room you don’t like sitting in."]],
  against: "Arendt got a lot of this from ancient Athens, where men had time to argue in the square because women and slaves were at home doing the cooking. If your new week looks wonderful, check who’s doing the first kind of work so that you can enjoy the other two.",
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
    "A salary is a very big bag of sweets. After twenty years on it, you may honestly not know whether you like your work. That’s why it hurts so much when a machine learns to do it. If the only reason to do something was that people paid you or admired you, and they stop, you’ve got nothing left to do it for."],
  turn: [
    "You need at least one thing in your life that you’d keep doing if a machine did it better, nobody paid you and nobody ever found out. That last part matters. We’ve got so used to showing our hobbies to strangers that a lot of what we call hobbies are really unpaid advertising.",
    "It should be hard enough to keep you busy for ten years, and preferably cheap. You’ll be terrible at it to begin with. Good. Being terrible at something and carrying on is a skill as well, and most adults have forgotten how because they arranged their lives so that they’d never have to.",
    "Put the things you do through the three questions below. Expect to lose a few."],
  steps: ["How to begin",["Pick one. If you pick four, you’ll use each of them as an excuse to avoid the others.","Ask somebody who’s good at it what to learn first. They’ll save you months.","Do twenty minutes a day. You can’t make up for a lost week on a Sunday.","Leave the guitar, or the paints, or the running shoes where you’ll trip over them.","After a month or two you’ll notice how bad you are. That means your taste has improved, and your hands will take longer to catch up. Most people quit at this point."]],
  against: "Susan Wolf would say that loving something isn’t enough and that it also has to be worth loving. A man could spend thirty years perfecting his collection of beer mats and be perfectly happy, and she’d still say something was missing. You don’t have to agree with her, but it’s worth asking what your ten years would add up to.",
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
    "A lot of career advice is advice about standing on tiptoe. It works, as long as other people don’t take it. The people giving it usually did well themselves, so they believe that effort is what did it, and they’re half right. They never hear from the millions who tried as hard as they did and got nothing. When there are 255 people for each place, 254 will be disappointed whatever they do, and telling them to believe in themselves is cruel."],
  turn: [
    "Suppose a hundred people want five places, so each of them has a one in twenty chance. Now they all put in a hundred extra hours. The chance is still one in twenty, and between them they’ve spent ten thousand hours to keep it there.",
    "You’ll still have to compete for some things. You need to eat, and if there’s a decent job going then of course you should apply. But go in knowing the amount you need, and once you’ve got it, stop. The people who get hurt worst are the ones who came for a living and stayed for the ranking.",
    "Here’s a way to tell the two apart. Ask whether you’d still want the thing if everybody on your street had one. You’d still want a dry house, a good friend or a healthy child. If you’d stop wanting the car, you never wanted a car. You wanted to be ahead of the neighbours, and they want to be ahead of you, so that’s never going to be settled."],
  steps: ["Before you apply for anything",["Find out how many others are applying. Most people never check, and they blame themselves when they lose.","Set a date or a number of tries, and tell someone what it is. When you get there you’ll want to try once more, and they can remind you what you said.","Tell people you know that you’re looking. Small jobs often go to a friend of a friend and are never advertised, so helping your neighbour move house may do more for you than another certificate."]],
  against: "This could sound like telling people to know their place. It isn’t meant to. If you look at the people who own everything and feel angry, somebody will tell you that you’re just envious. Perhaps you are. But you can also be angry because the way they got it was unfair, and that’s a judgement about them which might well be correct.",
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
  q: "The trouble with a kind master",
  h1: "Kindness can be withdrawn",
  h2: "Give fewer people that power",
  story: [
    "Frederick Douglass was a boy when he was sent to Baltimore to live with Hugh and Sophia Auld. He was a slave, and Sophia had never had one before. He wrote later that she was “a woman of the kindest heart and finest feelings,” and that he was astonished by how good she was to him. She started teaching him to read.",
    "Then her husband found out and told her to stop. A slave who could read, he said, would be no use to his master. She did stop. Over time she became harsher than he was, and in Douglass’s words “the tender heart became stone.”",
    "Her kindness had been real. It had also been entirely up to her, and there was nothing the boy could do on the day it ended."],
  problem: [
    "Nothing in your life or mine compares to slavery, and Douglass shouldn’t be used to pretend that it does. But he saw something about power that applies in much milder cases. You can be treated very well by someone and still be at their mercy.",
    "Joseph Priestley made the same point in 1769 about Britain’s American colonies. London thought the colonists were whining, because the tax they paid was tiny. Priestley said the amount was beside the point. “By the same power, by which the people of England can compel them to pay one penny,” he wrote, “they may compel them to pay the last penny they have.”",
    "Philosophers like Philip Pettit still argue this way. On their view you’re unfree whenever somebody could interfere with you as they pleased, even if they never do. You can see it in how people behave around a boss who has done nothing wrong. They laugh too quickly at the jokes, and they check what mood he’s in before asking for a day off."],
  turn: [
    "You’re going to be offered a lot of kindness by people who own things. There’ll be free services, generous terms, perhaps even free money. Take it if it helps. Just keep asking what you would do if it stopped on Friday, because if the answer is “nothing”, then being nice to you is a choice they can go back on.",
    "List the people and companies you depend on below, and mark the ones that could drop you, the ones you couldn’t easily leave and the ones that never ask your opinion. Leave out how nice they are to you, since that can change without your having any say in it.",
    "Some of this you can fix alone, with savings and a second option. The rest takes other people. One tenant who complains is a nuisance, and forty tenants who complain are a negotiation. Arendt thought all power begins like that, with people acting together, and that rulers lose it when the people stop."],
  steps: ["How to be harder to push around",["Keep your own copies of your photos, documents and contacts. If a company can lock you out of your own life, it has too much of it.","Read your lease and your work contract this week. Find out how much notice you’d get, while it’s still only a matter of interest.","Set up a second source of income, even a tiny one. The first fifty pounds from somewhere else changes how you talk to your boss.","Join the union, the tenants’ group or the credit union. If there isn’t one, ask two neighbours whether they’d start one with you."]],
  against: "Some people take this too far. They trust nobody, owe nobody anything and end up alone with a cellar full of tins. You’ll always depend on people, and you should want to. With a friend, though, it runs in both directions, and each of you would be sorry to lose the other. That’s what is missing when one side holds all the cards.",
  voices: [
    ["It was slavery—not its mere incidents—that I hated.","Frederick Douglass, My Bondage and My Freedom","republicanism","He was writing after his escape, in 1855."],
    ["“I’ll give you three [rations] in the morning and four in the evening.” The monkeys seemed angry. “Ok, I’ll give you four in the morning and three in the evening.” The monkeys were happy.","Zhuangzi","zhuangzi","He gets the same amount of food to the monkeys and they feel they’ve won. Watch for this in pay talks."],
    ["Not to make our master a better person … but to render him less of a master.","Stanford Encyclopedia, Republicanism","republicanism",""],
    ["Power springs up whenever people get together and act in concert …","Hannah Arendt, Crises of the Republic","arendt",""]]
},
{
  id: "habit",
  name: "Habit",
  art: ["Albrecht Dürer, St Jerome in His Cell, 1511","https://clevelandart.org/art/1934.345","St Jerome bends over his desk, writing by hand, with his lion asleep on the floor."],
  alt: "Woodcut: an old bearded man writes at a desk in a small room while a lion lies in front of him",
  q: "Whose words are you using?",
  h1: "Coming round to whoever is above you",
  h2: "Hating it is no way to live either",
  story: [
    "A team of researchers went through more than 700,000 hours of podcasts to see how people talk when they aren’t reading from a script. After ChatGPT came out, some of its favourite words, such as “delve” and “meticulous”, suddenly became more common in ordinary conversation.",
    "Then they ran an experiment on 496 people. A short chat with a chatbot was enough to get people using its words as if they were their own.",
    "They’re only words, and nobody was harmed. But if you can pick up somebody’s vocabulary without deciding to, you can pick up their opinions the same way, along with their opinion of you."],
  problem: [
    "In the 1500s Montaigne’s closest friend, Étienne de La Boétie, asked why millions of people obey one tyrant when they could easily refuse. He thought it worked like a rope. Five or six favourites do well out of the tyrant. Six hundred people do well out of those six, and six thousand out of the six hundred, until an enormous number of people are each holding on to some small advantage that they’re afraid to lose.",
    "You’ll see this with AI. Somebody whose own trade is being wiped out will tell you how marvellous it is. They aren’t necessarily stupid or dishonest. Their boss may be listening, or the little work they’ve got left may depend on it. It also hurts to be damaged by something you can’t stop, and it hurts less if you decide that it’s good. The philosopher Jon Elster compares this to the fox in the fable, who can’t reach the grapes and so decides that he never wanted them.",
    "After that they start to see people differently. If the winners deserve to win, then the losers must have done something wrong, so the neighbour who was laid off should have adapted faster. Sooner or later they have to judge themselves that way too. W. E. B. Du Bois, writing about being black in America, called it “measuring one’s soul by the tape of a world that looks on in amused contempt and pity.” What he described was far worse than losing a trade, but anyone who’s looked down on for long enough can catch the habit.",
    "Their old friends see them differently as well, and stop telling them things. Meanwhile the owners they’ve been praising don’t know they exist. They’ve walked out on one group without being let into the other."],
  turn: [
    "If you’re angry, you’re more likely to make the opposite mistake. You may have every right to the anger. But you read about it every day, then it’s all you talk about, then it decides who your friends are, and eventually you’d be a bit lost if somebody fixed the problem. The political theorist Wendy Brown calls these “wounded attachments”. The injury has become your answer to the question of who you are, so you can’t afford to let it heal.",
    "It’s also a bad deal. If your whole personality is being against AI, then AI is still choosing what you think about all day. The people who own it won’t notice, and your family will.",
    "Try treating it like a motorway that somebody built past your house. They make money from it and you get the noise. You can say so, and campaign against the next one, and still drive on it when you need to get to the hospital. It’s a fact about where you live now, and most days you’ll have other things to think about.",
    "As for not turning into the thing yourself, remember that you have something to lose and it doesn’t. A chatbot will praise your question, agree with you and see both sides of everything, and if it’s wrong, nothing happens to it. You have to go on living near the people you talk to. So say what you think, in the words you’d use at home. Tell people when you don’t know. Disagree with somebody you like, and stay for dinner."],
  steps: null,
  cases: ["When it comes up",[
    ["A friend tells you how much it’s done for them","Believe them, because it probably has. You can be pleased for them and still say, “It cost me my work, so I see it differently.” Say it once, without a speech, and then ask about their children."],
    ["Somebody who’s losing by it tells you it’s wonderful","Leave the argument alone and ask how work’s going. People change their minds around friends who didn’t make them feel stupid. If their job goes too, they’ll need somebody to ring, and you want them to be able to ring you."],
    ["You’re made to use it, at work or to fill in a form","Use it, finish the task and go home. Doing what you have to do isn’t a betrayal of anybody. Just don’t pretend to love it, because the next thing you’ll be asked to do is say so to somebody who’s about to be let go."],
    ["It would really help you with something","Decide it the way you’d decide about any tool. Who gets the benefit? What are you handing over? Is there a skill you’d lose and want back? If you use it, you don’t have to defend it, and if you don’t, you don’t have to tell everyone."],
    ["You hear yourself defending it","Ask what it would cost you to say the opposite out loud. If the answer is your wages, that’s a good reason to keep quiet at work. It isn’t a reason to believe it."],
    ["You’ve been furious about it for weeks","Pick one thing to do, such as going to a union meeting or writing to somebody who has a vote on it, and give it one evening a week. Stay away from the news about it for the other six. Your anger does nothing to the owners while you’re sitting on the sofa with it."]]],
  against: "There’s a good case for making an identity out of an injury. Unions, civil rights movements and patients’ groups all started when people looked at each other and said, “This is being done to us.” And when a group of people are told to be calm and practical, it’s often by somebody who’d like them to go away. So find the others, and say “us” when it helps. What you want to avoid is having nothing else to talk about when the meeting’s over.",
  voices: [
    ["At first he is nothing. Only afterward will he be something, and he himself will have made what he will be.","Jean-Paul Sartre, Existentialism Is a Humanism","existentialism","He means all of us. What happens to you comes into it, but it doesn’t finish the job."],
    ["It is a peculiar sensation, this double-consciousness, this sense of always looking at one’s self through the eyes of others.","W. E. B. Du Bois, The Souls of Black Folk","double-consciousness","Du Bois wrote this in 1903 about racism, and the words belong to that first."],
    ["Politicized identity thus enunciates itself, makes claims for itself, only by entrenching, restating, dramatizing, and inscribing its pain in politics …","Wendy Brown","identity-politics","Put simply, if your pain is what gets you heard, you’ll have to keep hold of the pain."]]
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
    "Sartre went further. He said the student couldn’t find out how much he loved his mother by looking into his heart, because the only proof would be to have stayed with her. So when you say that something matters most to you, ask what you’ve already given up for it. If nothing comes to mind, it may only be something you’d like to value."],
  turn: [
    "The exercise below asks you to choose five values out of twelve and then give them up one at a time. The last one left is your first. You should expect to dislike doing it.",
    "After that, take a real decision and look at it through each of your five in turn, starting from the top, as if you were changing the lens in a pair of glasses. The highest one that gives you a clear yes or no decides it. Any below it that disagree are telling you what the decision will cost. A list of pros and cons can’t do this, because it counts everything the same, and ten small conveniences can outvote your children.",
    "Sometimes the answer will make your stomach turn. Take that seriously. It probably means that your order is wrong, which is a useful thing to find out before you sell the house."],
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
    "Later he tried again with other monks, and he wrote down a set of rules for living together. Monks still use it. It’s a surprisingly gentle document. He allows them wine, and admits that he’s uneasy about deciding how much another man should drink. He tells them to take off their knives before bed so they don’t cut themselves in their sleep."],
  problem: [
    "You’ve probably made big promises to yourself before. They tend to get made late at night, by somebody who feels inspired, and they have to be kept on a wet Tuesday by somebody who doesn’t. The person making the promise always thinks willpower will cover the gap, and it never does.",
    "Benedict’s rules assume that people will be tired, late, greedy and annoyed with each other. They say when to get up, when to eat and what to do about the man who oversleeps. Because it’s written down, nobody has to feel like doing it. That’s a much lower bar than being a good person every day, and you can actually get over it."],
  turn: [
    "The page below is a first draft of rules for your own house, put together from your answers in the other chapters. Some of it will be wrong. Change the words until it sounds like something you’d say, and cross out anything you already know you won’t do. Three rules you keep are worth more than a page of them that you feel guilty about.",
    "There’s a space for three names first, and it’s the part to take most seriously. Everything else here gets easier with other people and close to impossible without them. Epicurus thought hard about what makes a life happy, and he put friendship above everything else on the list.",
    "Nobody knows how the next twenty years will go, including the people who sound certain. If it turns out better than you feared, you’ll have low bills, useful skills and friends who come to dinner. You won’t have wasted your time."],
  steps: ["How to make it stick",["Print it and put it somewhere you’ll see it every day, such as next to the kettle.","Read it on Sundays with the people you live with. If you’ve broken the same rule three weeks in a row, change the rule.","Start with the easiest one, tomorrow.","If you’ve been sleeping badly or feeling hopeless for weeks, see a doctor and tell a friend. This is common, it can be treated, and a list of rules won’t fix it."]],
  against: "Having friends to dinner won’t change who owns the machines, and anybody who tells you it will is selling something. But people who eat together are the ones who later form unions, lend each other money and turn up when somebody’s being evicted. And if none of that happens, you still had dinner with your friends.",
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

// All the words live here. voices: [quotation, who, SEP entry, note]; the first opens the chapter. Quotations are checked against the local SEP archive (../sep-tools/data/html).
const SEP = s => `https://plato.stanford.edu/entries/${s}/`;
const HOURS = [
{
  id: "matins",
  name: "Matins",
  art: ["Hans Holbein, The Duchess, about 1526","https://clevelandart.org/art/1929.167","Death arrives in the night and pulls at the covers. Even a duchess wakes up afraid."],
  alt: "Woodcut: a duchess sits up in a canopied bed as two skeletons pull at the covers",
  q: "Three in the morning",
  h1: "What a job was holding up",
  h2: "Counting candles",
  story: [
    "Wat has been awake since about two. He worked for the castle for twelve years, keeping its accounts and later keeping the thing that kept the accounts, and on Tuesday a man he’d never met told him they wouldn’t be needing him after the end of the month. The man was polite about it. He had a list with him, and Wat could see that his name was somewhere near the middle.",
    "His wife is asleep. He has worked out twice in his head how long the money will last and got two different answers.",
    "This guide is for people in Wat’s position, or who can see it coming, and also for anyone who is just worn out by hearing about it."],
  problem: [
    "The bad thing about being afraid at that hour is that all the worries get into bed together. You start off thinking about the rent and ten minutes later you’ve decided your children don’t respect you.",
    "It helps to pull them apart. Two philosophers, Anca Gheaus and Lisa Herzog, once sat down to list what people get from work besides wages, and came up with getting good at something, being of use to somebody, having company, and being recognised for what you do. I’d add one more to theirs, which is having a reason to be dressed by nine.",
    "Wages do mostly come from employers. The others got attached to jobs because jobs were where we spent the day, and there have always been people who found them somewhere else: in a choir, or a football club, or a kitchen with too many people in it."],
  turn: [
    "Below are six candles, one for each of those things. Set them by how much light your job gives you now, or gave you in its last year, which may not be the same as how much it gave you when you started. Plenty of people find that a couple of them have been nearly out for some time and they hadn’t liked to mention it.",
    "Then take the job away and see what’s left burning. The point of doing this is only to find out which worry is which. The money gets a chapter of its own later on, and it’s easier to think about when it isn’t mixed up with everything else."],
  steps: ["For the next bad night",["Keep a pencil by the bed. Write down what you’re afraid of as a full sentence, with a full stop at the end of it. “Everything” doesn’t count.","Next to it write whether it’s about money or about one of the other five.","If there’s something small you could do about it in the morning, a phone call or a form, write that down too. Then try to leave it there. Nobody has ever sorted out their life at ten past three.","If you’re still awake after that, get up and make some toast."]],
  against: "Gheaus and Herzog themselves would say I’m being too breezy. Their view is that work is still the best place to find these things, because it takes up so many of our waking hours. If they’re right, a society that lets the work disappear owes people something in return. I’d agree with that. I just wouldn’t wait for it to arrive.",
  voices: [
    ["The stage sets collapse. Rising, streetcar, four hours in the office or the factory, meal, streetcar, four hours of work, meal, sleep, and Monday Tuesday Wednesday Thursday Friday Saturday and Sunday according to the same rhythm …","Albert Camus, The Myth of Sisyphus","camus","He thought that one day you stop on the stairs and ask why."],
    ["The workplace is the single most important site of cooperative interaction and sociability among adult citizens outside the family.","Cynthia Estlund","work-labor","Which is why it’s so quiet when it goes."],
    ["A sense of social recognition or identity can be rooted in domains of human life besides employment, such as volunteer work, family life, religion, or friendship.","Stanford Encyclopedia, Work and Labor","work-labor",""]]
},
{
  id: "lauds",
  name: "Lauds",
  art: ["Hans Holbein, The Merchant, about 1526","https://clevelandart.org/art/1922.251","His ships came in. Death takes him anyway, with the goods still tied up."],
  alt: "Woodcut: Death drags a merchant away from his bales of goods beside the ships",
  q: "What the market says about you",
  h1: "Hobbes and the toy horse",
  h2: "Why it is worth arguing with him now",
  story: [
    "At first light Wat goes down to the market with a letter listing the things he can do. A year ago somebody would have given him ten gold coins a week for them. The woman at the hiring table reads it all the way through, which is kind of her, and offers him one, and says she can’t promise that will last past Easter.",
    "His daughter has come along because she wanted to. She is carrying a horse she made out of a spoon. A trader sees it and offers her a penny for it, joking, and then tuppence, and then he gets interested and goes up to a shilling. She tells him it’s Gerald, and he isn’t for sale, and she looks at her father as if the trader might not be very well."],
  problem: [
    "Thomas Hobbes, who wrote in the 1600s and was a gloomy man in a gloomy century, said that the worth of a person is their price: it’s what somebody else would give for the use of their power. He thought this was simply how things were.",
    "Most of us would say we disagree with him. But if you’ve been well paid for a while, it’s surprisingly easy to live as though he had it right. You get used to being someone whose time is expensive. People ask what you do and their faces change slightly when you tell them. I don’t think it’s a sin to have enjoyed that. It does mean that when the price drops, it can feel like a finding about you, when all that’s happened is that something you sell has become easy to get somewhere else."],
  turn: [
    "The famous answer to Hobbes came from Immanuel Kant, about a hundred and thirty years later. Kant said that things which can be swapped for something of equal value have a price, and that people can’t be swapped like that, so they have something else, which he called dignity. Wat’s daughter had got most of the way there with Gerald.",
    "It’s a good idea to have made your mind up about this before you need to. On the day of the bad news you’ll be in no state to take in Kant, and hardly anyone is at the best of times.",
    "In the list below, say which things would lose their value if nobody would pay you any more. Then drag the price down and see whether you agree with yourself."],
  steps: ["Some practice",["Next time a stranger asks what you do, tell them about something you’re not paid for. It’s awkward the first few times. You can say you grow leeks.","For a week, write down one thing a day that somebody was glad of and nobody paid for. If you get to Thursday and can’t think of any, that’s worth knowing, and it’s fixable by Friday.","Notice how you talk about people in badly paid jobs. Whatever you think about them when you’re doing well is what you’ll think about yourself when you aren’t."]],
  against: "There’s a long history of comfortable people telling poor people that they have dignity and leaving it at that. If somebody’s hungry, the thing to give them is a meal. Simone Weil, who left her teaching job in 1934 to work in factories and see what it was like, came back writing about humiliation, and she knew her Kant.",
  voices: [
    ["The value or worth of a man is, as of all other things, his price—that is to say, so much as would be given for the use of his power …","Thomas Hobbes, Leviathan","respect",""],
    ["As an end in himself he possesses a dignity by which he exacts respect for himself from all other beings in the world.","Immanuel Kant, The Metaphysics of Morals","respect","He means anybody at all, including you on a bad day."],
    ["There is as much dignity in tilling a field as in writing a poem.","Booker T. Washington, Up from Slavery","work-labor","He was born into slavery and had done a good deal of both kinds of work."]]
},
{
  id: "prime",
  name: "Prime",
  art: ["Hans Holbein, The Rich Man, about 1526","https://clevelandart.org/art/1929.161","He has bars on the window and chests full of gold, and he’s the most frightened man in the set."],
  alt: "Woodcut: a rich man cries out in a barred vault while Death scoops up his coins",
  q: "How long can you say no?",
  h1: "The pot of cheese",
  h2: "Working out your own number",
  story: [
    "Wat goes out to the barn before breakfast, partly to count the sacks and partly to be somewhere quiet. There are more than he feared. It’s a decent store, the sort his father would have been proud of, and it’s nowhere near enough to stop working on.",
    "He sits on an upturned bucket for a bit. Then it occurs to him that he has been asking how rich he is, and the answer to that was always going to be disappointing. What he’d like to know is how many months he could go on turning down bad offers. That’s a sum he can do, and he starts scratching it on the wall with a nail."],
  problem: [
    "Spending creeps. Hardly anybody decides to need two thousand a month; it builds up out of perfectly sensible decisions made by tired people. I’m not going to tell you off about coffee. But every regular payment is a small promise that you’ll go on earning, and after enough of them you’ll put up with a great deal from whoever pays you.",
    "Epicurus, whose name we now use for people who are fussy about olives, lived on bread and water most of the time. In one of his letters he asks a friend to send him a little pot of cheese, so that he can have a feast if he feels like it. He thought pleasure was the whole point of being alive, and that this was how to get the most of it. If cheese is a feast, you can have a feast on a Wednesday, and there’s not much anybody can threaten you with.",
    "The part that usually gets left out is that he didn’t do it alone. He and his friends bought a house with a garden outside Athens and lived there together, women and slaves included, which scandalised people."],
  turn: [
    "So here is the sum from the barn wall, with your own figures. The costs are made up, for a household of three, and the hundred thousand in savings is only there as an example. Change all of it.",
    "I’ve left out pensions, benefits and any other kind of help. You may well get some. I just think you’ll sleep better on a number that doesn’t depend on a government.",
    "When you’ve had a go at cutting things, try the slider for sharing the house. It does more than all the small economies put together, and I suspect Epicurus knew that when he bought the garden."],
  steps: ["Cutting down without making everyone miserable",["Start with housing, food, heating and getting about, because that’s where the money is.","Try giving a thing up for a month before you decide. Some of them you’ll forget you ever had. Others you’ll miss every day, and those should come back without any guilt attached.","Be suspicious of anything you buy so that somebody else will see it.","Leave alone the dentist, any medicine you need, and whatever it costs to have people round. Those get more expensive when you skip them.","Do it with whoever you live with. A budget that one person has imposed on the rest of the house lasts until about the second week."]],
  against: "Telling people to want less is also what you’d do if you were hoping to pay them less, and it’s been used that way for a very long time. Living simply because you’ve chosen to is one thing. Being cold because you can’t pay for heating is another, and no Greek philosopher makes it all right.",
  voices: [
    ["The greatest benefit of self-sufficiency is freedom.","Epicurus, Vatican Sayings","epicurus",""],
    ["Epicurus was famously content with little, since on such a diet a small delicacy is as good as a feast.","Stanford Encyclopedia, Epicurus","epicurus","Hence the cheese."],
    ["One should keep the level of one’s resources high enough to secure the leisure necessary for such a life, but not so high that one’s external equipment becomes a burden and a distraction rather than an aid to living well.","Stanford Encyclopedia, Aristotle’s Ethics","aristotle-ethics","The life in question is a philosopher’s, but it would do for most people."]]
},
{
  id: "labours",
  name: "Labours",
  art: ["Albrecht Dürer, The Repose in Egypt, about 1501","https://clevelandart.org/art/1959.99.15","A family far from home gets on with it. One cuts timber, one does the needlework, and the little ones pick up the chips."],
  alt: "Woodcut: a family at work outdoors, one shaping timber, one sewing beside a cradle, children gathering wood chips",
  q: "Being poor takes skill",
  h1: "It costs you the afternoon",
  h2: "Who to learn it from",
  story: [
    "The first frost comes early. In the old days, and Wat has started calling them that although it’s been six weeks, a cold house meant putting the heating up and a broken bicycle meant a new bicycle. Now the whole family is round the kitchen table with a list.",
    "It turns out his mother can make bread without looking at anything. She’d never brought it up because nobody asked. The man next door mends bikes and is owed a favour, or owes one, nobody’s sure. His son is nine and has already taken the toaster apart, and it’s agreed that this will be treated as a strength."],
  problem: [
    "People who’ve never been short of money tend to imagine it as a simpler life, with fewer things in it. Mostly it’s more work. You take two buses to the cheaper shop. You wait in for the man who doesn’t come. The boiler makes a noise and you have to find out what the noise means before you can afford to be told.",
    "I’d expect more of that. Businesses sell to whatever people have, and if a lot of people end up with empty pockets and long days, then long days are what they’ll be asked for, in the form of queues and flat-packs and being on hold."],
  turn: [
    "The economist Amartya Sen used to talk about bicycles. A bicycle is only any good to you if you can ride, and if the road’s fit for it, so counting how many bicycles people own doesn’t tell you much about who can get to work. Beans are the same, and so is a cold room. What they’re worth depends on who’s in the house and what they know how to do.",
    "Almost everything worth knowing here is already known by somebody within a mile of you, quite possibly somebody older who assumes you wouldn’t be interested. Libraries still exist too. Ask people. They’re usually delighted, and you may have to stay for tea.",
    "Pick one thing to learn this season. If you try to take up baking, plumbing and hens in the same month you’ll end up with cold hands and a grudge against hens."],
  steps: null,
  against: "There is a kind of person who gets very excited about self-sufficiency, and it’s worth checking who’s doing the washing-up at their house. All this extra work has to be done by somebody. Very often it ends up with one woman who was already tired. Say out loud who is doing what, and swap. And don’t try to do without the neighbours: nobody in history has really been self-sufficient, and the ones who came closest had a horrible time.",
  voices: [
    ["Work is of two kinds: first, altering the position of matter at or near the earth’s surface relatively to other such matter; second, telling other people to do so.","Bertrand Russell, In Praise of Idleness","work-labor","He goes on to say that the first kind is unpleasant and badly paid."],
    ["The materials of action are indifferent, but the use we make of them is not indifferent.","Epictetus, Discourses","epictetus","Epictetus had been a slave. He taught that what you do with what you’ve been handed is the part that’s yours."],
    ["… were these all to be pushed aside and asked to wait while I saved my soul by two hours’ work at baking bread?","Jane Addams, Twenty Years at Hull-House","addams-jane","Tolstoy had told her off for not doing her own manual work. She went home meaning to bake every day, and found there was a queue of people at the door who needed her for something else."]]
},
{
  id: "terce",
  name: "Terce",
  art: ["Hans Holbein, Adam Tilling the Ground, about 1526","https://clevelandart.org/art/1929.145","The first day after the easy life ended. There’s digging to do and a baby to feed."],
  alt: "Woodcut: Adam digs up roots beside Death while Eve nurses a baby",
  q: "What to do with a Thursday",
  h1: "The monk at the window",
  h2: "Three sorts of doing",
  story: [
    "The first week off is lovely. By the second Thursday Wat is still in his nightshirt at eleven, he has read the same bad news in four places, and when his wife asks what he’s been up to he says “bits and pieces” in a voice that makes them both look at the floor.",
    "So he goes for a walk, mainly to get away from the question. Somebody in the village is baking. Two brothers are putting a table together and disagreeing about it. Under the big tree there’s a meeting going on about the well, and it has clearly been going on for some time. A woman he half knows shifts up on the bench without breaking off what she’s saying."],
  problem: [
    "Sixteen hundred years ago a monk called Evagrius wrote down what it was like to have a whole day in front of you and no wish to do any of it. The monk in his description keeps looking out of the window. He checks how far the sun has got, to see if it’s dinner time. He wonders if anyone’s coming to visit, and starts thinking he might do better in a different monastery. Evagrius called it a demon, the one that comes at noon.",
    "We carry that window about in our pockets now, and there are clever people whose job is to keep us looking through it. A job used to protect most of us from all this just by being there at nine. It’s no use pretending you won’t miss that."],
  turn: [
    "Hannah Arendt wrote a book in 1958 sorting out the things people do all day. There’s the work of keeping everyone alive, like cooking and laundry, which is never finished. There’s making things that will still be there next year. And there’s what goes on under the big tree, when people who don’t agree get together and start something, and nobody can say how it’ll turn out.",
    "She thought we’d got so used to the first kind that we’d begun to treat everything like laundry. You may recognise the feeling.",
    "Here’s a week for you to colour in. As it stands it’s Wat’s, near enough. Leave some rest in it, and I’d count lying on the grass as rest, and a nap, and looking at a river. If a day has all three of Arendt’s kinds in it somewhere, even twenty minutes of each, it usually turns out to have been a good one."],
  steps: ["What seems to help",["Get up and eat at about the same times. You can let everything in between slide around.","Do whatever needs a clear head before lunch.","Arrange to see somebody, by name, on particular days. At work you ran into people by accident, and it’s a shock how completely that stops.","Leave the phone in another room, ideally one that’s cold."]],
  against: "Arendt had the ancient Greeks in mind, and the men arguing in the square in Athens were free to do it because women and slaves were at home doing the first kind of work. If your week looks wonderful on paper, have a look at who’s cooking in it.",
  voices: [
    ["“Those mini-fish coming from there and cruising around, relaxed and unhurried, are fish at leisure.” … “You are not a fish; from whence do you know the leisure of fish?”","Zhuangzi and his friend Hui Shi, on a bridge","zhuangzi","They argue about it for some time. Neither of them seems to have anywhere to be."],
    ["… in carrying out deliberately and faithfully the hundred little purposes which every man’s genius must have suggested to him.","Henry David Thoreau, Wild Fruits","thoreau","This is how he thought a good part of our time should be spent."],
    ["Labor is judged by its ability to sustain human life … work is judged by its ability to build and maintain a world fit for human use, and action is judged by its ability to disclose the identity of the agent.","Stanford Encyclopedia, Hannah Arendt","arendt",""]]
},
{
  id: "sext",
  name: "Sext",
  art: ["Albrecht Dürer, Man Drawing a Lute, 1525","https://commons.wikimedia.org/wiki/File:The_Draughtsman_of_the_Lute_MET_DP816495.jpg","A machine for making a perfect picture of a lute, 500 years ago. Nobody in the room is playing it."],
  alt: "Woodcut: two men use a frame, a string and a weight to plot the outline of a lute",
  q: "Playing the lute badly",
  h1: "Sweets for playing chess",
  h2: "Being a beginner on purpose",
  story: [
    "There’s a lute on the wall that Wat was given when he was nineteen. He gets it down at noon, when the others are out. Two of the strings have gone, and he has forgotten everything except the beginning of one tune, which he used to play to impress somebody.",
    "The castle has a machine that can play any tune you care to name. He’s heard it. It’s extremely good. He gets through the first eight bars, makes a mess of the ninth, says a word he’d tell his children off for, and goes back to the start. When he next looks up it’s gone two and he hasn’t had any lunch."],
  problem: [
    "Alasdair MacIntyre has a story about teaching chess to a child who doesn’t want to learn. You offer the child some sweets to play, and more sweets for winning. The child plays, and as long as it’s about the sweets there’s every reason to cheat. But you hope a day will come when the child starts to enjoy the thing itself, the odd sort of cleverness it takes, and after that cheating would only spoil it.",
    "A salary is a lot of sweets. After twenty years of them you can lose track of whether you ever liked the game, and then when a machine comes along that plays it better, there seems to be nothing left to turn up for."],
  turn: [
    "But chess is a good example, because computers have been beating the best players in the world since 1997, and people are still playing it in parks. They weren’t there to produce chess. The same goes for singing in the car, and for running, and for cooking something complicated for six people who’d have been happy with pasta.",
    "I can’t tell you what yours is. It ought to be hard enough that you’ll still be getting better at it in ten years, and it’s a help if it’s cheap. The three questions below are for sorting out the things you love from the things you were paid or praised for. The third one catches almost everybody."],
  steps: ["Beginning, or beginning again",["Choose one thing. You can have the others later.","Find someone who does it and ask them what they’d learn first if they were starting over. They’ll have opinions.","Twenty minutes most days will get you further than a whole Sunday now and then.","Keep it where you can see it. A lute in a cupboard is a piece of furniture.","After a month or so you’ll suddenly hear how bad you are. This is because your ear has improved faster than your hands. Everybody goes through it, and a lot of people stop there, which is a pity."]],
  against: "Susan Wolf would want to add something here. She says a life has meaning when you love something that deserves it, and that both halves count. You could spend thirty years on a perfect collection of beer mats and be very happy, and she’d still ask you about the mats. There’s nothing wrong with beer mats, but it’s a fair question.",
  voices: [
    ["The question is not who will hit the ring, but who will make the best runs at it.","Michel de Montaigne, Essays","montaigne","The ring hung from a post, and you rode at it with a lance. Most people missed."],
    ["Playing a game is the voluntary attempt to overcome unnecessary obstacles.","Bernard Suits, The Grasshopper","sport","You could carry the golf ball to the hole."],
    ["We cannot hire others to sunbathe for us or enjoy a musical performance for us …","Stanford Encyclopedia, Work and Labor","work-labor",""],
    ["The struggle itself toward the heights is enough to fill a man’s heart. One must imagine Sisyphus happy.","Albert Camus, The Myth of Sisyphus","camus","Sisyphus is the one with the boulder."]]
},
{
  id: "none",
  name: "None",
  art: ["Lucas Cranach the Elder, The Tournament with Lances, 1509","https://clevelandart.org/art/1927.204","Everyone here is brave, trained and well equipped. Look how far that gets them."],
  alt: "Woodcut: a packed crowd of knights on horseback crash together with lances while onlookers watch",
  q: "Standing on boxes",
  h1: "Tiptoe",
  h2: "What to queue for",
  story: [
    "Word gets round that the castle is taking on five people. By the time Wat gets there the road is full. There are men he used to work with, and a schoolteacher, and somebody’s grandfather in a borrowed coat.",
    "A lad near the front has brought a box to stand on so that he’ll be noticed. The people behind him can’t see, so they go and find boxes. By mid-afternoon everyone’s up on something, their calves are killing them, and the view is exactly what it was at noon. A few people at the edge have climbed down and are sharing out some apples. One of them holds up an apple and raises her eyebrows at him."],
  problem: [
    "An economist called Fred Hirsch noticed this in the 1970s. If one person at a parade stands on tiptoe, that person sees better. If they all do, nobody does, and they all have sore feet. He thought a good deal of modern life was like that, and he was writing before most of the exams, unpaid internships and seven-round interviews we have now.",
    "It happens with anything where what you want is to be ahead. There can only be so many houses with the best view. You can train and study as hard as you like, and it’s often a fine thing to do, but it can’t make more room at the front."],
  turn: [
    "Have a go at the crowd below and see how you get on. It gives you a real advantage every time, for about a second.",
    "You’ll still have to queue for some things. Everybody has to eat, and I wouldn’t want anyone to read this and not turn up to an interview. What I’d suggest is deciding beforehand what you’re there for. If you need a certain amount a month, go and get that amount, by whatever decent means, and then stop, because the queue will always have a further bit you could be standing in.",
    "It’s worth asking of the other things whether you’d still want them if everyone on your street had one too. A good friend passes that test, and so does a dry house, or being able to speak Italian. The car may not."],
  steps: ["Before you go and stand in it",["Find out what the odds are. People will put three months into something without asking how many others are doing the same.","Decide in advance when you’ll stop, and tell someone, since you won’t be a good judge of it later on.","Ask around first. A lot of work, especially the smaller sort, goes to somebody that somebody already knows. Being the person who helped move a wardrobe counts for more than you’d think."]],
  against: "You could read all this as advice to keep quiet and be content with apples. I don’t mean it like that. If you look at the castle and feel angry, someone is bound to tell you that it’s envy. It might be. But there’s a difference between wanting what another person has and thinking that the way they got it was wrong, and you’re allowed to think that.",
  voices: [
    ["A perpetual and restless desire of power after power, that ceases only in death.","Thomas Hobbes, on what drives people","montaigne",""],
    ["It is a “rat race” in which everyone keeps the same relative position if everyone moves up by the same amount.","Stanford Encyclopedia, Markets","markets","Hirsch’s parade again."],
    ["It is a mark precisely of those desires that are neither natural nor necessary that they are hard to satisfy.","Stanford Encyclopedia, Epicurus","epicurus","He’d have said that hunger is easy to deal with, and wanting to be admired isn’t."]]
},
{
  id: "vespers",
  name: "Vespers",
  art: ["Hans Holbein, The Councillor, about 1526","https://clevelandart.org/art/1929.156","The official listens to the rich man. The poor man pulls at his sleeve, and Death waits at their feet."],
  alt: "Woodcut: a robed official talks to a rich man and turns his back on a poor man tugging his sleeve",
  q: "The trouble with a kind lord",
  h1: "The last penny",
  h2: "Fewer strings",
  story: [
    "Towards evening the lord comes down to the gate himself. He’s a pleasant man, and he looks tired. He says that nobody in the valley is going to go hungry while he’s there. There’ll be bread each day, and something to watch in the evenings, and he means it.",
    "It’s good bread. Wat takes some home and they all have seconds. It’s only later, when they’re clearing the table, that his mother asks what happens if the lord changes his mind, or dies, or has a son. Nobody has an answer, and she goes on drying the plate."],
  problem: [
    "In 1769 Joseph Priestley, the same one who discovered oxygen, was writing about the American colonies. Britain hardly taxed them at all, and people in London thought they were making a fuss about nothing. Priestley didn’t think the amount was the point. “By the same power, by which the people of England can compel them to pay one penny,” he wrote, “they may compel them to pay the last penny they have.”",
    "Philosophers in that tradition, of whom Philip Pettit is the best known now, think you can be unfree even when nobody’s bothering you. What matters is whether somebody could, whenever they liked. You can usually tell by the way people act around the person. They laugh a bit early. They wait to see what sort of mood he’s in before they bring up the roof.",
    "You might feel something like that about a landlord, or about the company that has all your photographs."],
  turn: [
    "Wat’s mother isn’t against the bread. She’d just like there to be some flour in the house as well.",
    "That’s roughly what I’d suggest. Go through the list below, put in whoever you depend on, and mark the ones who could drop you tomorrow, or who’d be very hard to leave, or who’ve never asked what you think. You’ll find that being kind makes a difference to how pleasant it all is and none at all to the other thing.",
    "Some of it you can sort out yourself with a spare key and a savings account. The rest you can’t, and there’s no clever trick to it. People have only ever got a say by turning up together and asking for one, usually several times, usually in a cold hall. Arendt thought that was what power was in the first place, and that lords only have the loan of it."],
  steps: ["Loosening things a little",["Get your photos, your papers and your phone numbers out of other people’s castles, and keep a copy at home.","Read your contract, or your lease. It’s tedious, but you want to know how much notice they have to give you before you need to know it.","Have a second way of earning something, even if it’s small and a bit silly.","Find out whether there’s already a union, or a tenants’ group, or a credit union. There often is, and it often consists of four people who’d love a fifth."]],
  against: "You can take this too far and end up trusting nobody, living in a hut with a lot of tinned food. We all depend on people, and most of the best things in life come from it. What makes the lord different from a friend is that you couldn’t do without him and he could easily do without you.",
  voices: [
    ["“I’ll give you three [rations] in the morning and four in the evening.” The monkeys seemed angry. “Ok, I’ll give you four in the morning and three in the evening.” The monkeys were happy.","Zhuangzi","zhuangzi","Zhuangzi rather admired the monkey keeper. Wat’s mother would have had a question about who was holding the nuts."],
    ["It was slavery—not its mere incidents—that I hated.","Frederick Douglass, My Bondage and My Freedom","republicanism","Douglass had been enslaved, and nothing in this guide compares with that. But nobody has put more plainly why a gentler master isn’t the answer."],
    ["Not to make our master a better person … but to render him less of a master.","Stanford Encyclopedia, Republicanism","republicanism",""],
    ["Power springs up whenever people get together and act in concert …","Hannah Arendt, Crises of the Republic","arendt",""]]
},
{
  id: "compline",
  name: "Compline",
  art: ["Albrecht Dürer, The Last Supper, 1510","https://clevelandart.org/art/1926.112","The most famous supper there is: one table, plain food, and friends who won’t all be there tomorrow."],
  alt: "Woodcut: a crowded supper table under a vaulted ceiling",
  q: "Soup",
  h1: "No knives in bed",
  h2: "Your page",
  story: [
    "There were supposed to be six of them for supper, but the bicycle man brought his sister, and she brought the woman from the bench, and now there are eleven and they’ve had to bring in the bucket from the barn for someone to sit on.",
    "It’s bean soup. It’s the third time this week, and Wat’s son points this out to every guest as they arrive. Gerald is on the table, for reasons nobody has explained. The bicycle man starts a story that he’s told before, and his sister corrects it as he goes along, so that it takes twice as long.",
    "You can see the castle from the window if you lean. Nobody has, this evening. They’ll be up at three some other night, one or other of them, but it’s warm in here and there’s more bread."],
  problem: [
    "St Benedict wrote his Rule for monks about fifteen hundred years ago, and what’s nice about it is how ordinary it is. He says what time to get up. He says how much wine each monk can have, and admits he feels awkward deciding that for other people. He says they should sleep in their clothes so as to be ready for prayers, but take their knives off first, in case they hurt themselves in the night.",
    "He knew that people mean well and then get tired. If it’s written down you don’t have to be at your best to do it. You can be cross and half asleep and still see that it says to get up."],
  turn: [
    "The page below has been put together from what you did in the other chapters. Some of it will sound wrong, because it isn’t in your words yet, so go through and change it until it sounds like you. Take out any line you know you won’t keep. You might add one about knives.",
    "None of this depends on the future being good. Nobody knows what it’ll be like, and the people who are surest about it keep changing their minds. If it all blows over and everybody gets a nice job, you’ll have learned to make soup and got to know the neighbours."],
  steps: ["Keeping it",["Print it, or copy it out by hand, and put it up near the kettle.","Read it through on a Sunday with whoever else it concerns. If you’ve broken the same line three weeks running, change the line.","Do the easiest one tomorrow.","If the nights have been bad for weeks and nothing shifts them, go and see a doctor, and tell a friend as well. Lots of people have been where you are and it does get treated."]],
  against: "Someone’s bound to point out that supper with the neighbours won’t change who owns the castle. That’s true. But the meeting about the well started at a supper, and so have most things like it, and in any case people have to eat.",
  voices: [
    ["Friendship goes dancing round the world, announcing to all of us to wake up to happiness.","Epicurus, Vatican Sayings","epicurus",""],
    ["It is better that two should be together than one; for they have the advantage of their society. If one fall he shall be supported by the other.","Ecclesiastes","solidarity",""],
    ["To feel one’s ties to a land, one’s love for certain men, to know there is always a place where the heart can find rest—these are already many certainties for one man’s life.","Albert Camus, Nuptials","camus",""],
    ["Many philosophers hold that hope, properly understood, is independent of probability assessments.","Stanford Encyclopedia, Hope","hope","You can plant beans without any idea what sort of summer it will be."]]
}];
// Labours: need, what matters most, start here, leave alone, good enough when
const BREAK=[
["Heat","Stopping the warm air getting out. After that, keeping people warm, which is far cheaper than warming rooms.","On a windy day, wet the back of your hand and go round the doors and windows. Stuff or seal wherever you feel cold. Then choose one room to be the warm one this winter, and bring the lamps in.","New heating systems, until the gaps are done. Never cover a vent or a flue, and leave mains wiring to an electrician.","You can sit and read for an hour in January without thinking about your feet."],
["Space","Getting two uses out of a room. Most rooms are empty for most of the day.","Walk round and write down when each room is used. The spare room and the dining table are usually the worst offenders.","Buying storage. It just gives the stuff somewhere to live. If you haven’t touched a thing for a year, somebody else would probably like it.","A friend could turn up tonight needing a bed and you wouldn’t panic."],
["Food","Having about ten cheap meals you can make without a recipe.","Make one big pot of beans or lentils and see how many different suppers you get out of it. Dried kidney beans need soaking and then ten minutes of hard boiling, or they’ll make you properly ill.","Growing your own potatoes to save money. They’re cheap already. Herbs, salad and soft fruit are the ones that pay.","There’s nothing in the fridge and you can still feed four people."],
["Medicine","The boring things your grandmother said: sleep, a walk, clean teeth, no smoking, and having your jabs.","Make a page for each person in the house, with what they take, what they’re allergic to and what’s normal for them. Stick it inside a cupboard door.","Diagnosing people. For chest pain, a face that droops on one side, trouble breathing, a stiff neck with a fever, or a hot, floppy baby, get help straight away.","You’d notice quickly if someone wasn’t right, because you know what they’re usually like."],
["Repair","Taking photographs as you take the thing to bits, so that you can get it back together.","Start with something that’s already broken and doesn’t matter. Look for a repair café, or a neighbour with a shed. Sheds are a good sign.","Microwaves, gas, and anything on mains electricity, until someone who knows what they’re doing has stood next to you and shown you.","Something breaks and you’re a little bit pleased."],
["Purpose","Somebody being glad you came.","Ask one person round for soup, on a day with a name. Offer to teach somebody a thing you know, even if it’s only how to do fractions.","Searching for your purpose. It’s a miserable way to spend an afternoon. Go and be useful to someone and see if you feel better.","If you didn’t turn up on Tuesday, someone would ring."]];
const GOODS=[
["wage","A wage","Money to live on"],
["mastery","Mastery","Getting good at something"],
["use","Usefulness","Someone’s glad you did it"],
["company","Company","People you didn’t have to arrange to see"],
["standing","Standing","Being known for something"],
["shape","A shape to the day","Being dressed by nine"]];
const THINGS=[
["An hour of your work, for hire",1],
["Being the one who knows the system",1],
["Your job title",1],
["Understanding something hard",0],
["A promise you kept",0],
["Being somebody’s closest friend",0],
["Being able to tell when a thing is well made",0],
["Having once been brave",0]];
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
["Food","Grow what costs a lot","Herbs, salad, raspberries. Hens, if you like hens.",45,6,300,1,0],
["Food","Bake, pickle and store","Bread to begin with. For anything sealed in a jar, follow a tested recipe and don’t improvise.",35,3,80,1,0],
["Medicine","Know your numbers","A blood pressure cuff, a thermometer, and a page for each person. Saves nothing, and could matter more than the rest.",0,0.5,80,4,1],
["Medicine","Learn first aid and home nursing","Take a class in a room with a teacher and one of those plastic dummies.",0,0.5,120,4,0],
["Medicine","Walk, lift, sleep, clean your teeth","You knew this one.",15,5,40,4,0],
["Repair","Mend bikes, clothes and machines","Old tools are often better than new ones, and people give them away.",60,3,200,3,0],
["Repair","Keep a shelf of useful books","A home repair manual, a big plain cookbook, a first aid book. They still work when the power’s off.",5,1,40,11,0],
["Purpose","Teach one thing every week","To your own children, or somebody else’s if they’ll sit still.",0,2,0,-1,0],
["Purpose","Keep an open table","One night a week, whoever turns up. It costs money and it’s worth it.",-40,4,0,-1,0]];
const BRUSH=[
["care","Keeping us alive"],
["make","Making and learning"],
["act","With other people"],
["rest","Real rest"],
["paid","Paid hours"],
["feed","The phone"]];

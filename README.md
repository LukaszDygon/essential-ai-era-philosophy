# You don't own the castle

A guide to living well anyway. Eleven short interactive chapters, laid out like a book of hours, about work, money, skill, freedom and purpose when machines do most of the paid work.

It is a plain static site, online at https://lukaszdygon.github.io/essential-ai-era-philosophy/. There is no build step, no framework and no tracking. Answers are kept only in the reader's own browser.

## Running it

Browsers won't load JavaScript modules from a double-clicked file, so start a small web server in this folder and open http://localhost:8000:

    python3 -m http.server

Pushing to `main` publishes the site.

## Where things are

| To change | Edit |
| --- | --- |
| Any wording, quotation or picture | `index.html`. Each chapter is one `<section>`, marked with a comment |
| Colours and typefaces | `css/base.css`. Each chapter has one line with its paper colour |
| Navigation and page layout | `css/layout.css` |
| Buttons, boxes and sliders | `css/controls.css` |
| How an exercise looks | `css/exercises.css` |
| The lists in the exercises (costs, skills, values) | `js/data.js` |
| How an exercise works | its file in `js/exercises/` |
| Starting answers, and saving | `js/state.js` |
| The money and time sums | `js/sums.js` |

Every exercise has a `setup()`, which runs once, and a `draw()`, which runs each time its chapter opens. `js/main.js` lists which exercise belongs to which chapter.

To add a chapter, copy a `<section>` in `index.html`, add a link to the navigation at the top, give it a colour in `css/base.css`, and add its exercise to `js/main.js`. The curve in the navigation is spaced for eleven chapters, so adjust the numbers under `.hours li` in `css/layout.css` as well.

## Credits

Pictures are cropped, high-contrast versions of public-domain (CC0) scans: woodcuts by Hans Holbein the Younger, Albrecht Durer and Lucas Cranach the Elder from the Cleveland Museum of Art, and Durer's *Man Drawing a Lute* from The Metropolitan Museum of Art. Each caption links to its source.

Quotations come from the Stanford Encyclopedia of Philosophy and link to their entries. Typefaces are Grenze Gotisch, Alegreya and Alegreya Sans (SIL Open Font License).

The money figures are rough examples, not financial advice.

## Where the stories come from

- Marienthal: Jahoda, Lazarsfeld and Zeisel, *Marienthal* (1933), as summarised in the University of Graz [Marienthal archive](https://agso.uni-graz.at/archive/marienthal/).
- Chatbot words in human speech: Yakura and others, [arXiv 2409.01754](https://arxiv.org/abs/2409.01754).
- La Boétie: [*Discourse on Voluntary Servitude*](https://en.wikisource.org/wiki/Discourse_on_Voluntary_Servitude).
- Sartre's student: Jean-Paul Sartre, [*Existentialism Is a Humanism*](https://www.marxists.org/reference/archive/sartre/works/exist/sartre.htm).
- Handloom weavers' wages and the 1807 petition: [Spartacus Educational](https://spartacus-educational.com/PRhandloom.htm).
- Addams and Tolstoy: Jane Addams, [*Twenty Years at Hull-House*](https://www.gutenberg.org/ebooks/1325).
- The noonday demon: Evagrius, [*On the Eight Thoughts*](https://www.earlychurchtexts.com/public/evagrius_of_pontus_eight_logismoi.htm).
- Kasparov: [History.com](https://www.history.com/this-day-in-history/may-11/deep-blue-defeats-garry-kasparov-in-chess-match).
- Indian Railways: [Business Standard / PTI, April 2018](https://business-standard.com/article/pti-stories/railways-receives-2-3-crore-applications-for-90-000-advertised-jobs-118042401029_1.html).
- Pullman: [the Pullman Strike](https://en.wikipedia.org/wiki/Pullman_Strike) and [the town](https://en.wikipedia.org/wiki/Pullman,_Chicago).
- Benedict and the poisoned wine: Gregory the Great, [*Dialogues*, book 2](https://ccel.org/ccel/gregory/life_rule.ii.iv.html).

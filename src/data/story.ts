const b = (text: string) => `<strong class="text-[var(--color-text-primary)]">${text}</strong>`;

export const story = {
  intro: `Come sit down, let me tell you a story. It starts in ${b('Dubai')} and ends, for now, back home in ${b('Lebanon')}. In between there's ${b('Ireland')}, ${b('Serbia')}, and ${b('Thessaloniki, Greece')}, along with a few collapses, some close calls, and more restarts than I can count. Every word of it is true, and the last page isn't written yet.`,
  dubai: `It all began in ${b('Dubai, UAE')}. I worked at ${b('iStyle')}, an Apple Premium Reseller, and for three years that was my world: tech in my hands, customers in front of me, day in and day out. I was learning the ropes of an industry I'd stay close to for years to come. I just had no idea how far from there it would take me.`,
  beirut: `After Dubai, I went home. I moved to ${b('iStyle Lebanon')} and gave my own country a shot. It failed miserably, and there's no nicer way to put it. So I did what I'd end up doing again and again in this story: I picked myself up and looked for the next road. That one led to ${b('Ireland')}.`,
  cork: `The road took me to ${b('Cork, Ireland')}, to work for ${b('Apple')} itself. On paper, it was the dream. In practice, it was a brutal test. Then ${b('COVID-19')} hit, and there I was in Ireland with my family back in Lebanon. So I made the call. I left Cork and came home worn out, but not done.`,
  beirutAgain: `The home I came back to was falling apart. The ${b('economy collapsed')} and took over ${b("90% of the currency's value")} with it. Salaries turned to dust overnight. Then came ${b('August 4, 2020')}. I was on the phone with my father when the Beirut port explosion tore through the city, and I heard it live. Years later ${b('war')} found us again, and more than once, closer and louder each time. The lights went out, food ran scarce, and the whole country was in freefall. I lived through all of it, and I kept moving.`,
  serbia: `And then, in the middle of all that, someone held out a hand. It was the ${b('Linux community')}. Their generosity became the bridge that got me out of Lebanon and into ${b('Serbia')}. There I finally had some time, some stability, and room to plan where the road would go next.`,
  thessaloniki: `It went to ${b('Thessaloniki, Greece')}. The search had finally paid off: ${b('Teleperformance')}, one of the world's largest customer experience and BPO companies, offered me a job. I rented an apartment of my own there, my first real foothold in ages. New city, new country, new page.`,
  thessalonikiLesson: `It turned out to be a short chapter. Being chained to a desk wore down my mental well-being, until I couldn't ignore it anymore. The job didn't work out, but it left me with a lesson I had to learn the hard way: ${b('desk jobs are not for me')}. I closed that door with no regrets.`,
  nextLeg: `Which brings us to today. The map is blank from here, and that's fine. I'm looking for work that fits how I'm wired, something that keeps me moving and keeps my head in a good place, not just a paycheck. And I'm not setting off empty-handed. <a href="https://xerolinux.xyz" target="_blank" rel="noopener noreferrer" class="text-[var(--color-accent)] hover:text-[var(--color-accent-light)] transition-colors hover:underline">XeroLinux</a> is still moving too, and wherever the road goes next, it comes with me.`,
  motto: `Do or do not. There is no try.`,
  whyBack: `You may be wondering why, after all that, I'm back in Lebanon. Well, I've tried to settle in a few corners of the world by now, and it always ends the same way. No matter how hard I try to build a life away from home, I always come back.`,
  whyBackLesson: `Lebanon has its problems, and I won't pretend otherwise. But living with them taught me something: ${b("there's some good hiding in almost every bad situation")}, if you bother to look for it. Let me show you what I mean.`,
  whyBackClosing: `I could go on, but you get the idea. These days, I'm done staring at the empty half of the glass. The bad stuff is still there, I just stopped giving it all my attention, and life hurts a lot less that way. Not everyone will see it like I do, and that's okay. It's just how I feel.`,
  support: `That's the story so far, and this is where you can step into it. If you'd like to help me write the next part, you can support me monthly on either ${b('Fundrazr')} or ${b('Ko-Fi')}. The part about survival is behind me. This one is about building something solid, and every bit of support turns another page.`,
  thanks: `I didn't get this far alone. If you ever helped along the way, with money, a share, or just a kind word, then you're part of this story too. It's been a long road, and none of it would have been possible without people showing up for me. So thank you, and I'll see you in the next chapter.`,
};

export const parts = [
  {
    heading: 'The Road So Far',
    chapters: [
      { id: 'dubai', mark: 'I', title: 'Where It All Began' },
      { id: 'beirut', mark: 'II', title: 'A Shot at Home' },
      { id: 'cork', mark: 'III', title: 'The Dream on Paper' },
      { id: 'beirutAgain', mark: 'IV', title: 'A Country in Freefall' },
      { id: 'serbia', mark: 'V', title: 'A Hand Held Out' },
      { id: 'thessaloniki', mark: 'VI', title: 'A Short Chapter' },
    ],
  },
  {
    heading: 'The Road Ahead',
    chapters: [
      { id: 'nextLeg', mark: 'VII', title: 'The Blank Map' },
      { id: 'why', mark: 'VIII', title: 'Why I Always Come Back' },
      { id: 'support', mark: 'IX', title: 'Write It With Me' },
      { id: 'thanks', mark: 'X', title: "You're in This Story Too" },
    ],
  },
] as const;

export const chapterHeadings: Record<string, string> = Object.fromEntries(
  parts.flatMap(({ chapters }) => chapters.map(({ id, mark, title }) => [id, `Chapter ${mark} - ${title}`])),
);

export const silverLinings = [
  {
    title: "When the internet crawls",
    text: "I leave the PC behind and go outside to touch grass and actually live a little.",
    icon: 'M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01',
  },
  {
    title: "When the power goes out",
    text: "The generator runs the important stuff, and I learn how little I really need.",
    icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  },
  {
    title: "When comforts run short",
    text: "Modern society got us too hooked on tech. Out in nature, I feel far more alive.",
    icon: 'M12 22v-7M12 15l-7 0 4-5H6l6-8 6 8h-3l4 5z',
  },
  {
    title: "When war comes back",
    text: "Not easy to explain, but I'm blessed to have family abroad, so I can go lay low there until it all blows over.",
    icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  },
  {
    title: "When there's no job",
    text: "Not ideal, I know, but it's not forever either. With enough effort and patience, I'll land one in due time.",
    icon: 'M4 7h16a1 1 0 011 1v11a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1zM8 7V5a2 2 0 012-2h4a2 2 0 012 2v2',
  },
];

export const CEDAR_PATH = 'M45 15.2 46.2 17.4 48.8 18.9 47.6 19.6 50 21.4 53 22.4 50.8 23.5 53 25.6 56.2 26.8 53.4 28 55.4 30.2 58.6 31.4 55.2 32.6 57 34.8 60 36.4 56 37.4 51.5 37.2 47 38.4 46.4 41 47.2 44.8 42.8 44.8 43.6 41 43 38.4 38.5 37.2 34 37.4 30 36.4 33 34.8 34.8 32.6 31.4 31.4 34.6 30.2 36.6 28 33.8 26.8 37 25.6 39.2 23.5 37 22.4 40 21.4 42.4 19.6 41.2 18.9 43.8 17.4z';

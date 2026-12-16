const b = (text: string) => `<strong class="text-[var(--color-text-primary)]">${text}</strong>`;

export const story = {
  intro: `Every good story needs a few plot twists. Mine took me through ${b('Dubai')}, ${b('Lebanon')}, ${b('Ireland')}, ${b('Serbia')}, ${b('Thessaloniki, Greece')}, and now back to ${b('Lebanon')} - through collapses, close calls, and more restarts than I can count. This is that journey so far, and the next chapter is still being written.`,
  dubai: `Every adventure needs an origin story. Mine starts in ${b('Dubai, UAE')}, where I spent three years working at ${b('iStyle')}, an Apple Premium Reseller - getting hands-on with tech, dealing with customers day in day out, and learning the ropes of an industry I'd stay close to for years to come.`,
  beirut: `After Dubai I moved to ${b('iStyle Lebanon')}, giving Lebanon a shot - it failed miserably, and that's when the next leg of the adventure kicked off: ${b('Ireland')}.`,
  cork: `From there I set off for ${b('Apple')} in ${b('Cork, Ireland')} - the dream on paper, a brutal test in practice. Then ${b('COVID-19')} hit, and with family back home in Lebanon, I made the call to leave and come home worn out but not done.`,
  beirutAgain: `What came next read like a survival arc: an ${b('economic collapse')} that wiped out over ${b("90% of the currency's value")}, salaries turned to dust overnight, and ${b('war')} - more than once. On ${b('August 4, 2020')}, I was on the phone with my father when the Beirut port explosion tore through the city - I heard it live. Years later, war found us again, closer and louder each time. Blackouts, food scarcity, a country in freefall - I lived through all of it and kept moving.`,
  serbia: `Then the ${b('Linux community')} stepped in, and their generosity became the bridge that got me out and into ${b('Serbia')}, buying me the time and stability to plan the next leg.`,
  thessaloniki: `The search finally paid off: a job offer from ${b('Teleperformance')}, one of the world's largest customer experience and BPO companies, landed me in ${b('Thessaloniki, Greece')}, and I got my own rented apartment there - first real foothold in ages. New city, new country, new page.`,
  thessalonikiLesson: `The job chapter is now closed. It didn't work out, but it taught me something I needed to learn the hard way: ${b('desk jobs are not for me')}. Being chained to a desk wore down my mental well-being in ways I couldn't ignore. Quest complete, lesson earned, and no regrets - on to the next step, whatever it turns out to be.`,
  nextLeg: `The map is blank from here, and that's fine. The next step is about finding work that fits how I'm wired - something that keeps me moving and keeps my head in a good place, not just a paycheck. And through it all, <a href="https://xerolinux.xyz" target="_blank" rel="noopener noreferrer" class="text-[var(--color-accent)] hover:text-[var(--color-accent-light)] transition-colors hover:underline">XeroLinux</a> keeps moving - wherever the road goes next, it comes with me.`,
  motto: `Do or do not. There is no try.`,
  whyBack: `I've tried to settle in a few corners of the world by now, and it always ends the same way. No matter how hard I try to build a life away from home, I always come back.`,
  whyBackLesson: `Lebanon has its problems, and I won't pretend otherwise. But living with them taught me something: ${b("there's some good hiding in almost every bad situation")}, if you bother to look for it.`,
  whyBackClosing: `I could go on, but you get the idea. I'm done staring at the empty half of the glass. The bad stuff is still there, I just don't give it all my attention anymore, and life hurts a lot less that way. Not everyone will see it this way, and that's okay. It's just how I feel.`,
  support: `If you want to help fuel the next leg of this journey, you can support me monthly on either ${b('Fundrazr')} or ${b('Ko-Fi')}. This isn't about survival anymore - it's about building something solid, and every bit of support pushes the story forward.`,
  thanks: `To everyone who's helped along the way, whether with money, a share, or just a kind word - thank you. This road's been long, and none of it would've been possible without people showing up for me. Here's to the next chapter of the adventure.`,
};

export const silverLinings = [
  {
    title: 'Bad Internet?',
    text: "Less time stuck behind the PC, more time outside touching grass and actually living.",
    icon: 'M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01',
  },
  {
    title: 'No power?',
    text: "The generator runs the important stuff. You quickly learn how little you really need.",
    icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  },
  {
    title: 'Fewer conveniences?',
    text: "Modern society got us too hooked on tech. Being out in nature feels far more alive.",
    icon: 'M12 22v-7M12 15l-7 0 4-5H6l6-8 6 8h-3l4 5z',
  },
  {
    title: 'War?',
    text: "Not easy to explain, but I'm blessed to have family abroad, so I can go lay low there until it all blows over.",
    icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  },
  {
    title: 'No job?',
    text: "Not ideal, I know, but it's not forever either. With enough effort and patience, I'll land one in due time.",
    icon: 'M4 7h16a1 1 0 011 1v11a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1zM8 7V5a2 2 0 012-2h4a2 2 0 012 2v2',
  },
];

export const CEDAR_PATH = 'M45 15.2 46.2 17.4 48.8 18.9 47.6 19.6 50 21.4 53 22.4 50.8 23.5 53 25.6 56.2 26.8 53.4 28 55.4 30.2 58.6 31.4 55.2 32.6 57 34.8 60 36.4 56 37.4 51.5 37.2 47 38.4 46.4 41 47.2 44.8 42.8 44.8 43.6 41 43 38.4 38.5 37.2 34 37.4 30 36.4 33 34.8 34.8 32.6 31.4 31.4 34.6 30.2 36.6 28 33.8 26.8 37 25.6 39.2 23.5 37 22.4 40 21.4 42.4 19.6 41.2 18.9 43.8 17.4z';

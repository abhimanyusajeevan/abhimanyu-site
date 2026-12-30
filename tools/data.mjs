// One place for every number on the site. Change it here, then run: node tools/build.mjs
export const updated = '31 December 2026';
export const site = 'https://abhimanyusajeevan.github.io/abhimanyu-site/';
export const email = 'abhimanyusajeevan@gmail.com';
export const next = { name: 'Rally of the Highlands', city: 'Indore', dates: '29 to 31 January 2027', start: '2027-01-29', end: '2027-01-31' };
const S = {
  dh: ['Deccan Herald', 'https://www.deccanherald.com/sports/motorsports/aditya-thakur-virender-kashyap-conquer-gruelling-k1000-rally-4261663'],
  wisa: ['Official classification', 'https://wisa.org.in/wp-content/uploads/2026/03/INRC-3-GROUP-CLASS-FINAL-CLASSIFICATION-Approved-Yes.pdf'],
  pk: ['Prokerala / IANS', 'https://www.prokerala.com/news/articles/a1724707.html'],
  evoK: ['evo India', 'https://www.evoindia.com/motorsport/motorsport-news/2025-k1000-rally-587280'],
  evoC: ['evo India', 'https://www.evoindia.com/motorsport/motorsport-news/2025-inrc-coimbatore-587070'],
  man: ['Onmanorama', 'https://www.onmanorama.com/sports/motor-sports/2026/03/15/malayali-racer-abhimanyu-sanjeevan-runner-up-junior-indian-national-rally-championship-profile.html'],
  team: ['Team record', '']
};
export const press = S.man[1];
// pic: upright card crop, wide photo, what it shows
export const results = [
  { s: 2027, r: 'Round 4', date: '18–20 Dec 2026', pic: ['card-k1000-26','k1000-bend','The Polo throwing up red dust at the 50th K1000, December 2026'], rally: 'K1000 Rally', city: 'Bengaluru', co: 'Goutham CP', place: '1st', cls: 'INRC3', time: '1:53:09.6', src: S.dh,
    t: 'Off the road four kilometres into the first stage. On the next one, second fastest of everyone. By Sunday the class was won by just over four minutes, at the 50th running of India’s longest-running rally, with a co-driver who had never read his notes before that weekend.', note: 'Time and margin from the provisional results.' },
  { s: 2027, r: 'Round 3', date: '20–22 Nov 2026', pic: ['card-coorg-26','coorg-bend','The Polo in Coorg, November 2026. Photo: Ed Moto Films'], rally: 'Robusta Rally', city: 'Coorg', co: 'Rishabh BK', place: '3rd', cls: 'INRC3', src: S.team,
    t: 'Second gear kept dropping to neutral. The crew changed the gearbox in the service tent and the car went back out to finish third in class and seventh overall.' },
  { s: 2027, r: 'Round 2', date: '18–20 Sep 2026', pic: ['card-coimbatore-26','dusk','The Polo in Coimbatore, the evening before the rally'], rally: 'Rally of Coimbatore', city: 'Coimbatore', co: 'Vijay Anand', place: '9th', cls: 'after a penalty', src: S.team,
    t: 'Running third overall on day two until a puncture. A time penalty dropped the car to ninth.' },
  { s: 2026, r: 'Round 6', date: '27 Feb–1 Mar 2026', pic: ['card-nashik','chase','The Polo from the air in Nashik, 2026'], rally: 'Rally of Maharashtra', city: 'Nashik', co: 'Avinash CA', place: '5th', cls: 'INRC3', src: S.wisa,
    t: 'A jump bent the rear beam and ended leg one. The car was rebuilt and came back for third in the juniors on leg two, enough to finish the season as national runner-up.' },
  { s: 2026, r: 'Round 5', date: '30 Jan–1 Feb 2026', pic: ['card-indore','indore','The Polo in Indore, 2026'], rally: 'Rally of the Highlands', city: 'Indore', co: 'Avinash CA', place: '1st', cls: 'Junior INRC', time: '1:41:36.6', src: S.pk,
    t: 'Won both legs. Finished more than six minutes clear of the next junior crew.' },
  { s: 2026, r: 'Round 4', date: '12–14 Dec 2025', pic: ['card-k1000-25','g1','The K1000 from the air, December 2025'], rally: 'K1000 Rally', city: 'Bengaluru', co: 'Avinash CA', place: '2nd', cls: 'Junior INRC', src: S.evoK,
    t: 'A first leg win, then second for the weekend with the front bumper held on by tape.' },
  { s: 2026, r: 'Round 3', date: 'Nov 2025', pic: ['card-coorg-25','kfest','Abhimanyu and Vijay Anand in Coorg, November 2025'], rally: 'Robusta Rally', city: 'Coorg', co: 'Vijay Anand', place: '3rd, 2nd', cls: 'Junior, by leg', src: S.man,
    t: 'A crash, and still third on leg one and second on leg two.' },
  { s: 2026, r: 'Round 2', date: '25–27 Jul 2025', pic: ['card-coimbatore-25','pan','The Polo in Coimbatore, July 2025'], rally: 'Rally of Coimbatore', city: 'Coimbatore', co: 'Vijay Anand', place: '2nd', cls: 'Junior INRC', src: S.evoC,
    t: 'The first national rally of his life, thirteen months after one karting session. Second on both legs.' }
];
export const reach = { views: '1.78M', accounts: '943K', top: '609K', second: '334K', followers: '2,358', growth: '60%' };
// video in assets/media, cover in assets/photos
export const reels = [
  { file: 'reel-onboard', title: 'Onboard, notes with no full stops', len: '32 seconds', views: reach.top },
  { file: 'reel-nashik-tarmac', title: 'Nashik tarmac, by drone', len: '33 seconds' },
  { file: 'reel-k1000-2025', title: 'K1000 2025, red gravel', len: '47 seconds' },
  { file: 'reel-nashik-super-special', title: 'Nashik, scrutiny and super special', len: '33 seconds' }
];
export const rounds = [
  ['chennai', 'Chennai', 'Round 1', '17–19 Apr 2026', 'Did not start', ''],
  ['coimbatore', 'Coimbatore', 'Round 2', '18–20 Sep 2026', '9th', 'Ran third overall until a puncture'],
  ['coorg', 'Coorg', 'Round 3', '20–22 Nov 2026', '3rd in INRC3', 'Gearbox changed mid-rally'],
  ['bengaluru', 'Bengaluru', 'Round 4', '18–20 Dec 2026', '1st in INRC3', 'The 50th K1000'],
  ['indore', 'Indore', 'Round 5', '29–31 Jan 2027', 'Next', 'He won the junior class here in 2026'],
  ['', 'Final round', 'Round 6', 'to be announced', '', 'Venue and date not published yet']
];
export const tiers = [
  ['What you get', 'Title', 'Gold', 'Silver'],
  ['Partners', 'One', 'Up to three', 'Several'],
  ['On the car', 'Bonnet, roof and doors', 'Door and rear wing', 'Bumper'],
  ['On the crew', 'Both race suits, helmets, team kit', 'Both race suits, team shirts', 'Team kit'],
  ['Team name', 'Your brand in it', 'No', 'No'],
  ['Instagram, every rally', 'Dedicated reels and stories', '2 posts', '1 post'],
  ['Press releases', 'Named', 'Named', 'Listed'],
  ['Your guests at rallies', 'Every rally', 'One rally', 'No'],
  ['End-of-season film', 'Made for your brand', 'Branded cut to reuse', 'No'],
  ['Pay in products', 'Ask us', 'Ask us', 'Yes']
];

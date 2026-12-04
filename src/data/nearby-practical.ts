import records from './nearby-practical.json';
import strings from './nearby-practical-copy.json';
import type { GuideLocale } from './nearby';

const copy: Record<string, Record<GuideLocale, string[]>> = strings;
const plans: Record<string, { kind: string } & Record<GuideLocale, string[]>> = records;

type Entry = {
  source: string;
  hours?: string;
  rates?: readonly number[];
  labels?: readonly number[];
  days?: 'wed';
  closing?: string;
  freeUnder100?: boolean;
  closed?: boolean;
};
const museumHours = { hours: '08:30–16:30', days: 'wed', rates: [90, 40], labels: [2, 3] } as const;
const visitorFacts: Record<string, Entry> = {
  'wat-phra-that-doi-suthep': { rates: [30], labels: [1], source: 'https://www.tourismthailand.org/Attraction/wat-phra-that-doi-suthep' },
  'wat-phan-tao': { hours: '08:00–17:00', source: 'https://www.tourismthailand.org/attraction/wat-phan-tao' },
  'wat-chiang-man': { hours: '06:00–17:00', rates: [0], labels: [2], source: 'https://chiangmaipicks.com/guides/free-things-to-do-in-chiang-mai/' },
  'royal-park-rajapruek': { hours: '08:00–18:00', rates: [100, 200], labels: [0, 1], freeUnder100: true, source: 'https://www.royalparkrajapruek.org/Admission' },
  'chiang-mai-night-safari': { hours: '11:00–22:00', closing: '21:00', freeUnder100: true, source: 'https://chiangmainightsafari.com/en/info-program/' },
  'queen-sirikit-botanic-garden': { hours: '08:30–17:00', source: 'https://www.tourismthailand.org/Attraction/queen-sirikit-botanical-garden' },
  'chiang-mai-zoo': { source: 'https://chiangmai.zoothailand.org/en/ewt_news.php?nid=173' },
  'chiang-mai-city-arts-cultural-centre': { ...museumHours, source: 'https://cmocity.com/chiang-mai-art-cultural-centre/' },
  'lanna-folklife-museum': { ...museumHours, source: 'https://cmocity.com/lanna-folklife-museum/' },
  'chiang-mai-historical-centre': { closed: true, source: 'https://cmocity.com/chiang-mai-history-centre/' },
  'sunday-walking-street': { hours: '17:00–22:00', source: 'https://thai.tourismthailand.org/Shop/ถนนคนเดินประตูท่าแพ' },
};

export function getPracticalGuide(slug: string, lang: GuideLocale) {
  const plan = plans[slug];
  const [suggestion, shortcut] = plan[lang];
  const [kind, typicalHours, typicalPrice, etiquette, lodging] = copy[plan.kind][lang];
  const labels = copy.labels[lang];
  const rateLabels = copy.rates[lang];
  const facts = visitorFacts[slug];
  const [closed, alternative] = copy.closed[lang];
  const hours = facts?.closed ? closed : facts?.hours ?? typicalHours;
  const days = facts?.days ? copy[facts.days][lang].join(' · ') : undefined;
  const ticketOptions = facts?.rates?.map((amount, index) => ({
    label: rateLabels[facts.labels?.[index] ?? 2],
    amount: new Intl.NumberFormat(lang, { style: 'currency', currency: 'THB', maximumFractionDigits: 0 }).format(amount),
  }));
  return {
    suggestion, shortcut, kind, etiquette, lodging, labels, hours, days, ticketOptions,
    schedule: facts?.closed ? closed : facts?.hours,
    price: facts?.closed ? alternative : typicalPrice,
    closing: facts?.closing ? `${rateLabels[6]} ${facts.closing}` : undefined,
    freeUnder100: facts?.freeUnder100 ? rateLabels[4] : undefined,
    closed: facts?.closed,
    alternative: facts?.closed ? alternative : undefined,
    source: facts?.source,
  };
}

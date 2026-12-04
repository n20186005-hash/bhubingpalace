import notes from './nearby-review-notes.json';

const reviewNotes: Record<string, Partial<Record<string, string>>> = notes;
const origin = 'https://www.tripadvisor.com/';
const checkedOn = '2026-12-04';

const ratings: Record<string, [score: number, count: number, sourcePath: string]> = {
  'wat-phra-that-doi-suthep': [4.4, 7817, 'Attraction_Review-g293917-d8807043-Reviews-Huay_Keaw_Waterfall-Chiang_Mai.html'],
  'doi-pui-hmong-village': [3.7, 183, 'Attraction_Review-g8286767-d657510-Reviews-Doi_Suthep_Pui_National_Park-Doi_Suthep.html'],
  'sunday-walking-street': [4.4, 1924, 'Attraction_Review-g293917-d447327-Reviews-Night_Bazaar-Chiang_Mai.html'],
  'wat-pha-lat': [4.7, 597, 'Attraction_Review-g293917-d6503656-Reviews-Wat_Pha_Lat-Chiang_Mai.html'],
  'chiang-mai-zoo': [3.4, 3210, 'Attractions-g293917-Activities-c48-Chiang_Mai.html'],
  'wat-umong': [4.4, 1297, 'Attractions-g293917-Activities-c47-t10-Chiang_Mai.html'],
  'wat-suan-dok': [4.4, 918, 'Attractions-g1308496-Activities-c47-t10-Chiang_Mai_Province.html'],
  'chiang-mai-night-safari': [3.5, 1407, 'Attractions-g293917-Activities-c48-Chiang_Mai.html'],
  'mae-sa-waterfall': [4, 645, 'Attractions-g293917-Activities-c57-Chiang_Mai.html'],
  'queen-sirikit-botanic-garden': [4.3, 630, 'Attraction_Review-g1766192-d548427-Reviews-Queen_Sirikit_Botanic_Garden-Mae_Rim.html'],
  'wat-phra-that-doi-kham': [4.5, 1559, 'Attractions-g293917-Activities-c47-t10-Chiang_Mai.html'],
  'wat-chedi-luang': [4.6, 8129, 'Attractions-g293917-Activities-c47-t10-Chiang_Mai.html'],
  'wat-phra-singh': [4.4, 3657, 'Attractions-g293917-Activities-c47-t10-Chiang_Mai.html'],
  'wat-chiang-man': [4.4, 1114, 'Attractions-g1308496-Activities-c47-t10-Chiang_Mai_Province.html'],
  'tha-phae-gate': [3.8, 1779, 'Attractions-g293917-Activities-c47-t163-Chiang_Mai.html'],
  'wat-phan-tao': [4.4, 737, 'Attractions-g293917-Activities-c47-t10-Chiang_Mai.html'],
  'lanna-folklife-museum': [4.1, 377, 'Attractions-g293917-Activities-zft11295-Chiang_Mai.html'],
  'warorot-market': [4.1, 1189, 'Attractions-g293917-Activities-Chiang_Mai.html'],
};

export function getNearbyRating(slug: string, lang: string) {
  const entry = ratings[slug];
  if (!entry) return;
  const [score, count, path] = entry;
  return { score: score.toFixed(1), count, source: new URL(path, origin).href, checkedOn, note: reviewNotes[slug]?.[lang] };
}

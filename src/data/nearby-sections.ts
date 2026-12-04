import records from './nearby-details.json';
import type { GuideLocale } from './nearby';

const details: Record<string, Record<GuideLocale, string[]>> = records;

export const sectionCopy: Record<GuideLocale, {
  about: string; history: string; features: string; route: string; faq: string;
  questions: [string, string, string, string, string];
}> = {
  th: {
    about: 'เกี่ยวกับสถานที่', history: 'ความเป็นมา', features: 'จุดเด่นที่ควรสังเกต', route: 'เส้นทางเดินชม', faq: 'คำถามที่พบบ่อย',
    questions: ['เริ่มเดินชมจากตรงไหน?', 'จุดเด่นที่ควรชมคืออะไร?', 'ควรถ่ายรูปจากตรงไหน?', 'เดินทางไปอย่างไร?', 'ดูข้อมูลเวลาและค่าเข้าชมที่ไหน?'],
  },
  en: {
    about: 'About the site', history: 'History and setting', features: 'What to look for', route: 'Walking route', faq: 'Frequently asked questions',
    questions: ['Where should I start?', 'What should I look for?', 'Where is a good place to take photos?', 'How do I get there?', 'Where can I check hours and admission?'],
  },
  zh: {
    about: '关于这处景点', history: '历史与背景', features: '建筑与观察重点', route: '步行游览路线', faq: '常见问答',
    questions: ['从哪里开始游览？', '到了现场重点看什么？', '在哪里拍照合适？', '怎么到达景点？', '在哪里查看开放时间与门票？'],
  },
  ja: {
    about: '施設について', history: '歴史と背景', features: '建築と見どころ', route: '徒歩での見学ルート', faq: 'よくある質問',
    questions: ['どこから見学を始めますか？', '何が見どころですか？', 'どこで写真を撮るとよいですか？', 'どうやって行けますか？', '開館時間や入場料はどこで確認できますか？'],
  },
  ko: {
    about: '명소 소개', history: '역사와 배경', features: '건축과 관람 포인트', route: '도보 관람 코스', faq: '자주 묻는 질문',
    questions: ['어디에서 관람을 시작하나요?', '무엇을 중점적으로 보면 좋나요?', '어디에서 사진을 찍으면 좋나요?', '어떻게 찾아가나요?', '운영 시간과 입장료는 어디에서 확인하나요?'],
  },
  my: {
    about: 'ဤနေရာအကြောင်း', history: 'သမိုင်းနှင့် နောက်ခံ', features: 'အဆောက်အအုံနှင့် ကြည့်ရှုစရာများ', route: 'လမ်းလျှောက် လည်ပတ်ရန်', faq: 'မေးလေ့ရှိသော မေးခွန်းများ',
    questions: ['ဘယ်နေရာက စလည်ရမလဲ။', 'ဘာကို အဓိက ကြည့်သင့်သလဲ။', 'ဘယ်နေရာက ဓာတ်ပုံရိုက်လို့ ကောင်းသလဲ။', 'ဘယ်လို သွားရမလဲ။', 'ဖွင့်ချိန်နှင့် ဝင်ကြေးကို ဘယ်မှာ ကြည့်နိုင်သလဲ။'],
  },
  shn: {
    about: 'လွင်ႈတီႈလႄႇၼႆႉ', history: 'ပိုၼ်းလႄႈတီႈမႃး', features: 'တီႈဢၼ်ထုၵ်ႇလီတူၺ်း', route: 'သဵၼ်ႈတၢင်းပႆလႄႇ', faq: 'ၶေႃႈထၢမ်ဢၼ်ထၢမ်ၵႆႉ',
    questions: ['တႄႇလႄႇတီႈလႂ်?', 'ထုၵ်ႇလီတူၺ်းသင်?', 'ထႆႇၶႅပ်းႁၢင်ႈတီႈလႂ်လီ?', 'ၵႂႃႇၸိူင်ႉႁိုဝ်?', 'တူၺ်းၶၢဝ်းယၢမ်းပိုတ်ႇလႄႈၵႃႈၶဝ်ႈတီႈလႂ်?'],
  },
};

export const marketManagement: Record<string, { operator: string; source: string }> = {
  'chiang-mai-gate-market': {
    operator: 'ฝ่ายจัดการตลาดประตูเชียงใหม่',
    source: 'https://www.nationtv.tv/news/378848318',
  },
  'warorot-market': {
    operator: 'บริษัท เชียงใหม่พาณิชย์ จำกัด',
    source: 'https://www.dit.go.th/th/market/fresh-market/ภาคเหนือ/เช-ยงใหม/ตลาดวโรรส/',
  },
  'chiang-mai-night-bazaar': {
    operator: 'ผู้ประกอบการเอกชนตามพื้นที่ตลาด',
    source: 'https://icts13.chiangmai.cmu.ac.th/documents/FINAL_H-K_AUGUST_2018.pdf#page=398',
  },
};

export function getNearbyDetails(slug: string, lang: GuideLocale) {
  const [history, features, first, second, third, photo] = details[slug][lang];
  if (!history || !features || !first || !second || !third || !photo) {
    throw new Error(`Incomplete nearby guide: ${slug}/${lang}`);
  }
  return { history, features, steps: [first, second, third], photo };
}

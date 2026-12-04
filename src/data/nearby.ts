import places from './nearby.json';

export const guideLocales = ['th', 'en', 'zh', 'ja', 'ko', 'my', 'shn'] as const;
export type GuideLocale = typeof guideLocales[number];
type Localized = Record<GuideLocale, string>;

export interface NearbyPlace {
  slug: string;
  name: Localized;
  area: string;
  operator: string;
  visit: Localized;
  transport: Localized;
  photoTip?: Localized;
  source: string;
  photo: string;
  photoUrl?: string;
}

export const nearbyPlaces: NearbyPlace[] = places;
export const guideCopy = {
  th: {
    nearby: 'เที่ยวรอบพระตำหนักภูพิงคราชนิเวศน์', facts: 'ข้อมูลสถานที่', operator: 'ผู้ดูแล',
    district: 'พื้นที่', travel: 'การเดินทาง', visit: 'แผนเที่ยว', map: 'เปิดแผนที่',
    reviews: 'คะแนนและรีวิวผู้เข้าชม', source: 'ข้อมูลสถานที่ เวลาเปิด และค่าเข้าชม',
    photo: 'ที่มาของภาพ', home: 'พระตำหนักภูพิงคราชนิเวศน์',
    intro: 'เลือกเส้นทางขึ้นดอยสุเทพ เที่ยววัดฝั่งตะวันตกของเมือง หรือจัดวันเที่ยวสวนและสัตว์ป่าทางตะวันตกเฉียงใต้ของเชียงใหม่',
  },
  en: {
    nearby: 'Places to visit near Bhubing Palace', facts: 'Visitor information', operator: 'Managed by',
    district: 'Area', travel: 'Getting there', visit: 'Plan your visit', map: 'Open map',
    reviews: 'Visitor ratings and reviews', source: 'Visitor information, opening hours and admission',
    photo: 'Photo source', home: 'Bhubing Palace',
    intro: 'Plan a Doi Suthep mountain trip, visit temples on the west side of town, or spend a day at the gardens and wildlife attractions southwest of Chiang Mai.',
  },
  zh: {
    nearby: '蒲屏皇宫周边景点', facts: '景点基础信息', operator: '管理主体',
    district: '所在地区', travel: '交通方式', visit: '游览建议', map: '打开地图',
    reviews: '游客评分与评价', source: '景点资料、开放时间与门票',
    photo: '照片来源', home: '蒲屏皇宫',
    intro: '从素贴山上山线、市区西侧寺院线和清迈西南的花园与动物园线中选一条，安排适合自己的半日或一日行程。',
  },
  ja: {
    nearby: 'プーピン宮殿周辺の観光スポット', facts: '基本情報', operator: '管理者', district: '所在地',
    travel: 'アクセス', visit: '見どころと回り方', map: '地図を開く', reviews: '旅行者の評価と口コミ',
    source: '施設情報・開館時間・入場料', photo: '写真の出典', home: 'プーピン宮殿',
    intro: 'ドイステープの山道、旧市街の寺院、メーリムの滝や植物園から行き先を選べます。',
  },
  ko: {
    nearby: '푸핑 궁전 주변 명소', facts: '기본 정보', operator: '관리 기관', district: '소재지',
    travel: '가는 방법', visit: '관람 안내', map: '지도 열기', reviews: '방문객 평점과 후기',
    source: '시설 정보·운영 시간·입장료', photo: '사진 출처', home: '푸핑 궁전',
    intro: '도이수텝 산길, 치앙마이 구시가지 사원, 매림의 폭포와 식물원 중에서 방문지를 골라 보세요.',
  },
  my: {
    nearby: 'ဘူပင်းနန်းတော်အနီး လည်ပတ်စရာများ', facts: 'အခြေခံအချက်အလက်', operator: 'စီမံခန့်ခွဲသူ', district: 'တည်နေရာ',
    travel: 'သွားလာပုံ', visit: 'လည်ပတ်ရန် အကြံပြုချက်', map: 'မြေပုံဖွင့်ရန်', reviews: 'ဧည့်သည် အဆင့်သတ်မှတ်ချက်နှင့် သုံးသပ်ချက်',
    source: 'နေရာအချက်အလက်၊ ဖွင့်ချိန်နှင့် ဝင်ကြေး', photo: 'ဓာတ်ပုံရင်းမြစ်', home: 'ဘူပင်းနန်းတော်',
    intro: 'ဒွိုင်ဆူထက်တောင်၊ ချင်းမိုင်မြို့ဟောင်းရှိ ဘုရားကျောင်းများနှင့် မယ်ရင်ရှိ ရေတံခွန်၊ ရုက္ခဗေဒဥယျာဉ်တို့ကို လည်ပတ်နိုင်သည်။',
  },
  shn: {
    nearby: 'တီႈလႄႇႁိမ်းႁေႃၶမ်းၽူးၽိင်', facts: 'ၶေႃႈမုၼ်းပိုၼ်ႉထၢၼ်', operator: 'ၽူႈၵုမ်းထိင်း', district: 'တီႈတင်ႈ',
    travel: 'လၢႆးၵႂႃႇ', visit: 'ၶေႃႈၼႄႉၼမ်းလႄႇ', map: 'ပိုတ်ႇၽႅၼ်ႇတီႈ', reviews: 'ၶေႃႈႁၼ်လႄႈၶႅတ်းၽူႈမႃးလႄႇ',
    source: 'ၶေႃႈမုၼ်းတီႈလႄႇ၊ ၶၢဝ်းယၢမ်းပိုတ်ႇလႄႈၵႃႈၶဝ်ႈ', photo: 'ငဝ်ႈငႃႇၶႅပ်းႁၢင်ႈ', home: 'ႁေႃၶမ်းၽူးၽိင်',
    intro: 'လိူၵ်ႈလႄႇလွႆသုထဵပ်ႈ၊ ဝတ်ႉၼႂ်းဝဵင်းၵဝ်ႇၵဵင်းမႆႇ လႄႈ ၼမ်ႉတူၵ်းတီႈမႄႈရိမ်း။',
  },
};

export const nearbyLink: Record<string, string> = {
  th: 'เที่ยวรอบพระตำหนัก', en: 'Nearby attractions', zh: '周边景点',
  ja: '周辺観光', ko: '주변 명소', my: 'အနီးရှိ လည်ပတ်စရာများ', shn: 'တီႈလႄႇႁိမ်းႁွမ်း',
};


export const photoTipLabels: Localized = {
  th: 'จุดถ่ายภาพ', en: 'Photo spot', zh: '拍照机位', ja: '撮影スポット', ko: '사진 촬영 장소',
  my: 'ဓာတ်ပုံရိုက်ရန်နေရာ', shn: 'တီႈထႆႇၶႅပ်းႁၢင်ႈ',
};

export function hasNearbyGuides(lang: string): lang is GuideLocale {
  return guideLocales.some(locale => locale === lang);
}

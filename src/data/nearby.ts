import places from './nearby.json';

export { places };
export const guideLocales = ['th', 'en', 'zh'] as const;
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
};

export const nearbyLink: Record<string, string> = {
  th: 'เที่ยวรอบพระตำหนัก', en: 'Nearby attractions', zh: '周边景点',
};

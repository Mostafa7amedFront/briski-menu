/**
 * ملف الإعدادات الوحيد للمنيو.
 * عدّل الأسعار والأصناف ورسوم التوصيل وأرقام المحافظ من هنا فقط.
 * مفيش حاجة تانية محتاج تلمسها في الكومبوننتس.
 */
import kofta from './kofta.jpg';
import chicken from './chicken.jpg';
import steak from './steak.jpg';
import plate1 from './plate1.jpg';
import plate2 from './plate2.jpg';
import hero from './hero.jpg';
import sand from './sand.jpg';

export const RESTAURANT = {
  name: 'بريسكي',
  address: 'المنوفية - تلا، أمام الساحة الشعبية',
  hours: 'يوميًا ١٢ ظهرًا - ٣ فجرًا',
  // أرقام الدليفري (من صفحة المطعم). الأرقام بالإنجليزي عشان زرار الاتصال.
  phones: ['01031900138', '01031900918'],
};

/** رسوم التوصيل بالجنيه. */
export const DELIVERY_FEE = 20;

/** طرق الدفع. wallet = رقم المحفظة/الحساب اللي هيظهر للعميل (حاليًا placeholder). */
export const PAYMENTS = [
  { id: 'cod', label: 'دفع عند الاستلام', hint: 'كاش للمندوب وقت التسليم', wallet: '' },
  { id: 'vodafone', label: 'فودافون كاش', hint: 'حوّل المبلغ وابعت إيصال التحويل', wallet: '01XXXXXXXXX' },
  { id: 'instapay', label: 'إنستاباي', hint: 'حوّل المبلغ وابعت إيصال التحويل', wallet: 'XXXX@instapay' },
] as const;

export type Item = { id: string; name: string; price: number; desc?: string; image?: string };
export type Category = { id: string; label: string; note?: string; cover?: string; items: Item[] };

export const CATEGORIES: Category[] = [
  {
    id: 'sandwiches', label: 'الساندوتشات', cover: sand,
    items: [
      { id: 's1', name: 'كفتة', price: 60, image: kofta },
      { id: 's2', name: 'شيش', price: 75 },
      { id: 's3', name: 'طرب', price: 80 },
      { id: 's4', name: 'سجق مشوي', price: 75 },
      { id: 's5', name: 'سجق اسكندراني', price: 70 },
      { id: 's6', name: 'كبدة مشوي', price: 65 },
      { id: 's7', name: 'كبدة اسكندراني', price: 60 },
      { id: 's8', name: 'جريلد تشيكن', price: 80, image: chicken },
      { id: 's9', name: 'كباب', price: 90, image: steak },
      { id: 's10', name: 'ستيك', price: 90 },
    ],
  },
  {
    id: 'hawawshi', label: 'الحواوشي',
    items: [
      { id: 'h1', name: 'حواوشي كلاسيك', price: 85 },
      { id: 'h2', name: 'حواوشي مكس جبن', price: 105 },
      { id: 'h3', name: 'حواوشي كبير', price: 115 },
      { id: 'h4', name: 'حواوشي سجق', price: 125 },
      { id: 'h5', name: 'حواوشي سجق كبير', price: 135 },
      { id: 'h6', name: 'حواوشي تركي مدخن', price: 120 },
    ],
  },
  {
    id: 'meals', label: 'الوجبات', cover: hero,
    note: 'كل الوجبات بتتقدم مع ٢ عيش وسلطة خضراء وطحينة',
    items: [
      { id: 'm1', name: 'وجبة كفتة', price: 130, desc: 'أرز مع ٢ سيخ كفتة', image: plate2 },
      { id: 'm2', name: 'وجبة شيش', price: 160, desc: 'أرز مع ٦ قطع شيش', image: plate1 },
      { id: 'm3', name: 'وجبة جريلد تشيكن', price: 160, desc: 'أرز مع ٣ قطع تشيكن', image: plate1 },
      { id: 'm4', name: 'وجبة مكس جريل', price: 190, desc: 'أرز مع ٣ قطع شيش مع جريلد تشيكن مع ١ كفتة', image: plate2 },
    ],
  },
  {
    id: 'extras', label: 'الإضافات',
    items: [
      { id: 'e1', name: 'سلطة خضراء', price: 10 },
      { id: 'e2', name: 'سلطة طحينة', price: 15 },
      { id: 'e3', name: 'خيار مخلل', price: 10 },
      { id: 'e4', name: 'دقوس', price: 15 },
      { id: 'e5', name: 'صوص باربيكيو', price: 20 },
      { id: 'e6', name: 'صوص رانش', price: 20 },
      { id: 'e7', name: 'باكت فرايز', price: 30 },
      { id: 'e8', name: 'ويسكي حلال', price: 10 },
      { id: 'e9', name: 'في كولا', price: 25 },
      { id: 'e10', name: 'مياه', price: 10 },
      { id: 'e11', name: 'نبيذ حلال', price: 20 },
    ],
  },
];

/** بانر الرئيسية + العروض. أضف عرض جديد في المصفوفة وهيظهر لوحده. */
export const HERO = { tag: 'من منيو بريسكي', title: 'الاختيار صعب؟ هتختار انهي؟', sub: 'وجبات الأرز مع الجريل', image: hero, to: '/c/meals' };
export const OFFERS: { id: string; tag: string; title: string; priceNote?: string; image?: string; to?: string }[] = [
  { id: 'o1', tag: 'واكلين الجو', title: 'ساندوتشات مشوية طازجة', priceNote: 'تبدأ من ٦٠ ج', image: sand, to: '/c/sandwiches' },
  // مكان لعرض أو كود خصم حقيقي: امسح التعليق وعدّل
  // { id: 'o2', tag: 'خصم', title: '...', priceNote: '...' },
];

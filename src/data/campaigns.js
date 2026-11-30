import { LIST } from './campaignList'

// Campaigns. Amounts are in USD.
//   campaigns: 30 real campaigns from tasharuky.com, for the campaigns page (see campaignList.js)
//   featured:  the 13 shown in the landing page's row, in this order, with shorter names and their own
//              hand-cropped photos (/public/campaigns); their amounts come from the same list, so the
//              two always agree.

export const campaigns = LIST.map(([id, image, sector, name, text, goal, raised, backers]) => ({ id, image, sector, name, text, goal, raised, backers }))

const byId = new Map(campaigns.map((c) => [c.id, c]))

// id, photo, sector, short name, one line on it
const pick = (id, photo, sector, name, text) => ({ ...byId.get(id), image: `/campaigns/${photo}.webp`, sector, name, text })

export const featured = [
  pick(293, 'water', 'الطوارئ والأزمات', 'سقيا وحياة', 'تأمين مياه الشرب للأسر النازحة في غزة'),
  pick(316, 'safety', 'الأمن الغذائي', 'عطاء وأمان', 'لنواصل الدعم للأسر النازحة في غزة'),
  pick(51, 'winter', 'الطوارئ والأزمات', 'معًا لشتاء أكثر دفئًا', 'إغاثة الأطفال والأسر النازحة في غزة'),
  pick(66, 'orphans', 'الحماية', 'إكفلني', 'دعم وكفالة 500 يتيم في غزة'),
  pick(150, 'grt', 'الطوارئ والأزمات', 'فريق إنقاذ غزة', 'الاستجابة الطارئة لفريق الإنقاذ في غزة'),
  pick(183, 'students', 'التعليم والتدريب', 'كفالة 1000 طالب', 'إغاثة وكفالة طلاب فقدوا بيوتهم في غزة'),
  pick(340, 'quran', 'التعليم والتدريب', 'بقاء النور', 'كفالة محفّظي القرآن واستمرار حلقات الذكر لطلاب غزة'),
  pick(237, 'million', 'الأمن الغذائي', 'مليون لتر مياه', 'حملة مليون لتر مياه لأجل غزة'),
  pick(287, 'together', 'الأمن الغذائي', 'معًا نواصل العطاء', 'إغاثة الأسر في غزة والسودان واليمن'),
  pick(137, 'tents', 'التعليم والتدريب', 'فصول وخيم تعليمية', 'فصول وخيم تعليمية لأطفال غزة'),
  pick(343, 'belong', 'الحماية', 'ننتمي معًا', 'الاحتياجات الأساسية لذوي الاحتياجات الخاصة في غزة'),
  pick(36, 'mushaf', 'التعليم والتدريب', 'المصحف الشريف في أفريقيا', 'توفير المصحف الشريف في أفريقيا'),
  pick(203, 'medicine', 'التعليم والتدريب', 'التعليم حياة', 'دعم طلاب الطب في غزة لمستقبل صحي واعد'),
]

// the sectors, most campaigns first
export const sectors = [...campaigns.reduce((m, c) => m.set(c.sector, (m.get(c.sector) || 0) + 1), new Map())]
  .sort((a, b) => b[1] - a[1])
  .map(([name, count]) => ({ name, count }))

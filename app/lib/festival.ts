// ─── 10. Istanbul International Zumba Festival — sabit bilgiler ──────────────
// Kaynak: @istanbulzumbafestival Instagram paylaşımları (Kasım–Aralık 2026).
// Festival bilgisi değişirse sadece bu dosyayı güncellemek yeterli.

export const WHATSAPP_NUMBER = '905337743572'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/** Sayaç hedefi: Welcome Party günü (7 Mayıs 2027, İstanbul saati) */
export const FESTIVAL_START = '2027-05-07T00:00:00+03:00'

export const INSTAGRAM_URL = 'https://www.instagram.com/istanbulzumbafestival'

export type Localized = { tr: string; en: string }

export interface ProgramDay {
  day: Localized
  date: Localized
  title: Localized
  detail: Localized
}

export const PROGRAM: ProgramDay[] = [
  {
    day: { tr: 'Cuma', en: 'Friday' },
    date: { tr: '7 Mayıs', en: 'May 7' },
    title: { tr: 'Welcome Party', en: 'Welcome Party' },
    detail: {
      tr: 'Dünyanın dört bir yanından gelen dansçılarla tanışma gecesi.',
      en: 'The opening night where dancers from all over the world meet.',
    },
  },
  {
    day: { tr: 'Cumartesi', en: 'Saturday' },
    date: { tr: '8 Mayıs', en: 'May 8' },
    title: { tr: 'Master Class & Night Party', en: 'Master Classes & Night Party' },
    detail: {
      tr: 'Gün boyu uluslararası eğitmenlerle master class, gece parti.',
      en: 'Master classes with international presenters all day, party at night.',
    },
  },
  {
    day: { tr: 'Pazar', en: 'Sunday' },
    date: { tr: '9 Mayıs', en: 'May 9' },
    title: { tr: 'Master Class & Night Party', en: 'Master Classes & Night Party' },
    detail: {
      tr: 'İkinci festival günü: yeni eğitmenler, yeni koreografiler, yine gece parti.',
      en: 'Day two: new presenters, new choreographies and another night party.',
    },
  },
  {
    day: { tr: 'Pazartesi', en: 'Monday' },
    date: { tr: '10 Mayıs', en: 'May 10' },
    title: { tr: 'Pool Party & Boat Party', en: 'Pool Party & Boat Party' },
    detail: {
      tr: 'Master class’lar, havuz partisi ve 10. yıla özel tekne partisi.',
      en: 'Master classes, a pool party and the 10th anniversary boat party.',
    },
  },
]

export interface Presenter {
  name: string
  country?: Localized
  /** ISO 3166 ülke kodları (public/flags/<kod>.svg) — kayan şeritte bayrak */
  flags?: string[]
  /** Öne çıkan özel konuklar büyük kartla gösterilir */
  featured?: boolean
  note?: Localized
  /** Festivalin Instagram'da paylaştığı poster (public/images/presenters) */
  poster?: string
  /** Instagram kullanıcı adı (festival paylaşımlarında etiketlenen) */
  instagram?: string[]
}

export const HOST: Presenter = {
  name: 'Atakan Uğurlu (ATA)',
  country: { tr: 'Türkiye', en: 'Türkiye' },
  flags: ['tr'],
  note: { tr: 'Festival kurucusu', en: 'Festival founder' },
  poster: '/images/presenters/atakan-ugurlu.jpg',
  instagram: ['ata_dans_fitness'],
}

const P = (file: string) => `/images/presenters/${file}.jpg`

export const PRESENTERS: Presenter[] = [
  { name: 'William Flores', country: { tr: 'İsveç', en: 'Sweden' }, flags: ['se'], featured: true, poster: '/images/presenters/william-flores.jpg', instagram: ['williamflores'] },
  { name: 'ZES Steve Boedt', country: { tr: 'Belçika', en: 'Belgium' }, flags: ['be'], featured: true, poster: '/images/presenters/steve-boedt.jpg', instagram: ['steveboedt'] },
  { name: 'Sisters Chiara & Maria', country: { tr: 'Almanya', en: 'Germany' }, flags: ['de'], featured: true, poster: '/images/presenters/sisters.jpg', instagram: ['chiara.thesisters', 'maria.thesisters'] },
  { name: 'ZES Jeff Nishi', country: { tr: 'Japonya', en: 'Japan' }, flags: ['jp'], poster: P('jeff-nishi'), instagram: ['nishijeff'] },
  { name: 'ZES Luca De Nigro', country: { tr: 'İtalya', en: 'Italy' }, flags: ['it'], poster: P('luca-de-nigro'), instagram: ['lucadenigrozes'] },
  { name: 'NRP Hee', country: { tr: 'Güney Kore', en: 'South Korea' }, flags: ['kr'], poster: P('nrp-hee'), instagram: ['zumba_seungheejo'] },
  { name: 'Karina Rocha', country: { tr: 'Brezilya', en: 'Brazil' }, flags: ['br'], poster: P('karina-rocha'), instagram: ['karinarochadance'] },
  { name: 'ZJ Gülen Arzuman', country: { tr: 'Türkiye', en: 'Türkiye' }, flags: ['tr'], poster: P('gulen-arzuman'), instagram: ['zjgulen'] },
  { name: 'ZJ George', country: { tr: 'Dubai, BAE', en: 'Dubai, UAE' }, flags: ['ae'], poster: P('zj-george'), instagram: ['zj_george'] },
  { name: 'Suzy', country: { tr: 'ABD', en: 'USA' }, flags: ['us'], poster: P('suzy'), instagram: ['zumba.suzy'] },
  { name: 'Damla Amanat', country: { tr: 'Türkiye / Almanya', en: 'Türkiye / Germany' }, flags: ['tr', 'de'], poster: P('damla-amanat'), instagram: ['damla.amanat'] },
  { name: 'Dan Puche', country: { tr: 'İspanya', en: 'Spain' }, flags: ['es'], poster: P('dan-puche'), instagram: ['dan_puche'] },
  { name: 'Anna', country: { tr: 'Rusya', en: 'Russia' }, flags: ['ru'], poster: P('anna'), instagram: ['anna_voitsehovich'] },
  { name: 'Keti', country: { tr: 'Gürcistan', en: 'Georgia' }, flags: ['ge'], poster: P('keti'), instagram: ['zketevan'] },
  { name: 'Miguel Valentin', country: { tr: 'Dominik Cumhuriyeti', en: 'Dominican Republic' }, flags: ['do'], poster: P('miguel-valentin'), instagram: ['miguel__valentin_'] },
  { name: 'William Estudante', country: { tr: 'Brezilya', en: 'Brazil' }, flags: ['br'], poster: P('william-estudante'), instagram: ['williamestudante'] },
  { name: 'Henry Hernandez', country: { tr: 'Kolombiya', en: 'Colombia' }, flags: ['co'], poster: P('henry-hernandez'), instagram: ['henry7hernandez'] },
  { name: 'Saer Jose', country: { tr: 'Yunanistan', en: 'Greece' }, flags: ['gr'], poster: P('saer-jose'), instagram: ['saerjose'] },
  { name: 'Ivan Ligart', country: { tr: 'Macaristan', en: 'Hungary' }, flags: ['hu'], poster: P('ivan-ligart'), instagram: ['ivan_ligart'] },
  // DJ Amine için festival henüz poster paylaşmadı → kartta festival logosu gösterilir
  { name: 'DJ Amine', country: { tr: 'İtalya', en: 'Italy' }, flags: ['it'] },
]

/** Henüz açıklanmamış sürpriz isim sayısı (Damla Amanat açıklandı → 1) */
export const SURPRISE_COUNT = 1

export const HIGHLIGHTS: Localized[] = [
  { tr: '10. yıla özel konserler', en: 'Exclusive 10th anniversary concerts' },
  { tr: 'DJ performansları', en: 'Spectacular DJ performances' },
  { tr: 'Uluslararası özel konuk eğitmenler', en: 'Special international guest presenters' },
  { tr: '10. yıl sürpriz yarışmaları', en: 'Anniversary surprise competitions' },
  { tr: 'Canlı şovlar', en: 'Incredible live shows' },
  { tr: 'Temalı geceler', en: 'Crazy themed experiences' },
  { tr: '10. yıla özel tekne partisi', en: 'A special anniversary boat party' },
]

export const LINEUP_POSTER = '/images/presenters/lineup-2027.jpg'

/** İsimdeki unvan kısaltmasının açıklaması */
export function presenterTitle(name: string): Localized | null {
  const p = name.split(' ')[0]
  if (p === 'ZES') return { tr: 'Zumba Education Specialist — Zumba eğitmenlerini yetiştiren uzman eğitmen', en: 'Zumba Education Specialist — trains and licenses Zumba instructors' }
  if (p === 'ZJ') return { tr: 'Zumba Jammer — Zumba için resmi koreografi hazırlayan eğitmen', en: 'Zumba Jammer — creates official choreography for Zumba' }
  if (p === 'NRP') return { tr: 'Zumba Next Rising Presenter — Zumba’nın yükselen sunucu programından', en: 'Zumba Next Rising Presenter — from Zumba’s rising presenter programme' }
  if (p === 'DJ') return { tr: 'Festival DJ’i — master class ve gece partilerinde müzik', en: 'Festival DJ — music for master classes and night parties' }
  return null
}

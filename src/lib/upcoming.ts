/**
 * 尚未舉行的下一屆賽事。
 *
 * 為什麼要有這張表：medals.json 的 editions 只在賽事「辦完」後才有資料，
 * 所以「下一個大賽是什麼」無法從現有資料推導，必須另外宣告。
 *
 * 🚨 每一筆都附來源與查證日期（CORE R2）。日期沒查到就寫 null，
 *    NEVER 憑印象填 —— 寧可顯示「日期未定」，也不要給一個錯的倒數。
 *    主辦單位常改期（見下方 2030 亞運），所以每次動到本檔都要重查。
 */

export type Upcoming = {
  series: string
  year: number
  /** 中文賽事名，顯示用 */
  label: string
  city: string
  /** 開幕日 YYYY-MM-DD；日期尚未公布時為 null */
  firstDay: string | null
  lastDay: string | null
  /** 日期是否僅為暫定（主辦或 IOC 尚未最終確認） */
  provisional?: boolean
  /** 日期未定時顯示的說明 */
  note?: string
  source: string
  checkedAt: string
}

export const UPCOMING: Upcoming[] = [
  {
    series: 'universiade',
    year: 2027,
    label: '世界大學運動會',
    city: '忠清',
    firstDay: '2027-08-01',
    lastDay: '2027-08-12',
    source: 'FISU（fisu.net）與英文維基百科 2027 Summer World University Games',
    checkedAt: '2026-12-23',
  },
  {
    series: 'summer-olympics',
    year: 2028,
    label: '夏季奧林匹克運動會',
    city: '洛杉磯',
    firstDay: '2028-07-14',
    lastDay: '2028-07-30',
    source: 'LA28 官方新聞稿（la28.org）',
    checkedAt: '2026-12-23',
  },
  {
    series: 'winter-olympics',
    year: 2030,
    label: '冬季奧林匹克運動會',
    city: '法國阿爾卑斯',
    firstDay: '2030-02-01',
    lastDay: '2030-02-17',
    provisional: true,
    note: '日期為 IOC 公布的預定期程，尚未最終確認',
    source: 'olympics.com French Alps 2030',
    checkedAt: '2026-12-23',
  },
  {
    series: 'asian-games',
    year: 2030,
    label: '亞洲運動會',
    city: '杜哈',
    firstDay: null,
    lastDay: null,
    note: '日期未定。2026 年 10 月卡達官方表示，若亞奧理事會調整奧運資格賽程，不排除延到 2031 年',
    source: 'Khaleej Times／NST 2026-10 報導；亞奧理事會尚未公布正式日期',
    checkedAt: '2026-12-23',
  },
]

/** 今天之後最近一個「日期已確定」的賽事；都沒有就回 undefined */
export function nextEvent(now = new Date()): Upcoming | undefined {
  const today = now.toISOString().slice(0, 10)
  return UPCOMING.filter((u) => u.firstDay && u.firstDay > today).sort((a, b) =>
    (a.firstDay as string).localeCompare(b.firstDay as string),
  )[0]
}

/** 距離開幕還有幾天（向上取整）；日期未定回 null */
export function daysUntil(u: Upcoming, now = new Date()): number | null {
  if (!u.firstDay) return null
  const start = new Date(u.firstDay + 'T00:00:00Z').getTime()
  const today = new Date(now.toISOString().slice(0, 10) + 'T00:00:00Z').getTime()
  return Math.max(0, Math.round((start - today) / 864e5))
}

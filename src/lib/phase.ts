/**
 * 賽事生命週期：即將開始 → 進行中 → 回顧
 *
 * 由來（2026-12-22 Sting 裁定）：2026 愛知亞運 10/04 就閉幕，但到 12 月首頁還掛著
 * 「即時獎牌數」、進度條、「本屆 vs 上屆同進度」，而且每天還在向維基百科抓一個
 * 三個月前就結束的賽事。**一個過期的模式沒有退場，比版面太滿嚴重得多** ——
 * 它讓人覺得這個站沒有人在顧。
 *
 * 判準用「獎牌數幾天沒變」而不是「過了閉幕日」，因為：
 *  - 賽事可能延期、加賽、改期，寫死日期一樣會過期；
 *  - 「資料不再變動」才是「這個賽事對讀者已經結束」的真正訊號。
 */

/** 獎牌數停止變動幾天後切到回顧模式 */
export const STALE_DAYS = 4

export type Phase = 'upcoming' | 'live' | 'review'

export type PhaseInfo = {
  phase: Phase
  /** 資料已經幾天沒有變動 */
  staleDays: number
  /** 為什麼判成這個 phase，顯示在頁面上讓讀者知道不是壞掉 */
  reason: string
}

type Args = {
  /** 賽事開幕日 YYYY-MM-DD */
  firstDay: string
  /** 維基獎牌表最後一次編輯時間（ISO） */
  asOf: string
  /** 已頒發金牌數 */
  goldsAwarded: number
  /** 總金牌項目數 */
  totalEvents: number
}

export function eventPhase({ firstDay, asOf, goldsAwarded, totalEvents }: Args, now = new Date()): PhaseInfo {
  const today = now.toISOString().slice(0, 10)
  const staleDays = Math.floor((now.getTime() - new Date(asOf).getTime()) / 864e5)

  if (today < firstDay) {
    return { phase: 'upcoming', staleDays, reason: '賽事尚未開幕' }
  }

  // 金牌全部頒完 = 一定結束了，不必等 4 天
  if (totalEvents > 0 && goldsAwarded >= totalEvents) {
    return { phase: 'review', staleDays, reason: '所有金牌項目都已完成' }
  }

  if (staleDays >= STALE_DAYS) {
    return {
      phase: 'review',
      staleDays,
      reason: `獎牌數已 ${staleDays} 天沒有變動（超過 ${STALE_DAYS} 天即視為結束）`,
    }
  }

  return { phase: 'live', staleDays, reason: '獎牌數持續更新中' }
}

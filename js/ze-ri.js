/**
 * Ze Ri (ngày tốt / xấu) scoring for Lịch Việt.
 * Uses @lichta/core APIs — see docs/rules.md for school conventions.
 */
import {
  getDayTaboos,
  getDayThanSat,
  getTrucIndex,
  getTrucName,
  getTrucQuality,
  getTrucQualityIndex,
  isAuspiciousDay,
} from "https://cdn.jsdelivr.net/npm/@lichta/core/+esm";

/** @typedef {'general' | 'wedding' | 'opening' | 'moving' | 'travel' | 'groundbreaking'} PurposeId */

/**
 * @type {ReadonlyArray<{ id: PurposeId, label: string, hint: string }>}
 */
export const PURPOSES = Object.freeze([
  { id: "general", label: "Chung", hint: "Hoàng Đạo · Trực · ngày kỵ" },
  { id: "wedding", label: "Cưới hỏi", hint: "Ưu tiên Hoàng Đạo, tránh ngày kỵ" },
  { id: "opening", label: "Khai trương", hint: "Ưu tiên Trực tốt + Hoàng Đạo" },
  { id: "moving", label: "Nhập trạch", hint: "Tránh kỵ nhật, thích Trực Thành/Khai" },
  { id: "travel", label: "Xuất hành", hint: "Hoàng Đạo, tránh Trực Phá/Nguy" },
  { id: "groundbreaking", label: "Động thổ", hint: "Tránh kỵ nhật mạnh" },
]);

/**
 * @param {PurposeId} purposeId
 * @param {{ jd: number, lunar: import('@lichta/core').LunarDate }} day
 */
export function scoreDay(purposeId, day) {
  const { jd, lunar } = day;
  const thanSat = getDayThanSat(jd);
  const hoangDao = isAuspiciousDay(jd);
  const trucIndex = getTrucIndex(jd);
  const trucName = getTrucName(trucIndex);
  const trucQualityIndex = getTrucQualityIndex(trucIndex);
  const trucQuality = getTrucQuality(trucIndex);
  const taboos = getDayTaboos(lunar);

  let score = 0;
  /** @type {string[]} */
  const reasons = [];

  // Hoàng Đạo / Hắc Đạo (Thần Sát ngày)
  if (hoangDao || thanSat.isAuspicious) {
    score += purposeId === "general" ? 2 : 3;
    reasons.push(`${thanSat.fullName || thanSat.name} (Hoàng Đạo)`);
  } else {
    score -= purposeId === "general" ? 2 : 3;
    reasons.push(`${thanSat.fullName || thanSat.name} (Hắc Đạo)`);
  }

  // Trực — chỉ Phá/Nguy = xấu rõ; Thành/Khai = tốt rõ (per lichta)
  if (trucQualityIndex === 2) {
    score += 2;
    reasons.push(`Trực ${trucName} — ${trucQuality}`);
  } else if (trucQualityIndex === 0) {
    score -= 2;
    reasons.push(`Trực ${trucName} — ${trucQuality}`);
  } else {
    reasons.push(`Trực ${trucName} — ${trucQuality}`);
  }

  // Dân gian kỵ nhật
  if (taboos.hasTaboo) {
    const penalty =
      purposeId === "groundbreaking" || purposeId === "wedding" || purposeId === "moving"
        ? 4
        : 3;
    score -= penalty;
    reasons.push(`Phạm: ${taboos.tabooNames.join(", ")}`);
  }

  /** @type {'tot' | 'trung' | 'xau'} */
  let verdict = "trung";
  if (score >= 2) verdict = "tot";
  else if (score <= -2) verdict = "xau";

  // Hard avoid: any taboo for wedding / groundbreaking → never "tốt"
  if (
    taboos.hasTaboo &&
    (purposeId === "wedding" || purposeId === "groundbreaking") &&
    verdict === "tot"
  ) {
    verdict = "trung";
  }

  return {
    purposeId,
    score,
    verdict,
    thanSat,
    hoangDao,
    trucName,
    trucQuality,
    taboos,
    reasons,
  };
}

export function verdictLabel(verdict) {
  if (verdict === "tot") return "Tốt";
  if (verdict === "xau") return "Xấu";
  return "Trung";
}

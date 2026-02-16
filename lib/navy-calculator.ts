import { Gender } from "./types";

export function calculateNavyBodyFat(
  gender: Gender,
  heightCm: number,
  neckCm: number,
  waistCm: number,
  hipCm: number
): number {
  let bf: number;

  if (gender === Gender.Female) {
    bf =
      163.205 * Math.log10(waistCm + hipCm - neckCm) -
      97.684 * Math.log10(heightCm) -
      78.387;
  } else {
    bf =
      86.01 * Math.log10(waistCm - neckCm) -
      70.041 * Math.log10(heightCm) +
      36.76;
  }

  return Math.min(60, Math.max(2, Math.round(bf * 10) / 10));
}

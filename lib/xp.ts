export function levelFromXp(totalXp: number) {
  return Math.floor(totalXp / 500) + 1;
}

export function xpIntoLevel(totalXp: number) {
  return totalXp % 500;
}

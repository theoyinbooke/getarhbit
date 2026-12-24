const NUMBERS = ["None", "One", "Two", "Three", "Four", "Five", "Six"];

export function left(count: number, when = "") {
  return `${count ? `${NUMBERS[count]} left` : "All done"}${when}.`;
}

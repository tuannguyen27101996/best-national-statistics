let year = 2024;

export function getYear() {
  return year;
}

export function setYear(next) {
  const value = Number(next);
  if (!Number.isInteger(value) || value < 2015 || value > 2024) return;
  year = value;
}

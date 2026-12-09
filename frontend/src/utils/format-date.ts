// API ("15-10-2026") -> input[type="date"] ("2026-10-15")
export function toInputDate(apiDate: string): string {
  const parts = apiDate.split("-");
  if (parts.length === 3 && parts[0].length === 2 && parts[2].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return apiDate;
}

// input[type="date"] ("2026-10-15") -> API ("15-10-2026")
export function toApiDate(inputDate: string): string {
  const parts = inputDate.split("-");
  if (parts.length === 3 && parts[0].length === 4 && parts[2].length === 2) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return inputDate;
}

export function formatDate(date: string): string {
  const isoDate = toInputDate(date);
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

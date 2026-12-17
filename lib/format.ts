const INR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const NUMBER_2 = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const TIME_FMT = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const TIME_SECONDS_FMT = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const DATE_FMT = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const DATE_TIME_FMT = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

/** Currency in rupees (values are stored in rupees, never paise). */
export function formatCurrency(value: number) {
  return INR.format(value);
}

export function formatSignedCurrency(value: number) {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  return `${sign}${INR.format(Math.abs(value))}`;
}

export function formatNumber(value: number, digits = 2) {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatPrice(value: number) {
  return NUMBER_2.format(value);
}

export function formatSignedPercent(value: number, digits = 2) {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  return `${sign}${Math.abs(value).toFixed(digits)}%`;
}

export function formatVolume(value: number) {
  if (value <= 0) return "—";
  if (value >= 10_000_000) return `${(value / 10_000_000).toFixed(2)} Cr`;
  if (value >= 100_000) return `${(value / 100_000).toFixed(2)} L`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)} K`;
  return String(value);
}

export function formatTime(unixSeconds: number) {
  return TIME_FMT.format(new Date(unixSeconds * 1000));
}

export function formatTimeSeconds(unixSeconds: number) {
  return TIME_SECONDS_FMT.format(new Date(unixSeconds * 1000));
}

export function formatDate(unixSeconds: number) {
  return DATE_FMT.format(new Date(unixSeconds * 1000));
}

export function formatDateTime(unixSeconds: number) {
  return DATE_TIME_FMT.format(new Date(unixSeconds * 1000));
}

/** Relative label against a fixed reference timestamp (keeps mock data deterministic). */
export function formatAgo(unixSeconds: number, nowSeconds: number) {
  const diff = Math.max(0, nowSeconds - unixSeconds);
  if (diff < 60) return "Just now";
  if (diff < 3_600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86_400) return `${Math.floor(diff / 3_600)} hr ago`;
  return `${Math.floor(diff / 86_400)} d ago`;
}

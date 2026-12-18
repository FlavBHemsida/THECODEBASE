// Today's date as YYYY-MM-DD in the visitor's local time zone. toISOString()
// uses UTC, which gives yesterday's date for part of the night in Sweden.
export const localDateString = (d: Date = new Date()) => {
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
};

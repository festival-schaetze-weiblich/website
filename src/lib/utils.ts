export function isDateToday(value: Date | string): boolean {
  const date = new Date(value);
  const today = new Date();

  return (
    !isNaN(date.getTime()) &&
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

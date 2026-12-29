export function FormatDate(value) {
  
  const date = new Date(value);

    const day = date.getDate()
    const Month = date.toLocaleString("en-US", {month:"short"});
    const year = date.getFullYear();

    return `${Month} ${day} ${year}`;
}

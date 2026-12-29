export function FormatDate(value) {
  const date = new Date(value);

  const day = date.getDate();
  const Month = date.toLocaleString("en-US", { month: "short" });
  const year = date.getFullYear();

  return `${Month} ${day} ${year}`;
}

export function getInitials(fullName) {
  const parts = (fullName || "").trim().split(/\s+/); // array of full name separated
  const first = parts[0].charAt(0);
  const last = parts.length> 1 ? parts[parts.length-1].charAt(0) : ""

  return `${first}${last}`
}

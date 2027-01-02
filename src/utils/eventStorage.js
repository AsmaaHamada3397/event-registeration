import eventData from "../data/Data.json";

export const saveData = (data) => {
  localStorage.setItem("event-registration-portal-data", JSON.stringify(data));
};

export const getData = () => {
  try {
    const savedData = JSON.parse(
      localStorage.getItem("event-registration-portal-data"),
    );

    if (
      savedData?.speakers &&
      savedData?.ticketTypes &&
      savedData?.workshops &&
      savedData?.dietaryOptions
    ) {
      return savedData;
    }
  } catch {
    console.warn("Saved data is invalid.");
  }

  saveData(eventData);

  return eventData;
};

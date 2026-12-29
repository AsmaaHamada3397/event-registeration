
export default function TicketTypeCard({
    id,
  name,
  price,
  desc,
  benefits,
  isSelected,
  onSelect,
}) {

  return (
    <label
      className={`cursor-pointer p-3 md:p-4 rounded-lg flex justify-between items-center md:flex-col md:justify-start md:items-start   ${isSelected ? "border-2 border-primaryColor bg-lightBlue shadow-cardShadow" : "border border-borderColor bg-white"}`}
    >
      <div className="flex gap-2.5 md:flex-row-reverse items-center md:items-start md:justify-between md:pb-3 md:w-full ">
        <input
          type="radio"
          name="ticket-type"
          value={id}
          className="accent-primaryColor border-2 h-6 w-4"
          checked={isSelected}
          onChange={() => onSelect(id)}
        />

        <div>
          <label
            className={`font-semibold text-sm leading-5.25 ${isSelected ? "text-primaryColor!" : ""}`}
            htmlFor="ticket-type"
          >
            {name}
          </label>
          <div className="text-secondaryText! text-xs leading-4.5 ">
            <p className="text-secondaryText!">{desc}</p> 
            <span className="text-secondaryText! font-semibold">Benefits: </span>
            <span className="text-secondaryText!">{benefits.join(` , `)}</span>
          </div>
        </div>
      </div>

      <p
        className={`font-bold text-[15px] leading-[22.5px] lg:pt-3 mt-auto lg:border-t w-full md:border-borderColor ${isSelected ? "text-primaryColor!" : ""}`}
      >
       EGP {price}
      </p>
    </label>
  );
}

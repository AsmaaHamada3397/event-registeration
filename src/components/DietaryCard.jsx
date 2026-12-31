export default function DietaryCard({
  id,
  name,
  value,
  option,
  isSelected,
  onChange,
}) {
  return (
    <label
      htmlFor={id}
      className={`relative  rounded-lg p-2 lg:p-3 flex gap-2 items-center cursor-pointer  ${
        isSelected ? "ring-2  ring-primaryColor" : "border border-borderColor"
      }`}
    >
      <div className="sr-only xl:not-sr-only xl:flex xl:relative">
        <input
          type="radio"
          className={`peer cursor-pointer hover:text-none ${isSelected ? " accent-primaryColor" : "border border-borderColor"}  `}
          name={name}
          value={value}
          id={id}
          checked={isSelected}
          onChange={onChange}
        />

        
      </div>

      <p className="text-sm leading-5.25 mx-auto xl:mx-0 ">{option}</p>
    </label>
  );
}

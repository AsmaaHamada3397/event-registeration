export default function DietaryCard() {
  return (
    <label
      htmlFor=""
      className="border border-borderColor rounded-lg p-2 lg:p-3 flex gap-2 items-center"
      name=""
      value=""
    >
      <div className="hidden xl:flex">
        <input
          type="radio"
          className="peer appearance-none w-4 h-4 border border-borderColor rounded-full cursor-pointer "
        />
      </div>

      <p className="text-sm leading-5.25 mx-auto xl:mx-0 ">No preference</p>
    </label>
  );
}

import { MdCheck } from "react-icons/md";

export default function WorkShopCard({
  id,
  title,
  desc,
  isChecked,
  isSoldOut,
  price,
  available,
  onChange,
}) {
  return (
    <div
      className={`flex justify-between items-center p-3 md:p-3.5 lg:p-3.5 rounded-lg ${isChecked ? "ring-2 bg-lightBlue ring-primaryColor" : "ring ring-borderColor"} ${isSoldOut ? "border-borderColor bg-white opacity-50 " : " "}
"}`}
    >
      <div className="flex gap-2.75 items-center">
        <div className="relative shrink-0 w-5 h-5">
          <input
            type="checkbox"
            className={`peer appearance-none block w-5 h-5 rounded-md bg-white border border-borderColor  checked:bg-primaryColor checked:border-primaryColor ${isSoldOut ? "cursor-default" : "cursor-pointer"}`}
            disabled={isSoldOut}
            checked={isChecked}
            onChange={(e) => onChange(id, e.target.checked)}
          />

          <MdCheck className="hidden peer-checked:block absolute inset-0 w-5 h-5 p-0.5 pointer-events-none text-white! " />
        </div>
        <div>
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <p className="font-semibold lg:text-[15px] lg:leading-[22.5px] md:text-sm md:leading-5.25 text-[13px] leading-[19.5px] max-w-[80%] md:max-w-full">
              {title}
            </p>

            {isSoldOut && (
              <span className="bg-[#F59E0B1A] px-2 py-0.5 text-[#F59E0B] font-bold text-xs leading-4 flex justify-center items-center w-fit">
                SOLD OUT
              </span>
            )}
          </div>
          <p className="hidden lg:block text-secondaryText text-[13px] leading-[19.5px]">
            {desc}
          </p>
        </div>
      </div>

      <div>
        <p className={`font-bold text-[15px] leading-[22.5px] md:w-full w-22.5 ${isChecked ? "text-primaryColor" : "text-primaryText"}`}>
          {" "}
          {isSoldOut ? "Unavailable" : `+ EGP ${price}`}
        </p>
      </div>
    </div>
  );
}

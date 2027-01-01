import errorMark from "../assets/icons/error-mark.svg";

export default function Inputs({
  id,
  name,
  label,
  type,
  placeholder,
  register,
  error,
}) {
  return (
    <div className="flex flex-col gap-1 md:gap-1.5">
      <label htmlFor={id} className="font-medium text-sm leading-5.25">
        {label}
      </label>

      <input
        className={`md:px-3.5 md:py-2.5 px-3 py-2 border border-borderColor rounded-lg text-primaryText text-sm leading-5.25 md:text-[15px] md:leading-[22.5px] 
         outine-[1px] ${error ? "outline-secondaryColor" : "border border-borderColor"}`}
        type={type}
        id={id}
        placeholder={placeholder}
        {...register(name)}
      />
      {error && (
        <div className="flex gap-1 items-center">
          <div className="w-3 h-3 flex justify-center items-center">
            <img src={errorMark} alt="" />
          </div>
          <p className="text-secondaryColor text-xs leading-4.5 md:text-[13px] md:leading-[19.5px] font-medium">
            {error}
          </p>{" "}
        </div>
      )}
    </div>
  );
}

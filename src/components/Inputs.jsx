export default function Inputs({id , name , value , label , type, placeholder }) {
  return (
    <div className="flex flex-col gap-1 md:gap-1.5">
      <label htmlFor={id} className="font-medium text-sm leading-5.25">
        {label}
      </label>

      <input
        className="md:px-3.5 md:py-2.5 px-3 py-2 border border-borderColor rounded-lg text-primaryText text-sm leading-5.25 md:text-[15px] md:leading-[22.5px] "
        type={type}
        name={name}
        id={id}
        placeholder={placeholder}
      />
    </div>
  );
}

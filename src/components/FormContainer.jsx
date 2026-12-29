export default function FormContainer({ title, desc, children }) {
  return (
    <div className="bg-white border border-borderColor rounded-lg shadow-cardShadow container p-4 md:p-6">
      <div className="flex justify-between items-center pb-2 border-b border-borderColor">
        <p className="font-semibold text-lg leading-6.75 ">
          {title}
        </p>

        <p className="text-[13px] leading-[19.5px] text-secondaryText! hidden lg:block">
            {desc}
        </p>
      </div>

      <div className="pt-3 md:pt-4">{children}</div>
    </div>
  );
}

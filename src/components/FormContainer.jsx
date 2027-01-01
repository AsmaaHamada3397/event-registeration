export default function FormContainer({
  title,
  desc,
  badge,
  ticketType,
  children,
}) {
  
  return (
    <div className="bg-white border border-borderColor rounded-lg shadow-cardShadow container p-4 md:p-6">
      <div className="flex justify-between items-center pb-2 border-b border-borderColor">
        <p className="font-semibold text-lg leading-6.75 ">{title}</p>

        {desc && (
          <p className="text-[13px] leading-[19.5px] text-secondaryText! hidden lg:block">
            {desc}
          </p>
        )}

        {badge && (
          <div>
            <p className="bg-[#0596691A] text-[#059669] text-xs leading-4 font-semibold rounded-sm px-2 py-0.5 hidden lg:inline">
              {badge}
            </p>

            <p className="bg-[#0596691A] text-[#059669] text-xs leading-4 font-semibold rounded-sm px-2 py-0.5 hidden md:inline lg:hidden">
              {badge} • {ticketType}{" "}
            </p>

            <p className="bg-[#0596691A] text-[#059669] text-xs leading-4 font-semibold rounded-sm px-2 py-0.5 md:hidden">
              {ticketType}{" "}
            </p>
          </div>
        )}
      </div>

      <div className="pt-3 md:pt-4">{children}</div>
    </div>
  );
}

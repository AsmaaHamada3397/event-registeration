export default function Summary({
  name,
  company,
  email,
  ticketType,
  ticketPrice,
  workshops,
  dietary,
  benefits,
  workShopTotal,
  isSubmitting
}) {
  return (
    <div>
      <div className="lg:py-4 grid md:grid-cols-2 lg:grid-cols-1 space-y-2 md:space-y-4 lg:space-y-3 border-b border-borderColor">
        <div>
          <div className="flex justify-between items-center md:items-start md:flex-col">
            <span className="text-[13px] leading-[19.5px] md:text-xs  md:leading-4 text-secondaryText">
              Attendee
            </span>

            <div className="space-x-1">
              <span className="font-medium text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 ">
                {name}
              </span>

              {company && (
                <span className="hidden md:inline lg:hidden text-[13px] leading-[19.5px] md:text-sm md:leading-5.25">
                  ({company})
                </span>
              )}
            </div>
          </div>
          <p className="text-xs leading-4 text-secondaryText hidden lg:flex">
            {company}
          </p>
        </div>

        {/*company */}
        <div className=" md:hidden flex justify-between">
          <span className="text-[13px] leading-[19.5px] md:text-xs  md:leading-4 text-secondaryText">
            Company
          </span>
          <span className="font-medium text-[13px] leading-[19.5px] md:text-sm md:leading-5.25">
            {company}
          </span>
        </div>

        {/* Email */}
        <div className="flex justify-between items-center md:items-start md:flex-col">
          <span className="text-[13px] leading-[19.5px] md:text-xs  md:leading-4 text-secondaryText">
            Email
          </span>

          <div className="space-x-1">
            <span className="font-medium text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 ">
              {email}
            </span>
          </div>
        </div>

        {/* ticket type */}
        <div className="hidden  md:items-start md:flex md:flex-col lg:hidden">
          <span className="text-[13px] leading-[19.5px] md:text-xs  md:leading-4 text-secondaryText">
            Ticket Type {ticketPrice}
          </span>

          <div className="space-x-1">
            <span className="font-medium text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 ">
              {ticketType} ({ticketPrice}){" "}
            </span>
          </div>
        </div>

        {/*Dietary */}
        <div className="flex justify-between md:justify-normal items-center md:items-start md:flex-col">
          <span className="text-[13px] leading-[19.5px] md:text-xs  md:leading-4 text-secondaryText">
            Dietary
          </span>

          <div className="space-x-1">
            <span className="font-medium text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 ">
              {dietary}
            </span>
          </div>
        </div>
      </div>

      <div className="py-2.5 lg:py-4 border-b  border-borderColor">
        <div className="flex justify-between items-center  md:hidden lg:flex">
          <div className="pb-1.5 md:pb-2.5 w-full max-w-[70%]">
            <p className="lg:text-sm font-medium lg:leading-5.25 text-[13px] leading-[19.5px]">
              {ticketType ? `${ticketType} Ticket` : "No ticket selected"}
            </p>
            <p className="hidden lg:block text-[13px] leading-[19.5px] md:text-xs  md:leading-4 text-secondaryText">
              {benefits.join(` + `)}
            </p>
          </div>
          <p className="lg:text-sm font-semibold lg:leading-5.25 text-[13px] leading-[19.5px] ">
            EGP {ticketPrice}
          </p>
        </div>

        <div className="md:py-3 lg:p-0 space-y-1.5 lg:space-y-2.5">
          <p className="uppercase hidden  md:block font-semibold text-secondaryText text-xs leading-4 lg:tracking-[0.6px]">
            SELECTED WORKSHOPS
          </p>

          {workshops.map((workshop) => (
            <div key={workshop.id} className="flex justify-between">
              <p className="text-secondaryText md:text-primaryText text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 lg:text-secondaryText lg:w-full lg:max-w-[70%]">
                <span className="md:hidden">•</span> {workshop.name}
              </p>
              <p className="text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 text-secondaryText md:text-primaryText font-medium ">
                EGP {workshop.price}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="py-3 md:py-4 lg:pb-6 space-y-1.5 md:space-y-2">
        <div className="flex justify-between items-center lg:text-sm text-secondaryText lg:leading-5.25 text-[13px] leading-[19.5px]">
          <p className="">Ticket subtotal</p>
          <p>EGP {ticketPrice}</p>
        </div>

        <div className="flex justify-between items-center lg:text-sm text-secondaryText lg:leading-5.25 text-[13px] leading-[19.5px]">
          <p className="">Workshops subtotal</p>
          <p>EGP {workShopTotal}</p>
        </div>

        <div className="h-1 border-t border-borderColor"></div>

        <div className="flex justify-between items-center">
          <p className="text-[17px] leading-[25.5px] font-bold md:text-lg md:leading-6.75">
            Final Total
          </p>
          <p className="text-primaryColor  font-bold text-[17px] leading-[2 5.5px] md:text-lg leading-6.75">
            EGP {workShopTotal + ticketPrice}
          </p>
        </div>
      </div>

      <button
        disabled={isSubmitting}
        type="submit"
        className=" bg-primaryColor text-white text-[15px] font-semibold leading-[22.5px] md:text-base md:leading-6 py-2.75 md:py-3 w-full rounded-lg cursor-pointer scale-100 active:scale-95 transition ease-in-out duration-100 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Submitting..." : "Complete registration"}
      </button>
    </div>
  );
}

import { FormatDate } from "../utils/Formatting";
import Calendar from "../../src/assets/icons/calendar.svg";
import Location from "../../src/assets/icons/location.svg";

export default function Header() {
   const eventInfo = {
    id: "fe-summit-2026",
    name: "Frontend Engineering Summit 2026",
    date: "2026-11-14",
    startTime: "09:00",
    endTime: "17:30",
    venue: "Nile Tech Hub, Cairo",
    description:
      "A one-day conference focused on modern frontend engineering, product development, performance, and scalable web applications.",
  };
 
    return (
    <div className="container">
       <div className="bg-white border border-borderColor rounded-lg  lg:p-6 p-4 shadow-cardShadow">
        <div className="flex flex-col flex-wrap lg:flex-row justify-between lg:items-center">
          <div className="">
            <span className="bg-lightBlue text-primaryColor! text-xs leading-4 tracking-[0.6px] font-semibold uppercase px-2.5 py-1 rounded-sm">
              REGISTRATION OPEN
            </span>
            <h1 className="pt-1.25 font-semibold  text-2xl leading-7.5 md:text-[28px] md:leading-8.75 lg:text-[32px] lg:leading-10 break-all">
             {eventInfo.name}
            </h1>

            <p className="pt-0.75 text-secondaryText! md:text-[15px] md:leading-[22.5px] text-[13px] leading-[19.5px] pb-[12.75px] md:pb-4 lg:pb-0.75 break-all max-w-156.5">
             {eventInfo.description}
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center bg-[#F8FAFC] border border-borderColor p-3 md:p-3.5 lg:p-4 rounded-lg lg:gap-4 md:w-full xl:w-auto">
            <div className="flex items-center gap-2 py-[2.5px] md:w-1/2 xl:w-auto">
              <img src={Calendar} alt="calendar" className="w-4 pb-0.5" />

              <p className="font-medium text-sm leading-5.25">
                {FormatDate(eventInfo.date)}, {eventInfo.startTime}-
                {eventInfo.endTime}
              </p>
            </div>

            <div>
              <p className="text-borderColor! hidden xl:block">•</p>
            </div>

            <div className="flex items-center gap-2 py-[2.5px] md:w-1/2 xl:w-auto">
              <img src={Location} alt="calendar" className="w-4 pb-0.5" />

              <p className="font-medium text-sm leading-5.25">
               {eventInfo.venue}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

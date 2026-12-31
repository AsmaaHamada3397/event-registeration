import { getInitials } from "../utils/Formatting";

export default function SpeakerCard({ name, role, company, session }) {
 
  return (
    <div className="border border-borderColor bg-white shadow-cardShadow rounded-lg p-3 md:p-4 flex gap-3 ">


      <div className="bg-lightBlue w-9 h-9 md:w-10 md:h-10 flex justify-center items-center rounded-full text-primaryColor! uppercase font-bold text-xs leading-4 md:text-sm md:leading-5">
        {getInitials(name)}
      </div>

      <div>
        <p className="font-semibold text-sm leading-5.25 md:text-[15px] md:leading-[22.5px]">
          {name}
        </p>

        <p className="text-secondaryText! text-xs leading-4.5 md:text-[13px] md:leading-[19.5px] md:pb-[2.5px] lg:pb-[4.5px] hidden md:block">{role}</p>


        <p className="text-secondaryText! text-xs leading-4.5 md:text-[13px] md:leading-[19.5px] md:pb-[2.5px] lg:pb-[4.5px] md:hidden">
          {role} • {session}
        </p>

        <p className="text-primaryColor! text-xs leading-4.5 hidden md:block">
          {session}
        </p>
      </div>
    </div>
  );
}

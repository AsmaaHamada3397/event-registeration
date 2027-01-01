import { MdCheck } from "react-icons/md";
import errorMark from "../assets/icons/error-mark.svg"

export default function Terms({ register, error }) {
  return (
    <div className="container bg-white border border-borderColor rounded-lg p-4 md:p-6 shadow-cardShadow">
      <div className="flex gap-2.5 md:gap-3 items-center">
        <div className="relative shrink-0 w-5 h-5">
          <input
            {...register("terms")}
            type="checkbox"
            className={`peer appearance-none block w-5 h-5 rounded-md bg-white border border-borderColor  checked:bg-primaryColor checked:border-primaryColor `}
          />

          <MdCheck className="hidden peer-checked:block absolute inset-0 w-5 h-5 p-0.5 pointer-events-none text-white! " />
        </div>


        <p className="text-[13px] md:text-sm leading-[16.25px] md:leading-5.25 lg:leading-[22.75px]">
          I agree to the
          <span className="text-primaryColor border-b border-black cursor-pointer px-1">
            Summit Code of Conduct
          </span>
          <span className="hidden lg:inline">
            , cancellation policy, and consent to attendee credential
            verification.
          </span>
          <span className="hidden md:inline lg:hidden">
            and terms of registration.
          </span>
          <span className="inline md:hidden">and event terms.</span>
        </p>
      </div>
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

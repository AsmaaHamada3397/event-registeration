import Header from "./components/Header";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "./validations/schema";
import { Toaster, toast } from "sonner";

import errorMark from "./assets/icons/error-mark.svg";
import { getData, saveData } from "./utils/eventStorage";

// importing components
import SpeakerCard from "./components/SpeakerCard";
import FormContainer from "./components/FormContainer";
import TicketTypeCard from "./components/TicketTypeCard";
import WorkShopCard from "./components/WorkShopCard";
import Terms from "./components/Terms";
import DietaryCard from "./components/DietaryCard";
import Inputs from "./components/Inputs";
import Summary from "./components/Summary";

const App = () => {
  //react hook form
  const {
    register,
    watch,
    setValue,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      "first-name": "",
      "last-name": "",
      email: "",
      phone: "",
      company: "",
      ticketType: "",
      dietary: "",
      dietaryText: "",
      terms: false,
    },
  });

  console.log(errors);
  //mock data --------------------
  const [eventData, setEventData] = useState(getData);

  const {
    speakers,
    ticketTypes,
    workshops: workShops,
    dietaryOptions,
  } = eventData;
  //inputs data
  const inputsData = [
    {
      id: "first-name",
      label: "First Name",
      name: "first-name",
      type: "text",
      placeholder: "Enter your first name",
    },
    {
      id: "last-name",
      label: "Last Name",
      name: "last-name",
      type: "text",
      placeholder: "Enter your last name",
    },
    {
      id: "email",
      label: "Email address",
      name: "email",
      type: "email",
      placeholder: "Enter your Email",
    },
    {
      id: "phone",
      label: "Phone number",
      name: "phone",
      type: "tel",
      placeholder: "Enter your phone number",
    },
  ];

  //inputs logic -----------------------------

  //inputs state
  const selectedTicket = watch("ticketType");
  const dietary = watch("dietary");
  const [selectedWorkshops, setSelectedWorkshops] = useState([]);

  const ticket = ticketTypes.find((t) => t.id === selectedTicket);

  const chosenWorkshops = workShops.filter((w) =>
    selectedWorkshops.includes(w.id),
  );

  const dietaryText = watch("dietaryText");

  const dietarySummary =
    dietary === "Other" && dietaryText ? `Other - ${dietaryText}` : dietary;

  //functions

  const handleChange = (id, checked) => {
    setSelectedWorkshops((prev) =>
      checked ? [...prev, id] : prev.filter((item) => item !== id),
    );
  };

  const getWorkShopTotal = () => {
    let total = 0;
    chosenWorkshops.forEach((el, index) => {
      total += el.price;
    });

    return total;
  };

  const workShopTotal = getWorkShopTotal();

  const onSubmit = async (data) => {
    await new Promise((res) => setTimeout(res, 2000));

    // available places ??--------------
   const lastUpdate = getData();

const soldOut = lastUpdate.workshops.filter(
  (w) => selectedWorkshops.includes(w.id) && w.availableSeats === 0,
);

if (soldOut.length > 0) {
  setEventData(lastUpdate);
  setSelectedWorkshops((prev) =>
    prev.filter((id) => !soldOut.some((w) => w.id === id)),
  );
  toast.error(
    "This workshop is no longer available. Please choose another workshop.",
  );
  return;
}

    const registration = {
      ...data,
      dietaryText: data.dietary === "Other" ? data.dietaryText : undefined,
      workshops: chosenWorkshops.map((w) => ({ id: w.id, name: w.name })),
      total: ticket.price + workShopTotal,
    };

    const updatedWorkshops = eventData.workshops.map((w) => {
      if (selectedWorkshops.includes(w.id)) {
        return { ...w, availableSeats: w.availableSeats - 1 };
      }

      return w;
    });

    const updatedData = { ...eventData, workshops: updatedWorkshops };

    saveData(updatedData);
    setEventData(updatedData);

    toast.success("Registration completed successfully!");

    reset();
    setSelectedWorkshops([]);
  };
  //style-------------------------------------------------
  const placeholder =
    "placeholder:text-primaryText placeholder:text-sm placeholder:leading-5.25 md:placeholder:text-[15px] md:placeholder:leading-[22.5px]";

  return (
    <div className="min-h-screen flex flex-col items-center md:gap-6 gap-5 bg-[#F8FAFC] lg:p-12 md:p-8 p-5">
      <Toaster richColors position="top-center" />
      <Header />

      {/*speakers */}
      <div className="container">
        <div className="flex justify-between items-center pb-2.5 md:pb-3">
          <p className="font-semibold text-lg leading-6.75 flex gap-1 ">
            <span className="hidden md:block">Featured Speakers</span>{" "}
            <span className="block md:hidden">Speakers</span>
          </p>

          <p className="lg:text-sm lg:leading-5.25 text-secondaryText! md:text-[13px] md:leading-[19.5px] text-xs leading-4.5">
            <span className="text-secondaryText!">{speakers.length}</span>{" "}
            Keynote Sessions
          </p>
        </div>

        {/*grid cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-4">
          {speakers.map((speaker) => {
            return (
              <SpeakerCard
                key={speaker.id}
                name={speaker.name}
                role={speaker.role}
                company={speaker.company}
                session={speaker.session}
              />
            );
          })}
        </div>
      </div>

      {/* form */}
      <form
        className="grid container lg:grid-cols-12 gap-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="flex flex-col md:gap-6 gap-5 lg:col-span-8">
          {/*attendee info */}
          <div className="container">
            <FormContainer title="1. Attendee Info">
              <div className="px-4 md:px-6 pt-3 md:pt-4 pb-4 md:pb-6 space-y-3 md:sapce-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  {inputsData.map((input) => {
                    return (
                      <Inputs
                        key={input.id}
                        id={input.id}
                        label={input.label}
                        name={input.name}
                        type={input.type}
                        placeholder={input.placeholder}
                        register={register}
                        error={errors[input.name]?.message}
                      />
                    );
                  })}
                </div>
                <Inputs
                  id="company"
                  label="Company / Organization"
                  name="company"
                  type="text"
                  placeholder="Enter the company"
                  register={register}
                  error={errors.company?.message}
                />
              </div>
            </FormContainer>
          </div>
          {/* ticket type */}
          <div className="container">
            <FormContainer title="2. Ticket Type" desc="Select one option">
              <div className="grid md:grid-cols-3 gap-2.5 md:gap-3 lg:gap-4">
                {ticketTypes.map((type) => {
                  return (
                    <TicketTypeCard
                      id={type.id}
                      key={type.id}
                      name={type.name}
                      price={type.price}
                      desc={type.description}
                      benefits={type.benefits}
                      isSelected={selectedTicket === type.id}
                      onSelect={(id) =>
                        setValue("ticketType", id, { shouldValidate: true })
                      }
                    />
                  );
                })}
              </div>

              {errors.ticketType && (
                <div className="flex gap-1 items-center mt-2">
                  <div className="w-3 h-3 flex justify-center items-center">
                    <img src={errorMark} alt="" />
                  </div>
                  <p className="text-secondaryColor text-xs leading-4.5 md:text-[13px] md:leading-[19.5px] font-medium">
                    {errors.ticketType?.message}
                  </p>{" "}
                </div>
              )}
            </FormContainer>
          </div>
          {/*workshops */}
          <div className="container">
            <FormContainer
              title="3. Workshops"
              desc="Optional add-on practical tracks"
            >
              <div className="flex flex-col gap-2.5 md:gap-3">
                {workShops.map((workshop) => {
                  return (
                    <WorkShopCard
                      id={workshop.id}
                      key={workshop.id}
                      title={workshop.name}
                      price={workshop.price}
                      available={workshop.availableSeats}
                      isSoldOut={workshop.availableSeats === 0}
                      isChecked={selectedWorkshops.includes(workshop.id)}
                      onChange={handleChange}
                    />
                  );
                })}
              </div>
            </FormContainer>
          </div>
          {/*dietary preference */}
          <div className="container">
            <FormContainer title="4. Dietary Preference">
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 lg:gap-3">
                  {dietaryOptions.map((el, index) => {
                    return (
                      <DietaryCard
                        key={el}
                        id={`option-${index}`}
                        name="dietary"
                        value={el}
                        option={el}
                        isSelected={dietary === el}
                        onChange={(e) =>
                          setValue("dietary", e.target.value, {
                            shouldValidate: true,
                          })
                        }
                      />
                    );
                  })}
                </div>

                {dietary === "Other" && (
                  <div className="flex flex-col gap-1.5">
                    <p className="text-[13px] font-medium leading-[19.5px] md:text-sm md:leading-5.25">
                      Specify dietary restriction / allergies
                    </p>
                    <input
                      {...register("dietaryText")}
                      type="text"
                      placeholder="No nuts"
                      className={`md:px-3.5 md:py-2.5 px-3 py-2 border border-borderColor rounded-lg text-primaryText text-sm leading-5.25 md:text-[15px] md:leading-[22.5px]  ${placeholder}`}
                    />

                    {errors.dietaryText && (
                      <div className="flex gap-1 items-center">
                        <div className="w-3 h-3 flex justify-center items-center">
                          <img src={errorMark} alt="" />
                        </div>
                        <p className="text-secondaryColor text-xs leading-4.5 md:text-[13px] md:leading-[19.5px] font-medium">
                          {errors.dietaryText?.message}
                        </p>{" "}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </FormContainer>
          </div>
          <Terms register={register} error={errors.terms?.message} />{" "}
        </div>

        <div className="lg:col-span-4">
          <FormContainer
            title="Registration Summary"
            badge={ticket ? "1 Ticket" : "No ticket"}
            ticketType={ticket?.name}
          >
            <Summary
              name={`${watch("first-name") || ""} ${watch("last-name") || ""}`}
              company={watch("company")}
              email={watch("email")}
              dietary={dietarySummary}
              ticketType={ticket?.name}
              ticketPrice={ticket?.price || 0}
              benefits={ticket?.benefits || []}
              workshops={chosenWorkshops}
              workShopTotal={workShopTotal}
              isSubmitting={isSubmitting}
            />
          </FormContainer>
        </div>
      </form>
    </div>
  );
};

export default App;

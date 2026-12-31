import Header from "./components/Header";
import { use, useState } from "react";
import { MdCheck } from "react-icons/md";

import SpeakerCard from "./components/SpeakerCard";
import FormContainer from "./components/FormContainer";
import TicketTypeCard from "./components/TicketTypeCard";
import WorkShopCard from "./components/WorkShopCard";
import Terms from "./components/Terms";
import DietaryCard from "./components/DietaryCard";
import Inputs from "./components/Inputs";

const App = () => {
  const [selectedTicket, setSelectedTicket] = useState("standard");

  const [dietary, setDietary] = useState("No preference");

  const [selectedWorkshops, setSelectedWorkshops] = useState([]);

  const speakers = [
    {
      id: 1,
      name: "Omar Hassan",
      role: "Staff Frontend Engineer",
      company: "Nova Labs",
      session: "Building Frontends That Scale",
    },
    {
      id: 2,
      name: "Sara Adel",
      role: "Product Engineer",
      company: "Orbit",
      session: "From UI Requirements to Product Decisions",
    },
    {
      id: 3,
      name: "Youssef Samir",
      role: "Web Performance Engineer",
      company: "Velocity",
      session: "Performance Beyond Lighthouse Scores",
    },
    {
      id: 4,
      name: "Laila Mansour",
      role: "Design Systems Lead",
      company: "Northstar",
      session: "Design Systems That Developers Actually Use",
    },
    {
      id: 5,
      name: "Hussein Farag",
      role: "Engineering Manager",
      company: "Atlas Cloud",
      session: "Frontend Delivery Without Chaos",
    },
    {
      id: 6,
      name: "Mona Nader",
      role: "Accessibility Specialist",
      company: "Inclusive Web Co.",
      session: "Accessible Interfaces in Real Product Teams",
    },
    {
      id: 7,
      name: "Khaled Amin",
      role: "Senior Angular Engineer",
      company: "Helio Apps",
      session: "Scaling Angular Applications",
    },
    {
      id: 8,
      name: "Nadine Sherif",
      role: "React Consultant",
      company: "BrightLayer",
      session: "State Management Decisions in 2026",
    },
    {
      id: 9,
      name: "Tamer Ibrahim",
      role: "Frontend Platform Engineer",
      company: "CoreStack",
      session: "Internal Tooling for Faster Teams",
    },
    {
      id: 10,
      name: "Farida Salem",
      role: "QA Automation Engineer",
      company: "TestPilot",
      session: "Testing User Journeys That Matter",
    },
  ];

  const ticketTypes = [
    {
      id: "student",
      name: "Student",
      price: 350,
      description: "For currently enrolled students",
      benefits: ["Conference access", "Lunch", "Digital materials"],
    },
    {
      id: "standard",
      name: "Standard",
      price: 650,
      description: "Full conference access",
      benefits: [
        "Conference access",
        "Lunch",
        "Digital materials",
        "Networking session",
      ],
    },
    {
      id: "vip",
      name: "VIP",
      price: 1100,
      description: "Premium conference experience",
      benefits: [
        "Conference access",
        "Lunch",
        "Digital materials",
        "Networking session",
        "VIP seating",
        "Speaker meetup",
      ],
    },
  ];

  const workShops = [
    {
      id: "performance",
      name: "Frontend Performance Lab",
      price: 200,
      capacity: 25,
      availableSeats: 8,
    },
    {
      id: "testing",
      name: "Practical Frontend Testing",
      price: 150,
      capacity: 30,
      availableSeats: 0,
    },
    {
      id: "architecture",
      name: "Component Architecture Workshop",
      price: 250,
      capacity: 20,
      availableSeats: 3,
    },
    {
      id: "accessibility",
      name: "Accessible Forms Clinic",
      price: 180,
      capacity: 24,
      availableSeats: 6,
    },
    {
      id: "design-systems",
      name: "Design Systems Implementation",
      price: 220,
      capacity: 22,
      availableSeats: 9,
    },
    {
      id: "react-state",
      name: "React State Patterns",
      price: 210,
      capacity: 28,
      availableSeats: 12,
    },
    {
      id: "angular-rxjs",
      name: "Angular and RxJS Workflows",
      price: 190,
      capacity: 20,
      availableSeats: 4,
    },
    {
      id: "api-ui",
      name: "API-Driven UI Architecture",
      price: 240,
      capacity: 18,
      availableSeats: 0,
    },
    {
      id: "deployment",
      name: "Frontend Deployment Checklist",
      price: 160,
      capacity: 30,
      availableSeats: 2,
    },
    {
      id: "ux-writing",
      name: "UX Writing for Forms",
      price: 130,
      capacity: 26,
      availableSeats: 10,
    },
  ];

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

  const handleChange = (id, checked) => {
    setSelectedWorkshops((prev) =>
      checked ? [...prev, id] : prev.filter((item) => item !== id),
    );
  };

  const placeholder =
    "placeholder:text-primaryText placeholder:text-sm placeholder:leading-5.25 md:placeholder:text-[15px] md:placeholder:leading-[22.5px]";

  const dietaryOptions = ["No preference", "Vegetarian", "Vegan", "Other"];

  return (
    <div className="min-h-screen flex flex-col items-center md:gap-6 gap-5 bg-[#F8FAFC] lg:p-12 md:p-8 p-5">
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
      <div className="grid container lg:grid-cols-12 gap-6">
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
                      onSelect={setSelectedTicket}
                    />
                  );
                })}
              </div>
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
                        onChange={(e) => setDietary(e.target.value)}
                      />
                    );
                  })}
                </div>

                <div className="flex flex-col gap-1.5">
                  <p className="text-[13px] font-medium leading-[19.5px] md:text-sm md:leading-5.25">
                    Specify dietary restriction / allergies
                  </p>
                  <input
                    type="text"
                    placeholder="No nuts"
                    className={`md:px-3.5 md:py-2.5 px-3 py-2 border border-borderColor rounded-lg text-primaryText text-sm leading-5.25 md:text-[15px] md:leading-[22.5px]  ${placeholder}`}
                  />
                </div>
              </div>
            </FormContainer>
          </div>

          <Terms />
        </div>

        <div className="lg:col-span-4">
          <FormContainer
            title="Registration Summary"
            badge="1 Ticket"
            ticketType="VIP"
          >
            <div className="lg:py-4 grid md:grid-cols-2 lg:grid-cols-1 space-y-2 md:space-y-4 lg:space-y-3 border-b border-borderColor">
              <div>
                <div className="flex justify-between items-center md:items-start md:flex-col">
                  <span className="text-[13px] leading-[19.5px] md:text-xs  md:leading-4 text-secondaryText">
                    Attendee
                  </span>

                  <div className="space-x-1">
                    <span className="font-medium text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 ">
                      Mahmoud Taha
                    </span>
                    <span className="hidden md:inline lg:hidden text-[13px] leading-[19.5px] md:text-sm md:leading-5.25">
                      (Rafiq Labs)
                    </span>
                  </div>
                </div>
                <p className="text-xs leading-4 text-secondaryText hidden lg:flex">
                  Rafiq Labs
                </p>
              </div>

              {/*company */}
              <div className=" md:hidden flex justify-between">
                <span className="text-[13px] leading-[19.5px] md:text-xs  md:leading-4 text-secondaryText">
                  Company
                </span>
                <span className="font-medium text-[13px] leading-[19.5px] md:text-sm md:leading-5.25">
                  Rafiq Labs
                </span>
              </div>

              {/* Email */}
              <div className="flex justify-between items-center md:items-start md:flex-col">
                <span className="text-[13px] leading-[19.5px] md:text-xs  md:leading-4 text-secondaryText">
                  Email
                </span>

                <div className="space-x-1">
                  <span className="font-medium text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 ">
                    mahmoud@example.com
                  </span>
                </div>
              </div>

              {/* ticket type */}
              <div className="hidden  md:items-start md:flex md:flex-col lg:hidden">
                <span className="text-[13px] leading-[19.5px] md:text-xs  md:leading-4 text-secondaryText">
                  Ticket Type (EGP 1100)
                </span>

                <div className="space-x-1">
                  <span className="font-medium text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 ">
                    VIP Access (EGP 1100){" "}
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
                    No nuts
                  </span>
                </div>
              </div>
            </div>

            <div className="py-2.5 lg:py-4 border-b  border-borderColor">
              <div className="flex justify-between items-center  md:hidden lg:flex">
                <div className="pb-1.5 md:pb-2.5">
                  <p className="lg:text-sm font-medium lg:leading-5.25 text-[13px] leading-[19.5px]">
                    VIP Ticket
                  </p>
                  <p className="hidden lg:block text-[13px] leading-[19.5px] md:text-xs  md:leading-4 text-secondaryText">
                    Full access + Lounge pass
                  </p>
                </div>
                <p className="lg:text-sm font-semibold lg:leading-5.25 text-[13px] leading-[19.5px]">
                  EGP 1100
                </p>
              </div>

              <div className="md:py-3 lg:p-0 space-y-1.5 lg:space-y-2.5">
                <p className="uppercase hidden  md:block font-semibold text-secondaryText text-xs leading-4 lg:tracking-[0.6px]">
                  SELECTED WORKSHOPS
                </p>

                <div className="flex justify-between">
                  <p className="text-secondaryText md:text-primaryText text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 lg:text-secondaryText">
                    {" "}
                    <span className="md:hidden">•</span> Frontend Performance
                    Lab
                  </p>
                  <p className="text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 text-secondaryText md:text-primaryText font-medium">
                    EGP 200
                  </p>
                </div>
                <div className="flex justify-between">
                  <p className="text-secondaryText md:text-primaryText text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 lg:text-secondaryText">
                    {" "}
                    <span className="md:hidden">•</span> Frontend Performance
                    Lab
                  </p>
                  <p className="text-[13px] leading-[19.5px] md:text-sm md:leading-5.25 text-secondaryText md:text-primaryText font-medium">
                    EGP 200
                  </p>
                </div>
              </div>
            </div>

            <div className="py-3 md:py-4 lg:pb-6 space-y-1.5 md:space-y-2">
              <div className="flex justify-between items-center lg:text-sm text-secondaryText lg:leading-5.25 text-[13px] leading-[19.5px]">
                <p className="">Ticket subtotal</p>
                <p>EGP 200</p>
              </div>

              <div className="flex justify-between items-center lg:text-sm text-secondaryText lg:leading-5.25 text-[13px] leading-[19.5px]">
                <p className="">Workshops subtotal</p>
                <p>EGP 200</p>
              </div>

              <div className="h-1 border-t border-borderColor"></div>

              <div className="flex justify-between items-center">
                <p className="text-[17px] leading-[25.5px] font-bold md:text-lg md:leading-6.75">
                  Final Total
                </p>
                <p className="text-primaryColor  font-bold text-[17px] leading-[2 5.5px] md:text-lg leading-6.75">
                  EGP 1550
                </p>
              </div>
            </div>

            <button className="bg-primaryColor text-white text-[15px] font-semibold leading-[22.5px] md:text-base md:leading-6 py-2.75 md:py-3 w-full rounded-lg">
              Complete registration
            </button>
          </FormContainer>
        </div>
      </div>
    </div>
  );
};

export default App;

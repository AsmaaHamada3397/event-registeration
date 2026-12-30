import Header from "./components/Header";
import { use, useState } from "react";
import { MdCheck } from "react-icons/md";

import SpeakerCard from "./components/SpeakerCard";
import FormContainer from "./components/FormContainer";
import TicketTypeCard from "./components/TicketTypeCard";
import WorkShopCard from "./components/WorkShopCard";
import Terms from "./components/Terms";
import DietaryCard from "./components/DietaryCard";

const App = () => {
  const [selectedTicket, setSelectedTicket] = useState("standard");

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
            <FormContainer title="1. Attendee Info">1</FormContainer>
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
                  
                  <DietaryCard/>
                  <DietaryCard/>
                  <DietaryCard/>
                  <DietaryCard/>

                </div>
              </div>
            </FormContainer>
          </div>

          <Terms />
        </div>

        <div className="lg:col-span-4">kjhkj</div>
      </div>
    </div>
  );
};

export default App;

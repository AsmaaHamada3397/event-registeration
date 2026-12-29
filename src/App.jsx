import Header from "./components/Header";
import { useState } from "react";

import SpeakerCard from "./components/SpeakerCard";
import FormContainer from "./components/FormContainer";
import TicketTypeCard from "./components/TicketTypeCard";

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

  return (
    <div className="min-h-screen flex flex-col items-center md:gap-6 gap-5 bg-[#F8FAFC] lg:p-12 md:p-8 p-5">
      <Header />

      {/*speakers */}
      <div className="container">
        <div className="flex justify-between items-center pb-2.5 md:pb-3">
          <p className="font-semibold text-lg leading-6.75 flex gap-1 ">
            <span className="hidden md:block">Featured</span>{" "}
            <span> Speakers</span>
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

          <div className="container">
            <FormContainer
              title="3. Workshops"
              desc="Optional add-on practical tracks"
            >
              3
            </FormContainer>
          </div>

          <div className="container">
            <FormContainer title="4. Dietary Preference">4</FormContainer>
          </div>
        </div>

        <div className="lg:col-span-4">kjhkj</div>
      </div>
    </div>
  );
};

export default App;

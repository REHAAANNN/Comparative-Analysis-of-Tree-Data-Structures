import Image from "next/image";
import { Roboto_Condensed } from "next/font/google";

const Robo = Roboto_Condensed();

const team = [
  {
    name: "name 1",
    role: "Team Leader",
    img: "/abc.jpeg",
    desc: "Leads the team and coordinates all project activities with a passion for futuristic tech.",
  },
  {
    name: "name 2",
    role: "Frontend Developer",
    img: "/abc.jpeg",
    desc: "Designs and implements stunning user interfaces with a sci-fi flair.",
  },
  {
    name: "name 3",
    role: "Backend Developer",
    img: "/abc.jpeg",
    desc: "Builds robust APIs and ensures seamless data flow across the galaxy.",
  },
  {
    name: "name 4",
    role: "Data Analyst",
    img: "/abc.jpeg",
    desc: "Analyzes data structures and optimizes algorithms for interstellar performance.",
  },
];

const About = () => {
  return (
    <div className={`relative w-[100vw] min-h-[100vh] flex flex-col items-center ${Robo.className}`}>
      {/* Sci-fi background */}
      <div className="absolute inset-0 bg-cover bg-center bg-[url('/bg.jpg')] z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e1e26]/80 to-[#2d1b4e]/80 z-10"></div>
      <div className="relative z-20 w-full max-w-5xl mt-16 mb-16 p-8 rounded-3xl bg-white/5 backdrop-blur-md shadow-2xl">
        <h1 className="text-5xl font-bold text-center text-[#7DD3FC] mb-10 tracking-widest">
          Meet the Team
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {team.map((member, idx) => (
            <div key={idx} className="flex items-center bg-white/70 rounded-2xl shadow-lg p-4 hover:scale-105 transition-transform duration-200">
              <div className="relative w-32 h-32 mr-6">
                <Image src={member.img} alt={member.name} fill className="rounded-[8px] object-cover" />
              </div>
              <div>
                <h2 className="text-2xl font-bold ">{member.name}</h2>
                <h3 className="text-lg text-cyan-700 mb-2">{member.role}</h3>
                <p className="text-gray-700">{member.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-lg text-white">
            We are a passionate team dedicated to exploring and visualizing data structures with a futuristic approach.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;



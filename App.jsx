
import { motion } from "framer-motion";

export default function App() {
  const skills = {
    Embedded: ["STM32","ESP32","Arduino","PIC","PCB Design","Embedded C"],
    IoT:["GSM","GPS","MQTT","ThingSpeak","Blynk","UART","SPI","I2C"],
    Programming:["C","Python","MATLAB","Linux","Git"],
  };

  const projects = [
    {title:"BreathX Smart Inhaler",desc:"IoT-enabled smart inhaler with rescue dosage reminders, cloud connectivity and patient analytics."},
    {title:"Smart Safety Belt Buckle",desc:"GPS/GSM emergency safety device with SOS alerts and real-time tracking."},
    {title:"Wireless Power Transfer",desc:"Ultrasonic wireless charging research for mobile devices."},
    {title:"AI Medical Diagnosis System",desc:"Healthcare AI project developed during TechSaksham internship."},
    {title:"Smart Agriculture Platform",desc:"IoT solution for precision farming and irrigation."},
    {title:"Blind Assistance Device",desc:"Obstacle detection and voice guidance using Arduino & ESP32."},
  ];

  const experience = [
    ["Co-Founder","V2V Tech","Jul 2025 - Present"],
    ["Project Intern","TechSaksham","Feb 2025 - Apr 2025"],
    ["IoT Intern","Emertxe Information Technologies","Jul 2024 - Sep 2024"],
    ["Embedded Systems & IoT Intern","SURE TRUST","Apr 2024"],
    ["Embedded Systems Intern","Emertxe Information Technologies","Feb 2024"],
    ["IoT Intern","IXAR Robotic Solutions","Dec 2023 - Jan 2024"],
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="bg-gradient-to-r from-blue-900 to-cyan-600 py-24">
        <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="max-w-6xl mx-auto px-6">
          <h1 className="text-6xl font-bold">V. Siva Rami Reddy</h1>
          <p className="text-2xl mt-4 font-semibold">
            Co-Founder at V2V Tech | Integrated Ph.D. Research Scholar
          </p>
          <p className="mt-3 text-lg">
            Product Innovator | IoT, Embedded Systems & Smart Technologies
          </p>
          <p className="mt-6 max-w-3xl text-slate-100">
            Building intelligent embedded systems for Healthcare, Agriculture,
            Safety and Smart Technologies through practical engineering and innovation.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="mailto:sivaramireddy.v2v@gmail.com" className="bg-white text-black px-6 py-3 rounded-xl">Contact</a>
            <a href="https://www.linkedin.com/in/sivaramireddy-venna" className="border px-6 py-3 rounded-xl">LinkedIn</a>
            <a href="https://portfolio-1ltp.vercel.app/" className="border px-6 py-3 rounded-xl">Portfolio</a>
          </div>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-slate-300 leading-8">
          I am the Co-Founder of V2V Tech and an Integrated Ph.D. Research Scholar
          passionate about Embedded Systems, IoT, AI-powered healthcare, Smart Agriculture,
          Wireless Power Transfer and Product Development. My mission is to transform
          innovative ideas into affordable, real-world solutions.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([k,v])=>(
            <div key={k} className="bg-slate-900 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-4">{k}</h3>
              <div className="flex flex-wrap gap-2">
                {v.map(s=><span key={s} className="bg-cyan-700 px-3 py-1 rounded-full">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8">Experience</h2>
        <div className="space-y-4">
          {experience.map(e=>(
            <div key={e[0]} className="bg-slate-900 rounded-xl p-5">
              <h3 className="font-bold text-xl">{e[0]}</h3>
              <p>{e[1]}</p>
              <p className="text-slate-400">{e[2]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(p=>(
            <motion.div whileHover={{scale:1.04}} key={p.title} className="bg-slate-900 p-6 rounded-2xl">
              <h3 className="font-bold text-xl">{p.title}</h3>
              <p className="text-slate-300 mt-3">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-3xl font-bold mb-5">Education</h2>
          <ul className="space-y-4">
            <li>Integrated Ph.D. in ECE • Kalasalingam University (2026–2030)</li>
            <li>B.Tech in ECE • Kalasalingam University (2023–2026)</li>
            <li>Diploma in ECE • Diviseema Polytechnic (2020–2023)</li>
          </ul>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-5">Achievements</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Co-Founder – V2V Tech</li>
            <li>Integrated Ph.D. Research Scholar</li>
            <li>IUCEE Student Member</li>
            <li>IETE Student Member</li>
            <li>Multiple Embedded & IoT Internships</li>
          </ul>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-10 text-center text-slate-400">
        <p>V. Siva Rami Reddy</p>
        <p>sivaramireddy.v2v@gmail.com | +91 6302779701</p>
        <p>Building Deep-Tech Solutions for a Better Tomorrow.</p>
      </footer>
    </div>
  );
}

import { FaRegEdit } from "react-icons/fa";
import { FaRobot } from "react-icons/fa6";
import { FaArrowUp } from "react-icons/fa";

export default function HowItWorks() {
  const steps = [
    { icon: <FaRegEdit size={28} className="text-blue-600" />, title: "Input", desc: "Enter your product or service details" },
    { icon: <FaRobot size={28} className="text-blue-600" />, title: "AI", desc: "GrowthAI generates your ad" },
    { icon: <FaArrowUp size={28} className="text-blue-600" />, title: "Output", desc: "You get high-converting ads instantly" }
  ];

  return (
    <section className="py-16 bg-white">
      <h2 className="text-3xl font-semibold text-center mb-10">How It Works</h2>
      <div className="flex flex-col md:flex-row justify-center gap-10 px-6">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center text-center max-w-xs">
            <div className="bg-blue-100 p-4 rounded-lg">{step.icon}</div>
            <h3 className="mt-4 font-semibold text-lg">{step.title}</h3>
            <p className="text-gray-600 mt-2">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

import { FaMagic, FaChartLine, FaFileExport } from "react-icons/fa";

export default function KeyFeatures() {
  const features = [
    { 
      icon: <FaMagic size={28} className="text-blue-600" />, 
      title: "AI Creative Generator", 
      desc: "Instant ad copy ideas using AI" 
    },
    { 
      icon: <FaChartLine size={28} className="text-blue-600" />, 
      title: "Headline Optimizer", 
      desc: "Test and improve your ad headlines" 
    },
    { 
      icon: <FaFileExport size={28} className="text-blue-600" />, 
      title: "Export Ad Formats", 
      desc: "Download ads in multiple formats" 
    }
  ];

  return (
    <section className="py-16 bg-white">
      <h2 className="text-3xl font-semibold text-center mb-10">Key Features</h2>
      <div className="flex flex-col md:flex-row justify-center gap-10 px-6">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="flex flex-col items-center text-center max-w-xs transform transition duration-300 hover:scale-105 hover:shadow-lg hover:bg-blue-50 rounded-lg p-4"
          >
            <div className="bg-blue-100 p-4 rounded-lg">{feature.icon}</div>
            <h3 className="mt-4 font-semibold text-lg">{feature.title}</h3>
            <p className="text-gray-600 mt-2">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

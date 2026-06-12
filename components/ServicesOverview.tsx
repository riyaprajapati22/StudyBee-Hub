const services = [
  { icon: "📚", title: "Homework Help" },
  { icon: "📑", title: "Assignments" },
  { icon: "📊", title: "Project Reports" },
  { icon: "🎓", title: "Dissertation & Thesis" },
  { icon: "📝", title: "Research Paper Writing" },
  { icon: "📖", title: "Case Study Analysis" },
  { icon: "✍️", title: "Essay Writing" },
  { icon: "🎨", title: "PPTs & Presentations" },
  { icon: "💻", title: "Programming Help" },
  { icon: "📈", title: "Data Analysis" },
  { icon: "🔍", title: "Proofreading & Editing" },
  { icon: "📋", title: "Referencing (APA/MLA)" },
];
  
  export default function ServicesOverview() {
    return (
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
  
          <div className="text-center">
            <span className="bg-pink-100 text-pink-600 px-4 py-2 rounded-full font-medium">
              ✨ Our Services
            </span>
  
            <h2 className="font-luxury text-5xl font-bold mt-6 text-gray-900">
              Academic Assistance Made Easy
            </h2>
  
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              We provide comprehensive academic support to help
              students excel in their studies with confidence.
            </p>
          </div>
  
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mt-16">
  
          {services.map((service) => (
  <div
    key={service.title}
    className="bg-white border border-pink-400 rounded-3xl p-6 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
  >
    <div className="text-4xl mb-4">
      {service.icon}
    </div>

    <h3 className="font-semibold text-gray-800 text-lg">
      {service.title}
    </h3>
  </div>
))}
        
  
          </div>
  
        </div>
      </section>
    );
  }
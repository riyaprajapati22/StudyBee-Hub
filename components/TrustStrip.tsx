const items = [
    "🔒 100% Confidential",
    "⭐ Quality Assured",
    "⏰ On-Time Delivery",
    "🎧 24/7 Support",
    "💰 Affordable Pricing",
  ];
  
  export default function TrustStrip() {
    return (
      <section className="bg-gray-900 py-10">
        <div className="max-w-7xl mx-auto px-6">
  
          <div className="grid md:grid-cols-5 gap-6 text-center">
  
            {items.map((item) => (
              <div
                key={item}
                className="text-white font-semibold text-lg"
              >
                {item}
              </div>
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }
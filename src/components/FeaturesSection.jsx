import React from "react";
import { Truck, CheckCircle, Smile } from "lucide-react";

function FeaturesSection() {
  const features = [
    {
      icon: Truck,
      title: "Free Worldwide Shipping",
      description: "Free delivery on orders over $50",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      borderColor: "border-blue-200"
    },
    {
      icon: CheckCircle,
      title: "Refund Guarantee",
      description: "30-day money back guarantee",
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
      borderColor: "border-green-200"
    },
    {
      icon: Smile,
      title: "Happy Customers",
      description: "Over 10,000 satisfied readers",
      bgColor: "bg-yellow-50",
      iconColor: "text-yellow-600",
      borderColor: "border-yellow-200"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose BookChimp?</h2>
          <p className="text-xl text-gray-600">We're committed to providing the best book shopping experience</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className={`group ${feature.bgColor} ${feature.borderColor} border-2 rounded-3xl p-8 text-center hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 cursor-pointer`}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.iconColor} bg-white rounded-2xl shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;

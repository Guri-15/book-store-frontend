import React from "react";
import { BookOpen, Briefcase, Heart, Zap, Users, Gamepad2 } from "lucide-react";
import { Link } from "react-router-dom";

const CategoriesSection = () => {
  const categories = [
    {
      id: 1,
      name: "Fiction",
      icon: BookOpen,
      count: "2,500+ Books",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
    },
    {
      id: 2,
      name: "Business",
      icon: Briefcase,
      count: "1,800+ Books",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
    },
    {
      id: 3,
      name: "Romance",
      icon: Heart,
      count: "1,200+ Books",
      color: "from-red-500 to-pink-500",
      bgColor: "bg-red-50",
    },
    {
      id: 4,
      name: "Technology",
      icon: Zap,
      count: "900+ Books",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-50",
    },
    {
      id: 5,
      name: "Biography",
      icon: Users,
      count: "750+ Books",
      color: "from-green-500 to-teal-500",
      bgColor: "bg-green-50",
    },
    {
      id: 6,
      name: "Children",
      icon: Gamepad2,
      count: "1,500+ Books",
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-indigo-50",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Popular Categories
          </h2>
          <p className="text-xl text-gray-600">
            Explore our diverse collection of books across different genres
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Link
                key={category.id}
                to={`/shop?category=${category.name.toLowerCase()}`}
                className={`group ${category.bgColor} rounded-3xl p-6 text-center hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500 cursor-pointer border-2 border-transparent hover:border-white`}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="text-white" size={28} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 font-medium">
                  {category.count}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;

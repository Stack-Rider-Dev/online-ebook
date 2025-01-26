import React from 'react';

const CardComponent = () => {
  const cardContent = [
    {
      title: "Exclusive Book Collections",
      paragraph:
        "Discover curated collections featuring timeless classics, bestsellers, and hidden gems that inspire and educate readers of all ages.",
      buttonText: "Explore Now",
      image: "/assets/logo/books.png",
      bgColor: "bg-[#4B5563]", // Neutral, calm gray
      hoverColor: "hover:bg-[#6B7280]", // Lighter gray for hover
    },
    {
      title: "Partnering with Libraries",
      paragraph:
        "Through our collaboration with libraries worldwide, we bring unparalleled access to resources and tools for a fulfilling reading experience.",
      buttonText: "Learn More",
      image: "/assets/logo/library.png",
      bgColor: "bg-[#4B5563]", 
      hoverColor: "hover:bg-[#6B7280]", 
    },
  ];

  return (
    <div className="pt-10 pb-12 text-center px-4 md:px-0 bg-gray-100">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        Empowering Knowledge Through Partnerships
      </h1>
      <h2 className="text-lg text-gray-600 mb-10">
        Collaborating with leading organizations to enhance your reading journey.
      </h2>

      <div className="flex flex-wrap justify-center gap-8">
        {cardContent.map((card, index) => (
          <div
            key={index}
            className="bg-white text-gray-800 rounded-lg shadow-lg p-6 flex flex-col items-center w-full sm:w-80 md:w-96 h-80 transform transition-transform hover:scale-105"
          >
            <img src={card.image} alt={card.title} className="w-28 mb-4" />
            <h3 className="text-base font-semibold mb-2">{card.title}</h3>
            <p className="text-sm text-center text-gray-600">{card.paragraph}</p>
            <div
              className={`mt-auto ${card.bgColor} text-white font-medium text-center py-3 w-full rounded-b-lg cursor-pointer transition duration-300 ${card.hoverColor}`}
            >
              {card.buttonText}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardComponent;

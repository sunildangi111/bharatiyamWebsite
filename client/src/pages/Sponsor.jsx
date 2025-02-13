import React from "react";

const sponsors = [
  { id: 1, name: "Nivea", image: "images/nivea.png" },
  { id: 2, name: "Samsung", image: "images/samsung.png" },
  { id: 3, name: "IBM", image: "images/ibm.png" },
  { id: 4, name: "Domino's", image: "images/dominos.png" },
  { id: 5, name: "Indian Oil", image: "images/oil.png" },
  { id: 6, name: "SBI", image: "images/sbi.png" },
  { id: 7, name: "Red Bull", image: "images/redbull.png" },
  { id: 8, name: "Infosys", image: "images/Infosys.png" },
  { id: 9, name: "HP", image: "images/hp.png" },
  { id: 10, name: "Swiggy", image: "images/swiggy.png" },
  { id: 11, name: "Coca-Cola", image: "images/cocacola.png" },
  { id: 12, name: "HSBC", image: "images/hsbc.png" },
];

const SponsorsPage = () => {
  return (
    <div
      className="relative min-h-screen bg-cover"
      style={{
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('images/Sponsorbg.png')",
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="text-center pt-8 pt-20">
        <h1 className="text-4xl font-jersey-25 font-bold text-white uppercase mt-16">Sponsors</h1>
      </div>

      <div className="grid grid-cols-4 gap-4 px-4 py-8 mt-16">
        {sponsors.map((sponsor) => (
          <div key={sponsor.id} className="flex flex-col items-center mt-6 flex-wrap ">
            <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center p-2 flex-wrap overflow-hidden">
              <img
                src={sponsor.image}
                alt={sponsor.name}
                className="w-full h-full object-contain"
                style={{ mixBlendMode: "multiply" }}
              />
            </div>
            <div className="mt-2 bg-white px-4 py-1 rounded-full text-center shadow-md">
              <p className="text-sm font-medium">{sponsor.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SponsorsPage;
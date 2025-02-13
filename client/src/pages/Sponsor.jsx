import React from "react";



const SponsorsPage = () => {
    
    const sponsorLogos = Array.from({ length: 22 }, (_, i) => `/sponsors/pngwing.com (${i + 1}).png`);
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

    return (
        <div
            className="relative min-h-screen bg-cover"
            style={{
                backgroundImage: "url('images/SponsorBackground.png')",
                backgroundSize: "100% 100%",
                backgroundRepeat: "no-repeat",
            }}
        >
            <div className="text-center pt-8">
                <h1 className="text-4xl font-bold text-white uppercase">Sponsors</h1>
            </div>

            <div className="grid grid-cols-4 gap-4 px-4 py-8 mt-16">
                {sponsorLogos.map((sponsor) => (
                    <div key={sponsor.id} className="flex flex-col items-center mt-6">
                        <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center p-2">
                            <img
                                src={sponsor}
                                alt={"sponsor"}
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
        ))}
      </div>
    </div>
  );
};

export default SponsorsPage;

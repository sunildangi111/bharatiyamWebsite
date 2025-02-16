import React from "react";
import bvp from "../../assets/landing_page/bvp.png";

const About = () => {
  return (
    <div className="w-full text-white p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="container mx-auto max-w-5xl flex justify-center">
        <div className="flex flex-col lg:flex-row gap-0 items-center justify-center w-full h-min-90">
          {/* Left Text Box */}
          <div className="w-full h-full lg:w-1/2 bg-[#03ffff] rounded-2xl sm:rounded-3xl p-7 order-2 lg:order-1">
            <div className="text-black">
              <p className="text-xs py-2 sm:text-sm md:text-sm tracking-tighter sm:tracking-tighter leading-relaxed">
              BV(DU) COE, Pune, established in 1983, is a constituent unit of Bharati Vidyapeeth (Deemed to be University). It holds an A+ grade accreditation by NAAC (2017) and 'A' Grade University status from MHRD, GOI. It has been ranked among the Top 100 Universities in India for 8 consecutive years by NIRF and is currently in the 151-200 band in NIRF 2024.
              </p>
              <p className="text-xs sm:text-sm md:text-sm leading-relaxed">
                BV(DU) COE, Pune offers 11 UG, 8 PG, and doctoral programs across 8 disciplines. Its B.Tech. programs are NBA-accredited across four cycles. The Institution’s Innovation Council (IIC) holds a 3.5-star rating and ranks among the Top 150 IIC councils.
              </p>
              <p className="text-xs sm:text-sm md:text-sm leading-relaxed">
                
                The institute has been recognized and ranked by various reputed agencies, including India Today (18th nationally and 5th in the West Zone), Times of India (34th nationally), DATAQUEST (18th nationally, 11th among private institutions, and 3rd in the West Zone), Outlook (29th nationally), and IIRF (1st in Maharashtra and 2nd in the West Zone). Additionally, the DATAQUEST T-School Employability Index Survey ranked the institute 12th nationally, 8th among private institutions, and 4th in the West Zone. The institute has also been honored with the "Best Engineering Institute for Placement" award by The Institution of Engineers (India).
              </p>
            </div>
          </div>

          {/* Right Image Box */}
          <div className="w-full h-full lg:w-1/2 bg-[#ff4ac0] rounded-2xl sm:rounded-3xl p-7 order-2 lg:order-1">
            <h1 className="font-jersey-25 text-center tracking-wide text-3xl sm:text-5xl lg:text-6xl mb-0 lg:mb-0 text-black">
              About BV(DU)COEP
            </h1>
            <div className="overflow-hidden p-2 sm:p-8 md:p-10 lg:p-20">
              <img
                src={bvp}
                alt="Bhartiyam Logo"
                className="w-full transform scale-150 h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
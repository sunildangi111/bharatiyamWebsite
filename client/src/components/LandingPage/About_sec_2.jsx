import React from "react";
import bvp from "../../assets/landing_page/bvp.png";

const About = () => {
  return (
    <div className="w-full text-white p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="container mx-auto max-w-5xl flex justify-center">
        <div className="flex flex-col lg:flex-row gap-0 items-center justify-center w-full">
          {/* Left Text Box */}
          <div className="w-full lg:w-1/2 bg-[#03ffff] rounded-2xl sm:rounded-3xl p-7 order-2 lg:order-1">
            <div className="text-black">
              <p className="text-xs sm:text-sm md:text-sm tracking-tighter sm:tracking-normal leading-relaxed">
                Bharati Vidyapeeth (Deemed to be University) College of Engineering, Pune [BV(DU)COE, Pune]
                established in 1983, is a constituent unit of Bharati Vidyapeeth (Deemed to be University),
                Pune which is accredited to Grade A+ by NAAC in 2017 in its third cycle of accreditation.
                It has also been granted 'A' Grade University Status by MHRD, GOI, New Delhi and Ranked
                Among Top 100 Universities of India successively for 8 Years by NIRF, GOI (Ranked between
                band 151-200 in NIRF 24).
              </p>
              <p className="text-xs sm:text-sm md:text-sm leading-relaxed">
                BV(DU) COE, Pune offers 11 Graduates, 08 Postgraduates Programmes and Doctoral Programmes
                in 08 disciplines. B.Tech. Programmes are accredited by the National Board of Accreditation
                (NBA) in four cycles. Institution's Innovation Council (IIC) of BV(DU) COE has secured 3.5
                out of 5 stars and attained position in Top 150 IIC councils.
              </p>
              <p className="text-xs sm:text-sm md:text-sm leading-relaxed">
                Institute has received ranking by agencies such as India Today (18th at national, 5th in
                west zone), Times of India (34th at national), DATAQUEST (18th at national, 11th among
                private, 3rd in west zone), Outlook (29th at national), IIRF (1st in Maharashtra, 2nd in
                west zone), DATAQUEST T-School Employability Index Survey(12th at national, 8th among
                private, 4th in west zone) and Awarded with Best Engineering Institute for placement by
                The Institution of Engineers (India).
              </p>
            </div>
          </div>

          {/* Right Image Box */}
          <div className="w-full lg:w-1/2 bg-[#ff4ac0] rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 order-1 lg:order-2 mb-4 lg:mb-0">
            <h1 className="font-jersey-25 tracking-wide text-4xl sm:text-5xl lg:text-6xl mb-4 lg:mb-6 text-black">
              About bvucoep
            </h1>
            <div className="overflow-hidden bg-black p-4 sm:p-8 md:p-10 lg:p-20">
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
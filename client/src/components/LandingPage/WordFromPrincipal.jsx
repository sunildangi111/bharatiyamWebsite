import React from "react";

const WordFromPrincipal = () => {
  return (
    <div className="w-full max-w-6xl mx-auto py-20 p-4 flex flex-col gap-10">

      <div className="flex flex-col md:flex-row gap-0">
        {/* Principal's Photo Container */}
        <div className="w-full md:w-1/3 bg-gray-200 rounded-xl overflow-hidden">
          <div className="h-full w-full">
            <img
              src="https://firebasestorage.googleapis.com/v0/b/ampplex-4d487.appspot.com/o/sponsors%2F1613977366867%202.png?alt=media&token=a76523e9-76ee-4a73-a402-edea08d67c12"
              alt="Principal placeholder"
              className="w-full h-full object-cover"
              lazy="loading"
            />
          </div>
        </div>

        {/* Message Container */}
        <div className="w-full md:w-2/3 bg-pink-500 rounded-2xl p-6">
          <h2 className="text-5xl font-jersey-25 mb-4 text-black">
            A Word from the Principal
          </h2>

          <p className="text-black mb-6">
            "Education is not just about acquiring knowledge; it’s about building character, fostering creativity, and shaping the future."
            At Bhartiyam, we strive to create an environment where students grow academically, socially, and emotionally. Our aim is to nurture young minds into confident individuals who contribute positively to society. We believe that events like Bhartiyam foster teamwork, leadership, and creativity among students.
            Let this celebration be a reminder that learning can be fun, and growth happens beyond the classrooms.

            Wishing everyone an exciting and successful Bhartiyam!
          </p>

          <div className="text-right">
            <p className="text-black font-medium">From</p>
            <p className="text-black font-medium">Principal</p>
            <p className="text-black font-jersey-25 font-medium text-xl">Dr. Rajesh Prasad</p>
          </div>
        </div>
      </div>

      {/* Word From Vice Principal 1 */}

      <div className="flex flex-col md:flex-row gap-0">
        

        {/* Message Container */}
        <div className="w-full md:w-2/3 bg-[#03c0ff] rounded-2xl p-6">
          <h2 className="text-5xl font-jersey-25 mb-4 text-black">
            A Word from the Vice Principal
          </h2>

          <p className="text-black mb-6">
            "Every step you take today builds the path to your future."
            Bhartiyam is not just an event; it is a vibrant celebration of talent, unity, and culture. It provides a platform for students to express themselves, explore their creativity, and learn valuable life skills. I encourage each one of you to participate wholeheartedly and make the most of this opportunity.
            Together, let’s create memories that will last a lifetime.

            Best wishes to all participants!
          </p>

          <div className="text-right">
            <p className="text-black font-medium">From</p>
            <p className="text-black font-medium">Vice-Principal</p>
            <p className="text-black font-jersey-25 font-medium text-xl">Dr. Sachin Chavan 
            </p>
          </div>
        </div>

        {/* Principal's Photo Container */}
        <div className="w-full md:w-1/3 bg-gray-200 rounded-xl overflow-hidden">
          <div className="aspect-[3/3]">
            <img
              src="/images/viceprincipal/sachin.jpg"
              alt="Principal placeholder"
              className="w-full h-full object-cover"
              lazy="loading"
            />
          </div>
        </div>
      </div>

      {/* Word from Vice Principal 2 */}

      <div className="flex flex-col md:flex-row gap-0">
        {/* Principal's Photo Container */}
        <div className="w-full md:w-1/3 bg-gray-200 rounded-2xl overflow-hidden">
          <div className="h-full w-full">
            <img
              src="https://firebasestorage.googleapis.com/v0/b/ampplex-4d487.appspot.com/o/sponsors%2F1736095874679.png?alt=media&token=e7a1e618-5a64-488f-a88a-aea8df6063ec"
              alt="Principal placeholder"
              className="w-full h-full object-cover scale-125"
              lazy="loading"
            />
          </div>
        </div>

        {/* Message Container */}
        <div className="w-full md:w-2/3 bg-[#ff6d1f] rounded-2xl p-6">
          <h2 className="text-5xl font-jersey-25 mb-4 text-black">
            A Word from the Vice Principal
          </h2>

          <p className="text-black mb-6">
            "Great achievements are the result of passion, hard work, and teamwork."
            Bhartiyam is a celebration of diversity, talent, and the spirit of togetherness. It is an opportunity for our students to step out of their comfort zones, showcase their creativity, and build lifelong memories.
            I encourage every student to actively participate, support one another, and experience the joy of working as a team. Let this event inspire you to dream big and strive for excellence in every aspect of life.

            Wishing you all an unforgettable Bhartiyam!
          </p>

          <div className="text-right">
            <p className="text-black font-medium">From</p>
            <p className="text-black font-medium">Vice-Principal</p>
            <p className="text-black font-jersey-25 font-medium text-xl">Dr. Sunita Jadhav</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default WordFromPrincipal;

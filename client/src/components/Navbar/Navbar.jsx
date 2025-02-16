import logo from "../../assets/images/Logo/logoP.png"
export default function Navbar() {
    return (
        <>
            <div className="w-full px-10  flex flex-row justify-between items-center fixed mt-4">
                <svg className="relative" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 1800 100" fill="none">
                    <path d="M0 20C0 8.9543 8.95431 0 20 0H1780C1791.05 0 1800 8.95431 1800 20V80C1800 91.0457 1791.05 100 1780 100H1014.92C1003.87 100 994.915 91.0457 994.915 80V59.0988C994.915 48.0531 985.961 39.0988 974.915 39.0988H825.085C814.039 39.0988 805.085 48.0531 805.085 59.0988V80C805.085 91.0457 796.13 100 785.085 100H20C8.95434 100 0 91.0457 0 80V20Z" fill="#C33873" />
                    
                </svg>
                <div className="h-min-full left-14 absolute flex items-center pr-32 justify-evenly w-max-[50%] sm:text-[15px]  space-x-4 text-[5px] xl:space-x-20">
                    <a href="#" className="text-white font-semibold hover:underline">About</a>
                    <a href="#" className="text-white font-semibold hover:underline">Events</a>
                    <a href="#" className="text-white font-semibold hover:underline">Departments</a>
                    <a href="#" className="text-white font-semibold hover:underline">Clubs</a>
                </div>
                <div className="absolute top-7 bg-transparent rounded-t-3xl left-1/2 transform -translate-x-1/2 -top-2  px-4 py-1 rounded-md w-[11vw]  ">

                    <img className="w-full h-full object-contain" src={logo} alt="" srcset="" />
                </div>
                <div className=" h-full right-14 space-x-4 absolute flex pl-32 justify-evenly items-center w-max-1/2 sm:text-[15px] md:text-sm text-[5px] xl:space-x-20">
                    <a href="#" className="text-white font-semibold hover:underline">Sponsor</a>
                    <a href="#" className="text-white font-semibold hover:underline">Team</a>
                    <a href="#" className="text-white font-semibold hover:underline">Schedule</a>
                    <a href="#" className="text-white font-semibold hover:underline">Register</a>
                </div>
            </div>
        </>

    );
}

import { NavLink } from "react-router-dom";
import './Education.css'

function Education(){
    return(
        <div className="h-screen overflow-hidden">
            
            <div className="p-4 z-10 bg-blue-950 flex justify-between shadow-xl ">
            <NavLink to='/Home'><h1 className="text-3xl font-bold cursor-pointer text-yellow-400 font-serif">Sakshi Parashar</h1></NavLink>
            <div className="flex gap-5 text-white text-lg font-semibold cursor-pointer">               
                <NavLink to='/About' ><h2 className="hover:text-yellow-400  transition-all duration-200">About</h2></NavLink>
                <NavLink to='/Skills'><h2 className="hover:text-yellow-400  transition-all duration-200">Skills</h2></NavLink>
                <NavLink to='/Projects'><h2 className="hover:text-yellow-400  transition-all duration-200">Projects</h2></NavLink>
                <NavLink to='/Education'><h2 className="hover:text-yellow-400  transition-all duration-200">Education</h2></NavLink>
                <NavLink to='/Accomplishment'><h2 className="hover:text-yellow-400  transition-all duration-200">Accomplishment</h2></NavLink>
                <NavLink to='/Certification'><h2 className="hover:text-yellow-400  transition-all duration-200">Certification</h2></NavLink>
                <NavLink to='/Connect'><h2 className="hover:text-yellow-400  transition-all duration-200">Connect</h2></NavLink>
            </div>
            </div>

            <div className="relative flex justify-around bg-[url('https://i.pinimg.com/1200x/1c/f1/a0/1cf1a0f7f1acf0135aa4849dbba3e11e.jpg')] h-screen py-24 px-24"> 
                
                <div className=" absolute  left-32 w-72 flex flex-col  z-10">
                    <h2 className="text-yellow-500 text-lg font-semibold">Bachelor of Engineering, AIML</h2>
                    
                    <h2 className="text-white text-lg"><span className="font-bold text-yellow-300">Chandigarh University</span> Mohali,Punjab</h2>
                    <h2 className="text-white text-lg">Expected in 05/2026</h2>
                    <h2 className="text-white text-lg ">Current CGPA-<span className="font-bold text-yellow-300">8.49</span></h2>
                </div>
                <div  className="absolute   left-[480px] w-72   flex flex-col  z-10">
                    <h2 className="text-yellow-500 text-lg font-semibold">12th, PCM</h2>
                    
                    <h2 className="text-white text-lg"><span className="font-bold text-yellow-300">Army Public School</span> Hisar Cantt Haryana</h2>
                    <h2 className="text-white text-lg">06/2022</h2>
                    <p className="text-white text-lg">Received a smartwatch and certificate of aprreciation for securing <span className="font-bold text-yellow-300">95.4%</span> in CBSE board.</p>
                </div>
                <div  className="absolute  bottom-20 left-32 w-72 flex flex-col gap-0 z-10">
                    <h2 className="text-yellow-500 text-lg font-semibold">10th</h2>
                    
                    <h2 className="text-white text-lg"><span className="font-bold text-yellow-300">Army Public School</span> Hisar Cantt Haryana</h2>
                    <h2 className="text-white text-lg">05/2020</h2>
                    <p className="text-white text-lg">Received cashprice of Rs 7500 , Rs 5000 and a tablet for securing <span  className="font-bold text-yellow-300">97%</span> in CBSE board.</p>
                </div>
            </div>

        </div>
    )
}

export default Education;
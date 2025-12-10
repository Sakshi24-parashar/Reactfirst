import { NavLink } from "react-router-dom";
import './Skills.css'

function Skills(){
    return(
        <div className="h-screen  overflow-hidden">
             <div className="p-4 z-50 bg-blue-950 flex justify-between shadow-xl">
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
            <div className="relative flex justify-around h-screen bg-[url('https://i.pinimg.com/736x/e2/2f/62/e22f62e4fac2472d889a7321ce1396b2.jpg')] bg-cover py-24">
                {/* <img className="absolute bottom-20 left-12 rounded-full h-56" src="https://img.freepik.com/premium-photo/modern-laptop-computer-tabl-black-background_180633-4675.jpg?w=360"></img> */}
                {/* <img className="absolute bottom-24 right-12 h-72 w-96 " src="https://static4.depositphotos.com/1007566/491/i/450/depositphotos_4913148-stock-photo-teamwork-chrome-word-black-background.jpg"></img> */}
                {/* <img className="absolute arrow h-28 top-32 left-[580px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYc3DYlX0PJ3XwG141cBSnQ1JLmVAuo4gY8BKaAoRc883KSw6TEVRCljqyZekfql42B4I&usqp=CAU"></img> */}
                <div className="z-50 absolute top-40 left-36 ">
                    <h2 className="text-4xl font-bold font-serif text-yellow-900 my-4">Technical Skills</h2>
                    <h3 className="text-xl text-red-800 font-semibold">Web Development with<span className="font-bold"> MERN </span>stack</h3>
                    <h3 className="text-xl text-red-800 font-semibold">C++</h3>
                    <h3 className="text-xl text-red-800 font-semibold">Python & Libraries- Pandas, Numpy, Matplotlib</h3>
                    <h3 className="text-xl text-red-800 font-semibold">Data Structures And Algorithm</h3>
                    <h3 className="text-xl text-red-800 font-semibold">MySQL</h3>
                    <h3 className="text-xl text-red-800 font-semibold">Power BI</h3>
                    <h3 className="text-xl text-red-800 font-semibold">Machine Learning</h3>
                </div>
                <div className=" absolute right-72 bottom-32  z-50">
                <h2 className="text-4xl font-bold font-serif text-yellow-900 my-4">Soft Skills</h2>
                <h3 className="text-xl text-red-800 font-semibold">Leadership Qualities</h3>
                <h3 className="text-xl text-red-800 font-semibold">Time Management</h3>
                <h3 className="text-xl text-red-800 font-semibold">Event Planning</h3>
                <h3 className="text-xl text-red-800 font-semibold">Problem Solving</h3>
                <h3 className="text-xl text-red-800 font-semibold">Active Listening</h3>
                <h3 className="text-xl text-red-800 font-semibold">Adaptability and feasibility</h3>
                </div>

            </div>
        </div>
    )
}

export default Skills;
import { useState } from "react";
import { NavLink } from "react-router-dom"
import Again from './Again'

function Contact(){
    const detail=[
        {
            id:1,
            logo:"https://i.pinimg.com/736x/0d/8d/ff/0d8dff84cf9fc354284db2257bc39956.jpg",
            name:"+91 1234567890",
        },
        {
            id:2,
            logo:"https://i.pinimg.com/736x/78/c2/84/78c284065f21484b9955e93260c85d1f.jpg",
            name:"xyz@gmail.com",
        },
        {
            id:3,
            logo:"https://i.pinimg.com/1200x/8b/d3/16/8bd3161663eb220eba47d706b470bd5d.jpg",
            name:"xyz123-@linkedIn",
        },
        {
            id:4,
            logo:"https://i.pinimg.com/736x/52/12/a6/5212a669ce48e434941a6f7557186f52.jpg",
            name:"xyz_official_qwe",
        },
        {
            id:5,
            logo:"https://i.pinimg.com/1200x/f9/4a/69/f94a6978a309ae35392eeeee55e187fe.jpg",
            name:"_twit_xyz_abx",
        },
    ];
    const[logo,setLogo]=useState(detail);
    return(
        <div className="h-screen overflow-hidden">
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

            <Again logo={logo} setLogo={setLogo}></Again>
        </div>
    )
}

export default Contact;
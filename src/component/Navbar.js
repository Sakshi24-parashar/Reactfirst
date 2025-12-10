import { useState } from "react";
import { NavLink ,Navigate, useNavigate } from "react-router-dom";
import Home from "./Home";


function Navbar(){
    const[data,setData]=useState({uname:"",pass:""});
    function Changehandler(event){
        const {name,value,type}=event.target;
        setData(prevdata=>{
            return{
                ...prevdata,
                [name]:value
            }
        })
    }
    const navigate=useNavigate();  
    function submitHandler(event){
        event.preventDefault();
             
        // let lengths=data.pass;
        // let name=data.uname;
        // const char=['~','!','@','#','$','%','^','&','*','(',')','-','+','=','{','}','[',']','|','<','>','?','/',',','`',':',';','"']
        // let flag=0;
        // for(let a of name){
        //     for(let b of char){
        //         if(a===b){
        //             flag=1;
        //         }
        //     }
        // }
        // if(flag===1){
        //     alert("Username cannot include special characters");
        // }
        // else{
        // if((name.length)<1){
        //     alert("Username cannot be empty");
        // }
        // else if((name.length)<5){
        //     alert("Username should be atleast 5 characters");
        // }
        // else{

        // if((lengths.length)<6 ){
        //     alert("Password should be atleast of 6 characters.");
        // }
        // else{
            navigate("/Home");
        // }
        // }
       
        // }
    }
    return(
        <div className="h-screen  flex flex-col items-center gap-7 justify-center ">  
           <img className="h-full blur-sm w-full absolute top-0" src="https://static.vecteezy.com/system/resources/previews/024/601/731/large_2x/modern-works-art-aesthetic-pastel-geometric-textured-blob-background-cretive-design-for-poster-card-wallpaper-banner-website-free-photo.jpg"></img> 
           <div className=" h-full w-full relative  z-50 m-10   ">
              <div className="bg-[url('https://i.pinimg.com/736x/a3/20/73/a320734443e9b6a1a0e733e19a79c7a6.jpg')] bg-cover absolute left-56 top-3 h-[480px] w-[400px] bg-white rounded-3xl">
              </div>
              <div className="bg-[url('https://i.pinimg.com/736x/e1/82/28/e18228f04e28b5b95b78c8c71322033c.jpg')]  bg-cover absolute p-10 py-12 right-56 top-10 h-[480px] w-[400px] bg-white rounded-3xl">
                <span className="font-sans text-3xl my-10 text-red-400 font-extrabold ">Welcome To My <span className="text-5xl">Portfolio</span></span>
                <p className="font-mono font-semibold my-10 text-xl text-gray-800">Motivated web developer starting my career by turning ideas into simple, functional, and elegant web experiences.</p>
                <form onSubmit={submitHandler} className="flex flex-col z-50 gap-4  rounded-lg p-10">
                {/* <input className="h-12 w-72 p-2 text-lg font-semibold    border-slate-600 rounded-lg" type="text" id='uname' name="uname" value={data.uname} onChange={Changehandler} placeholder="UserName"></input> */}
                {/* <input className="h-12 w-72 p-2 text-lg font-semibold   border-slate-600 rounded-lg" type="password" id="pass" name="pass" value={data.pass} onChange={Changehandler} placeholder="Password"></input> */}
                <button className=" mx-10 text-lg font-semibold text-white  h-12 w-40 bg-amber-800 rounded-lg hover:text-red-400 hover:bg-white border-2 border-amber-800 hover:border-red-300 transition-all duration-200 ">Know Me More</button>
                </form>
              </div>
            </div>  
           
        </div>
    );
}

export default Navbar;
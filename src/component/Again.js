import Logo from './Logo'

function Again(props){
         let logo=props.logo;
         return(
            <div className="bg-[url('https://i.pinimg.com/1200x/79/b9/b7/79b9b7caa51ba3630d7289197681bff3.jpg')] p-10 h-screen grid grid-rows-2 grid-cols-3 justify-center items-center gap-8">
                {
                    logo.map(each=>{
                        return(<Logo {...each}></Logo>)
                    })
                }
            </div>
         )
}

export default Again;
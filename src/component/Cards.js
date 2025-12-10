import Card from './Card'

function Cards(props){
    let bio=props.bio;
    let setBio=props.setBio;
    let crossHandler=props.crossHandler;
   
    return(
       
        <div className="grid grid-cols-3 grid-rows-3 gap-x-2 bg-[url('https://i.pinimg.com/736x/45/66/fb/4566fb8443629d9edbfa855e02642eff.jpg')] bg-cover gap-y-20 h-screen text-white py-4 px-4">
            {
                bio.map(single=>{
                    return(<Card {...single} crossHandler={crossHandler}></Card>)
                })
            }

        </div>
        
    )
}

export default Cards;

export default function  MindCard({MindInfo}) {
              return(
               <div className="flex-none" > 
            
        <img className="w-[144px] h-[180px]" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+MindInfo?.imageId}></img>
        
        <div className="w-[95%] mx-auto mt-3"> 
       <div className="font-bold text-xl">{MindInfo?.info?.text}</div>
      
       
 
        </div>
        </div> 
              )
}
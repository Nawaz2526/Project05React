import React from 'react'
import { useState,useEffect} from 'react'
import axios from "axios"
const App = () => {
  const [Data, setData] = useState([])
  const [index, setindex] = useState(1)
   async function FatchData(){
   let lalu =  await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
  
   
   setData(lalu.data)
   
  }
  useEffect(() => {
    FatchData()

  }, [index])

  let printdata = <h1 className='text-gray-900 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading....</h1>
 
  
  
  if(Data.length>0){
    printdata = Data.map((elem,idx)=>{
      
      return <div>
<div key={idx} className='h-40 w-35  overflow-hidden '> <img className=' h-full w-full object-cover rounded-2xl ' src={elem.
download_url
} alt="" />

</div>
<h1>{elem.author}</h1>
      </div>
      
    })
  }
  console.log(index)
  return (
    <div className=' p-10 w-full'>
      {/* <button onClick={()=>{
        FatchData()
      }} className='bg-green-500 py-2 px-4 rounded font-bold '>Click Here</button> */}
    <div className=' mt-5 flex gap-5 flex-wrap over '>{printdata}</div>
    <div className='flex justify-center items-center gap-3'>
      <button style={{opacity: index == 1?0.5:1}} onClick={()=>{
        if(index>1){
setindex(index-1)
setData([])
        }
      }} className='bg-amber-400  font-bold px-4 py-1 rounded cursor-pointer active:scale-95 '>Prev</button>
      <h1>Page{index}</h1>
      <button onClick={()=>{
        setindex(index+1)
        setData([])
      }}className='bg-amber-400  font-bold px-4 py-1 rounded cursor-pointer active:scale-95'>Next</button>
    </div>
    </div>
    
  )
}

export default App
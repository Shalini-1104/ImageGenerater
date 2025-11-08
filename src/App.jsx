import React, { useEffect, useState } from 'react'
import {ToastContainer,toast} from "react-toastify"
const urlData=[
  {
    label:"Illustration",
    value:"illustration",
    url:"https://api.dicebear.com/7.x/avataaars/svg?seed=",
   

  },
  {
    label:"Cartoon",
    value:"cartoon",
    url:"https://api.dicebear.com/7.x/adventurer/svg?seed=",
   

  },
  {
    label:"Sketchy",
    value:"sketchy",
    url:"https://api.dicebear.com/7.x/croodles/svg?seed=",
   

  },
  {
    label:"Robots",
    value:"robots",
    url:"https://api.dicebear.com/7.x/bottts/svg?seed=",
   

  },
  {
    label:"Art",
    value:"art",
    url:"https://api.dicebear.com/7.x/pixel-art/svg?seed=",
   

  },
  {
    label:"Male",
    value:"male",
    url:"https://randomuser.me/api/portraits/men",
   
  },
  {
    label:"Female",
    value:"female",
    url:"https://randomuser.me/api/portraits/women",
    

  },
 
]
const App = () => {
  const [options,setOptions]=useState("cartoon")
  const [src,setSrc]=useState(null)



  const randomImageGenerate=()=>{
   const r=Math.floor( Math.random()*99+1);
   return r;
  }
  const generate=()=>{
   const url =urlData.find((item)=>item.value===options)
   const imageUrl=url.url;
   const assignUrl=`${imageUrl}/${randomImageGenerate()}`
   setSrc(assignUrl)
  }

  const imageEffect=(e)=>{
    const val=e.target.value
    setOptions(val)
  }

  const copyImageUrl=(url)=>{
    navigator.clipboard.writeText(url)
    toast.success("Image url copied ",{position:"bottom-left"})
  }
  useEffect(()=>{
    generate()
  },[options])
  return (
    <div className='h-screen bg-slate-900 flex items-center justify-center'>
     <div className='h-[450px] w-[400px] bg-amber-500 rounded-xl p-10 space-y-4 '>
      <div className='flex flex-col items-center gap-2.5 '>
        <img src={src} alt=""
        className='h-32 w-32 rounded-full border-4 border-black object-cover'
        />
        <div className='w-full flex flex-col items-center'>

        <h1 className='text-3xl font-bold'>Avatar Generator</h1>
        <p className='font-semibold'>Generate unlimited avatar for yourwebsite</p>
        </div>
      </div>
      <div  className='w-full flex flex-col items-center gap-3'>
        <select className='w-full p-2  bg-slate-700 rounded text-white' value={options}
        onChange={(e)=>imageEffect(e)}
        >
          {
            urlData.map((item,index)=>(

              <option key={index}value={item.value}>{item.label}</option>
            ))
          }
        </select>
        <div className='w-full p-2 bg-slate-700 rounded text-white '>
        hello

        </div>
      </div>
      <div className='flex gap-2'>
        <button onClick={generate} className='bg-orange-600 p-3 rounded-xl flex-1 hover:scale-105 transition-transform duration-300 '>Change</button>
        <a href={src} download={src} target='_blank' >
        <button className='bg-rose-500 p-3 rounded-xl flex-1   hover:scale-105 transition-transform duration-300 '  >Download</button>
        </a>
        <button  onClick={()=>copyImageUrl(src)} className='bg-cyan-500 p-3 rounded-xl flex-1   hover:scale-105 transition-transform duration-300 ' >Copy</button>
      </div>
     </div>
     <ToastContainer/>
    </div>
  )
}

export default App

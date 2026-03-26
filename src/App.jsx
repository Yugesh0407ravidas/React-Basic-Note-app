import React, { useState } from 'react'

const App = () => {
  

const [title, setTitle] = useState('')
const [details, setDetails] = useState('')

const [task, setTask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault()
    
  const copyTask = [...task]
  copyTask.push({title,details})
  setTask(copyTask)


    setTitle('')
    setDetails('')
  }
  const deleteNote = (idx)=>{
    const copyTask = [...task] 
    copyTask.splice(idx,1)
    setTask(copyTask) 
  }

  return (
    <div className='h-screen lg:flex bg-black text-white '>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex lg:w-1/2 gap-4 items-start flex-col p-10 ' >
        <h1 className='text-3xl font-bold'>Add Notes</h1>
        {/* FIRST INPUT FOR HEADING */}
          <input
        className='px-5 w-full font-medium py-2 border-2 rounded outline-none '
         type="text"
          placeholder='Enter Note Heading'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}

           />
           {/* DETAILS OF HEADING  */}
        <textarea
        className='px-5 py-2 font-medium items-start w-full h-32 border-2 rounded outline-none '
         type="text"
        placeholder='Enter details...'
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value)
        }} />
        <button className='px-5 py-2 w-full font-medium  border-2 rounded outline-none cursor-pointer bg-white text-black active:bg-gray-400 scale-95'>Add Notes</button>
      </form>
      <div className=' lg:w-1/2 lg:border-l-2 p-10 '>
      <h1 className='text-3xl font-bold'>Recent Notes</h1>
       <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
         {task.map(function(elem,idx){
          return <div key={idx} className='flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl  text-black px-4 pt-1 pb-2 bg-[url(https://imgs.search.brave.com/Tv2MwLwA1_cznLdeUOVOMCkdwIACWbKAfPSAdqhfr80/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDkv/Mzg0LzYxNi9zbWFs/bC9ub3RlYm9vay1j/bGlwYXJ0LWRlc2ln/bi1pbGx1c3RyYXRp/b24tZnJlZS1wbmcu/cG5n)]'>
           <div>
            <h3 className='leading-tight text-xl font-bold p-1'>{elem.title}</h3>
           <p className='mt-1 p-1 leading-tight font-medium text-gray-600'>{elem.details}</p>
           </div>
           <button onClick={()=>{
            deleteNote(idx)
           }} className='w-full bg-rose-600 text-white text-xs rounded font-bold active:scale-95'>Delete</button>
          </div>
         })}

         </div>
       </div>
      </div>

   
  )
}


export default App

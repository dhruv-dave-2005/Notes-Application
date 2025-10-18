import React, { useState } from 'react'

const App = () => {
  
  const [input,SetInput] = useState('');
  const [textarea , setTextarea] = useState('')
  const [task,setTask] = useState([])
  const prevent = (e) => {

    e.preventDefault()
    const copyTask = [...task]; 
    
    copyTask.push({input,textarea})

    setTask(copyTask)

    setTextarea('');
    SetInput('');
  }
  const deletefunction = (idx)=>{
    let copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }


  return (
    <div className=' h-screen bg-black lf:flex text-white flex justify-between'>
      <form onSubmit={(e) => {
        prevent(e)
      }} 
      className='flex flex-col justify-center items-center gap-10 p-10 lg:w-1/2'>

        <h1 className='text-4xl font-bold'>Add Notes</h1>

        <input
        onChange={(e)=>{
          SetInput(e.target.value);
        }} 
        type="text"
        placeholder='Enter notes hading'
        value={input} 
        className='text-center px-5 py-10 border-2 w-full text-3xl rounded-2xl bg-gray-900' />

        <textarea 
        onChange={(e)=>{
          setTextarea(e.target.value)
        }}
        type="text" 
        placeholder='write detail'
        value={textarea} 
        className='bg-gray-900 px-5 pb-16 pt-5  border-2 text-3xl w-full rounded-2xl' />

        <button
        className='rounded-2xl bg-white text-black p-5 w-1/2 text-3xl active:bg-gray-300'
        >Add notes
        </button>

      </form>
      <div className='lg:w-1/2  p-10'>
        <h1 className='text-xl font-bold'>Your Notes</h1>
        <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>
          {task.map((elem,idx)=>{

            
            return <div className="h-52 w-40 rounded-2xl bg-amber-100 p-5 text-center text-white">
              <h1 className='bg-black py-1 rounded-full font-semibold'>{elem.input}</h1>
              <h2 className=' mt-5 text-gray-600 text-lg'>{elem.textarea}</h2>
              <button
              onClick={()=>{
                deletefunction(idx)
              }} 
              className='bg-red-500 px-4 mt-20 text-white rounded-full'>Delete</button>
            </div>;
          })}
        </div>
      </div>

    </div>
  )
}

export default App

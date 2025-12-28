import React from 'react'
import CurrentTestks from './Components/CurrentTastks'
import AddorEditTasks from './Components/AddorEditTasks'
import CompletedTasks from './Components/CompletedTasks'

const App = () => {
  return (
    <>
    <div className='container'>
     <h1>Task Management</h1>
    </div>

    <div className="main-content">
      
      <CurrentTestks/>
      <AddorEditTasks/>

      
    </div>
      <CompletedTasks/>
    
    
    
    </>
  )
}

export default App

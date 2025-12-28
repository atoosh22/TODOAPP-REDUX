import React from 'react'

const AddorEditTasks = () => {
  return (
    <div className='task-form'>
      <h2>Add New task</h2>
      <form >
        <div className='form-group'>
          <label>Task: </label>
          <input type="text" required />

        </div>

        <div className='form-group'>
          <label>priority: </label>
          <select name="priority" required>
            <option value="" disabled selected>--Choose priority--</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
         </div>

         <div className='form-group'>
          <label> Due date</label>
          <input type="date"  required/>

         </div>

         <button>Add Task</button>
      </form>
    </div>
  )
}

export default AddorEditTasks

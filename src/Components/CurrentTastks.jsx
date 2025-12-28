import React from 'react'
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";

const CurrentTestks = () => {
  return (
    <div className='tasks-column'>

     <h2>Current tasks</h2>
     <table>
      <thead>
        <tr>
          <th></th>
          <th>Tasks</th>
          <th>Created At</th>
          <th>Due date</th>
          <th>Priority</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><input type="checkbox" /></td>
          <td>Design Login page</td>
          <td>27/12/2025</td>
          <td>28/12/2025</td>
          <td className='priority-medium'>Medium</td>
          <td>
           <button className='btn-edit'>  <FaEdit /> </button>
           <button className='btn-delete'>  <MdDelete />  </button>
           
           
          
          </td>
        </tr>

         <tr>
          <td><input type="checkbox" /></td>
          <td>Fix Bug in Payment Module</td>
          <td>27/12/2025</td>
          <td>28/12/2025</td>
          <td className='priority-high'>High</td>
          <td>
           <button className='btn-edit'>  <FaEdit /> </button>
           <button className='btn-delete'>  <MdDelete />  </button>
           
           
          
          </td>
        </tr>

         <tr>
          <td><input type="checkbox" /></td>
          <td>Database Optimazation</td>
          <td>27/12/2025</td>
          <td>28/12/2025</td>
          <td className='priority-low'>Low</td>
          <td>
           <button className='btn-edit'>  <FaEdit /> </button>
           <button className='btn-delete'>  <MdDelete />  </button>
          </td>
        </tr>
      </tbody>
     </table>
    </div>
  )
}

export default CurrentTestks

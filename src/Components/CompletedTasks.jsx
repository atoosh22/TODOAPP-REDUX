import React from 'react'

const CompletedTasks = () => {
  return (
    <div className='completed-tasks'>
    <h2>Completed Taska</h2>

    <table>
      <thead>
      <tr>
          <th></th>
        <th>Tasks</th>
        <th>Completed At</th>
        <th>Priority</th>
        <th></th>
      </tr>
      </thead>
      <tbody>
     <tr>
      <td>
        <input type="checkbox" />
      </td>
      <td>implemented Jwt Authentication</td>
      <td>01/01/2026</td>
      <td className='priority-high'>High</td>
     </tr>
      </tbody>
    </table>
    </div>
  )
}

export default CompletedTasks

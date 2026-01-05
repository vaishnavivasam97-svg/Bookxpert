import React from "react";

function EmployeeTable({ employees, onEdit, onDelete }) {
  return (
    <table border="1" width="100%" style={{ marginTop: 20 }}>
      <thead>
        <tr>
          <th>Photo</th>
          <th>ID</th>
          <th>Name</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {employees.map((e) => (
          <tr key={e.id}>
            <td>{e.image && <img src={e.image} alt={e.name} width="50" />}</td>
            <td>{e.id}</td>
            <td>{e.name}</td>
            <td>{e.active ? "Active" : "Inactive"}</td>
            <td>
              <button onClick={() => onEdit(e)}>Edit</button>
              <button onClick={() => onDelete(e.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EmployeeTable;

import React, { useState } from "react";
import EmployeeForm from "./EmployeeForm";
import EmployeeTable from "./EmployeeTable";

function Dashboard() {
  const [employees, setEmployees] = useState(
    JSON.parse(localStorage.getItem("employees")) || []
  );

  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState("");

  const saveData = (data) => {
    setEmployees(data);
    localStorage.setItem("employees", JSON.stringify(data));
  };

  const addEmployee = (emp) => {
    saveData([...employees, emp]);
  };

  const updateEmployee = (emp) => {
    const updated = employees.map((e) => (e.id === emp.id ? emp : e));
    saveData(updated);
    setEditData(null);
  };

  const deleteEmployee = (id) => {
    saveData(employees.filter((e) => e.id !== id));
  };

  const filtered = employees.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Employee Dashboard</h2>

      <input
        placeholder="Search employee"
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Total Employees: {filtered.length}</p>

      <EmployeeForm
        addEmployee={addEmployee}
        editData={editData}
        updateEmployee={updateEmployee}
      />

      <EmployeeTable
        employees={filtered}
        onEdit={setEditData}
        onDelete={deleteEmployee}
      />

      <br />
      <button onClick={() => window.print()}>Print</button>
    </div>
  );
}

export default Dashboard;

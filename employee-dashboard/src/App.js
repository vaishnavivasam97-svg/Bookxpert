import React from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
// import EmployeeForm from "./components/EmployeeForm";
// import EmployeeTable from "./components/EmployeeTable";


function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return <div>{isLoggedIn ? <Dashboard /> : <Login />}</div>;
}

// function App() {
//   return <Dashboard />;
// }


// function App() {
//   return <Login />;
// }

// function App() {
//   return <EmployeeForm />;
// }

// const employees = [
//   { id: 1, name: "John", active: true },
//   { id: 2, name: "Sara", active: false },
// ];

// function App() {
//   return (
//     <EmployeeTable
//       employees={employees}
//       onEdit={() => {}}
//       onDelete={() => {}}
//     />
//   );
// }


export default App;

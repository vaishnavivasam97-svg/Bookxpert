import React, { useState, useEffect } from "react";

function EmployeeForm({ addEmployee, editData, updateEmployee }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setImage(editData.image);
    }
  }, [editData]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!name) return alert("Name required");

    const emp = {
      id: editData ? editData.id : Date.now(),
      name,
      image,
      active: true,
    };

    editData ? updateEmployee(emp) : addEmployee(emp);
    setName("");
    setImage("");
  };

  return (
    <div>
      <h3>{editData ? "Edit Employee" : "Add Employee"}</h3>

      <input
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input type="file" onChange={handleImage} />

      {image && <img src={image} alt="" width="80" />}

      <br />
      <br />

      <button onClick={handleSubmit}>{editData ? "Update" : "Add"}</button>
    </div>
  );
}

export default EmployeeForm;

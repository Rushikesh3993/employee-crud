import React, { useState } from "react";
import EmployeeList from "./Components/EmployeeList";
import EmployeeForm from "./Components/EmployeeForm";

function App() {
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleAdd = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  const handleEdit = (emp) => {
    setEditingEmployee(emp);
    setShowForm(true);
  };

  const handleSaved = () => {
    setShowForm(false);
  };

  const handleCancel = () => {
    setShowForm(false);
  };

  return (
    <div>
      {showForm ? (
        <EmployeeForm
          employee={editingEmployee}
          onSaved={handleSaved}
          onCancel={handleCancel}
        />
      ) : (
        <EmployeeList onEdit={handleEdit} onAdd={handleAdd} />
      )}
    </div>
  );
}

export default App;

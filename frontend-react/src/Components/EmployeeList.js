import React, { useEffect, useState } from "react";
import axios from "axios";

function EmployeeList({ onEdit, onAdd })
 {
    const [employees, setEmployees] = useState([]);

    const loadEmployees = () => {
        axios.get("http://localhost:7067/api/employee")
            .then(res => setEmployees(res.data))
            .catch(err => console.log(err));
    };

    useEffect(() => { loadEmployees(); }, []);

    const deleteEmployee = (id) => {
        if (window.confirm("Are you sure you want to delete this employee?")) {
            axios.delete(`http://localhost:7067/api/employee/${id}`)
                .then(() => loadEmployees());
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Employee Management</h2>

            <button className="btn btn-primary mb-3" onClick={onAdd}>
                ➕ Add Employee
            </button>


            <table className="table table-striped table-hover table-bordered shadow">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Position</th>
                        <th>Salary (₹)</th>
                        <th style={{ width: "200px" }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.length === 0 ? (
                        <tr>
                            <td colSpan="5" className="text-center">
                                No employees found
                            </td>
                        </tr>
                    ) : (
                        employees.map(emp => (
                            <tr key={emp.id}>
                                <td>{emp.id}</td>
                                <td>{emp.name}</td>
                                <td>{emp.position}</td>
                                <td>{emp.salary}</td>
                                <td>
                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => onEdit(emp)}
                                    >
                                        ✏ Edit
                                    </button>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteEmployee(emp.id)}
                                    >
                                        🗑 Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeList;

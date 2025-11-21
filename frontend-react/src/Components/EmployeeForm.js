import React, { useEffect, useState } from "react";
import axios from "axios";

function EmployeeForm({ employee, onSaved, onCancel }) {
    const [form, setForm] = useState({ name: "", position: "", salary: "" });

    useEffect(() => {
        if (employee) {
            setForm(employee);
        }
    }, [employee]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (employee) {
            axios.put(`http://localhost:7067/api/employee/${employee.id}`, form)
                .then(() => onSaved());
        } else {
            axios.post("http://localhost:7067/api/employee", form)
                .then(() => onSaved());
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">
                {employee ? "Edit Employee" : "Add Employee"}
            </h2>

            <form className="card p-4 shadow" onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                        name="name"
                        className="form-control"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter name"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Position</label>
                    <input
                        name="position"
                        className="form-control"
                        value={form.position}
                        onChange={handleChange}
                        placeholder="Enter position"
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Salary (₹)</label>
                    <input
                        name="salary"
                        type="number"
                        className="form-control"
                        value={form.salary}
                        onChange={handleChange}
                        placeholder="Enter salary"
                    />
                </div>
                <div className="mt-3">
                    <button type="submit" className="btn btn-success me-3">
                        💾 Save
                    </button>

                    <button
                        type="button"
                        className="btn btn-secondary ms-2"
                        onClick={onCancel}
                    >
                        ❌ Cancel
                    </button>
                </div>

            </form>
        </div>
    );
}

export default EmployeeForm;

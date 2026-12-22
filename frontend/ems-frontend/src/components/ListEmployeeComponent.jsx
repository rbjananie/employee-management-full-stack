import { useEffect, useState } from 'react';
import { deleteEmployee, listEmployees } from '../services/EmployeeService';
import { useNavigate } from 'react-router-dom';

const ListEmployeeComponent = () => {
    const navigate = useNavigate();

    const addNewEmployee = () => {
        navigate('/add-employee');
    };

    const updateEmployee = (id) => {
        navigate(`/edit-employee/${id}`);
    };

    const removeEmployee = (id) => {
        deleteEmployee(id)
            .then((response) => {
                setEmployees(employees.filter(employee => employee.id !== id));
            })
            .catch((error) => {
                console.error('Error deleting employee:', error);
            });
    };

    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        listEmployees().then((response) => {
            setEmployees(response.data);
        }).catch((error) => {
            console.error('Error fetching employees:', error);
        });
    }, []);

  return (
        <section className="employees-page" aria-labelledby="employees-title">
            <div className="page-heading">
                <div>
                    <p className="eyebrow">PEOPLE / DIRECTORY</p>
                    <h1 id="employees-title">Employees</h1>
                    <p className="page-description">View your employee directory.</p>
                </div>
            </div>
            <div className="employee-card">
                <div className="card-heading">
                    <div>
                        <h2>Employee directory</h2>
                        <p>A list of all employees in your organization.</p>
                    </div>
                    <span className="employee-count">{employees.length} {employees.length === 1 ? 'employee' : 'employees'}</span>
                </div>
                <div className="employee-actions">
                    <button type="button" className="add-employee-button" onClick={addNewEmployee} >Add Employee</button>
                </div>
                <div className="table-responsive">
                <table className="table employee-table">
            <thead>
                <tr>
                    <th scope="col">First name</th>
                    <th scope="col">Last name</th>
                    <th scope="col">Email address</th>
                    <th scope="col">Actions</th>
                </tr>
            </thead>
            <tbody>
                {employees.map(employee => (
                    <tr key={employee.id}>
                        <td>{employee.firstName}</td>
                        <td>{employee.lastName}</td>
                        <td>{employee.email}</td>
                        <td>
                            <div className="d-flex gap-2">
                                <button
                                    type="button"
                                    className="btn btn-outline-primary btn-sm d-inline-flex align-items-center justify-content-center"
                                    aria-label={`Update employee ${employee.id}`}
                                    title="Update employee"
                                    onClick={() => updateEmployee(employee.id)}
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                                        <path d="m16 3 5 5M4 20l5-1L21 7a2.1 2.1 0 0 0-5-5L4 14l-1 7Z" />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-outline-danger btn-sm d-inline-flex align-items-center justify-content-center"
                                    aria-label={`Delete employee ${employee.id}`}
                                    title="Delete employee"
                                    onClick={() => removeEmployee(employee.id)}
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                                        <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7" />
                                    </svg>
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
                </div>
            </div>
        </section>
  )
}

export default ListEmployeeComponent
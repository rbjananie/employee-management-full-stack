import { createEmployee, getEmployeeById, updateEmployee } from '../services/EmployeeService';
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate, useParams } from 'react-router-dom';

const EmployeeComponent = () => {

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [saveError, setSaveError] = useState('');

    const { id } = useParams(); // Get the employee ID from the URL parameters (if editing an existing employee)

    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            // Fetch the employee details by ID and populate the form fields for editing
            getEmployeeById(id)
                .then((response) => {
                    const employee = response.data;
                    setFirstName(employee.firstName);
                    setLastName(employee.lastName);
                    setEmail(employee.email);
                })
                .catch((error) => {
                    console.error('Error fetching employee:', error);
                });
        }
    }, [id]);

    const saveOrUpdateEmployee = (e) => {
        e.preventDefault();
      if (isSaving) return;
      setSaveError('');
      setIsSaving(true);

      const employeeData = { firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim() };
      const request = id ? updateEmployee(id, employeeData) : createEmployee(employeeData);
      request
            .then((response) => {
                console.log('Employee saved successfully:', response.data);
                // Optionally, you can redirect to the employee list page or clear the form fields
                navigate('/employees');
            })
            .catch((error) => {
                console.error('Error creating employee:', error);
              const status = error.response?.status;
              if (status === 409) {
                setSaveError('An employee with this email address already exists. Use a different email address.');
              } else if (status >= 500) {
                setSaveError('The server could not save the employee. Check the backend logs for the cause. The email address may already be registered.');
              } else if (!error.response) {
                setSaveError('Cannot reach the server. Check that the backend is running and try again.');
              } else {
                setSaveError('Unable to save the employee. Check the entered details and try again.');
              }
            })
            .finally(() => setIsSaving(false));
    };

    const pageTitle = () => {
        return id ? 'Update employee details' : 'Add employee';
    }

  return (
    <section className="employees-page" aria-labelledby="employee-title">
      <div className="page-heading">
        <p className="eyebrow">PEOPLE / DIRECTORY / {pageTitle().toUpperCase()}</p>
        <h1 id="employee-title">{pageTitle()}</h1>
        <p className="page-description">{id ? 'Edit the employee information below.' : 'Add a new person to your employee directory.'}</p>
      </div>

      <div className="employee-card employee-form-card">
        <div className="card-heading">
          <div>
            <h2>Employee details</h2>
            <p>Enter the employee's information below.</p>
          </div>
        </div>

        <form className="employee-form" onSubmit={saveOrUpdateEmployee}>
          {saveError && <div className="alert alert-danger" role="alert">{saveError}</div>}
          <div className="employee-form-grid">
            <div className="employee-field">
              <label htmlFor="first-name">First name</label>
              <input id="first-name" name="firstName" type="text" autoComplete="given-name" placeholder="Enter first name" value={firstName} onChange={(event) => setFirstName(event.target.value)} required />
            </div>
            <div className="employee-field">
              <label htmlFor="last-name">Last name</label>
              <input id="last-name" name="lastName" type="text" autoComplete="family-name" placeholder="Enter last name" value={lastName} onChange={(event) => setLastName(event.target.value)} required />
            </div>
            <div className="employee-field employee-field-full">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email" placeholder="name@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </div>
          </div>

          <div className="employee-form-actions">
            <Link className="employee-cancel-button" to="/employees">Cancel</Link>
            <button type="submit" className="add-employee-button" disabled={isSaving}>{isSaving ? 'Saving…' : 'Save employee'}</button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default EmployeeComponent
import React from 'react'

const ListEmployeeComponent = () => {

    const dummyEmployees = [
        { id: 1, firstName: 'John', lastName: 'Doe', emailId: 'john.doe@example.com' },
        { id: 2, firstName: 'Jane', lastName: 'Smith', emailId: 'jane.smith@example.com' },
        { id: 3, firstName: 'Bob', lastName: 'Johnson', emailId: 'bob.johnson@example.com' },
        { id: 4, firstName: 'Alice', lastName: 'Williams', emailId: 'alice.williams@example.com' },
        { id: 5, firstName: 'Charlie', lastName: 'Brown', emailId: 'charlie.brown@example.com' }
    ];

  return (
    <div className="container">
        <h2 className="text-center">Employees List</h2>
        <table className="table table-striped">
            <thead>
                <tr>
                    <th>Employee First Name</th>
                    <th>Employee Last Name</th>
                    <th>Employee Email Id</th>
                </tr>
            </thead>
            <tbody>
                {dummyEmployees.map(employee => (
                    <tr key={employee.id}>
                        <td>{employee.firstName}</td>
                        <td>{employee.lastName}</td>
                        <td>{employee.emailId}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}

export default ListEmployeeComponent
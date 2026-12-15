import { useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import type { Employee } from '../types/Employee';

interface ListEmployeeProps {
  employees: Employee[];
  onDelete: (id: number) => void;
}

export default function ListEmployeeComponent({ employees, onDelete }: ListEmployeeProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleRowClick = (event: MouseEvent<HTMLTableRowElement>, id: number) => {
    console.log(`Employee id: ${id}`, event);
    setSelectedId(id);
  };

  const handleRowKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, id: number) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelectedId(id);
    }
  };

  const handleDeleteClick = (event: MouseEvent<HTMLButtonElement>, id: number) => {
    event.stopPropagation();
    setSelectedId((current) => current === id ? null : current);
    onDelete(id);
  };

  return (
    <section aria-labelledby="employee-list-title">
      <div className="d-flex align-items-center gap-2 mb-3">
        <h2 id="employee-list-title" className="h5 mb-0">Employee List</h2>
        <span className="badge bg-secondary" aria-label={`${employees.length} employees`}>{employees.length}</span>
      </div>
      <p className="small text-body-secondary">Select a row to highlight an employee. Use Delete to remove them from this session.</p>
      {employees.length === 0 ? (
        <div className="border rounded bg-light p-4" role="status">
          <h3 className="h6">No employees found in this department.</h3>
          <p className="text-body-secondary mb-0">Choose another department to browse the remaining employees.</p>
        </div>
      ) : (
        <div className="table-responsive position-relative" role="region" aria-label="Employee table, scroll horizontally on small screens" tabIndex={0}>
          <table className="table table-bordered table-striped table-hover align-middle text-nowrap mb-0">
            <caption className="visually-hidden">Employees in the selected department. Rows can be selected with Enter or Space.</caption>
            <thead className="table-dark">
              <tr>
                <th scope="col">ID</th>
                <th scope="col">First Name</th>
                <th scope="col">Last Name</th>
                <th scope="col">Email</th>
                <th scope="col">Department</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr
                  key={employee.id}
                  className={selectedId === employee.id ? 'table-primary' : ''}
                  aria-selected={selectedId === employee.id}
                  tabIndex={0}
                  onClick={(event) => handleRowClick(event, employee.id)}
                  onKeyDown={(event) => handleRowKeyDown(event, employee.id)}
                >
                  <th scope="row">{employee.id}</th>
                  <td>{employee.firstname}</td>
                  <td>{employee.lastname}</td>
                  <td>{employee.email}</td>
                  <td>{employee.department}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={(event) => handleDeleteClick(event, employee.id)}
                    >
                      Delete<span className="visually-hidden"> {employee.firstname} {employee.lastname}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

import { useState } from 'react';
import AlertBox from './components/AlertBox';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import ListGroup from './components/ListGroup';
import { ALL_DEPARTMENTS, departments, initialEmployees } from './data/employees';
import type { Employee } from './types/Employee';

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [department, setDepartment] = useState<string>(ALL_DEPARTMENTS);
  const [message, setMessage] = useState<string | null>(null);

  const visibleEmployees = department === ALL_DEPARTMENTS
    ? employees
    : employees.filter((employee) => employee.department === department);

  const handleDelete = (id: number) => {
    const removed = employees.find((employee) => employee.id === id);
    setEmployees((previous) => previous.filter((employee) => employee.id !== id));
    if (removed) setMessage(`${removed.firstname} ${removed.lastname}`);
  };

  return (
    <>
      <a className="visually-hidden-focusable position-absolute bg-white p-3" href="#main-content">Skip to content</a>
      <nav className="navbar navbar-dark bg-dark py-3" aria-label="Hospital application">
        <div className="container">
          <span className="navbar-brand mb-0 h1 text-wrap">Kelaniya Care | Employee Management</span>
        </div>
      </nav>
      <main id="main-content" className="container py-4 py-md-5">
        <header className="mb-4">
          <h1 className="h3 mb-2">Hospital employee directory</h1>
          <p className="text-body-secondary mb-0">Browse the sample staff by department. Changes reset when you reload the page.</p>
        </header>
        {message && (
          <AlertBox type="warning" onClose={() => setMessage(null)}>
            <strong>Employee removed:</strong> {message}
          </AlertBox>
        )}
        <div className="row g-4">
          <aside className="col-md-3" aria-label="Department filter">
            <ListGroup
              heading="Departments"
              items={[ALL_DEPARTMENTS, ...departments]}
              initialIndex={0}
              onItemClick={setDepartment}
            />
          </aside>
          <div className="col-md-9">
            <ListEmployeeComponent employees={visibleEmployees} onDelete={handleDelete} />
          </div>
        </div>
      </main>
      <footer className="container pb-4 text-body-secondary small">
        <hr className="mb-3" />
        Kelaniya Care Hospital · Sample employee data · Full-Stack Software Development, Lab 11
      </footer>
    </>
  );
}

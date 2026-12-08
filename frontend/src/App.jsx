import { useEffect, useState } from 'react';
import { getSeries, createSeries, deleteSeries } from './api/seriesApi';

const STATUSES = ['PLANNED', 'READING', 'COMPLETED', 'DROPPED'];

// Reference: Base React temp and Async further understanding
// https://react.dev/reference/react/useState
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function

// References: Bootstrap alerts, grid layouts
// https://getbootstrap.com/docs/5.3/components/alerts/
// https://getbootstrap.com/docs/5.3/layout/grid/

// Component variables
export default function App() {
  const [series, setSeries] = useState([]);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('READING');
  const [error, setError] = useState('');

  // fetch series list from API, call getSeries, on success set series, on fail set error(e.message)
  const load = () => getSeries().then(setSeries).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  // Add a new manga
  const add = async (e) => {
    e.preventDefault();
    try {
      await createSeries({ title, status }); // wait for these credentials
      setTitle('');
      setError('');
      load(); // call load()
    } catch (err) {
      setError(err.message); // set the message
    }
  };

  // Delete series by id
  const remove = async (id) => {
    await deleteSeries(id);
    load();
  };

  // User interface (Start will change later)
  return (
      <div className="container test-container">
        <h1>Manga Tracker (Test Mockup)</h1>
        {error && <div className="alert alert-danger test-error-banner">{error}</div>}

        <form className="row g-2 my-3 test-series-form" onSubmit={add}>
          <div className="col-sm-6 test-title-field">
            <input
                className="form-control test-title-input"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="col-sm-3 test-status-field">
            <select
                className="form-select test-status-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
            >
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="col-sm-3 test-submit-field">
            <button className="btn btn-danger w-100 test-add-btn">Add series</button>
          </div>
        </form>

        <ul className="list-group test-series-list">
          {series.map((s) => (
              <li key={s.id} className="list-group-item d-flex justify-content-between align-items-center test-series-item">
              <span className="test-series-info">
                {s.title} <span className="badge text-bg-secondary test-series-status">{s.status}</span>
              </span>
                <button className="btn btn-sm btn-outline-danger test-delete-btn" onClick={() => remove(s.id)}>
                  Delete
                </button>
              </li>
          ))}
          {series.length === 0 && (
              <li className="list-group-item test-empty-state">No series yet.</li>
          )}
        </ul>
      </div>
  );
}
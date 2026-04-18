import { useEffect, useState } from 'react';

import api from './api';

import './App.css';

function App() {
  const [candidate, setCandidate] = useState([]);

  //fetch cadidate data from backend

  const loadCandidate = async () => {
    const res = await api.get('/candidates');
    setCandidate(res.data);
  };

  useEffect(() => {
    loadCandidate();
  }, []);

  return (
    <div className="App">
      <h1>Candidate List</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Party</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          {candidate.map((cand) => (
            <tr key={cand.id}>
              <td>{cand.id}</td>
              <td>{cand.name}</td>
              <td>{cand.party}</td>
              <td>{cand.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

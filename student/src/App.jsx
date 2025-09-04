import React, { useState } from 'react';
import AddStudentForm from './AddStudentForm';
import ScoreTable from './ScoreTable';

function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  return (
    <div>
      <h1>Student Score Tracker</h1>
      <AddStudentForm onAdd={addStudent} />
      <ScoreTable data={students} />
    </div>
  );
}

export default App;
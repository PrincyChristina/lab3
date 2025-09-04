import React, { useState } from 'react';
import PropTypes from 'prop-types';

function AddStudentForm({ onAdd }) {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !score) return;
    onAdd({ name, score: parseFloat(score) });
    setName('');
    setScore('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

AddStudentForm.propTypes = {
  onAdd: PropTypes.func.isRequired,
};

export default AddStudentForm;
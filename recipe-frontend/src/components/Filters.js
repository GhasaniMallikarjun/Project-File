// src/components/Filters.js
import React, { useState } from 'react';
import { TextField, Button } from '@mui/material';

const Filters = ({ setFilters }) => {
  const [title, setTitle] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [rating, setRating] = useState('');

  const applyFilters = () => {
    const newFilters = {};
    if (title) newFilters.title = title;
    if (cuisine) newFilters.cuisine = cuisine;
    if (rating) newFilters.rating = rating;
    setFilters(newFilters);
  };

  const resetFilters = () => {
    setTitle('');
    setCuisine('');
    setRating('');
    setFilters({});
  };

  return (
    <div style={{ marginBottom: 10 }}>
      <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} size="small" />
      <TextField label="Cuisine" value={cuisine} onChange={(e) => setCuisine(e.target.value)} size="small" style={{ marginLeft: 5 }} />
      <TextField label="Rating filter (>=4.5)" value={rating} onChange={(e) => setRating(e.target.value)} size="small" style={{ marginLeft: 5 }} />
      <Button onClick={applyFilters} style={{ marginLeft: 5 }}>Apply</Button>
      <Button onClick={resetFilters} style={{ marginLeft: 5 }}>Reset</Button>
    </div>
  );
};

export default Filters;

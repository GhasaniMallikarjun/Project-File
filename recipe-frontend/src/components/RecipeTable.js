
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Rating from 'react-rating-stars-component';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button } from '@mui/material';
import RecipeDrawer from './RecipeDrawer';
import Filters from './Filters';

const RecipeTable = () => {
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [total, setTotal] = useState(0);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [filters, setFilters] = useState({});

  const fetchRecipes = async () => {
    try {
      let url = '/api/recipes?page=' + page + '&limit=' + limit;

      
      if (Object.keys(filters).length > 0) {
        const params = new URLSearchParams(filters);
        url = '/api/recipes/search?' + params.toString();
      }

      const res = await axios.get(url);
      if (Object.keys(filters).length > 0) {
        setRecipes(res.data.data);
        setTotal(res.data.data.length);
      } else {
        setRecipes(res.data.data);
        setTotal(res.data.total);
      }
    } catch (err) {
      console.error(err);
      setRecipes([]);
    }
  };

  useEffect(() => {
  const fetchRecipes = async () => {
    try {
      let url = '/api/recipes?page=' + page + '&limit=' + limit;

      if (Object.keys(filters).length > 0) {
        const params = new URLSearchParams(filters);
        url = '/api/recipes/search?' + params.toString();
      }

      const res = await axios.get(url);
      if (Object.keys(filters).length > 0) {
        setRecipes(res.data.data);
        setTotal(res.data.data.length);
      } else {
        setRecipes(res.data.data);
        setTotal(res.data.total);
      }
    } catch (err) {
      console.error(err);
      setRecipes([]);
    }
  };

  fetchRecipes();
}, [page, limit, filters]);


  return (
    <div className="p-4">
      <Filters setFilters={setFilters} />

      {recipes.length === 0 ? (
        <div>No recipes found</div>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Cuisine</TableCell>
                <TableCell>Rating</TableCell>
                <TableCell>Total Time</TableCell>
                <TableCell>Serves</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recipes.map((recipe) => (
                <TableRow key={recipe.id} hover onClick={() => setSelectedRecipe(recipe)} style={{ cursor: 'pointer' }}>
                  <TableCell>{recipe.title.length > 30 ? recipe.title.slice(0, 30) + '...' : recipe.title}</TableCell>
                  <TableCell>{recipe.cuisine}</TableCell>
                  <TableCell>
                    <Rating value={recipe.rating || 0} edit={false} size={20} />
                  </TableCell>
                  <TableCell>{recipe.total_time}</TableCell>
                  <TableCell>{recipe.serves}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Pagination Controls */}
      <div style={{ marginTop: 10 }}>
        <Button onClick={() => setPage(page - 1)} disabled={page <= 1}>Prev</Button>
        <span> Page {page} </span>
        <Button onClick={() => setPage(page + 1)} disabled={page * limit >= total}>Next</Button>

        <select value={limit} onChange={(e) => setLimit(parseInt(e.target.value))}>
          {[15, 20, 30, 50].map((n) => (
            <option key={n} value={n}>{n} per page</option>
          ))}
        </select>
      </div>

      {selectedRecipe && (
        <RecipeDrawer recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
};

export default RecipeTable;

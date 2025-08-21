// src/components/RecipeDrawer.js
import React from 'react';
import { Drawer, Typography, Divider, Table, TableBody, TableRow, TableCell } from '@mui/material';

const RecipeDrawer = ({ recipe, onClose }) => {
  return (
    <Drawer anchor="right" open={!!recipe} onClose={onClose}>
      <div style={{ width: 400, padding: 20 }}>
        <Typography variant="h5">{recipe.title}</Typography>
        <Typography variant="subtitle1">{recipe.cuisine}</Typography>
        <Divider style={{ margin: '10px 0' }} />

        <Typography><strong>Description:</strong> {recipe.description}</Typography>
        <Typography><strong>Total Time:</strong> {recipe.total_time} mins</Typography>
        <Typography><strong>Prep Time:</strong> {recipe.prep_time} mins</Typography>
        <Typography><strong>Cook Time:</strong> {recipe.cook_time} mins</Typography>
        <Typography><strong>Serves:</strong> {recipe.serves}</Typography>

        <Divider style={{ margin: '10px 0' }} />
        <Typography variant="h6">Nutrition</Typography>
        <Table size="small">
          <TableBody>
            {Object.entries(recipe.nutrients || {}).map(([key, value]) => (
              <TableRow key={key}>
                <TableCell>{key}</TableCell>
                <TableCell>{value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Drawer>
  );
};

export default RecipeDrawer;

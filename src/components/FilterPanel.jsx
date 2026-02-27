import React from "react";
import { Box, TextField } from "@mui/material";

const FilterPanel = ({ filters, setFilters }) => {
  return (
    <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
      <TextField
        label="Search User"
        variant="outlined"
        value={filters.user}
        onChange={(e) => setFilters({ ...filters, user: e.target.value })}
      />
      <TextField
        label="Search Action"
        variant="outlined"
        value={filters.action}
        onChange={(e) => setFilters({ ...filters, action: e.target.value })}
      />
    </Box>
  );
};

export default FilterPanel;
import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import FilterPanel from "../components/FilterPanel";
import ActivityTable from "../components/ActivityTable";
import { fetchActivities } from "../service/Api";

const Dashboard = () => {
  const [activities, setActivities] = useState([]);
  const [filters, setFilters] = useState({ user: "", action: "" });

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchActivities();
      setActivities(data);
    };
    loadData();
  }, []);

  const filteredActivities = activities.filter(
    (a) =>
      a.user.toLowerCase().includes(filters.user.toLowerCase()) &&
      a.action.toLowerCase().includes(filters.action.toLowerCase())
  );

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom>
        Activity Log & Audit Trail Dashboard
      </Typography>

      <FilterPanel filters={filters} setFilters={setFilters} />

      <ActivityTable activities={filteredActivities} />
    </Box>
  );
};

export default Dashboard;
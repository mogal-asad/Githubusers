import React from "react";
import { useNavigate } from "react-router-dom";
import { Button, Stack, Typography } from "@mui/material";

const Home = () => {
  const navigate = useNavigate();

  return (
    <Stack
      spacing={3}
      alignItems="center"
      justifyContent="center"
      sx={{ height: "100vh" }}
    >
      <Typography variant="h4">
        Github Users Data
      </Typography>

      <Button
        variant="contained"
        onClick={() => navigate("/github-users")}
      >
        Github Users
      </Button>

      <Button
        variant="contained"
        color="secondary"
        onClick={() => navigate("/github-table")}
      >
        Github Users Table
      </Button>
    </Stack>
  );
};

export default Home;

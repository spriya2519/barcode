import React, { useState } from "react";
import {
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
} from "@mui/material";

export default function LoginForm({ onLogin }) {
  const [name, setName] = useState("");
  const [staffNo, setStaffNo] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !staffNo) {
      alert("Please fill in all fields!");
      return;
    }
    onLogin({ name, staffNo, date });
  };

  return (
    <Grid
      container
      justifyContent="center"
      alignItems="center"
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #6EE7B7 0%, #3B82F6 100%)",
        p: 2,
      }}
    >
      <Grid item xs={12} sm={8} md={4}>
        <Paper
          elevation={6}
          sx={{
            p: 4,
            borderRadius: 3,
            backgroundColor: "white",
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          {/* Dummy Logo Section */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mb: 1,
            }}
          >
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg, #60A5FA 0%, #2563EB 100%)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
                fontSize: 28,
                fontWeight: "bold",
              }}
            >
              LOGO
            </Box>
          </Box>

          <Typography
            variant="h5"
            align="center"
            fontWeight="bold"
            color="primary"
          >
            Staff Login
          </Typography>

          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Name"
                  variant="outlined"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Staff No"
                  variant="outlined"
                  value={staffNo}
                  onChange={(e) => setStaffNo(e.target.value)}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type="date"
                  label="Date"
                  InputLabelProps={{ shrink: true }}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </Grid>

              <Grid item xs={12}>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  sx={{
                    background:
                      "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)",
                    color: "white",
                    py: 1.5,
                    borderRadius: 2,
                    "&:hover": {
                      background:
                        "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
                    },
                  }}
                >
                  Login
                </Button>
              </Grid>
            </Grid>
          </form>
        </Paper>
      </Grid>
    </Grid>
  );
}

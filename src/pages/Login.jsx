// import React from "react";
import { Box } from "@mui/system";
// import React from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import { Snackbar } from "@mui/material";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const submit = async () => {
    const response = await fetch(
      `${import.meta.env.VITE_BASE_URL}/api/v1/auth/login`,
      {
        method: "POST",
        headers: {
          contentType: "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
        credentials: "include",
      },
    );
    const data = await response.json();
    if (response.status === 200) {
      Snackbar("success", data.message);
      resetForm();
    } else {
      Snackbar("error", data.error);
    }
  };

  const resetForm = () => {
    setUsername("");
    setPassword("");
  };
  return (
    <div className="login-container">
      <Box
        sx={{
          border: "1px solid black",
          padding: "16px",
          borderRadius: "12px",
          maxWidth: "400px",
        }}
      >
        <h1>Login</h1>

        <TextField
          id="standard-basic"
          label="Username"
          variant="standard"
          sx={{ marginBottom: "8px" }}
          required
          fullWidth
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextField
          id="standard-basic"
          label="Password"
          variant="standard"
          type="password"
          sx={{ marginBottom: "8px" }}
          required
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button
          variant="contained"
          type="submit"
          sx={{ marginTop: "12px" }}
          fullWidth
          onClick={submit}
        >
          LOGIN
        </Button>
      </Box>
    </div>
  );
};

export default Login;

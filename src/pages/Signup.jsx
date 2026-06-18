import { Box } from "@mui/system";
// import React from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import { Snackbar } from "@mui/material";

const Signup = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    const response = await fetch(
      `${import.meta.env.VITE_BASE_URL}/api/v1/auth/signup`,
      {
        method: "POST",
        headers: {
          contentType: "application/json",
        },
        body: JSON.stringify({
          name: name,
          phone: phone,
          email: email,
          username: username,
          password: password,
        }),
      },
    );
    const data = await response.json();
    if (response.status === 201) {
      Snackbar("success", "user created");
      resetForm();
    } else {
      Snackbar("error", data.error);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setUsername("");
    setPassword("");
  };
  return (
    <div className="signup-container">
      <Box
        sx={{
          border: "1px solid black",
          padding: "16px",
          borderRadius: "12px",
          maxWidth: "400px",
        }}
      >
        <h1>Sign up</h1>
        <TextField
          id="standard-basic"
          label="Full Name"
          variant="standard"
          sx={{ marginBottom: "8px" }}
          required
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          id="standard-basic"
          label="Phone Number"
          type="tel"
          variant="standard"
          sx={{ marginBottom: "8px" }}
          required
          fullWidth
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <TextField
          id="standard-basic"
          label="Email"
          type="email"
          variant="standard"
          sx={{ marginBottom: "8px" }}
          required
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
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
          SIGNUP
        </Button>
      </Box>
    </div>
  );
};

export default Signup;

import {
  Button,
  Card,
  CardContent,
  Container,
  TextField,
  Typography,
  Box
} from "@mui/material";
import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const res = await axios.post("/auth/login", {
        email,
        password
      });

      if (!res.data?.user) {
        alert("Login failed");
        return;
      }

      login(res.data);

      navigate("/users");

    } catch (err) {
      alert(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <Container maxWidth="sm">
      <Card sx={{ mt: 8, p: 2, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h4" textAlign="center" gutterBottom>
            Login
          </Typography>

          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            onClick={handleSubmit}
          >
            Login
          </Button>

          <Box textAlign="center" mt={2}>
            <Typography variant="body2">
              Don’t have an account?{" "}
              <Link to="/register" style={{ textDecoration: "none" }}>
                <strong>Register</strong>
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
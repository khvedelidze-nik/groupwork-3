import React, { useState } from "react";
import { StyledAuthForm } from "../../../styles/forms/StyledAuthForm";
import {
  Button,
  Divider,
  FormControl,
  IconButton,
  Input,
  InputAdornment,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import { StyledLink } from "../../../styles/links/StyledLink";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import loginUser from "../../api/accounts/loginUser";

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };
  const handleMouseUpPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };

  const handleCleanup = () => {
    setEmail("");
    setPassword("");
  };
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    loginUser({ email: email, password: password });

    handleCleanup();
  };
  return (
    <StyledAuthForm onSubmit={onSubmit}>
      <Typography variant="h5">Log In</Typography>
      <TextField
        variant="standard"
        type="text"
        label="Email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <FormControl variant="standard">
        <InputLabel htmlFor="password">Password *</InputLabel>
        <Input
          id="password"
          size="small"
          required
          value={password}
          type={showPassword ? "text" : "password"}
          endAdornment={
            <InputAdornment position="end">
              <IconButton
                size="small"
                aria-label={
                  showPassword ? "hide the password" : "display the password"
                }
                onClick={handleClickShowPassword}
                onMouseDown={handleMouseDownPassword}
                onMouseUp={handleMouseUpPassword}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          }
          onChange={(e) => setPassword(e.target.value as string)}
        />
      </FormControl>

      <Button variant="contained" type="submit">
        Log In
      </Button>
      <Button variant="outlined">
        <StyledLink to={"/"}>Cancel</StyledLink>
      </Button>

      <Divider />
      <Typography>
        <span>Don't have an account?</span>
      </Typography>
      <Button variant="outlined">
        <StyledLink to={"/signup"}>Sign Up</StyledLink>
      </Button>
    </StyledAuthForm>
  );
};

export default LoginForm;

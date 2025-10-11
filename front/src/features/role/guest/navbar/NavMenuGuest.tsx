import { Button, Grid } from "@mui/material";
import React from "react";
import { StyledLink } from "../../../../styles/links/StyledLink";

const NavMenuGuest: React.FC = () => {
  return (
    <Grid container spacing={2}>
      <Grid>
        <Button variant="contained">
          <StyledLink to={"/login"}>Log In</StyledLink>
        </Button>
      </Grid>
      <Grid>
        <Button variant="outlined">
          <StyledLink to={"/signup"}>Sign Up</StyledLink>
        </Button>
      </Grid>
    </Grid>
  );
};

export default NavMenuGuest;

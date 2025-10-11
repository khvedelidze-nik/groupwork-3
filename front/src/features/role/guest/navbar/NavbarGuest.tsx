import React from "react";
import { Button, Grid } from "@mui/material";
import { StyledNavLink } from "../../../../styles/links/StyledNavLink";

const NavbarGuest: React.FC = () => {
  return (
    <Grid container spacing={2}>
      <Grid>
        <Button variant="text">
          <StyledNavLink to={"/"}>Home</StyledNavLink>
        </Button>
      </Grid>
      <Grid>
        <Button variant="text">
          <StyledNavLink to={"/couriers"}>Couriers</StyledNavLink>
        </Button>
      </Grid>
    </Grid>
  );
};

export default NavbarGuest;

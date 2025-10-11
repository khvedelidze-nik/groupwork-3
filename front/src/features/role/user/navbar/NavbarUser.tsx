import { Button, Grid } from "@mui/material";
import React from "react";
import { StyledNavLink } from "../../../../styles/links/StyledNavLink";

const NavbarUser: React.FC = () => {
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
      <Grid>
        <Button variant="text">
          <StyledNavLink to={"/orders"}>Orders</StyledNavLink>
        </Button>
      </Grid>
    </Grid>
  );
};

export default NavbarUser;

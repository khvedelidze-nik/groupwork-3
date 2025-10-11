import { Button, Grid } from "@mui/material";
import React from "react";
import { StyledNavLink } from "../../../../styles/links/StyledNavLink";

const NavbarAdmin: React.FC = () => {
  return (
    <Grid container spacing={2}>
      <Grid>
        <Button variant="text">
          <StyledNavLink to={"/"}>Home</StyledNavLink>
        </Button>
      </Grid>
      <Grid>
        <Button variant="text">
          <StyledNavLink to={"/admin/dashboard"}>Dashboard</StyledNavLink>
        </Button>
      </Grid>
      <Grid>
        <Button variant="text">
          <StyledNavLink to={"/admin/couriers"}>Couriers</StyledNavLink>
        </Button>
      </Grid>
      <Grid>
        <Button variant="text">
          <StyledNavLink to={"/admin/users"}>Users</StyledNavLink>
        </Button>
      </Grid>
      <Grid>
        <Button variant="text">
          <StyledNavLink to={"/admin/admins"}>Admins</StyledNavLink>
        </Button>
      </Grid>
    </Grid>
  );
};

export default NavbarAdmin;

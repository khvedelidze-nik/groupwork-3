import styled from "@emotion/styled";
import { NavLink } from "react-router-dom";

export const StyledNavLink = styled(NavLink)`
  all: unset;
  color: #555;

  &.active {
    all: unset;
    color: #111;
  }
`;

import type { NavbarInterface } from "../../shared/interfaces/NavbarInterface";
import { StyledLogo } from "../../styles/images/StyledLogo";

const Navbar = ({ nav, menu }: NavbarInterface) => {
  return (
    <nav
      style={{
        backgroundColor: "white",
        boxShadow: "0 0 10px #000",
        padding: "10px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", gap: "20px" }}>
        <StyledLogo src="/Logo.png" />
        {nav}
      </div>
      {menu}
    </nav>
  );
};

export default Navbar;

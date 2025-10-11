// import useAuth from "../../shared/hooks/useAuth";
import Navbar from "../navbar/Navbar";
import NavbarGuest from "../role/guest/navbar/NavbarGuest";
import NavMenuGuest from "../role/guest/navbar/NavMenuGuest";
import NavbarUser from "../role/user/navbar/NavbarUser";
import NavMenuUser from "../role/user/navbar/NavMenuUser";
import NavbarCourier from "../role/courier/navbar/NavbarCourier";
import NavMenuCourier from "../role/courier/navbar/NavMenuCourier";
import NavbarAdmin from "../role/admin/navbar/NavbarAdmin";
import NavMenuAdmin from "../role/admin/navbar/NavMenuAdmin";

const ProtectedNavbar = () => {
  //   const { user } = useAuth();
  const user = { role: "ADMIN" };
  if (user && user.role === "USER")
    return <Navbar nav={<NavbarUser />} menu={<NavMenuUser />} />;
  if (user && user.role === "COURIER")
    return <Navbar nav={<NavbarCourier />} menu={<NavMenuCourier />} />;
  if (user && user.role === "ADMIN")
    return <Navbar nav={<NavbarAdmin />} menu={<NavMenuAdmin />} />;
  return <Navbar nav={<NavbarGuest />} menu={<NavMenuGuest />} />;
};

export default ProtectedNavbar;

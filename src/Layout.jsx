import { Outlet } from "react-router-dom";
import NavBar from "./Components/NavBar";
import ScrollProgressBar from "./Components/ScrollProgressBar";
import WhatsappBtn from "./Components/WhatsappBtn";

function Layout() {
  return (
    <>
      <ScrollProgressBar />
      <NavBar />
      <main>
        <Outlet />
      </main>
      <WhatsappBtn />
    </>
  );
}

export default Layout;

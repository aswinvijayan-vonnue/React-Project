import { Outlet } from "react-router-dom";
import { Header } from "../header/headerComponent";
import NavBar from "../../navComponent/navBarComponent";

const AppLayout = () => {
  return (
    <>
      <header>
        <Header />
      </header>
      <NavBar />
      <main>
        <Outlet />
      </main>
    </>
  );
};
export default AppLayout;

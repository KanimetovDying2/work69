import { Outlet, Link } from "react-router-dom";
import FormFilm from "./FormFilm";

const Layout = () => {
  return (
    <div>
      <header>
        <Link to="/">
          <h1>TV Maze</h1>
        </Link>
      </header>
      <main>
        <FormFilm />
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

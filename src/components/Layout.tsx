import { Outlet, Link } from "react-router-dom";
import FormFilm from "./FormFilm";

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="container flex h-16 items-center py-4">
          <Link to="/" className="transition hover:opacity-80">
            <h1 className="text-2xl font-bold tracking-tight text-blue-600">
              TV Maze
            </h1>
          </Link>
        </div>
      </header>

      <main className="py-8">
        <div className="container">
          <FormFilm />
          <div className="mt-6">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;

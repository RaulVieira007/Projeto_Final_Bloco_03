import { Link } from "react-router-dom";

function NavBar() {
  return (
    <>
      <div className="w-full flex justify-center py-4 bg-gradient-to-r from-orange-500 to-blue-600 text-white shadow-md">
        <div className="container flex justify-between items-center text-lg mx-8">
          <h1 className="font-bold text-2xl">DrogaLisa 💊</h1>
          <ul className="flex gap-6">
            <li>
              <Link
                to="/"
                className="hover:text-orange-200 transition-colors duration-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/produtos"
                className="hover:text-orange-200 transition-colors duration-300"
              >
                Produtos
              </Link>
            </li>
            <li>
              <Link
                to="/categorias"
                className="hover:text-orange-200 transition-colors duration-300"
              >
                Categorias
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default NavBar;

import { Outlet, Link } from "react-router-dom";
import Layout from "../layout/layout";

const Loja = () => {
  return (
    <div>
      <div className="container">
        <Layout/>
        <h1>Loja</h1>
        <p>
          Bem-vindo à nossa loja! Aqui você encontrará uma variedade de produtos
          incríveis.
        </p>
        <p>Explore nossas categorias e aproveite as ofertas especiais!</p>
      </div>
      <nav>
        <ul>
          <li>
            <Link to="/mochilas">Mochilas</Link>
          </li>
          <li>
            <Link to="/mochilascarga">Mochilas Carga</Link>
          </li>
          <li>
            <Link to="/mochilasviagem">Mochilas Viagem</Link>
          </li>
        </ul>
      </nav>
      <Outlet />
    </div>
  );
};
export default Loja;

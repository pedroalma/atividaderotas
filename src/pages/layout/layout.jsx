import { Outlet,Link } from "react-router-dom";

const Layout = () => {
    return (
        <div>
            <nav>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/loja">Loja</Link>
                    </li>
                    <li>
                        <Link to="/lancamento">Lancamento</Link>
                    </li>
                    <li>
                        <Link to="/liquidacao">Liquidacao</Link>
                    </li>
                    <li>
                        <Link to="/quem_somos">Quem_Somos</Link>
                    </li>
                    <li>
                        <Link to="/contato">Contato</Link>
                    </li>
                    <li>
                        <Link to="/carrinho">Carrinho</Link>
                    </li>
                </ul>
            </nav>
            <Outlet />
        </div>
    );
};
export default Layout;
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Layout from "../layout/layout";
import Loja from "../loja/loja";
import Lancamento from "../lancamento/lancamento";
import Liquidacao from "../liquidacao/liquidacao";
import Novidades from "../novidades/novidades";
import Quem_Somos from "../quem-somos/quem-somos";
import Contato from "../contato/contato";
import Carrinho from "../carrinho/carrinho";
import Error from "../Error/Error";
import Mochilas from "../loja/mochilas";
import MochilasCarga from "../loja/mochilascarga";
import MochilasViagem from "../loja/mochilasviagem";

function Home(){
    return(
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout/>}/>
                    <Route path="/loja" element={<Loja/>}/>
                    <Route path="/lancamento" element={<Lancamento/>}/>
                    <Route path="/liquidacao" element={<Liquidacao/>}/>
                    <Route path="/novidades" element={<Novidades/>}/>
                    <Route path="/quem_somos" element={<Quem_Somos/>}/>
                    <Route path="/contato" element={<Contato/>}/>
                    <Route path="/carrinho" element={<Carrinho/>}/>
                    <Route path="/mochilas" element={<Mochilas/>}/>
                    <Route path="/mochilascarga" element={<MochilasCarga/>}/>
                    <Route path="/mochilasviagem" element={<MochilasViagem/>}/>
                    <Route path="*" element={<Error/>}/>
                </Routes>
            </BrowserRouter>
        </div>
    )
}
export default Home;
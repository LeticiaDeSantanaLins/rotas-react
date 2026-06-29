import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
  import Home from "./components/Home";
  import Sobre from "./components/Sobre";
  import Contato from "./components/Contato";
  
  export default function App() {
    return (
      <BrowserRouter>
        <nav>
         <Link to="/">Home</Link> | {" "}
         <Link to="/sobre">Sobre</Link> | {" "}
         <Link to="/contato">Contato</Link>
       </nav>
 
       <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/sobre" element={<Sobre />} />
         <Route path="/contato" element={<Contato />} />
       </Routes>
     </BrowserRouter>
   );
 }


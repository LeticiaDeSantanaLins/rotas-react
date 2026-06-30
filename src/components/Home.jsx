// src/components/Home.jsx
import { useNavigate } from "react-router-dom";
import "./Home.css"; 

export default function Home() {
  const navigate = useNavigate();

   return (
    <main className="home">
      <h1>Projeto rotas-react - Inovaê</h1>
      <p> Realizado por: Letícia de Santana 3A .</p>

      <button onClick={() => navigate("/cursos")}> 
        Conheça Nossos Cursos!
        </button>
    </main>
   );
 }

 
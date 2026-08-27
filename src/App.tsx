import './App.css'
import MojangIntro from './MojangIntro'
import Header from './components/Header'
import Sky from './components/Sky'
import Overworld from './components/overworld/Overworld'
import BedrockSection from './components/overworld/BedrockSection'
import CoordinatesHUD from './components/CoordinatesHUD'
import QuizSection from './components/QuizSection'
import Nether from './components/nether/Nether'
import NetherBedrockSection from './components/nether/NetherBedrockSection'
import End from './components/end/End'

function App() {

  return (
    <>

{/* ================= INTRO DA MOJANG ================= */}

      <MojangIntro />

{/* ================= HEADER (CABEÇALHO) ================= */}

      <Header />

{/* ================= COORDENADAS (X, Y, Z) ================= */}

      <CoordinatesHUD />

{/* ================= CÉU E SOL ================= */}

      <Sky />

{/* ================= OVERWORLD ================= */}

      <Overworld />

{/* ================= BEDROCK ================= */}

      <BedrockSection />

{/* ================= NETHER ================= */}

      <Nether />

{/* ================= TRANSIÇÃO NETHER → THE END ================= */}

      <NetherBedrockSection />

{/* ================= THE END ================= */}

      <End />

{/* ================= QUIZ ================= */}

      <QuizSection />

{/* ================= FOOTER (RODAPÉ) ================= */}

      <footer className="minecraft-footer">

        <p>
          © 2026 Minecraft.
          Criado por um fã do jogo.
        </p>

        <p>
          Minecraft é marca registrada da Mojang Studios.
        </p>

      </footer>

    </>
  )
}

export default App
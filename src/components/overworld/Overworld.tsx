import BlockLayer from '../BlockLayer'

function Overworld() {
  return (
    <main
      id="mundo"
      className="world-story"
    >

        {/* ================= CAMADAS DO OVERWORLD ================= */}

        <div className="overworld-layers">

  {/* ================= SUPERFÍCIE ================= */}

  <BlockLayer
    texture="/blocks/dirt.png"
    topTexture="/blocks/grass_block.png"
    transitionTextures={[
      "/blocks/stone.png",
    ]}
    transitionRows={2}
    rows={6}
    columns={16}
    className="surface-layer"
  />


  {/* ================= PEDRA ================= */}

  <BlockLayer
    texture="/blocks/stone.png"
    transitionTextures={[
      "/blocks/deepslate.png",
    ]}
    transitionRows={2}
    rows={16}
    columns={16}
    ores={[
      "/blocks/coal_ore.png",
      "/blocks/iron_ore.png",
      "/blocks/copper_ore.png",
      "/blocks/gold_ore.png",
    ]}
    oreChance={0.07}
    className="stone-layer"
  />


  {/* ================= DEEPSLATE ================= */}

  <BlockLayer
    texture="/blocks/deepslate.png"
    transitionTextures={[
      "/blocks/bedrock.png",
    ]}
    transitionRows={2}
    rows={19}
    columns={16}
    ores={[
      "/blocks/deepslate_coal_ore.png",
      "/blocks/deepslate_iron_ore.png",
      "/blocks/deepslate_copper_ore.png",
      "/blocks/deepslate_gold_ore.png",
      "/blocks/deepslate_diamond_ore.png",
    ]}
    oreChance={0.055}
    className="deep-layer"
  />

</div>



{/* ================= CONTEÚDO ÚNICO ================= */}

<div className="overworld-content">

  {/* ================= MUNDO ================= */}

  <section 
  id="oqueé"
  className="world-content-section">

    <h2>
      O que é Minecraft?
    </h2>

    <p className="world-subtitle">
      Um mundo aberto onde o jogador pode explorar, construir e criar.
    </p>

    <p>
      Minecraft é um jogo eletrônico do gênero sandbox, desenvolvido pela
      Mojang Studios. Nele, o jogador é colocado em um mundo formado
      principalmente por blocos, onde pode explorar diferentes ambientes,
      coletar recursos, construir estruturas e criar diversos itens.
    </p>

    <p>
      O jogo não possui apenas uma forma de jogar. O jogador pode escolher
      explorar o mundo, construir suas próprias criações, enfrentar criaturas,
      procurar recursos ou simplesmente descobrir os diferentes lugares
      encontrados durante a aventura.
    </p>

    <p>
      O mundo de Minecraft é composto por diferentes dimensões, sendo o
      Overworld a principal delas. É nele que normalmente começa a jornada
      do jogador e onde estão presentes diversos biomas, criaturas, estruturas
      e recursos.
    </p>

  </section>


  {/* ================= EXPLORAÇÃO ================= */}

  <section
    id="overworld"
    className="world-content-section"
  >

    <h2>
      Conhecendo o Overworld
    </h2>

    <p className="world-subtitle">
      A dimensão onde a maior parte da aventura começa.
    </p>

    <p>
      O Overworld, também conhecido como Mundo Superior, é a dimensão
      principal de Minecraft. Ele possui uma grande variedade de paisagens
      geradas pelo jogo, formando um mundo que pode ser explorado em
      diferentes direções.
    </p>

    <p>
      Nesse mundo, é possível encontrar diversos biomas, como florestas,
      planícies, desertos, montanhas, oceanos, pântanos e muitos outros.
      Cada bioma possui características próprias, incluindo diferentes
      tipos de terreno, vegetação, animais e condições ambientais.
    </p>

    <div className="minecraft-facts">

      <div>
        <strong>
          Biomas
        </strong>

        <span>
          Diferentes ambientes possuem características e recursos próprios.
        </span>
      </div>

      <div>
        <strong>
          Estruturas
        </strong>

        <span>
          Construções geradas pelo mundo podem ser encontradas durante a exploração.
        </span>
      </div>

      <div>
        <strong>
          Criaturas
        </strong>

        <span>
          Animais e outras criaturas fazem parte dos diferentes ambientes.
        </span>
      </div>

    </div>

  </section>


  {/* ================= MINERAÇÃO ================= */}

  <section
    id="mineração"
    className="world-content-section"
  >

    <h2>
      Mineração e recursos
    </h2>

    <p className="world-subtitle">
      Grande parte dos recursos necessários para a aventura está escondida no subsolo.
    </p>

    <p>
      A mineração é uma das atividades fundamentais de Minecraft. Ao
      escavar o terreno, o jogador pode encontrar diferentes tipos de
      blocos e recursos utilizados na criação de ferramentas, equipamentos,
      construções e outros itens.
    </p>

    <p>
      Entre os recursos encontrados no subsolo estão os minérios. Carvão,
      ferro, cobre, ouro, redstone, lápis-lazúli, diamante e esmeralda
      possuem diferentes funções e podem ser utilizados em diversas
      atividades ao longo do jogo.
    </p>

    <h3>
      Ferramentas
    </h3>

    <p>
      As ferramentas facilitam a coleta de recursos e permitem quebrar
      determinados blocos com maior eficiência. A picareta, por exemplo,
      é utilizada principalmente para minerar blocos de pedra e diversos
      minérios. As ferramentas podem ser produzidas utilizando diferentes
      materiais, como madeira, pedra, ferro, ouro e diamante.
    </p>

  </section>


  {/* ================= PROFUNDEZAS ================= */}

  <section 
  id="profundezas"
  className="world-content-section">

    <h2>
      As profundezas do Overworld
    </h2>

    <p className="world-subtitle">
      Quanto mais o jogador desce, mais o ambiente começa a mudar.
    </p>

    <p>
      O mundo de Minecraft possui diferentes níveis de profundidade. Ao
      deixar a superfície e avançar pelo subsolo, o jogador encontra
      diferentes tipos de pedra, cavernas, minérios e outros recursos.
    </p>

    <p>
      Em regiões mais profundas, a pedra comum dá lugar à deepslate,
      um bloco mais resistente e de aparência mais escura. Nessa região
      também podem ser encontrados minérios em suas variantes deepslate,
      além de outros recursos importantes para a progressão do jogador.
    </p>

    <p>
      As cavernas também fazem parte do subsolo do Overworld. Elas podem
      apresentar diferentes formações e tamanhos, tornando a exploração
      subterrânea uma parte importante da aventura.
    </p>

    <div className="highlight-text">
      As profundezas do Overworld escondem alguns dos recursos mais importantes
      para a evolução do jogador.
    </div>

  </section>


  {/* ================= SOBREVIVÊNCIA ================= */}

  <section
    id="sobrevivencia"
    className="world-content-section"
  >

    <h2>
      Sobrevivência no Overworld
    </h2>

    <p className="world-subtitle">
      Explorar o mundo também significa aprender a sobreviver nele.
    </p>

    <p>
      No modo Sobrevivência, o jogador precisa administrar seus recursos
      e se preparar para os diferentes desafios encontrados no mundo.
      Coletar materiais, conseguir alimentos, criar ferramentas e construir
      um local seguro são algumas das atividades importantes durante a
      aventura.
    </p>

    <p>
      O Overworld também possui um ciclo de dia e noite. Durante a noite,
      algumas criaturas hostis podem surgir em locais escuros, tornando
      necessário tomar cuidado ao explorar. Por isso, iluminação, abrigo
      e equipamentos podem ser importantes para proteger o jogador.
    </p>

    <h3>
      Recursos importantes
    </h3>

    <ul className="minecraft-list">

      <li>
        Madeira para criar os primeiros itens e ferramentas.
      </li>

      <li>
        Alimentos para recuperar a fome e manter o jogador preparado.
      </li>

      <li>
        Ferramentas para coletar recursos com maior eficiência.
      </li>

      <li>
        Fornalha para cozinhar alimentos e fundir determinados materiais.
      </li>

      <li>
        Cama para definir um ponto de renascimento e passar a noite.
      </li>

      <li>
        Armaduras e outros equipamentos para aumentar a proteção durante a aventura.
      </li>

    </ul>

  </section>


</div>


      </main>

    )
}

export default Overworld
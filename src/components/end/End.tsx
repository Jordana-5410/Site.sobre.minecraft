import BlockLayer from '../BlockLayer'

function End() {

  return (

    <main className="end-world">

      {/* ================= CAMADAS DO THE END ================= */}

<div className="end-layers">

  {/* ================= END STONE ================= */}

  <BlockLayer
    texture="/end.blocks/end_stone.png"
    rows={25}
    columns={16}
    ores={[
      "/end.blocks/end_stone_bricks.png",
    ]}
    oreChance={0.025}
    className="end-stone-layer"
  />

  {/* ================= REGIÃO MAIS PROFUNDA ================= */}

  <BlockLayer
    texture="/end.blocks/end_stone.png"
    rows={6}
    columns={16}
    ores={[
      "/end.blocks/end_stone_bricks.png",
    ]}
    oreChance={0.035}
    className="end-deep-layer"
  />

</div>


{/* ================= CONTEÚDO DO THE END ================= */}

<div className="end-content">

  <section className="end-content-section">

    {/* ================= O THE END ================= */}

    <h2>
      O The End
    </h2>

    <p className="end-subtitle">
      UMA DIMENSÃO DISTANTE, MISTERIOSA E MARCADA PELO VAZIO.
    </p>

    <p>
      O The End é uma das dimensões de Minecraft e representa uma das
      etapas mais avançadas da aventura. Diferente do Overworld e do
      Nether, essa dimensão possui uma paisagem mais isolada, formada
      por grandes ilhas que flutuam sobre um enorme espaço vazio.
    </p>

    <p>
      A maior parte do terreno é formada por end stone, um bloco
      característico dessa dimensão. O The End também possui um céu
      escuro e criaturas próprias, criando um ambiente bastante
      diferente das outras regiões do jogo.
    </p>

    <p>
      Para chegar ao The End, o jogador precisa encontrar uma stronghold
      no Overworld. Dentro dela existe uma sala que contém o Portal do
      End. Para ativá-lo, é necessário colocar Olhos do Ender nos
      espaços da estrutura.
    </p>

    <p>
      Depois de atravessar o portal, o jogador chega à ilha central
      do The End. É nessa região que está localizada a arena da batalha
      contra o Dragão Ender, um dos principais desafios de Minecraft.
    </p>


    {/* ================= ILHAS E HABITANTES ================= */}

    <h3>
      As ilhas e seus habitantes
    </h3>

    <p>
      O The End possui uma grande ilha central e diversas ilhas externas.
      A ilha central é o local onde o jogador chega ao entrar na dimensão
      e onde acontece a batalha contra o Dragão Ender.
    </p>

    <p>
      Depois da região central, existem grandes áreas de vazio que
      separam as diferentes ilhas. Nas regiões externas, o jogador pode
      encontrar ilhas de vários tamanhos formadas principalmente por
      end stone.
    </p>

    <p>
      Os endermen são as criaturas mais características dessa dimensão.
      Eles aparecem em grande quantidade nas ilhas e também podem ser
      encontrados em outras regiões de Minecraft. Essas criaturas podem
      transportar determinados blocos e possuem a capacidade de se
      teleportar.
    </p>

    <p>
      Normalmente, os endermen são criaturas neutras, mas podem se tornar
      hostis quando provocados. Por isso, o jogador precisa ter cuidado
      ao explorar áreas onde existem muitos deles.
    </p>

    <p>
      O grande espaço vazio entre as ilhas também torna a exploração
      perigosa. Para se deslocar entre diferentes regiões, o jogador
      precisa encontrar maneiras seguras de atravessar essas áreas.
    </p>


    {/* ================= EXPLORAÇÃO E ESTRUTURAS ================= */}

    <h3>
      Exploração e estruturas
    </h3>

    <p>
      As ilhas externas do The End possuem estruturas que podem ser
      encontradas durante a exploração. Entre as mais importantes estão
      as End Cities, grandes construções formadas principalmente por
      blocos de purpur.
    </p>

    <p>
      As End Cities possuem torres, corredores e diferentes áreas
      conectadas. Dentro delas podem ser encontrados baús com diversos
      itens e equipamentos, tornando essas estruturas importantes para
      jogadores que continuam explorando a dimensão depois da batalha
      principal.
    </p>

    <p>
      Algumas End Cities também possuem navios do End próximos às suas
      estruturas. Esses navios podem conter itens importantes para a
      exploração e equipamentos que são bastante úteis durante a
      continuação da aventura.
    </p>

    <p>
      Além das estruturas, as ilhas externas também possuem diferentes
      materiais característicos do The End, como end stone e os blocos
      de purpur utilizados nas construções.
    </p>


    {/* ================= DRAGÃO E AVENTURA ================= */}

    <h3>
      O Dragão Ender e a aventura
    </h3>

    <p>
      O Dragão Ender é o principal desafio encontrado na ilha central
      do The End. A batalha contra ele é uma das etapas mais importantes
      da progressão em Minecraft e exige preparação e atenção por parte
      do jogador.
    </p>

    <p>
      Ao redor da ilha existem grandes pilares de obsidiana. Sobre eles
      ficam os cristais do End, que possuem um papel importante durante
      a batalha, pois ajudam a restaurar a energia do dragão.
    </p>

    <p>
      Durante o combate, o Dragão Ender voa pela região e realiza
      diferentes ataques. O jogador precisa observar seus movimentos,
      lidar com os cristais e utilizar seus equipamentos para conseguir
      derrotá-lo.
    </p>

    <p>
      Depois da derrota do Dragão Ender, o jogador pode continuar
      explorando a dimensão. Portais permitem alcançar as regiões
      externas, onde estão localizadas as End Cities e outras ilhas.
    </p>

    <p>
      Por isso, derrotar o Dragão Ender não significa necessariamente
      o fim da exploração. O The End continua oferecendo novos lugares,
      estruturas e recursos para serem descobertos, tornando essa
      dimensão uma parte importante da aventura mesmo depois da batalha
      principal.
    </p>

  </section>

</div>


    </main>

  )

}

export default End
import BlockLayer from '../BlockLayer'

function Nether() {
  return (
    <main className="nether-world">

      {/* ================= CAMADAS DO NETHER ================= */}

<div className="nether-layers">

  {/* ================= NETHERRACK ================= */}

  <BlockLayer
    texture="/nether.blocks/netherrack.png"
    transitionTextures={[
      "/nether.blocks/blackstone.png",
    ]}
    transitionRows={2}
    rows={14}
    columns={16}
    ores={[
      "/nether.blocks/nether_quartz_ore.png",
      "/nether.blocks/nether_gold_ore.png",
    ]}
    className="nether-netherrack-layer"
  />


  {/* ================= BLACKSTONE ================= */}

  <BlockLayer
    texture="/nether.blocks/blackstone.png"
    transitionTextures={[
      "/nether.blocks/basalt.png",
    ]}
    transitionRows={2}
    rows={8}
    columns={16}
    ores={[
      "/nether.blocks/nether_gold_ore.png",
    ]}
    className="nether-blackstone-layer"
  />


  {/* ================= BASALT ================= */}

  <BlockLayer
    texture="/nether.blocks/basalt.png"
    transitionTextures={[
      "/blocks/bedrock.png",
    ]}
    transitionRows={2}
    rows={12}
    columns={16}
    ores={[
      "/nether.blocks/ancient_debris.png",
    ]}
    className="nether-basalt-layer"
  />


  {/* ================= BEDROCK ================= */}

  <BlockLayer
    texture="/blocks/bedrock.png"
    rows={2}
    columns={16}
    className="nether-bedrock-layer"
  />

</div>


{/* ================= CONTEÚDO DO NETHER ================= */}

<div className="nether-content">

  <section className="nether-content-section">

    <h2>
      O Nether
    </h2>

    <p className="nether-subtitle">
      UMA DIMENSÃO INFERNAL, PERIGOSA E CHEIA DE RECURSOS.
    </p>

    <p>
      O Nether é uma das dimensões de Minecraft e apresenta um ambiente
      completamente diferente do Overworld. Seu território é marcado por
      grandes áreas rochosas, mares de lava, ambientes escuros e criaturas
      que não são encontradas normalmente no Mundo Superior.
    </p>

    <p>
      Para chegar ao Nether, o jogador precisa construir um portal utilizando
      obsidiana e ativá-lo com fogo. Depois de atravessá-lo, o jogador é
      transportado para uma dimensão onde a exploração exige mais cuidado
      devido à grande quantidade de lava, aos terrenos irregulares e aos
      diferentes perigos presentes no ambiente.
    </p>

    <p>
      Apesar de ser um local perigoso, o Nether possui diversos recursos
      importantes para a progressão no jogo. Alguns materiais encontrados
      nessa dimensão são necessários para criar itens, poções e equipamentos,
      além de serem utilizados para alcançar outras partes da aventura.
    </p>


    <h3>
      Ambientes e biomas
    </h3>

    <p>
      O Nether possui diferentes biomas, cada um apresentando características
      próprias. Entre eles estão os Ermos do Nether, as Florestas do Nether,
      os Vales das Almas, os Deltas de Basalto e as Florestas Carmesins.
    </p>

    <p>
      Os Ermos do Nether são regiões extensas dominadas por netherrack,
      enquanto as Florestas do Nether apresentam grandes quantidades de
      vegetação própria da dimensão. Nos Vales das Almas, o terreno possui
      areia e solo das almas, além de uma atmosfera diferente das outras
      regiões.
    </p>

    <p>
      Já os Deltas de Basalto possuem grandes formações de basalto e
      são compostos por terrenos acidentados. As Florestas Carmesins,
      por sua vez, são formadas principalmente por blocos e vegetação
      de coloração avermelhada.
    </p>


    <h3>
      Criaturas do Nether
    </h3>

    <p>
      O Nether também possui diversas criaturas próprias. Algumas são
      encontradas em diferentes regiões da dimensão, enquanto outras
      aparecem principalmente em determinados biomas ou estruturas.
    </p>

    <p>
      Entre as criaturas que podem ser encontradas estão os ghasts,
      piglins, hoglins, cubos de magma, esqueletos wither e blazes.
      Cada uma apresenta comportamentos diferentes e pode representar
      um desafio durante a exploração.
    </p>

    <p>
      Os piglins, por exemplo, possuem uma relação importante com o ouro.
      Já os blazes são encontrados principalmente em fortalezas do Nether
      e são importantes para a obtenção de recursos utilizados na criação
      de poções.
    </p>


    <h3>
      Recursos e mineração
    </h3>

    <p>
      Mesmo sendo uma dimensão perigosa, o Nether possui muitos recursos
      importantes. Entre eles estão o quartzo do Nether, o ouro do Nether,
      a pedra luminosa e diferentes materiais utilizados na construção
      e na criação de itens.
    </p>

    <p>
      O ouro do Nether pode ser encontrado nas paredes e também aparece
      em outras formas dentro da dimensão. O quartzo do Nether é outro
      recurso importante, utilizado principalmente em construções e na
      criação de determinados componentes.
    </p>

    <p>
      Nas regiões mais profundas também é possível encontrar detritos
      ancestrais. Esse material é extremamente raro e pode ser utilizado
      para obter netherita, um dos materiais mais resistentes disponíveis
      para a criação de equipamentos.
    </p>


    <h3>
      Estruturas do Nether
    </h3>

    <p>
      Além dos diferentes biomas, o Nether possui estruturas que podem
      ser encontradas durante a exploração. Entre elas estão as fortalezas
      do Nether e os bastiões em ruínas.
    </p>

    <p>
      As fortalezas são construções formadas principalmente por blocos
      de tijolos do Nether e podem ser importantes para a progressão
      do jogador. Nelas é possível encontrar blazes e outros recursos.
    </p>

    <p>
      Os bastiões em ruínas são grandes estruturas ocupadas por piglins.
      Eles possuem diferentes áreas e podem guardar baús com diversos
      itens e materiais, mas explorá-los pode ser perigoso.
    </p>


    <h3>
      Sobrevivendo no Nether
    </h3>

    <p>
      Explorar o Nether exige planejamento e atenção. A lava aparece em
      grandes quantidades, os terrenos podem ser difíceis de atravessar
      e algumas criaturas são hostis ao jogador. Além disso, cair ou se
      perder nessa dimensão pode dificultar bastante o retorno ao portal.
    </p>

    <p>
      Por isso, é importante levar equipamentos adequados, alimentos,
      blocos para construir caminhos e outros itens que possam ajudar
      durante a exploração. Também é importante observar a localização
      do portal para evitar ficar perdido em uma dimensão tão extensa.
    </p>

    <p>
      O Nether pode ser perigoso, mas também é uma das dimensões mais
      importantes para a progressão de Minecraft. Seus recursos, criaturas
      e estruturas oferecem materiais e desafios que ajudam o jogador a
      avançar ainda mais em sua aventura.
    </p>

  </section>

</div>


    </main>
  )
}

export default Nether
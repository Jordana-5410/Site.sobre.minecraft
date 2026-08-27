import BlockLayer from '../BlockLayer'

function BedrockSection() {

  return (

    <section className="bedrock-world">

      <div className="bedrock-layers">

        {/* ================= BEDROCK DO OVERWORLD ================= */}

        <BlockLayer
          texture="/blocks/bedrock.png"
          transitionTextures={[
            "/nether.blocks/netherrack.png",
          ]}
          transitionRows={2}
          rows={4}
          columns={16}
          className="bedrock-transition-layer"
        />

      </div>

    </section>

  )

}

export default BedrockSection
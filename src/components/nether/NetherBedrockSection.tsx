import BlockLayer from '../BlockLayer'

function NetherBedrockSection() {

  return (

    <section className="nether-bedrock-world">

      <div className="nether-bedrock-layers">

        {/* ================= BEDROCK DO NETHER ================= */}

        <BlockLayer
          texture="/blocks/bedrock.png"
          transitionTextures={[
            "/end.blocks/end_stone.png",
          ]}
          transitionRows={1}
          rows={3}
          columns={16}
          className="nether-end-transition-layer"
        />

      </div>

    </section>

  )

}

export default NetherBedrockSection
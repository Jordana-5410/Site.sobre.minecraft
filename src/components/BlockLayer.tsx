interface BlockLayerProps {
  texture: string
  topTexture?: string
  transitionTextures?: string[]
  transitionRows?: number
  ores?: string[]
  oreChance?: number
  rows?: number
  columns?: number
  className?: string
}

function BlockLayer({
  texture,
  topTexture,
  transitionTextures = [],
  transitionRows = 0,
  ores = [],
  oreChance = 0.06,
  rows = 4,
  columns = 16,
  className = '',
}: BlockLayerProps) {

  const blocks = Array.from(
    { length: rows * columns },
    (_, index) => {

      const row = Math.floor(index / columns)

      const isTopRow = row === 0

      const transitionStart =
        rows - transitionRows

      const isTransition =
        transitionRows > 0 &&
        row >= transitionStart

      let blockTexture = texture

      /* =====================================================
         TOPO
         ===================================================== */

      if (isTopRow && topTexture) {
        blockTexture = topTexture
      }

      /* =====================================================
         TRANSIÇÃO
         =====================================================

         Quanto mais perto do final da camada,
         maior a chance de aparecer a próxima textura.
      */

      if (
        isTransition &&
        transitionTextures.length > 0
      ) {

        const transitionProgress =
          (row - transitionStart + 1) /
          transitionRows

        const transitionChance =
          transitionProgress * 0.8

        if (Math.random() < transitionChance) {

          const randomTransition =
            Math.floor(
              Math.random() *
              transitionTextures.length
            )

          blockTexture =
            transitionTextures[randomTransition]
        }
      }

      /* =====================================================
         MINÉRIOS
         =====================================================

         Minérios não aparecem na primeira linha
         nem nas regiões de transição.
      */

      const canSpawnOre =
        !isTopRow &&
        !isTransition &&
        ores.length > 0

      if (
        canSpawnOre &&
        Math.random() < oreChance
      ) {

        const randomOre =
          Math.floor(
            Math.random() * ores.length
          )

        blockTexture =
          ores[randomOre]
      }

      return {
        texture: blockTexture,
      }
    }
  )

  return (
    <div
      className={`block-layer ${className}`}
      style={{
        gridTemplateColumns:
          `repeat(${columns}, 1fr)`,
      }}
    >

      {blocks.map((block, index) => (

        <div
          key={index}
          className="minecraft-block"
          style={{
            backgroundImage:
              `url(${block.texture})`,
          }}
        />

      ))}

    </div>
  )
}

export default BlockLayer
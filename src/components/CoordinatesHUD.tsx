import { useEffect, useState } from 'react'

function CoordinatesHUD() {

  const [coordinates, setCoordinates] = useState({
    x: 0,
    y: 64,
    z: 0,
  })

  useEffect(() => {

    const handleMouseMove = (event: MouseEvent) => {

      // X acompanha a posição horizontal do mouse
      const x =
        Math.floor(
          (event.clientX / window.innerWidth - 0.5) * 200
        )

      // Z acompanha a posição vertical do mouse
      const z =
        Math.floor(
          (event.clientY / window.innerHeight - 0.5) * 200
        )

      // Y acompanha a descida pela página
      const scrollProgress =
        window.scrollY /
        Math.max(
          document.documentElement.scrollHeight -
            window.innerHeight,
          1
        )

      const y =
        Math.round(
          64 - scrollProgress * 128
        )

      setCoordinates({
        x,
        y,
        z,
      })
    }

    window.addEventListener(
      'mousemove',
      handleMouseMove
    )

    return () => {

      window.removeEventListener(
        'mousemove',
        handleMouseMove
      )

    }

  }, [])

  return (
    <div className="coordinates-hud">

      <span>
        Coordenadas
      </span>

      <strong>
        {coordinates.x} / {coordinates.y} / {coordinates.z}
      </strong>

    </div>
  )
}

export default CoordinatesHUD
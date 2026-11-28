import { useEffect, useRef } from 'react'
import {
  BackSide, BufferAttribute, BufferGeometry, CylinderGeometry, DirectionalLight, DoubleSide, Group,
  HemisphereLight, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PerspectiveCamera, PointLight, Points, PointsMaterial, RingGeometry,
  Scene, SphereGeometry, SRGBColorSpace, WebGLRenderer
} from 'three'

function CosmicScene() {
  const sceneRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const root = sceneRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const interactionTarget = root.parentElement
    if (!interactionTarget) return

    let renderer
    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
    } catch (error) {
      console.warn('3D hero scene unavailable; using the CSS fallback.', error)
      return
    }

    const scene = new Scene()
    const camera = new PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0, 8.5)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.outputColorSpace = SRGBColorSpace
    renderer.setClearColor(0x000000, 0)

    scene.add(new HemisphereLight(0xb8dcff, 0x020817, 1.8))
    const keyLight = new DirectionalLight(0xd7eaff, 3)
    keyLight.position.set(-4, 5, 6)
    scene.add(keyLight)
    const rimLight = new PointLight(0x168cff, 18, 12)
    rimLight.position.set(3.5, 1.5, 2)
    scene.add(rimLight)

    const planetSystem = new Group()
    planetSystem.position.set(0.35, 0.28, -1.3)
    scene.add(planetSystem)

    const planet = new Mesh(
      new SphereGeometry(2.18, 64, 48),
      new MeshStandardMaterial({
        color: 0x071a35,
        emissive: 0x061b3b,
        emissiveIntensity: 0.65,
        roughness: 0.58,
        metalness: 0.28
      })
    )
    planetSystem.add(planet)

    const nodeCount = 640
    const nodePositions = new Float32Array(nodeCount * 3)
    for (let index = 0; index < nodeCount; index += 1) {
      const vertical = 1 - (index / (nodeCount - 1)) * 2
      const horizontalRadius = Math.sqrt(1 - vertical * vertical)
      const angle = Math.PI * (3 - Math.sqrt(5)) * index
      nodePositions[index * 3] = Math.cos(angle) * horizontalRadius * 2.205
      nodePositions[index * 3 + 1] = vertical * 2.205
      nodePositions[index * 3 + 2] = Math.sin(angle) * horizontalRadius * 2.205
    }

    const connectionPositions = []
    for (let index = 0; index < nodeCount; index += 1) {
      for (const offset of [1, 7, 19]) {
        const neighbor = index + offset
        if (neighbor >= nodeCount) continue
        connectionPositions.push(
          nodePositions[index * 3], nodePositions[index * 3 + 1], nodePositions[index * 3 + 2],
          nodePositions[neighbor * 3], nodePositions[neighbor * 3 + 1], nodePositions[neighbor * 3 + 2]
        )
      }
    }
    const networkGeometry = new BufferGeometry()
    networkGeometry.setAttribute('position', new BufferAttribute(new Float32Array(connectionPositions), 3))
    const molecularNetwork = new LineSegments(
      networkGeometry,
      new LineBasicMaterial({ color: 0x39c8ff, transparent: true, opacity: 0.58 })
    )
    planetSystem.add(molecularNetwork)

    const molecularNodes = new Points(
      new BufferGeometry(),
      new PointsMaterial({ color: 0x9beaff, size: 0.032, transparent: true, opacity: 0.96 })
    )
    molecularNodes.geometry.setAttribute('position', new BufferAttribute(nodePositions, 3))
    planetSystem.add(molecularNodes)

    const atmosphere = new Mesh(
      new SphereGeometry(2.27, 64, 64),
      new MeshBasicMaterial({
        color: 0x168cff,
        side: BackSide,
        transparent: true,
        opacity: 0.13
      })
    )
    planetSystem.add(atmosphere)

    const ringMaterial = new MeshBasicMaterial({
      color: 0x55b8ff,
      side: DoubleSide,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    })
    const ring = new Mesh(new RingGeometry(2.28, 2.31, 160), ringMaterial)
    ring.rotation.x = -Math.PI / 2
    ring.position.y = -1.88
    planetSystem.add(ring)

    const outerRing = new Mesh(
      new RingGeometry(2.56, 2.58, 160),
      new MeshBasicMaterial({
        color: 0x247de0,
        side: DoubleSide,
        transparent: true,
        opacity: 0.4,
        depthWrite: false
      })
    )
    outerRing.rotation.x = -Math.PI / 2
    outerRing.position.y = -1.9
    planetSystem.add(outerRing)

    const energyColumn = new Mesh(
      new CylinderGeometry(0.025, 0.42, 2.1, 32, 1, true),
      new MeshBasicMaterial({ color: 0x258cff, transparent: true, opacity: 0.12, side: DoubleSide, depthWrite: false })
    )
    energyColumn.position.y = -0.9
    planetSystem.add(energyColumn)

    const moonOrbit = new Group()
    planetSystem.add(moonOrbit)
    const moon = new Mesh(
      new SphereGeometry(0.105, 24, 24),
      new MeshStandardMaterial({
        color: 0xc3ffff,
        emissive: 0x168cff,
        emissiveIntensity: 1.8,
        roughness: 0.35
      })
    )
    moon.position.set(-2.75, 0.1, 0.18)
    moonOrbit.add(moon)

    const secondMoon = new Mesh(
      new SphereGeometry(0.065, 20, 20),
      new MeshStandardMaterial({
        color: 0x98caff,
        emissive: 0x2778e8,
        emissiveIntensity: 1.5,
        roughness: 0.4
      })
    )
    secondMoon.position.set(2.55, -0.75, 0.5)
    moonOrbit.add(secondMoon)

    const starCount = 520
    const starPositions = new Float32Array(starCount * 3)
    for (let index = 0; index < starCount; index += 1) {
      starPositions[index * 3] = (Math.random() - 0.5) * 13
      starPositions[index * 3 + 1] = (Math.random() - 0.5) * 10
      starPositions[index * 3 + 2] = (Math.random() - 0.5) * 8 - 1
    }
    const starGeometry = new BufferGeometry()
    starGeometry.setAttribute('position', new BufferAttribute(starPositions, 3))
    const stars = new Points(
      starGeometry,
      new PointsMaterial({
        color: 0x9bcaff,
        size: 0.025,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true
      })
    )
    scene.add(stars)

    const resize = () => {
      const { width, height } = root.getBoundingClientRect()
      if (!width || !height) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
      renderer.render(scene, camera)
    }

    let targetX = 0
    let targetY = 0
    const onPointerMove = (event) => {
      const bounds = interactionTarget.getBoundingClientRect()
      targetY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.12
      targetX = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.08
    }
    const onPointerLeave = () => {
      targetX = 0
      targetY = 0
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let isVisible = true
    let frameId = 0
    const renderFrame = () => {
      planetSystem.rotation.y += 0.0013
      moonOrbit.rotation.y += 0.002
      scene.rotation.x += (targetX - scene.rotation.x) * 0.025
      scene.rotation.y += (targetY - scene.rotation.y) * 0.025
      renderer.render(scene, camera)
      if (!reduceMotion && isVisible) frameId = window.requestAnimationFrame(renderFrame)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(root)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
      if (!isVisible) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      } else if (!reduceMotion && !frameId) {
        frameId = window.requestAnimationFrame(renderFrame)
      }
    })
    visibilityObserver.observe(root)
    interactionTarget.addEventListener('pointermove', onPointerMove)
    interactionTarget.addEventListener('pointerleave', onPointerLeave)
    root.classList.add('is-live')
    resize()

    renderFrame()

    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      interactionTarget.removeEventListener('pointermove', onPointerMove)
      interactionTarget.removeEventListener('pointerleave', onPointerLeave)
      root.classList.remove('is-live')
      planet.geometry.dispose()
      planet.material.dispose()
      networkGeometry.dispose()
      molecularNetwork.geometry.dispose()
      molecularNetwork.material.dispose()
      molecularNodes.geometry.dispose()
      molecularNodes.material.dispose()
      atmosphere.geometry.dispose()
      atmosphere.material.dispose()
      ring.geometry.dispose()
      ring.material.dispose()
      outerRing.geometry.dispose()
      outerRing.material.dispose()
      energyColumn.geometry.dispose()
      energyColumn.material.dispose()
      moon.geometry.dispose()
      moon.material.dispose()
      secondMoon.geometry.dispose()
      secondMoon.material.dispose()
      starGeometry.dispose()
      stars.material.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div className="cosmic-scene" ref={sceneRef} aria-hidden="true">
      <canvas className="cosmic-canvas" ref={canvasRef}/>
      <div className="cosmic-stars"/>
      <div className="cosmic-planet"><span/></div>
      <div className="cosmic-horizon"/>
    </div>
  )
}

export default CosmicScene

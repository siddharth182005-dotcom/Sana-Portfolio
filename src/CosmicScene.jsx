import { useEffect, useRef } from 'react'
import {
  BackSide, BufferAttribute, BufferGeometry, DirectionalLight, DoubleSide, Group,
  HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial,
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

    scene.add(new HemisphereLight(0xdac6ff, 0x12091d, 2.1))
    const keyLight = new DirectionalLight(0xf4ddff, 3.2)
    keyLight.position.set(-4, 5, 6)
    scene.add(keyLight)
    const rimLight = new PointLight(0xa34bff, 12, 12)
    rimLight.position.set(3.5, 1.5, 2)
    scene.add(rimLight)

    const planetSystem = new Group()
    planetSystem.position.set(0.35, 0.42, -1.3)
    scene.add(planetSystem)

    const planet = new Mesh(
      new SphereGeometry(1.92, 72, 72),
      new MeshStandardMaterial({
        color: 0x593783,
        emissive: 0x291242,
        emissiveIntensity: 0.5,
        roughness: 0.9,
        metalness: 0.04
      })
    )
    planetSystem.add(planet)

    const atmosphere = new Mesh(
      new SphereGeometry(1.99, 64, 64),
      new MeshBasicMaterial({
        color: 0xb77bff,
        side: BackSide,
        transparent: true,
        opacity: 0.12
      })
    )
    planetSystem.add(atmosphere)

    const ringMaterial = new MeshBasicMaterial({
      color: 0xe4c3ff,
      side: DoubleSide,
      transparent: true,
      opacity: 0.68
    })
    const ring = new Mesh(new RingGeometry(2.35, 2.39, 160), ringMaterial)
    ring.rotation.set(1.03, 0.17, -0.25)
    planetSystem.add(ring)

    const outerRing = new Mesh(
      new RingGeometry(2.78, 2.8, 160),
      new MeshBasicMaterial({
        color: 0xed8be6,
        side: DoubleSide,
        transparent: true,
        opacity: 0.42
      })
    )
    outerRing.rotation.set(1.03, 0.17, -0.25)
    planetSystem.add(outerRing)

    const moonOrbit = new Group()
    planetSystem.add(moonOrbit)
    const moon = new Mesh(
      new SphereGeometry(0.105, 24, 24),
      new MeshStandardMaterial({
        color: 0xf1c9ff,
        emissive: 0x9545d9,
        emissiveIntensity: 1.7,
        roughness: 0.35
      })
    )
    moon.position.set(-2.75, 0.1, 0.18)
    moonOrbit.add(moon)

    const secondMoon = new Mesh(
      new SphereGeometry(0.065, 20, 20),
      new MeshStandardMaterial({
        color: 0xff9bdb,
        emissive: 0xc13e91,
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
        color: 0xe8d8ff,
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
      planet.rotation.y += 0.0013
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
      atmosphere.geometry.dispose()
      atmosphere.material.dispose()
      ring.geometry.dispose()
      ring.material.dispose()
      outerRing.geometry.dispose()
      outerRing.material.dispose()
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

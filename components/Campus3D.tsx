'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export function Campus3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const controlsRef = useRef<any>(null)
  const [currentLocation, setCurrentLocation] = useState(0)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene Setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x1a1a2e)
    sceneRef.current = scene

    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    )
    camera.position.set(0, 10, 20)
    cameraRef.current = camera

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.shadowMap.enabled = true
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(10, 20, 10)
    directionalLight.castShadow = true
    directionalLight.shadow.mapSize.width = 2048
    directionalLight.shadow.mapSize.height = 2048
    scene.add(directionalLight)

    // Ground
    const groundGeometry = new THREE.PlaneGeometry(100, 100)
    const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x2a5a3a })
    const ground = new THREE.Mesh(groundGeometry, groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    scene.add(ground)

    // Create campus buildings
    const buildings = [
      { x: -15, z: 0, name: 'Library', color: 0x3b82f6 },
      { x: 0, z: -20, name: 'Main Building', color: 0x8b5cf6 },
      { x: 15, z: 0, name: 'Lab Block', color: 0xec4899 },
      { x: 0, z: 20, name: 'Auditorium', color: 0x06b6d4 },
    ]

    buildings.forEach((building) => {
      const geometry = new THREE.BoxGeometry(8, 12, 8)
      const material = new THREE.MeshStandardMaterial({
        color: building.color,
        metalness: 0.5,
        roughness: 0.5,
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(building.x, 6, building.z)
      mesh.castShadow = true
      mesh.receiveShadow = true
      mesh.userData.name = building.name
      scene.add(mesh)

      // Add a point light on each building
      const light = new THREE.PointLight(building.color, 0.5, 30)
      light.position.set(building.x, 14, building.z)
      scene.add(light)
    })

    // Add trees
    for (let i = 0; i < 20; i++) {
      const trunkGeometry = new THREE.CylinderGeometry(1, 1.2, 8)
      const trunkMaterial = new THREE.MeshLambertMaterial({ color: 0x8b4513 })
      const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial)
      trunk.position.set(
        (Math.random() - 0.5) * 80,
        4,
        (Math.random() - 0.5) * 80
      )
      trunk.castShadow = true
      scene.add(trunk)

      const leavesGeometry = new THREE.SphereGeometry(6)
      const leavesMaterial = new THREE.MeshLambertMaterial({ color: 0x2a5a3a })
      const leaves = new THREE.Mesh(leavesGeometry, leavesMaterial)
      leaves.position.copy(trunk.position)
      leaves.position.y += 10
      leaves.castShadow = true
      scene.add(leaves)
    }

    // Simple orbit-like controls
    let isDragging = false
    let previousMousePosition = { x: 0, y: 0 }

    renderer.domElement.addEventListener('mousedown', (e) => {
      isDragging = true
      previousMousePosition = { x: e.clientX, y: e.clientY }
    })

    renderer.domElement.addEventListener('mousemove', (e) => {
      if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x
        const deltaY = e.clientY - previousMousePosition.y

        const distance = camera.position.length()
        const theta = Math.atan2(camera.position.x, camera.position.z)
        const phi = Math.acos(camera.position.y / distance)

        const newTheta = theta - deltaX * 0.01
        const newPhi = Math.max(0.1, Math.min(Math.PI - 0.1, phi + deltaY * 0.01))

        camera.position.x = distance * Math.sin(newPhi) * Math.sin(newTheta)
        camera.position.y = distance * Math.cos(newPhi)
        camera.position.z = distance * Math.sin(newPhi) * Math.cos(newTheta)
        camera.lookAt(0, 10, 0)
      }

      previousMousePosition = { x: e.clientX, y: e.clientY }
    })

    renderer.domElement.addEventListener('mouseup', () => {
      isDragging = false
    })

    renderer.domElement.addEventListener('wheel', (e) => {
      e.preventDefault()
      const direction = camera.position.clone().normalize()
      const distance = camera.position.length()
      const newDistance = Math.max(15, Math.min(100, distance + e.deltaY * 0.1))
      camera.position.copy(direction.multiplyScalar(newDistance))
    })

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)

      // Slight rotation for scene
      scene.rotation.y += 0.0001

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
      if (containerRef.current?.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div className="relative w-full h-screen">
      <div ref={containerRef} className="w-full h-full" />

      {/* Controls Overlay */}
      <div className="absolute top-4 left-4 glass p-4 rounded-lg text-sm max-w-xs text-foreground">
        <h3 className="font-bold mb-2">Campus Tour Controls</h3>
        <ul className="space-y-1 text-xs text-muted-foreground">
          <li>🖱️ Drag to rotate</li>
          <li>🔍 Scroll to zoom</li>
          <li>📍 Click on buildings for info</li>
        </ul>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 glass p-4 rounded-lg">
        <h3 className="font-bold mb-2 text-sm">Campus Locations</h3>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-blue-500" />
            <span>Library</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-purple-500" />
            <span>Main Building</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-pink-500" />
            <span>Lab Block</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-cyan-500" />
            <span>Auditorium</span>
          </div>
        </div>
      </div>
    </div>
  )
}

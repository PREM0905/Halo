"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Use any for OrbitControls to avoid module resolution issues; will be assigned at runtime
let OrbitControls: any;

export type HaloItem = { name: string; joinedAt?: string; type: string };

// Mock global user data with accurate land-based coordinates in major cities
const mockUsers = [
  // United States (5-6 users)
  { name: 'Alex Chen', lat: 40.7589, lon: -73.9851, city: 'New York', type: 'Tech', avatar: 'https://i.pravatar.cc/120?img=1' },
  { name: 'Sarah Johnson', lat: 34.0522, lon: -118.2437, city: 'Los Angeles', type: 'Food', avatar: 'https://i.pravatar.cc/120?img=2' },
  { name: 'Mike Rodriguez', lat: 41.8781, lon: -87.6298, city: 'Chicago', type: 'Non-Tech', avatar: 'https://i.pravatar.cc/120?img=3' },
  { name: 'Emma Davis', lat: 37.7749, lon: -122.4194, city: 'San Francisco', type: 'Tech', avatar: 'https://i.pravatar.cc/120?img=4' },
  { name: 'James Wilson', lat: 25.7617, lon: -80.1918, city: 'Miami', type: 'Food', avatar: 'https://i.pravatar.cc/120?img=5' },
  { name: 'Lisa Brown', lat: 47.6062, lon: -122.3321, city: 'Seattle', type: 'Tech', avatar: 'https://i.pravatar.cc/120?img=6' },
  
  // Europe (3-4 users)
  { name: 'Oliver Smith', lat: 51.5074, lon: -0.1278, city: 'London', type: 'Tech', avatar: 'https://i.pravatar.cc/120?img=7' },
  { name: 'Marie Dubois', lat: 48.8566, lon: 2.3522, city: 'Paris', type: 'Food', avatar: 'https://i.pravatar.cc/120?img=8' },
  { name: 'Hans Mueller', lat: 52.5200, lon: 13.4050, city: 'Berlin', type: 'Non-Tech', avatar: 'https://i.pravatar.cc/120?img=9' },
  { name: 'Sofia Rossi', lat: 41.9028, lon: 12.4964, city: 'Rome', type: 'Food', avatar: 'https://i.pravatar.cc/120?img=10' },
  
  // India (3 users)
  { name: 'Priya Sharma', lat: 28.6139, lon: 77.2090, city: 'Delhi', type: 'Tech', avatar: 'https://i.pravatar.cc/120?img=11' },
  { name: 'Raj Patel', lat: 19.0760, lon: 72.8777, city: 'Mumbai', type: 'Food', avatar: 'https://i.pravatar.cc/120?img=12' },
  { name: 'Anita Kumar', lat: 12.9716, lon: 77.5946, city: 'Bangalore', type: 'Tech', avatar: 'https://i.pravatar.cc/120?img=13' },
  
  // Australia (2 users)
  { name: 'Jack Thompson', lat: -33.8688, lon: 151.2093, city: 'Sydney', type: 'Food', avatar: 'https://i.pravatar.cc/120?img=14' },
  { name: 'Emily Clarke', lat: -37.8136, lon: 144.9631, city: 'Melbourne', type: 'Tech', avatar: 'https://i.pravatar.cc/120?img=15' },
  
  // Other regions (2 users)
  { name: 'Yuki Tanaka', lat: 35.6762, lon: 139.6503, city: 'Tokyo', type: 'Tech', avatar: 'https://i.pravatar.cc/120?img=16' },
  { name: 'Carlos Silva', lat: -23.5505, lon: -46.6333, city: 'São Paulo', type: 'Food', avatar: 'https://i.pravatar.cc/120?img=17' },
];

export default function Globe3D({ theme, items }: { theme?: string; items: HaloItem[] }) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let controls: any;
    let animationId: number | null = null;
    const markerMeshes: THREE.Mesh[] = [];
    let sphere: THREE.Mesh;

    const width = mountRef.current.clientWidth || 720;
    const height = 520;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(width, height);
    mountRef.current.innerHTML = '';
    mountRef.current.appendChild(renderer.domElement);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 4);

    // Load OrbitControls dynamically at runtime
    import('three/examples/jsm/controls/OrbitControls.js').then(({ OrbitControls: OC }) => {
      controls = new OC(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.minDistance = 2.2;
      controls.maxDistance = 8;

      const ambient = new THREE.AmbientLight(theme === 'dark' ? 0xffffff : 0x222222, theme === 'dark' ? 0.9 : 0.6);
      scene!.add(ambient);
      const dir = new THREE.DirectionalLight(0xffffff, 0.8);
      dir.position.set(5, 3, 5);
      scene!.add(dir);

      const radius = 1;
      sphere = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 64, 64),
        new THREE.MeshPhongMaterial({
          map: new THREE.TextureLoader().load('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg'),
        })
      );
      scene!.add(sphere);

      const toCartesian = (lat: number, lon: number, r = radius + 0.01) => {
        const phi = (lat * Math.PI) / 180;
        const lam = (lon * Math.PI) / 180;
        const x = r * Math.cos(phi) * Math.sin(lam);
        const y = r * Math.sin(phi);
        const z = r * Math.cos(phi) * Math.cos(lam);
        return new THREE.Vector3(x, y, z);
      };

      const toColor = (t: string) => (t === 'Food' ? 0xfb923c : t === 'Tech' ? 0x60a5fa : 0xc084fc);

      // Create markers with subtle glow effect
      mockUsers.forEach((user) => {
        const pos = toCartesian(user.lat, user.lon);
        
        // Main marker
        const marker = new THREE.Mesh(
          new THREE.SphereGeometry(0.015, 16, 16),
          new THREE.MeshBasicMaterial({ 
            color: toColor(user.type),
            transparent: true,
            opacity: 0
          })
        );
        
        // Glow effect
        const glow = new THREE.Mesh(
          new THREE.SphereGeometry(0.025, 16, 16),
          new THREE.MeshBasicMaterial({ 
            color: toColor(user.type),
            transparent: true,
            opacity: 0
          })
        );
        
        marker.position.copy(pos);
        glow.position.copy(pos);
        
        (marker as any).userData = {
          label: `${user.name}\n${user.city}`,
          name: user.name,
          city: user.city,
          avatar: user.avatar,
          worldPos: pos.clone(),
          lat: user.lat,
          lon: user.lon,
          glow: glow
        };
        
        scene!.add(marker);
        scene!.add(glow);
        markerMeshes.push(marker);
      });

      // Function to check if a point is facing the camera (improved threshold)
      const isFacingCamera = (worldPos: THREE.Vector3, cameraPos: THREE.Vector3) => {
        const globeCenter = new THREE.Vector3(0, 0, 0);
        const toCamera = cameraPos.clone().sub(globeCenter).normalize();
        const toPoint = worldPos.clone().sub(globeCenter).normalize();
        return toCamera.dot(toPoint) > 0.2; // More selective visibility
      };

      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();

      const onMouseMove = (e: MouseEvent) => {
        if (!renderer || !camera) return;
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const visibleMarkers = markerMeshes.filter(m => (m.material as THREE.MeshBasicMaterial).opacity > 0.7);
        const hits = raycaster.intersectObjects(visibleMarkers, false);
        
        if (hits.length && tooltipRef.current) {
          const userData = hits[0].object.userData;
          const isZoomedIn = controls.getDistance() < 3.2;
          
          if (isZoomedIn) {
            tooltipRef.current.innerHTML = `
              <div class="flex items-center gap-3 p-3 bg-black/90 rounded-lg border border-white/20">
                <img src="${userData.avatar}" alt="${userData.name}" class="w-10 h-10 rounded-full border border-white/30" />
                <div>
                  <div class="font-semibold text-white">${userData.name}</div>
                  <div class="text-xs text-gray-300">${userData.city}</div>
                </div>
              </div>
            `;
          } else {
            tooltipRef.current.innerHTML = `
              <div class="px-2 py-1 bg-black/80 rounded text-xs text-white">
                ${userData.name} • ${userData.city}
              </div>
            `;
          }
          
          tooltipRef.current.style.opacity = '1';
          tooltipRef.current.style.left = `${e.clientX + 15}px`;
          tooltipRef.current.style.top = `${e.clientY - 10}px`;
        } else if (tooltipRef.current) {
          tooltipRef.current.style.opacity = '0';
        }
      };
      renderer!.domElement.addEventListener('mousemove', onMouseMove);

      const onResize = () => {
        if (!renderer || !camera) return;
        const w = mountRef.current?.clientWidth || width;
        const h = height;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      window.addEventListener('resize', onResize);

      const animate = () => {
        controls.update();
        
        // Update marker visibility with glow effect
        markerMeshes.forEach((marker) => {
          const material = marker.material as THREE.MeshBasicMaterial;
          const glow = marker.userData.glow;
          const glowMaterial = glow.material as THREE.MeshBasicMaterial;
          const worldPos = marker.userData.worldPos.clone();
          worldPos.applyMatrix4(sphere.matrixWorld);
          
          if (isFacingCamera(worldPos, camera!.position)) {
            material.opacity = Math.min(material.opacity + 0.08, 1);
            glowMaterial.opacity = Math.min(glowMaterial.opacity + 0.05, 0.3);
          } else {
            material.opacity = Math.max(material.opacity - 0.08, 0);
            glowMaterial.opacity = Math.max(glowMaterial.opacity - 0.05, 0);
          }
        });
        
        renderer!.render(scene!, camera!);
        animationId = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        if (animationId) cancelAnimationFrame(animationId);
        renderer!.domElement.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('resize', onResize);
        controls.dispose();
        renderer!.dispose();
        if (mountRef.current) mountRef.current.innerHTML = '';
      };
    });

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      renderer?.dispose();
      if (mountRef.current) mountRef.current.innerHTML = '';
    };
  }, [theme, items]);

  return (
    <div className="relative">
      <div ref={mountRef} className="w-full" style={{ minHeight: 520 }} />
      <div ref={tooltipRef} className="pointer-events-none fixed z-50 px-2 py-1 rounded-md text-xs opacity-0 transition-opacity duration-150 bg-black text-white border border-white/10 max-w-xs" />
    </div>
  );
}

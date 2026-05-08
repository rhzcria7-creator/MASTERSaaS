import { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface MetallicPaintProps {
  color1?: string;
  color2?: string;
  metalness?: number;
  roughness?: number;
  speed?: number;
  className?: string;
}

const MetallicPaint = ({
  color1 = '#ff0000',
  color2 = '#0000ff',
  metalness = 0.9,
  roughness = 0.2,
  speed = 1,
  className = ''
}: MetallicPaintProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    containerRef.current.appendChild(renderer.domElement);

    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color(color1),
      metalness: metalness,
      roughness: roughness,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    camera.position.z = 5;

    let rafId;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      mesh.rotation.x += 0.01 * speed;
      mesh.rotation.y += 0.01 * speed;
      
      // Dynamic color shift
      const t = performance.now() * 0.001 * speed;
      const mix = Math.sin(t) * 0.5 + 0.5;
      material.color.lerpColors(new THREE.Color(color1), new THREE.Color(color2), mix);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafId);
      containerRef.current?.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
    };
  }, [color1, color2, metalness, roughness, speed]);

  return <div ref={containerRef} className={className} style={{ width: '100%', height: '100%' }} />;
};

export default MetallicPaint;

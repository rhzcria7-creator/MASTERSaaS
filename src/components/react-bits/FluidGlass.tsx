import { useFrame, useThree } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { MeshTransmissionMaterial, Environment, Float, OrbitControls } from '@react-three/drei';

const FluidGlass = ({ 
  color = '#ffffff', 
  transmission = 1,
  thickness = 2,
  roughness = 0.1,
  envIntensity = 1,
  clearcoat = 1,
  clearcoatRoughness = 0.1,
  rotationSpeed = 1,
  floatIntensity = 2,
  floatingRange = [1, 2] as [number, number]
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  // Create a blobby/fluid geometry using standard Three.js
  const geometry = useMemo(() => {
    return new THREE.IcosahedronGeometry(1.5, 12);
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * rotationSpeed;
    meshRef.current.rotation.x = t * 0.2;
    meshRef.current.rotation.y = t * 0.3;
    meshRef.current.rotation.z = t * 0.1;
  });

  return (
    <>
      <color attach="background" args={['#050505']} />
      <Environment preset="city" />
      <Float
        speed={rotationSpeed * 5} 
        rotationIntensity={floatIntensity} 
        floatIntensity={floatIntensity}
        floatingRange={floatingRange}
      >
        <mesh ref={meshRef} geometry={geometry}>
          <MeshTransmissionMaterial
            backside
            samples={16}
            resolution={512}
            transmission={transmission}
            roughness={roughness}
            thickness={thickness}
            envMapIntensity={envIntensity}
            clearcoat={clearcoat}
            clearcoatRoughness={clearcoatRoughness}
            color={color}
          />
        </mesh>
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
};

export default FluidGlass;

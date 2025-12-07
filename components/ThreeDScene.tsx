
// FIX: Import react-three-fiber types to fix JSX intrinsic element errors.
import '@react-three/fiber/dist/three-types';
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { LifeStage, CharacterStats } from '../types';

// CharacterModel component to represent the player
const CharacterModel: React.FC<{ lifeStage: LifeStage; stats: CharacterStats }> = ({ lifeStage, stats }) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  // Animate the model
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2;
      meshRef.current.rotation.x += delta * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.getElapsedTime()) * 0.1;
    }
  });

  // Change geometry based on life stage
  const geometry = useMemo(() => {
    switch (lifeStage) {
      case LifeStage.Infant:
        return new THREE.IcosahedronGeometry(0.4, 0);
      case LifeStage.Child:
        return new THREE.CapsuleGeometry(0.3, 0.4, 4, 8);
      case LifeStage.Teenager:
        return new THREE.OctahedronGeometry(0.7, 0);
      case LifeStage.YoungAdult:
        return new THREE.TorusKnotGeometry(0.6, 0.1, 100, 16);
      case LifeStage.Adult:
        return new THREE.TorusGeometry(0.7, 0.2, 16, 100);
      case LifeStage.Senior:
        return new THREE.DodecahedronGeometry(0.8, 0);
      default:
        return new THREE.BoxGeometry(1, 1, 1);
    }
  }, [lifeStage]);

  // Material color changes based on stats
  const color = useMemo(() => {
    const happinessFactor = stats.happiness / 100;
    const healthFactor = stats.health / 100;
    const hue = 0.5 + happinessFactor * 0.3; // from cyan to purple
    const saturation = 0.5 + healthFactor * 0.5; // less saturated with less health
    const lightness = 0.4 + healthFactor * 0.3; // darker with less health
    return new THREE.Color().setHSL(hue, saturation, lightness);
  }, [stats.happiness, stats.health]);

  const scale = 0.5 + (stats.wealth / 1000) * 1.5;

  return (
    <mesh ref={meshRef} geometry={geometry} scale={scale} castShadow>
      <meshStandardMaterial 
        color={color} 
        emissive={color} 
        emissiveIntensity={0.1} 
        roughness={0.4} 
        metalness={0.1} 
        wireframe={lifeStage === LifeStage.Teenager} 
      />
    </mesh>
  );
};


// Main 3D Scene component
interface ThreeDSceneProps {
    lifeStage: LifeStage;
    stats: CharacterStats;
}

const ThreeDScene: React.FC<ThreeDSceneProps> = ({ lifeStage, stats }) => {
  return (
    <div className="fixed top-0 left-0 w-full h-full z-0">
      <Canvas shadows camera={{ position: [0, 1, 6], fov: 60 }}>
        <ambientLight intensity={0.6} />
        <directionalLight 
            position={[5, 5, 5]} 
            intensity={1.5} 
            castShadow 
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, -5, -5]} color="cyan" intensity={0.5} />
        
        <CharacterModel lifeStage={lifeStage} stats={stats} />
        
        <Stars radius={150} depth={50} count={5000} factor={5} saturation={0} fade speed={1.2} />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <shadowMaterial opacity={0.3} />
        </mesh>
        
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 2.5} />
      </Canvas>
    </div>
  );
};

export default ThreeDScene;

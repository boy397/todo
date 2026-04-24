import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PresentationControls, Float, ContactShadows } from '@react-three/drei';

const ClockModel = () => {
  const hourHandRef = useRef();
  const minuteHandRef = useRef();
  const secondHandRef = useRef();

  // Generate 12 markers for a clean look
  const markers = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI * 2) / 12;
      temp.push({
        position: [Math.sin(angle) * 1.8, Math.cos(angle) * 1.8, 0.1],
        rotation: [0, 0, -angle],
        isMajor: i % 3 === 0
      });
    }
    return temp;
  }, []);

  useFrame(() => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const milliseconds = now.getMilliseconds();

    const secondRotation = -((seconds + milliseconds / 1000) * (Math.PI * 2)) / 60;
    const minuteRotation = -((minutes + seconds / 60) * (Math.PI * 2)) / 60;
    const hourRotation = -(((hours % 12) + minutes / 60 + seconds / 3600) * (Math.PI * 2)) / 12;

    if (secondHandRef.current) secondHandRef.current.rotation.z = secondRotation;
    if (minuteHandRef.current) minuteHandRef.current.rotation.z = minuteRotation;
    if (hourHandRef.current) hourHandRef.current.rotation.z = hourRotation;
  });

  return (
    <group>
      {/* Clock Face Background */}
      <mesh position={[0, 0, 0]}>
        <circleGeometry args={[2, 64]} />
        <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Rim */}
      <mesh position={[0, 0, 0.05]}>
        <torusGeometry args={[2, 0.05, 16, 100]} />
        <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={0.5} />
      </mesh>

      {/* Markers */}
      {markers.map((marker, i) => (
        <group key={i} position={marker.position} rotation={marker.rotation}>
          <mesh>
            <boxGeometry args={[marker.isMajor ? 0.08 : 0.04, 0.25, 0.1]} />
            <meshStandardMaterial color={marker.isMajor ? "#6366f1" : "#475569"} emissive={marker.isMajor ? "#6366f1" : "black"} emissiveIntensity={0.5} />
          </mesh>
        </group>
      ))}

      {/* Hands */}
      {/* Hour Hand */}
      <group ref={hourHandRef} position={[0, 0, 0.2]}>
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[0.1, 0.9, 0.05]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
      </group>

      {/* Minute Hand */}
      <group ref={minuteHandRef} position={[0, 0, 0.25]}>
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[0.06, 1.3, 0.05]} />
          <meshStandardMaterial color="#94a3b8" />
        </mesh>
      </group>

      {/* Second Hand */}
      <group ref={secondHandRef} position={[0, 0, 0.3]}>
        <mesh position={[0, 0.7, 0]}>
          <boxGeometry args={[0.02, 1.8, 0.02]} />
          <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[0.04, 0.6, 0.02]} />
          <meshStandardMaterial color="#ec4899" />
        </mesh>
      </group>

      {/* Center Pin */}
      <mesh position={[0, 0, 0.35]}>
        <cylinderGeometry args={[0.12, 0.12, 0.1, 32]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
    </group>
  );
};

export const ClockScene = () => {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '500px' }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 35 }}>
        <React.Suspense fallback={null}>
          <ambientLight intensity={1.5} />
          <pointLight position={[10, 10, 10]} intensity={2} />
          <pointLight position={[-10, -10, -10]} color="#ec4899" intensity={1} />
          
          <PresentationControls
            global
            snap
            rotation={[0, 0, 0]}
            polar={[-Math.PI / 4, Math.PI / 4]}
            azimuth={[-Math.PI / 4, Math.PI / 4]}
          >
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
              <ClockModel />
            </Float>
          </PresentationControls>

          <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
        </React.Suspense>
      </Canvas>
    </div>
  );
};

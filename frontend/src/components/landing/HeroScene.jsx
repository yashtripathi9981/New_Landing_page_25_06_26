import React, { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, RoundedBox, Text, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

/**
 * 3D hero scene: a central frosted glass "data core" with orbiting nodes
 * — KPI tile, mini bar chart, mini line chart, query bubble, SQL token, ring.
 * All terracotta-tinted, on a cream backdrop.
 */

const Core = () => {
  const ref = useRef();
  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.15;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
  });
  return (
    <group ref={ref}>
      <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.6}>
        <RoundedBox args={[1.6, 1.6, 1.6]} radius={0.22} smoothness={6}>
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={1.2}
            chromaticAberration={0.06}
            anisotropy={0.4}
            distortion={0.2}
            distortionScale={0.4}
            temporalDistortion={0.1}
            roughness={0.12}
            ior={1.45}
            color="#E0A488"
            attenuationDistance={1.6}
            attenuationColor="#C8623F"
          />
        </RoundedBox>
      </Float>

      {/* glow halo */}
      <mesh position={[0, 0, -0.4]}>
        <sphereGeometry args={[1.6, 32, 32]} />
        <meshBasicMaterial color="#F6E4DA" transparent opacity={0.15} />
      </mesh>
    </group>
  );
};

const Orbit = ({ radius = 3.2, speed = 0.5, offset = 0, y = 0, children }) => {
  const ref = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + offset;
    if (!ref.current) return;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius;
    ref.current.position.y = y + Math.sin(t * 1.4) * 0.25;
    ref.current.rotation.y = -t;
  });
  return <group ref={ref}>{children}</group>;
};

const Tile = ({ color = "#FFFFFF", w = 1.1, h = 0.65, label = "REVENUE", value = "$248K", accent = "#C8623F" }) => (
  <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
    <group>
      <RoundedBox args={[w, h, 0.08]} radius={0.06} smoothness={4}>
        <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={1} clearcoatRoughness={0.2} />
      </RoundedBox>
      <Text
        position={[-w / 2 + 0.12, h / 2 - 0.14, 0.05]}
        fontSize={0.07}
        color="#6B7280"
        anchorX="left"
        anchorY="top"
      >
        {label}
      </Text>
      <Text
        position={[-w / 2 + 0.12, h / 2 - 0.3, 0.05]}
        fontSize={0.16}
        color={accent}
        anchorX="left"
        anchorY="top"
        font={undefined}
      >
        {value}
      </Text>
      {/* tiny bars */}
      <group position={[w / 2 - 0.36, -h / 2 + 0.08, 0.05]}>
        {[0.08, 0.16, 0.12, 0.22, 0.18].map((bar, i) => (
          <mesh key={i} position={[i * 0.06, bar / 2, 0]}>
            <boxGeometry args={[0.045, bar, 0.02]} />
            <meshStandardMaterial color={accent} />
          </mesh>
        ))}
      </group>
    </group>
  </Float>
);

const ChartCard = ({ accent = "#C8623F" }) => (
  <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.5}>
    <group>
      <RoundedBox args={[1.3, 0.8, 0.08]} radius={0.07} smoothness={4}>
        <meshPhysicalMaterial color="#FFFFFF" roughness={0.35} clearcoat={1} />
      </RoundedBox>
      <Text position={[-0.55, 0.28, 0.05]} fontSize={0.07} color="#6B7280" anchorX="left">
        TREND
      </Text>
      {/* line points */}
      <group position={[-0.55, -0.05, 0.05]}>
        {[0, 0.18, 0.1, 0.28, 0.22, 0.36, 0.3].map((y, i) => (
          <mesh key={i} position={[i * 0.18, y, 0]}>
            <sphereGeometry args={[0.03, 16, 16]} />
            <meshStandardMaterial color={accent} />
          </mesh>
        ))}
      </group>
    </group>
  </Float>
);

const QueryBubble = () => (
  <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.6}>
    <group>
      <RoundedBox args={[1.6, 0.5, 0.08]} radius={0.18} smoothness={4}>
        <meshPhysicalMaterial color="#4E2419" roughness={0.45} clearcoat={0.5} />
      </RoundedBox>
      <Text
        position={[-0.74, 0, 0.05]}
        fontSize={0.085}
        color="#FBF4F0"
        anchorX="left"
        anchorY="middle"
      >
        Profit by product?
      </Text>
    </group>
  </Float>
);

const Ring = ({ radius = 2.6, color = "#C8623F" }) => {
  const ref = useRef();
  useFrame((state, dt) => {
    if (ref.current) ref.current.rotation.z += dt * 0.1;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2.4, 0, 0]}>
      <torusGeometry args={[radius, 0.012, 16, 128]} />
      <meshBasicMaterial color={color} transparent opacity={0.4} />
    </mesh>
  );
};

const Particles = () => {
  const positions = useMemo(() => {
    const arr = new Float32Array(120 * 3);
    for (let i = 0; i < 120; i++) {
      const r = 3 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi) * 0.5;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, []);
  const ref = useRef();
  useFrame((state, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.04;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={positions.length / 3} />
      </bufferGeometry>
      <pointsMaterial color="#B14E2F" size={0.04} sizeAttenuation transparent opacity={0.55} />
    </points>
  );
};

const Scene = () => {
  return (
    <>
      <color attach="background" args={["#00000000"]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} color="#FFE5D2" />
      <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#FBF4F0" />
      <pointLight position={[0, 0, 2]} intensity={0.8} color="#E0A488" />

      <Suspense fallback={null}>
        <Environment preset="apartment" />
      </Suspense>

      <group scale={0.9}>
        <Core />
        <Ring radius={2.4} color="#C8623F" />
        <Ring radius={3.0} color="#D4815E" />
        <Particles />

        <Orbit radius={3.0} speed={0.3} offset={0} y={0.4}>
          <Tile label="REVENUE" value="$248K" accent="#C8623F" />
        </Orbit>
        <Orbit radius={3.2} speed={0.35} offset={Math.PI * 0.8} y={-0.3}>
          <ChartCard accent="#B14E2F" />
        </Orbit>
        <Orbit radius={2.9} speed={0.28} offset={Math.PI * 1.4} y={0.1}>
          <Tile label="ORDERS" value="12,840" accent="#8F3E27" w={1.05} />
        </Orbit>
        <Orbit radius={3.6} speed={0.22} offset={Math.PI * 0.4} y={0.6}>
          <QueryBubble />
        </Orbit>
      </group>
    </>
  );
};

const HeroScene = () => {
  return (
    <div className="absolute inset-0" aria-hidden>
      <Canvas
        camera={{ position: [0, 0.4, 6], fov: 42 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};

export default HeroScene;

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function PMesh({ scrollRef }) {
  const grp = useRef();
  const node = useRef();

  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1.2, -1.8); s.lineTo(-1.2, 1.8); s.lineTo(0.3, 1.8);
    s.bezierCurveTo(1.4, 1.8, 1.8, 1.2, 1.8, 0.6);
    s.bezierCurveTo(1.8, 0, 1.4, -0.6, 0.3, -0.6);
    s.lineTo(-0.5, -0.6); s.lineTo(-0.5, -1.8); s.lineTo(-1.2, -1.8);
    const h = new THREE.Path();
    h.moveTo(-0.5, 0.1); h.lineTo(-0.5, 1.1); h.lineTo(0.2, 1.1);
    h.bezierCurveTo(0.8, 1.1, 1, 0.8, 1, 0.6);
    h.bezierCurveTo(1, 0.4, 0.8, 0.1, 0.2, 0.1);
    h.lineTo(-0.5, 0.1); s.holes.push(h);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.8, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 8 });
    g.center();
    return g;
  }, []);

  /* eslint-disable react-hooks/purity -- static particle field, generated once */
  const particles = useMemo(() => {
    const N = 160, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    const A = new THREE.Color("#8B5CF6"), B = new THREE.Color("#22D3EE");
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
      const c = Math.random() < 0.5 ? A : B;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, []);

  const { size } = useThree();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const sp = scrollRef.current || 0;
    const portrait = size.width < 820;
    const g = grp.current;
    if (g) {
      g.rotation.y = t * 0.3 + state.pointer.x * 0.6 + sp * Math.PI * 1.1;
      g.rotation.x = Math.sin(t * 0.6) * 0.08 + state.pointer.y * 0.4 + sp * 0.5;
      g.rotation.z = Math.cos(t * 0.5) * 0.05;
      g.position.x = portrait ? 0.4 : 2.2;
      g.position.y = (portrait ? 2.3 : 0) + Math.sin(t * 1.2) * 0.12 - sp * 1.4;
      g.scale.setScalar(portrait ? 0.45 : 0.82);
    }
    if (node.current) node.current.material.emissiveIntensity = 0.9 + Math.sin(t * 3) * 0.3;
  });

  return (
    <group ref={grp}>
      <mesh geometry={geo}>
        <meshPhysicalMaterial color="#7C3AED" metalness={0.35} roughness={0.16} clearcoat={1} clearcoatRoughness={0.12} transparent opacity={0.95} side={THREE.DoubleSide} emissive="#4C1D95" emissiveIntensity={0.55} />
        <mesh ref={node} position={[0.5, 0.6, 0.45]}>
          <sphereGeometry args={[0.27, 32, 32]} />
          <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.1} metalness={0.2} roughness={0.2} />
        </mesh>
      </mesh>
      <points geometry={particles}>
        <pointsMaterial size={0.045} vertexColors transparent opacity={0.6} blending={THREE.AdditiveBlending} depthWrite={false} />
      </points>
    </group>
  );
}

export default function GlassP({ scrollRef }) {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
      <ambientLight color="#b39ddb" intensity={2.8} />
      <hemisphereLight color="#8B5CF6" groundColor="#0a0a0a" intensity={2.2} />
      <pointLight color="#8B5CF6" intensity={12} decay={0} position={[5, 4, 6]} />
      <pointLight color="#22D3EE" intensity={11} decay={0} position={[-6, -2, 4]} />
      <pointLight color="#EC4899" intensity={7} decay={0} position={[0, 6, -2]} />
      <pointLight color="#ffffff" intensity={6} decay={0} position={[0, 2, 9]} />
      <PMesh scrollRef={scrollRef} />
    </Canvas>
  );
}

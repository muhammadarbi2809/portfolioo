/**
 * OBSIDIAN OBSERVATORY — the persistent evolving crystalline sculpture.
 * Drives geometry distortion, material shift, emergent particles and lighting
 * from the global scroll progress (scrollState.progress, 0..1).
 * Represents creativity, growth, problem-solving and professional evolution.
 */
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState, lerp } from "@/lib/scroll";

/* ---------- Custom distortion shader for the core crystal ---------- */
const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform float uMouse;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vNoise;

  // classic simplex-ish noise (Ashima)
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x,289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0/7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vNormal = normalize(normalMatrix * normal);
    // early = turbulent/chaotic, late = crystalline/calm
    float chaos = mix(0.55, 0.12, uProgress);
    float freq = mix(1.2, 2.8, uProgress);
    float n = snoise(position * freq + uTime * 0.25);
    vNoise = n;
    float displacement = n * chaos + uMouse * 0.06;
    vec3 newPos = position + normal * displacement;
    vec4 mvPosition = modelViewMatrix * vec4(newPos, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vNoise;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

    // Color journey: deep indigo void -> electric blue -> ignition cyan
    vec3 deep = vec3(0.02, 0.03, 0.08);
    vec3 electric = vec3(0.20, 0.45, 0.95);
    vec3 cyan = vec3(0.13, 0.83, 0.93);

    vec3 base = mix(deep, electric, smoothstep(0.0, 0.6, uProgress));
    base = mix(base, cyan, smoothstep(0.5, 1.0, uProgress));

    float glow = fresnel * (0.6 + uProgress * 0.9);
    vec3 color = base + cyan * glow;
    // subtle internal shimmer
    color += cyan * smoothstep(0.4, 1.0, vNoise) * 0.15 * uProgress;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function CoreCrystal() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uMouse: { value: 0 },
    }),
    []
  );

  const geo = useMemo(() => new THREE.IcosahedronGeometry(1.5, 32), []);
  const wireGeo = useMemo(() => new THREE.IcosahedronGeometry(1.62, 2), []);

  useFrame((_, delta) => {
    const p = scrollState.progress;
    uniforms.uTime.value += delta;
    uniforms.uProgress.value = lerp(uniforms.uProgress.value, p, 0.06);
    uniforms.uMouse.value = lerp(uniforms.uMouse.value, scrollState.mouseX, 0.05);

    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (0.06 + p * 0.14);
      meshRef.current.rotation.x = lerp(meshRef.current.rotation.x, scrollState.mouseY * 0.25, 0.04);
      const s = 1 + p * 0.25;
      meshRef.current.scale.setScalar(s);
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * (0.04 + p * 0.08);
      const m = wireRef.current.material as THREE.LineBasicMaterial;
      m.opacity = 0.08 + p * 0.32;
      const s = 1 + p * 0.28;
      wireRef.current.scale.setScalar(s);
    }
  });

  return (
    <group>
      <mesh ref={meshRef} geometry={geo}>
        <shaderMaterial
          ref={matRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
        />
      </mesh>
      <lineSegments ref={wireRef}>
        <wireframeGeometry args={[wireGeo]} />
        <lineBasicMaterial color="#22d3ee" transparent opacity={0.15} />
      </lineSegments>
    </group>
  );
}

/* ---------- Emergent particle field ---------- */
function Particles({ count = 900 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const { positions, radii } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const radii = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      radii[i] = r;
    }
    return { positions, radii };
  }, [count]);

  useFrame((_, delta) => {
    const p = scrollState.progress;
    if (ref.current) {
      ref.current.rotation.y += delta * 0.03;
      const m = ref.current.material as THREE.PointsMaterial;
      m.opacity = lerp(m.opacity, 0.1 + p * 0.7, 0.05);
      m.size = lerp(m.size, 0.012 + p * 0.03, 0.05);
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-radius" args={[radii, 1]} />
      </bufferGeometry>
      <pointsMaterial color="#22d3ee" size={0.02} transparent opacity={0.15} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/* ---------- Orbiting shards that emerge later ---------- */
function Shards() {
  const groupRef = useRef<THREE.Group>(null);
  const shards = useMemo(() => {
    return new Array(7).fill(0).map((_, i) => ({
      angle: (i / 7) * Math.PI * 2,
      dist: 2.6 + (i % 3) * 0.5,
      y: (Math.random() - 0.5) * 2,
      speed: 0.2 + Math.random() * 0.3,
      scale: 0.12 + Math.random() * 0.16,
    }));
  }, []);

  useFrame((state) => {
    const p = scrollState.progress;
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const s = shards[i];
        const t = state.clock.elapsedTime * s.speed;
        child.position.set(
          Math.cos(s.angle + t) * s.dist,
          s.y + Math.sin(t) * 0.4,
          Math.sin(s.angle + t) * s.dist
        );
        child.rotation.x += 0.01;
        child.rotation.y += 0.012;
        const target = p > 0.35 ? s.scale : 0.0001;
        child.scale.setScalar(lerp(child.scale.x, target, 0.05));
      });
    }
  });

  return (
    <group ref={groupRef}>
      {shards.map((s, i) => (
        <mesh key={i}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#22d3ee"
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function Sculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const p = scrollState.progress;
    if (groupRef.current) {
      // gentle parallax + drift toward center as it completes
      groupRef.current.position.x = lerp(groupRef.current.position.x, scrollState.mouseX * 0.4, 0.04);
      groupRef.current.position.y = lerp(groupRef.current.position.y, -scrollState.mouseY * 0.3, 0.04);
    }
    if (lightRef.current) {
      lightRef.current.intensity = 1.5 + p * 6;
      lightRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.4) * 4;
      lightRef.current.position.z = Math.cos(state.clock.elapsedTime * 0.4) * 4;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.25} />
      <pointLight ref={lightRef} color="#22d3ee" intensity={2} position={[3, 2, 4]} />
      <pointLight color="#3b82f6" intensity={1.2} position={[-4, -2, -3]} />
      <CoreCrystal />
      <Shards />
      <Particles />
    </group>
  );
}

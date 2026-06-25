/**
 * Fixed full-viewport WebGL layer behind all content.
 * Hosts the persistent sculpture + bloom postprocessing.
 * Desktop: full quality. Mobile: reduced DPR + lighter particle load (handled upstream).
 */
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import Sculpture from "./Sculpture";

export default function Scene({ lowPower = false }: { lowPower?: boolean }) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 42 }}
        dpr={lowPower ? [1, 1.2] : [1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Sculpture />
          {!lowPower && (
            <EffectComposer>
              <Bloom
                intensity={1.1}
                luminanceThreshold={0.15}
                luminanceSmoothing={0.9}
                mipmapBlur
              />
              <Vignette eskil={false} offset={0.25} darkness={0.85} />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}

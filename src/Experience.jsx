import { OrbitControls } from '@react-three/drei'
import { Perf } from 'r3f-perf'
import { DepthOfField, Bloom, Noise, Vignette, Glitch, EffectComposer } from '@react-three/postprocessing'
import { GlitchMode, BlendFunction } from 'postprocessing'

export default function Experience() {
    return <>

        <color args={["#ffffff"]} attach="background" />
        <EffectComposer multisampling={8}>
            {/* <Glitch
                delay={[1.5, 3.5]} // min and max glitch delay
                duration={[0.6, 1.0]} // min and max glitch duration
                strength={[0.3, 1.0]} // min and max glitch strength
                mode={GlitchMode.DISABLED} // glitch mode
            ></Glitch> */}
            {/* <Vignette
                offset={0.5}
                darkness={0.9}
                // blendFunction={BlendFunction.COLOR_BURN}
                blendFunction={BlendFunction.NORMAL}
            /> */}

            {/* <Noise
                premultiply
                blendFunction={BlendFunction.SOFT_LIGHT}
                opacity={0.2}
            /> */}
            {/* <Bloom
                mipmapBlur
                intensity={0.5}
                luminanceThreshold={0}
            /> */}

            {/* <DepthOfField
                focusDistance={0.025}
                focalLength={0.025}
                bokehScale={6}
            /> */}




        </EffectComposer>


        <Perf position="top-left" />

        <OrbitControls makeDefault />

        <directionalLight castShadow position={[1, 2, 3]} intensity={4.5} />
        <ambientLight intensity={1.5} />

        <mesh castShadow position-x={- 2}>
            <sphereGeometry />
            <meshStandardMaterial color="orange" />
        </mesh>

        <mesh castShadow position-x={2} scale={1.5}>
            <boxGeometry />
            <meshStandardMaterial color="mediumpurple" />
        </mesh>

        <mesh receiveShadow position-y={- 1} rotation-x={- Math.PI * 0.5} scale={10}>
            <planeGeometry />
            <meshStandardMaterial color="greenyellow" emissive="greenyellow" toneMapped={false} emissiveIntensity={2} />
            {/* <meshBasicMaterial color={[1.5, 1, 4]} toneMapped={false} /> */}
        </mesh>

    </>
}
'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'

const Human = () => {
    const { scene } = useGLTF('https://models.readyplayer.me/6881a506f09af2f1825a215e.glb')
    return <primitive object={scene} scale={1.1} />
}

export default function HumanViewer() {
    return (
        <div className="w-full h-[600px]">
            <Canvas camera={{ position: [0, 1.5, 3] }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[1, 3, 2]} intensity={1.5} />
                <Human />
                <OrbitControls />
            </Canvas>
        </div>
    )
}

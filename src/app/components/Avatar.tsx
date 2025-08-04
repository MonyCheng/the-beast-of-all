// 'use client'
// import { useLoader } from '@react-three/fiber'
// import { useEffect } from 'react'
// import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

// interface AvatarProps {
//     url: string
//     position?: [number, number, number]
//     scale?: number
// }

// const Avatar = ({ url, position = [0, 0, 0], scale = 1 }: AvatarProps) => {
//     const gltf = useLoader(GLTFLoader, url)

//     useEffect(() => {
//         gltf.scene.traverse(child => {
//             if ((child as any).isMesh) {
//                 child.castShadow = child.receiveShadow = true
//             }
//         })
//     }, [gltf])

//     return <primitive object={gltf.scene} position={position} scale={scale} />
// }

// export default Avatar

'use client'
import { useLoader, useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { AnimationMixer, LoopRepeat, Object3D, Mesh } from 'three'

interface AvatarProps {
    url: string
    position?: [number, number, number]
    scale?: number
}

export default function Avatar({ url, position = [0, 0, 0], scale = 1 }: AvatarProps) {
    const gltf = useLoader(GLTFLoader, url)
    const mixer = useRef<AnimationMixer | null>(null)

    useEffect(() => {
        if (gltf.animations.length > 0) {
            mixer.current = new AnimationMixer(gltf.scene)
            const action = mixer.current.clipAction(gltf.animations[0])
            action.setLoop(LoopRepeat, Infinity)
            action.play()
        }

        gltf.scene.traverse((child: Object3D) => {
            if ((child as Mesh).isMesh) {
                (child as Mesh).castShadow =
                    (child as Mesh).receiveShadow = true
            }
        })
    }, [gltf])

    useFrame((_, delta) => {
        if (mixer.current) mixer.current.update(delta)
    })

    return <primitive object={gltf.scene} position={position} scale={scale} />
}

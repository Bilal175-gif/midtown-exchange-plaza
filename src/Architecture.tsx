import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function Pavilion({ moving }: { moving: boolean }) {
  const model = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (moving && model.current) model.current.rotation.y += Math.min(delta, .05) * .12;
  });
  return <group ref={model} position={[0,-1,0]}>
    <hemisphereLight args={['#ffecd5','#63666c',2.2]}/>
    <directionalLight position={[4,9,5]} intensity={3}/>
    {[0,1,2,3].map(level => {
      const width = 6.2 - level * .65;
      const depth = 3.6 - level * .28;
      return <group key={level} position={[level * .18,level * .64,0]}>
        <mesh><boxGeometry args={[width+.48,.13,depth+.48]}/><meshStandardMaterial color="#c6b392"/></mesh>
        <mesh position={[0,.35,0]}><boxGeometry args={[width,.59,depth]}/><meshStandardMaterial color="#3e5354" metalness={.22} roughness={.32}/></mesh>
        {[-1,1].map(side=><group key={side}>
          {Array.from({length:12},(_,i)=><mesh key={i} position={[width*(i/11-.5),.34,side*depth/2]}><boxGeometry args={[.055,.62,.11]}/><meshStandardMaterial color="#c4aa85"/></mesh>)}
          {Array.from({length:6},(_,i)=><mesh key={i} position={[side*width/2,.34,depth*(i/5-.5)]}><boxGeometry args={[.11,.62,.055]}/><meshStandardMaterial color="#bda98d"/></mesh>)}
        </group>)}
        {level===3&&<mesh position={[0,.68,0]}><boxGeometry args={[width+.38,.14,depth+.38]}/><meshStandardMaterial color="#d5c7af"/></mesh>}
      </group>
    })}
    <mesh position={[0,-.18,0]}><boxGeometry args={[7.5,.25,4.8]}/><meshStandardMaterial color="#736658"/></mesh>
  </group>;
}
export function Architecture(){
  const [moving,setMoving]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches);
  return <div className="architecture">
    <Canvas camera={{position:[7,4,8],fov:36}} dpr={[1,1.5]} fallback={<img src="/assets/villa.jpg" alt="Pavilion exterior"/>}>
      <Pavilion moving={moving}/><OrbitControls enableZoom={false} enablePan={false} minPolarAngle={.55} maxPolarAngle={1.55} onStart={()=>setMoving(false)}/>
    </Canvas>
    <button onClick={()=>setMoving(!moving)}>{moving?'Pause rotation':'Rotate model'}</button>
  </div>;
}

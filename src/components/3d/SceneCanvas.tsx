"use client";
import {Canvas,useFrame,useThree} from "@react-three/fiber";
import {OrbitControls} from "@react-three/drei";
import {useEffect,useMemo,useRef} from "react";
import * as THREE from "three";
export type GeometryMode = "knot"|"orbit";
type SceneProps={mode:GeometryMode;accent:string;paused:boolean;visible:boolean;onReady:()=>void;onContextLost:()=>void};

function SceneLifecycle({onReady,onContextLost}:{onReady:()=>void;onContextLost:()=>void}){
  const gl=useThree(state=>state.gl);
  const notified=useRef(false);
  useEffect(()=>{
    const canvas=gl.domElement;
    const lost=()=>onContextLost();
    canvas.addEventListener("webglcontextlost",lost);
    return()=>canvas.removeEventListener("webglcontextlost",lost);
  },[gl,onContextLost]);
  useFrame(()=>{if(!notified.current){notified.current=true;requestAnimationFrame(onReady);}});
  return null;
}

function Sculpture({mode,accent,paused}:{mode:GeometryMode;accent:string;paused:boolean}){
  const group=useRef<THREE.Group>(null);
  const knot=useRef<THREE.Mesh>(null);
  const rings=useRef<THREE.Group>(null);
  useFrame((state,dt)=>{
    if(paused)return;
    const delta=Math.min(dt,0.05);
    if(group.current){
      group.current.rotation.x=THREE.MathUtils.damp(group.current.rotation.x,state.pointer.y*0.23,4,delta);
      group.current.rotation.y=THREE.MathUtils.damp(group.current.rotation.y,state.pointer.x*0.35,4,delta);
      group.current.position.y=Math.sin(state.clock.elapsedTime*0.7)*0.12;
    }
    if(knot.current){knot.current.rotation.y+=delta*0.18;knot.current.rotation.z+=delta*0.065;}
    if(rings.current){rings.current.rotation.z+=delta*0.055;}
  });
  return <group ref={group} rotation={[-0.18,0.1,0]}>
    <mesh ref={knot} rotation={[0.25,0.1,0.35]} castShadow receiveShadow>
      {mode==="knot"?<torusKnotGeometry args={[1.08,0.39,180,36,2,3]}/>:<icosahedronGeometry args={[1.5,2]}/>}
      <meshPhysicalMaterial color={accent} roughness={0.22} metalness={0.62} clearcoat={1} clearcoatRoughness={0.18} emissive={accent} emissiveIntensity={0.12}/>
    </mesh>
    {mode==="orbit"&&<mesh rotation={[0.2,0.3,0.1]}><icosahedronGeometry args={[1.54,2]}/><meshBasicMaterial color="#e4e4ff" wireframe transparent opacity={0.18}/></mesh>}
    <group ref={rings} rotation={[0.1,0.2,0.05]}>
      {[{rotation:[1.05,0.22,-0.2],radius:2.09},{rotation:[0.32,1.02,-0.4],radius:2.31},{rotation:[-0.72,0.42,0.1],radius:2.48}].map((r,i)=><mesh key={i} rotation={r.rotation as [number,number,number]}>
        <torusGeometry args={[r.radius,0.009,8,144]}/><meshBasicMaterial color={i===1?"#d7ddff":accent} opacity={i===1?0.24:0.38} transparent/>
      </mesh>)}
      <mesh position={[2.07,0.34,0]}><sphereGeometry args={[0.045,16,16]}/><meshBasicMaterial color="#fff"/></mesh>
      <mesh position={[-1.8,-1.1,0.4]}><sphereGeometry args={[0.027,12,12]}/><meshBasicMaterial color={accent}/></mesh>
    </group>
  </group>;
}
function Stars({accent,paused}:{accent:string;paused:boolean}){
  const points=useRef<THREE.Points>(null);
  const positions=useMemo(()=>{
    const arr=new Float32Array(230*3);
    let seed=1938;
    const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<230;i++){const phi=random()*Math.PI*2;const radius=2.4+random()*2.2;arr[i*3]=Math.cos(phi)*radius;arr[i*3+1]=Math.sin(phi)*radius;arr[i*3+2]=(random()-.5)*4;}
    return arr;
  },[]);
  useFrame((_,dt)=>{if(points.current&&!paused)points.current.rotation.z+=Math.min(dt,.05)*.018;});
  return <points ref={points}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry><pointsMaterial color={accent} size={.028} opacity={.58} transparent sizeAttenuation depthWrite={false}/></points>;
}
export default function SceneCanvas({mode,accent,paused,visible,onReady,onContextLost}:SceneProps){
  return <Canvas className="scene-canvas" camera={{position:[0,0,7.2],fov:43}} dpr={[1,1.65]} gl={{alpha:true,antialias:true,powerPreference:"low-power"}} frameloop={paused||!visible?"demand":"always"}>
    <SceneLifecycle onReady={onReady} onContextLost={onContextLost}/>
    <ambientLight intensity={0.9}/>
    <hemisphereLight args={["#dde8ff","#282047",1.7]}/>
    <directionalLight color="#ffffff" position={[3,4,5]} intensity={3.1}/>
    <directionalLight color={accent} position={[-4,-1,3]} intensity={3.6}/>
    <pointLight color="#86afff" position={[0,3,-3]} intensity={18} distance={12}/>
    <pointLight color="#f2a9ff" position={[-2,-4,0]} intensity={14} distance={12}/>
    <Sculpture mode={mode} accent={accent} paused={paused||!visible}/>
    <Stars accent={accent} paused={paused||!visible}/>
    <OrbitControls enablePan={false} enableZoom={false} enableRotate={!paused} enableDamping dampingFactor={.08} rotateSpeed={.55} minPolarAngle={Math.PI/3} maxPolarAngle={Math.PI*2/3}/>
  </Canvas>;
}

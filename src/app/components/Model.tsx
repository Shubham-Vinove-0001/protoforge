import React, { useState } from "react";
import { useGLTF } from "@react-three/drei";

interface NewProjectProps {
  file: string;
  setFile: React.Dispatch<React.SetStateAction<string>>;
}

const Model: React.FC<NewProjectProps> = ({ file, setFile }) => {
  const { scene, nodes, materials } = useGLTF(file);
  return (
    <primitive
      object={scene}
      scale={1.5} 
      position={[0, 0, -2]} 
      rotation={[0, Math.PI / 2, 0]} 
    />
  );
}

export default Model;

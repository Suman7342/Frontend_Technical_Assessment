import React from "react";
import { useNodesState, useEdgesState } from "reactflow";
import PipelineUI from "./ui";
import Toolbar from "./toolbar";
import "reactflow/dist/style.css";

const initialNodes = [];
const initialEdges = [];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Toolbar 
        nodes={nodes} 
        setNodes={setNodes} 
        edges={edges}
      />
      <PipelineUI
        nodes={nodes}
        setNodes={setNodes}
        edges={edges}
        setEdges={setEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
      />
    </div>
  );
}

export default App;
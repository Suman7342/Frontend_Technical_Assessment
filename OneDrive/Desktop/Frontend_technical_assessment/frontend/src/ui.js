import React, { useCallback } from "react";
import ReactFlow, { addEdge, Background, Controls } from "reactflow";
import InputNode from "./nodes/inputNode";
import TextNode from "./nodes/textNode";
import "reactflow/dist/style.css";

const nodeTypes = {
  text: TextNode,  
  input: InputNode,
};

const PipelineUI = ({
  nodes,
  setNodes,
  edges,
  setEdges,
  onNodesChange,
  onEdgesChange,
}) => {
  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}  
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
        elementsSelectable={true}
        nodesConnectable={true}
        nodesDraggable={true}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
};

export default PipelineUI;
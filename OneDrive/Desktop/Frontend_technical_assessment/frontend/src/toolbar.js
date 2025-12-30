import React, { useState } from "react";
import SubmitButton from "../src/submit";

const Toolbar = ({ nodes, setNodes, edges }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addTextNode = () => {
    const newNode = {
      id: `text-${Date.now()}`,
      type: "text",
      position: { x: Math.random() * 300 + 100, y: Math.random() * 300 + 100 },
      data: { label: "Text Node" },
    };
    setNodes((prevNodes) => [...prevNodes, newNode]);
  };

  const addInputNode = () => {
    const newNode = {
      id: `input-${Date.now()}`,
      type: "input",
      position: { x: Math.random() * 300 + 100, y: Math.random() * 300 + 100 },
      data: { label: "Input Node" },
    };
    setNodes((prevNodes) => [...prevNodes, newNode]);
  };

  return (
    <>
      <div
        style={{
          padding: "12px 16px",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderBottom: "2px solid rgba(255,255,255,0.1)",
          display: "flex",
          gap: "12px",
          alignItems: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <button
          onClick={addInputNode}
          style={{
            padding: "10px 20px",
            background: "rgba(255,255,255,0.9)",
            color: "#667eea",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
            transition: "all 0.3s",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          + Input Node
        </button>

        <button
          onClick={addTextNode}
          style={{
            padding: "10px 20px",
            background: "rgba(255,255,255,0.9)",
            color: "#764ba2",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
            transition: "all 0.3s",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          + Text Node
        </button>

        <button
          onClick={() => setIsModalOpen(true)}
          style={{
            padding: "10px 24px",
            background: "#FF6B6B",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginLeft: "auto",
            fontWeight: "700",
            fontSize: "14px",
            boxShadow: "0 2px 8px rgba(255,107,107,0.4)",
            transition: "all 0.3s",
          }}
        >
          Submit
        </button>
      </div>

      <SubmitButton
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        nodes={nodes}
        edges={edges}
      />
    </>
  );
};

export default Toolbar;

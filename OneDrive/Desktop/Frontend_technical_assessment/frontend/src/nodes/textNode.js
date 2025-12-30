import React, { useState } from "react";
import { Handle, Position } from "reactflow";

function TextNode({ data, id }) {
  const [text, setText] = useState(data?.text || "");

  const handleChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    
    data.text = newText; 
  };

  return (
    <div
      style={{
        padding: "5px",
        border: "2px solid #764ba2",
        background: "linear-gradient(135deg, #ffffff 0%, #f5f7fa 100%)",
        borderRadius: "12px",
        Width:350,
        boxShadow: "0 4px 12px rgba(118, 75, 162, 0.15)",
      }}
    >
      <div
        style={{
          fontWeight: "700",
          marginBottom: 5,
          color: "#764ba2",
          fontSize: "16px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span style={{ fontSize: "20px" }}>📝</span>
        Text Node
      </div>

      <div className="nodrag">
        <textarea
          value={text}
          onChange={handleChange}
          placeholder="Type your text here..."
          style={{
            width: "80%",
            minHeight: 50,
            padding: "12px",
            border: "2px solid #e0e0e0",
            borderRadius: "8px",
            resize: "vertical",
            fontFamily: "inherit",
            fontSize: "14px",
            transition: "all 0.3s",
            outline: "none",
            background: "white",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#764ba2";
            e.target.style.boxShadow = "0 0 0 3px rgba(118, 75, 162, 0.1)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#e0e0e0";
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

      <Handle
        type="target"
        position={Position.Left}
        style={{
          background: "#764ba2",
          width: "12px",
          height: "12px",
          border: "2px solid white",
        }}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={{
          background: "#667eea",
          width: "12px",
          height: "12px",
          border: "2px solid white",
        }}
      />
    </div>
  );
}

export default TextNode;
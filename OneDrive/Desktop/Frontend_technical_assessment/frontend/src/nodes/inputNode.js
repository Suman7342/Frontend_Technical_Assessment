import React, { useState } from "react";
import { Handle, Position } from "reactflow";

function InputNode({ data, id }) {
  const [value, setValue] = useState(data?.value || "");

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    
    data.value = newValue; 
  };

  return (
    <div
      style={{
        padding: "16px",
        border: "2px solid #667eea",
        background: "linear-gradient(135deg, #ffffff 0%, #f5f7fa 100%)",
        borderRadius: "12px",
        minWidth: 80,
        boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
      }}
    >
      <div
        style={{
          fontWeight: "700",
          marginBottom: 12,
          color: "#667eea",
          fontSize: "16px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          
        }}
      >
        <span style={{ fontSize: "20px" }}>⚡</span>
        Input
      </div>

      <div className="nodrag">
        <input
          value={value}
          onChange={handleChange}
          placeholder="Enter input..."
          style={{
            width: "80%",
            padding: "12px",
            border: "2px solid #e0e0e0",
            borderRadius: "8px",
            fontFamily: "inherit",
            fontSize: "14px",
            transition: "all 0.3s",
            outline: "none",
            background: "white",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#667eea";
            e.target.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#e0e0e0";
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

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
    </div>
  );
}

export default InputNode;
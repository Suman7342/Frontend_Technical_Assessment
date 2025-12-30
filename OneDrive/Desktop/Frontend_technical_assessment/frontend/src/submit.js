import React, { useState, useEffect } from "react";

const SubmitButton = ({ isOpen, onClose, nodes, edges }) => {
  const [loading, setLoading] = useState(false);
  const [backendData, setBackendData] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setBackendData(null); 
      fetchPipelineData();
    }
  }, [isOpen, nodes, edges]); 

 const fetchPipelineData = async () => {
  setLoading(true);
  try {
    console.log("Sending to backend:", { nodes, edges });
    
    const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nodes: nodes.map(n => ({ 
          id: n.id,
          type: n.type, 
          value: n.data?.value || "",  
          text: n.data?.text || ""    
        })),
        edges: edges.map(e => ({ 
          source: e.source, 
          target: e.target 
        }))
      }),
    });

    const result = await response.json();
    console.log("Backend response:", result);
    setBackendData(result);
  } catch (error) {
    console.error("Error fetching pipeline data:", error);
    setBackendData({
      num_nodes: nodes.length,
      num_edges: edges.length,
      is_dag: checkIfDAG(nodes, edges)
    });
  }
  setLoading(false);
};


  console.log("Modal isOpen:", isOpen); 
  console.log("Backend data:", backendData); 
  console.log("Loading:", loading); 
  if (!isOpen) return null;

  const num_nodes = backendData?.num_nodes ?? nodes.length;
  const num_edges = backendData?.num_edges ?? edges.length;
  const is_dag = backendData?.is_dag ?? checkIfDAG(nodes, edges);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#2d2d2d",
          borderRadius: "12px",
          padding: "30px",
          minWidth: "400px",
          maxWidth: "500px",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
          color: "white",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2
          style={{
            margin: "0 0 20px 0",
            fontSize: "20px",
            fontWeight: "600",
            color: "#fff",
          }}
        >
          localhost:3000 says
        </h2>

        {loading ? (
          <div
            style={{
              textAlign: "center",
              padding: "40px",
              fontSize: "16px",
            }}
          >
            Loading...
          </div>
        ) : (
          <div
            style={{
              background: "#1a1a1a",
              borderRadius: "8px",
              padding: "20px",
              marginBottom: "20px",
              fontSize: "14px",
              lineHeight: "1.8",
            }}
          >
            <div style={{ marginBottom: "8px" }}>
              <strong>Pipeline Summary:</strong>
            </div>
            <div style={{ marginBottom: "4px" }}>
              <strong>Nodes:</strong> {num_nodes}
            </div>
            <div style={{ marginBottom: "4px" }}>
              <strong>Edges:</strong> {num_edges}
            </div>
            <div>
              <strong>Is DAG:</strong> {is_dag ? "Yes" : "No"}
            </div>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
            style={{
              padding: "10px 30px",
              background: "#4a90e2",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
              boxShadow: "0 2px 8px rgba(74, 144, 226, 0.3)",
            }}
            onMouseOver={(e) => (e.target.style.background = "#357abd")}
            onMouseOut={(e) => (e.target.style.background = "#4a90e2")}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

const checkIfDAG = (nodes, edges) => {
  if (edges.length === 0) return true;

  const graph = {};
  const inDegree = {};

  nodes.forEach((node) => {
    graph[node.id] = [];
    inDegree[node.id] = 0;
  });

  edges.forEach((edge) => {
    graph[edge.source].push(edge.target);
    inDegree[edge.target] = (inDegree[edge.target] || 0) + 1;
  });

  const queue = [];
  Object.keys(inDegree).forEach((node) => {
    if (inDegree[node] === 0) queue.push(node);
  });

  let count = 0;
  while (queue.length > 0) {
    const node = queue.shift();
    count++;
    graph[node].forEach((neighbor) => {
      inDegree[neighbor]--;
      if (inDegree[neighbor] === 0) queue.push(neighbor);
    });
  }

  return count === nodes.length;
};

export default SubmitButton;
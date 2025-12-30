from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class Node(BaseModel):
    id: str
    type: Optional[str] = None
    value: Optional[str] = ""
    text: Optional[str] = ""

class Edge(BaseModel):
    source: str
    target: str

class PipelineRequest(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

def is_dag(nodes, edges):
    graph = {node.id: [] for node in nodes}

    for edge in edges:
        graph[edge.source].append(edge.target)

    visited = set()
    stack = set()

    def dfs(node):
        if node in stack:
            return False
        if node in visited:
            return True

        stack.add(node)
        for nei in graph[node]:
            if not dfs(nei):
                return False
        stack.remove(node)
        visited.add(node)
        return True

    return all(dfs(n.id) for n in nodes)

@app.get("/")
def read_root():
    return {"message": "Pipeline API is running!"}

@app.post("/pipelines/parse")
def analyze_pipeline(data: PipelineRequest):
  
    print("\n" + "="*50)
    print("📥 NEW REQUEST RECEIVED")
    print("="*50)
    
    print(f"\n📊 Pipeline Summary:")
    print(f"   Total Nodes: {len(data.nodes)}")
    print(f"   Total Edges: {len(data.edges)}")
    
   
    print(f"\n📝 Node Details:")
    for i, node in enumerate(data.nodes, 1):
        print(f"\n   Node {i}:")
        print(f"ID: {node.id}")
        print(f"Type: {node.type}")
        if node.value:
            print(f"Input Value: '{node.value}'")
        if node.text:
            print(f"Text Content: '{node.text}'")
    
    
    print(f"\n🔗 Edge Connections:")
    for i, edge in enumerate(data.edges, 1):
        print(f"   {i}. {edge.source} → {edge.target}")
    
   
    dag = is_dag(data.nodes, data.edges)
    print(f"\n✅ Is DAG: {dag}")
    
   
    node_details = [
        {
            "id": node.id,
            "type": node.type,
            "value": node.value,
            "text": node.text
        }
        for node in data.nodes
    ]
    
    
    print(f"\n📤 Sending Response:")
    print(f"   Nodes: {len(data.nodes)}")
    print(f"   Edges: {len(data.edges)}")
    print(f"   Is DAG: {dag}")
    print("="*50 + "\n")
    
    return {
        "num_nodes": len(data.nodes),
        "num_edges": len(data.edges),
        "is_dag": dag,
        "nodes": node_details
    }

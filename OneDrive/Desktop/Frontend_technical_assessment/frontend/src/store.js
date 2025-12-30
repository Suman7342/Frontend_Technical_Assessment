import { create } from "zustand";
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from "reactflow";

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: {},

  getNodeID: (type) => {
    const nodeIDs = { ...get().nodeIDs };

    nodeIDs[type] = (nodeIDs[type] || 0) + 1;
    set({ nodeIDs });

    return `${type}-${nodeIDs[type]}`;
  },

 updateNodeData: (id, value) =>
  set({
    nodes: get().nodes.map((node) =>
      node.id === id
        ? { ...node, data: { ...node.data, value } }
        : node
    ),
  }),


  addNode: (node) =>
    set((state) => ({
      nodes: [...state.nodes, node],
    })),

  onNodesChange: (changes) =>
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    }),

  onEdgesChange: (changes) =>
    set({
      edges: applyEdgeChanges(changes, get().edges),
    }),

  onConnect: (connection) =>
    set({
      edges: addEdge(connection, get().edges),
    }),
}));

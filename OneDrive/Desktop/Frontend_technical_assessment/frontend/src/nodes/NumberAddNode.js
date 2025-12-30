import { Handle, Position } from "reactflow";

export default function MathNode() {
  return (
    <div className="node">
      <strong>Math</strong>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

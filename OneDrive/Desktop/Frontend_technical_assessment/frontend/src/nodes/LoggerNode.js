import { Handle, Position } from "reactflow";

export default function LoggerNode() {
  return (
    <div className="node">
      <strong>Logger</strong>
      <p>Output</p>

      <Handle type="target" position={Position.Left} />
    </div>
  );
}

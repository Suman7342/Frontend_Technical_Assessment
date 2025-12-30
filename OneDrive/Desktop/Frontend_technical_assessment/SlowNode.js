import BaseNode from "./BaseNode";

const SlowNode = () => {
  return (
    <BaseNode title="Delay" inputs={["input"]} outputs={["output"]}>
      <div>Slow Node</div>
    </BaseNode>
  );
};

export default SlowNode;

const DraggableNode = ({ type, label }) => {
  const onDragStart = (event) => {
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify({ nodeType: type })
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      onDragStart={onDragStart}
      draggable
      style={{
        padding: "8px",
        border: "1px solid #555",
        cursor: "grab",
        marginBottom: "6px",
        background: "#fff",
      }}
    >
      {label}
    </div>
  );
};

export default DraggableNode;

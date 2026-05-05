import { MoveIcon } from "./Icons.jsx";


function CanvasObject({ item, isSelected, onMouseDown, onSelect }) {
  const baseStyle = {
    left: `${item.x}px`,
    top: `${item.y}px`,
    width: `${item.width}px`,
    height: `${item.height}px`,
    transform: `rotate(${item.rotation || 0}deg)`,
  };

  if (item.kind === "wall") {
    return (
      <button
        className={`absolute border-2 border-black bg-black ${isSelected ? "outline outline-2 outline-offset-2 outline-black" : ""}`}
        onMouseDown={(event) => onMouseDown(event, item.id)}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(item.id);
        }}
        style={baseStyle}
        type="button"
      />
    );
  }

  if (item.kind === "round-table") {
    return (
      <button
        className={`absolute grid place-items-center rounded-full border-2 border-black bg-white text-lg font-black ${
          isSelected ? "outline outline-2 outline-offset-2 outline-black" : ""
        }`}
        onMouseDown={(event) => onMouseDown(event, item.id)}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(item.id);
        }}
        style={baseStyle}
        type="button"
      >
        {item.name}
      </button>
    );
  }

  return (
    <button
      className={`absolute grid place-items-center border-2 border-black text-xl font-black ${
        isSelected ? "bg-black text-white outline outline-2 outline-offset-2 outline-black" : "bg-white text-black"
      }`}
      onMouseDown={(event) => onMouseDown(event, item.id)}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(item.id);
      }}
      style={baseStyle}
      type="button"
    >
      {isSelected ? (
        <span className="leading-tight">
          NEW
          <br />
          ...
        </span>
      ) : (
        item.name
      )}
    </button>
  );
}

function ToolbarButton({ active, children, icon, onClick }) {
  return (
    <button
      className={`grid h-20 w-20 place-items-center border border-black text-[11px] font-black uppercase tracking-tight ${
        active ? "bg-black text-white" : "bg-white text-black"
      }`}
      onClick={onClick}
      type="button"
    >
      <span className="grid place-items-center gap-1">
        <span className="text-2xl leading-none">{icon}</span>
        <span>{children}</span>
      </span>
    </button>
  );
}

function EditorCanvas({ activeTool, items, onAddItem, onCanvasMouseDown, onRotate, onSelect, selectedId }) {
  const selectedItem = items.find((item) => item.id === selectedId);
  const x = Math.round(selectedItem?.x || 520);
  const y = Math.round(selectedItem?.y || 220);

  return (
    <section
      className="relative flex-1 bg-gray-100"
      onClick={() => onSelect(null)}
      style={{
        backgroundImage: "radial-gradient(circle, #d1d5db 1.1px, transparent 1.1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="absolute left-4 top-4 z-20 flex flex-col border-2 border-black bg-white">
        <ToolbarButton active={activeTool === "add"} icon="+" onClick={() => onAddItem("square-table")}>
          Add
        </ToolbarButton>
        <ToolbarButton active={activeTool === "table"} icon={<MoveIcon className="h-6 w-6" />} onClick={() => onAddItem("round-table")}>
          Table
        </ToolbarButton>
        <ToolbarButton active={activeTool === "wall"} icon="T" onClick={() => onAddItem("wall")}>
          Wall
        </ToolbarButton>
        <ToolbarButton active={activeTool === "rotate"} icon="↻" onClick={onRotate}>
          Rotate
        </ToolbarButton>
      </div>

      <div className="absolute left-44 top-28 h-[570px] w-[760px] border-l-4 border-t-4 border-black" />

      <div className="absolute inset-0" onMouseDown={onCanvasMouseDown}>
        {items.map((item) => (
          <CanvasObject
            isSelected={item.id === selectedId}
            item={item}
            key={item.id}
            onMouseDown={onCanvasMouseDown}
            onSelect={onSelect}
          />
        ))}
      </div>

      <div className="absolute bottom-4 right-4 border border-gray-300 bg-white px-3 py-1 font-black tracking-wider text-black">
        X: {x}px <span className="mx-3 text-gray-300">|</span> Y: {y}px <span className="mx-3 text-gray-300">|</span> 100%
      </div>
    </section>
  );
}

export default EditorCanvas;


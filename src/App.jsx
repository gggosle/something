import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import EditorCanvas from "./components/EditorCanvas.jsx";
import LeftNav from "./components/LeftNav.jsx";
import PropertiesSidebar from "./components/PropertiesSidebar.jsx";


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8001/api";

const INITIAL_ITEMS = [
  {
    id: "table-01",
    kind: "square-table",
    name: "01",
    capacity: 4,
    x: 300,
    y: 190,
    width: 120,
    height: 120,
    rotation: 0,
  },
  {
    id: "table-02",
    kind: "round-table",
    name: "02",
    capacity: 2,
    x: 455,
    y: 190,
    width: 74,
    height: 74,
    rotation: 0,
  },
  {
    id: "table-03",
    kind: "square-table",
    name: "03",
    capacity: 4,
    x: 300,
    y: 335,
    width: 120,
    height: 120,
    rotation: 0,
  },
  {
    id: "selected-new",
    kind: "square-table",
    name: "Table_Square_04",
    capacity: 4,
    x: 570,
    y: 250,
    width: 120,
    height: 120,
    rotation: 0,
  },
];

function tableFromApi(table) {
  return {
    id: `table-${table.id || crypto.randomUUID()}`,
    kind: table.shape === "round" ? "round-table" : "square-table",
    name: table.table_number || "Table",
    capacity: Number(table.capacity || 2),
    x: Number(table.x || 0),
    y: Number(table.y || 0),
    width: table.shape === "round" ? 74 : 120,
    height: table.shape === "round" ? 74 : 120,
    rotation: Number(table.rotation || 0),
  };
}

function staticFromApi(item) {
  return {
    id: item.id || `static-${crypto.randomUUID()}`,
    kind: item.type || "wall",
    name: item.name || "Wall",
    capacity: 0,
    x: Number(item.x || 0),
    y: Number(item.y || 0),
    width: Number(item.width || 180),
    height: Number(item.height || 20),
    rotation: Number(item.rotation || 0),
  };
}

function itemToStatic(item) {
  return {
    type: item.kind,
    name: item.name,
    x: item.x,
    y: item.y,
    width: item.width,
    height: item.height,
    rotation: item.rotation,
  };
}

function itemToTable(item) {
  return {
    table_number: item.name,
    capacity: item.capacity || 4,
    x: item.x,
    y: item.y,
    rotation: item.rotation || 0,
    shape: item.kind === "round-table" ? "round" : "rect",
  };
}

function createItem(kind, count) {
  const common = {
    id: crypto.randomUUID(),
    capacity: 4,
    x: 560 + count * 16,
    y: 245 + count * 16,
    rotation: 0,
  };

  if (kind === "wall") {
    return {
      ...common,
      kind: "wall",
      name: "Wall",
      capacity: 0,
      width: 230,
      height: 10,
    };
  }

  if (kind === "round-table") {
    return {
      ...common,
      kind,
      name: `0${count + 1}`,
      capacity: 2,
      width: 74,
      height: 74,
    };
  }

  return {
    ...common,
    kind: "square-table",
    name: `Table_Square_${String(count + 1).padStart(2, "0")}`,
    width: 120,
    height: 120,
  };
}

function App() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [selectedId, setSelectedId] = useState("selected-new");
  const [activeTool, setActiveTool] = useState("add");
  const [toast, setToast] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const dragRef = useRef(null);

  const selectedItem = items.find((item) => item.id === selectedId);

  const payload = useMemo(
    () => ({
      floor_number: 1,
      name: "Main Dining",
      layout_data: items.filter((item) => item.kind === "wall").map(itemToStatic),
      tables: items.filter((item) => item.kind !== "wall").map(itemToTable),
    }),
    [items],
  );

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadLayout() {
      try {
        const response = await fetch(`${API_BASE_URL}/layout/1/`);
        if (!response.ok) {
          throw new Error("Unable to load layout");
        }

        const data = await response.json();
        if (cancelled) {
          return;
        }

        const loadedItems = [
          ...(data.layout_data || []).map(staticFromApi),
          ...(data.tables || []).map(tableFromApi),
        ];

        if (loadedItems.length > 0) {
          setItems(loadedItems);
          setSelectedId(loadedItems[loadedItems.length - 1].id);
        }
      } catch (error) {
        if (!cancelled) {
          showToast(error.message, "error");
        }
      }
    }

    loadLayout();

    return () => {
      cancelled = true;
    };
  }, [showToast]);

  useEffect(() => {
    function handleMouseMove(event) {
      if (!dragRef.current) {
        return;
      }

      const { id, startMouseX, startMouseY, startX, startY } = dragRef.current;
      setItems((current) =>
        current.map((item) =>
          item.id === id
            ? {
                ...item,
                x: Math.max(0, startX + event.clientX - startMouseX),
                y: Math.max(0, startY + event.clientY - startMouseY),
              }
            : item,
        ),
      );
    }

    function handleMouseUp() {
      dragRef.current = null;
    }

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  function addItem(kind) {
    setActiveTool(kind === "wall" ? "wall" : kind === "round-table" ? "table" : "add");
    const nextItem = createItem(kind, items.length);
    setItems((current) => [...current, nextItem]);
    setSelectedId(nextItem.id);
  }

  function updateSelectedItem(patch) {
    if (!selectedId) {
      return;
    }

    setItems((current) => current.map((item) => (item.id === selectedId ? { ...item, ...patch } : item)));
  }

  function cloneSelectedItem() {
    if (!selectedItem) {
      return;
    }

    const clone = {
      ...selectedItem,
      id: crypto.randomUUID(),
      name: `${selectedItem.name}_copy`,
      x: selectedItem.x + 28,
      y: selectedItem.y + 28,
    };
    setItems((current) => [...current, clone]);
    setSelectedId(clone.id);
  }

  function deleteSelectedItem() {
    if (!selectedId) {
      return;
    }

    setItems((current) => current.filter((item) => item.id !== selectedId));
    setSelectedId(null);
  }

  function rotateSelectedItem() {
    setActiveTool("rotate");
    updateSelectedItem({ rotation: ((selectedItem?.rotation || 0) + 15) % 360 });
  }

  function handleCanvasMouseDown(event, id) {
    if (!id) {
      return;
    }

    const item = items.find((candidate) => candidate.id === id);
    if (!item) {
      return;
    }

    setSelectedId(id);
    dragRef.current = {
      id,
      startMouseX: event.clientX,
      startMouseY: event.clientY,
      startX: item.x,
      startY: item.y,
    };
  }

  async function saveLayout() {
    setIsSaving(true);
    try {
      const response = await fetch(`${API_BASE_URL}/layout/save/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Save failed");
      }

      showToast("Layout saved");
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="flex h-screen w-screen overflow-hidden bg-gray-50 font-sans text-sm text-black">
      <LeftNav />

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-7">
          <div className="flex items-center gap-5">
            <button
              className="border border-black bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-black disabled:opacity-50"
              disabled={isSaving}
              onClick={saveLayout}
              type="button"
            >
              {isSaving ? "Saving" : "Save to DB"}
            </button>
            <h1 className="text-lg font-black uppercase tracking-[0.22em]">Floor Plan Editor</h1>
            <span className="bg-black px-2 py-1 text-xs font-black text-white">V1.0.4</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-gray-500">
              <span className="h-2.5 w-2.5 bg-green-500" />
              Live Sync Active
            </div>
            <button
              className="bg-black px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white"
              onClick={saveLayout}
              type="button"
            >
              Publish Changes
            </button>
          </div>
        </header>

        <EditorCanvas
          activeTool={activeTool}
          items={items}
          onAddItem={addItem}
          onCanvasMouseDown={handleCanvasMouseDown}
          onRotate={rotateSelectedItem}
          onSelect={setSelectedId}
          selectedId={selectedId}
        />
      </section>

      <PropertiesSidebar
        onClone={cloneSelectedItem}
        onDelete={deleteSelectedItem}
        onUpdateItem={updateSelectedItem}
        selectedItem={selectedItem}
      />

      {toast ? (
        <div
          className={`fixed right-6 top-20 border border-black px-4 py-3 text-xs font-black uppercase tracking-wide ${
            toast.type === "error" ? "bg-red-600 text-white" : "bg-white text-black"
          }`}
        >
          {toast.message}
        </div>
      ) : null}
    </main>
  );
}

export default App;


import { CloneIcon, TrashIcon } from "./Icons.jsx";


function Field({ label, onChange, value }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-black uppercase tracking-wide text-gray-500">{label}</span>
      <input
        className="w-full border border-black bg-white px-2 py-2 font-bold outline-none"
        onChange={(event) => onChange(event.target.value)}
        placeholder="Table_Square_04"
        value={value}
      />
    </label>
  );
}

function PropertiesSidebar({ onClone, onDelete, onUpdateItem, selectedItem }) {
  const disabled = !selectedItem;

  function updateNumeric(key, value) {
    const parsed = Number.parseInt(value.replace(/[^\d-]/g, ""), 10);
    onUpdateItem({ [key]: Number.isNaN(parsed) ? 0 : parsed });
  }

  return (
    <aside className="w-80 shrink-0 border-l border-gray-200 bg-white p-6">
      <h2 className="mb-6 text-xs font-black uppercase tracking-[0.22em] text-black">Object Properties</h2>

      <div className="space-y-6">
        <Field
          label="Entity Name"
          onChange={(value) => onUpdateItem({ name: value })}
          value={selectedItem?.name || ""}
        />

        <div className="grid grid-cols-2 gap-3">
          <Field
            label="Width"
            onChange={(value) => updateNumeric("width", value)}
            value={selectedItem ? `${selectedItem.width}px` : ""}
          />
          <Field
            label="Height"
            onChange={(value) => updateNumeric("height", value)}
            value={selectedItem ? `${selectedItem.height}px` : ""}
          />
        </div>
      </div>

      <div className="mt-8 border-t border-gray-200 pt-6">
        <h3 className="mb-6 text-xs font-black uppercase tracking-[0.22em] text-black">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            className="grid h-20 place-items-center border border-black bg-white text-xs font-black uppercase text-black disabled:opacity-40"
            disabled={disabled}
            onClick={onClone}
            type="button"
          >
            <span className="grid place-items-center gap-2">
              <CloneIcon className="h-5 w-5" />
              Clone
            </span>
          </button>
          <button
            className="grid h-20 place-items-center border border-black bg-white text-xs font-black uppercase text-red-600 disabled:opacity-40"
            disabled={disabled}
            onClick={onDelete}
            type="button"
          >
            <span className="grid place-items-center gap-2">
              <TrashIcon className="h-5 w-5" />
              Delete
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export default PropertiesSidebar;


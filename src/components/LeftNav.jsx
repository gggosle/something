import { CalendarIcon, GridIcon, LayersIcon, LogoutIcon, SettingsIcon } from "./Icons.jsx";


const navItems = [
  { icon: LayersIcon, label: "Layers", active: true },
  { icon: GridIcon, label: "Grid" },
  { icon: CalendarIcon, label: "Calendar" },
  { icon: SettingsIcon, label: "Settings" },
];


function LeftNav() {
  return (
    <aside className="flex w-16 shrink-0 flex-col items-center bg-gray-900 py-6">
      <div className="flex flex-col items-center gap-7">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              aria-label={item.label}
              className={`grid h-10 w-10 place-items-center border ${
                item.active ? "border-white bg-white text-black" : "border-transparent text-gray-400"
              }`}
              key={item.label}
              type="button"
            >
              <Icon />
            </button>
          );
        })}
      </div>

      <button aria-label="Logout" className="mt-auto grid h-10 w-10 place-items-center text-gray-400" type="button">
        <LogoutIcon />
      </button>
    </aside>
  );
}

export default LeftNav;


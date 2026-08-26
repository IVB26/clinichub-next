interface Tab {
  id: string;
  tab_id: string;
  tab_name: string;
}

interface TabOptionsRendererProps {
  tabs: Tab[];
  onTabClick: (tabId: string, tabName: string) => void;
}

export default function TabOptionsRenderer({
  tabs,
  onTabClick,
}: TabOptionsRendererProps) {
  if (!tabs || tabs.length === 0) {
    return <p className="text-gray-500">No options available for this card.</p>;
  }

  return (
    <div className="space-y-3">
      <p className="text-gray-600 mb-4 font-semibold">Available options:</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabClick(tab.tab_id, tab.tab_name)}
            className="p-4 bg-white border border-gray-300 rounded-lg hover:shadow-lg hover:border-blue-400 cursor-pointer transition text-left"
          >
            <p className="font-bold text-gray-900">{tab.tab_name}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

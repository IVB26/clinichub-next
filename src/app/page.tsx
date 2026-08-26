"use client";

import { useState } from "react";
import TabOptionsRenderer from "@/components/TabOptionsRenderer";

interface Card {
  id: string;
  title: string;
  image?: string;
  tabs: Array<{
    id: string;
    tab_id: string;
    tab_name: string;
  }>;
}

interface SelectedCard {
  card: Card;
  onBack: () => void;
}

interface FocusedTab {
  tab_id: string;
  tab_name: string;
}

const mockCards: Card[] = [
  {
    id: "1",
    title: "Policies",
    image: "🏢",
    tabs: [
      { id: "1", tab_id: "policies", tab_name: "Policies" },
      { id: "2", tab_id: "protocols", tab_name: "Protocols" },
    ],
  },
  {
    id: "2",
    title: "Operations",
    image: "⚙️",
    tabs: [
      { id: "3", tab_id: "daily-ops", tab_name: "Daily Operations" },
      { id: "4", tab_id: "daily-banking", tab_name: "Daily Banking" },
    ],
  },
  {
    id: "3",
    title: "Client Area",
    image: "👥",
    tabs: [
      { id: "5", tab_id: "client-area", tab_name: "Client Area" },
      { id: "6", tab_id: "communications", tab_name: "Communications" },
    ],
  },
];

function CardView({ card, onBack }: SelectedCard) {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="text-blue-600 hover:text-blue-800 mb-6 font-semibold"
      >
        ← Back
      </button>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-3xl font-bold text-center mb-2">{card.title}</h2>
        <p className="text-gray-600 text-center">{card.image || "📌"}</p>
      </div>

      <TabOptionsRenderer
        tabs={card.tabs}
        onTabClick={(tabId, tabName) => {
          console.log(`Navigating to: ${tabName} (${tabId})`);
          // TODO: Navigate to the tab page
        }}
      />
    </div>
  );
}

export default function Home() {
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);

  if (selectedCard) {
    return (
      <CardView
        card={selectedCard}
        onBack={() => setSelectedCard(null)}
      />
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome to ClinicHub</h1>
        <p className="text-gray-600 text-lg">Select an option below to get started</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCards.map((card) => (
          <button
            key={card.id}
            onClick={() => setSelectedCard(card)}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 text-left"
          >
            <div className="text-4xl mb-4">{card.image || "📌"}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{card.title}</h3>
            <p className="text-gray-600 text-sm">
              {card.tabs.length} options available
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

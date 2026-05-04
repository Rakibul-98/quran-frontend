import React, { useState } from 'react'

export default function SidebarTab() {
  const [activeTab, setActiveTab] = useState('surah')

  const tabs = [
    { id: 'surah', label: 'Surah' },
    { id: 'juz', label: 'Juz' },
    { id: 'page', label: 'Page' }
  ]

  return (
    <div className="w-full px-6!">
      <div className="relative rounded-full bg-(--bg-secondary) p-1!">
        <div
          className="absolute top-1 bottom-1 rounded-full transition-all duration-300 ease-out"
          style={{
            width: `${100 / tabs.length}%`,
            transform: `translateX(${tabs.findIndex(tab => tab.id === activeTab) * 100}%)`
          }}
        />

        {/* Tab buttons */}
        <div className="relative flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                relative z-10 flex-1 text-sm font-medium rounded-full
                transition-colors duration-200 py-1.5!
                ${activeTab === tab.id
                  ? 'bg-(--bg-primary)'
                  : 'text-(--text-secondary)'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
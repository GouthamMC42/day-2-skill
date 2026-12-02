import React, { useState } from 'react';

type ExamItem = {
  id: number;
  subject: string;
  topic: string;
  status: 'Pending' | 'Completed';
};

const initialItems: ExamItem[] = [
  {
    id: 1,
    subject: 'Data Structures',
    topic: 'Linked Lists',
    status: 'Completed',
  },
  {
    id: 2,
    subject: 'Operating Systems',
    topic: 'CPU Scheduling',
    status: 'Pending',
  },
  {
    id: 3,
    subject: 'OOP with C++',
    topic: 'Inheritance & Polymorphism',
    status: 'Pending',
  },
  {
    id: 4,
    subject: 'Discrete Mathematics',
    topic: 'Relations & Functions',
    status: 'Completed',
  },
  {
    id: 5,
    subject: 'Computer Organization',
    topic: 'Memory Organization',
    status: 'Pending',
  },
];

export const Mod05_StudentWorkspace: React.FC = () => {
  const [items, setItems] = useState<ExamItem[]>(initialItems);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'COMPLETED'>(
    'ALL'
  );

  const toggleStatus = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === 'Completed' ? 'Pending' : 'Completed',
            }
          : item
      )
    );
  };

  const resetChecklist = () => {
    setItems(initialItems);
    setSearch('');
    setFilter('ALL');
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.subject.toLowerCase().includes(search.toLowerCase()) ||
      item.topic.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'ALL' ||
      item.status.toUpperCase() === filter;

    return matchesSearch && matchesFilter;
  });

  const completedCount = items.filter(
    (item) => item.status === 'Completed'
  ).length;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {/* Header */}
      <div
        style={{
          background: '#0f172a',
          color: '#ffffff',
          padding: '20px',
          borderRadius: '12px',
        }}
      >
        <h2 style={{ margin: 0 }}>📚 Exam Preparation Checklist</h2>

        <p style={{ margin: '8px 0 0', color: '#cbd5e1' }}>
          Track your subjects and exam preparation progress.
        </p>

        <div
          style={{
            marginTop: '15px',
            fontSize: '18px',
            fontWeight: 700,
          }}
        >
          Progress: {completedCount} / {items.length} Completed
        </div>
      </div>

      {/* Search */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search subject or topic..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          style={{
            flex: 1,
            minWidth: '250px',
            padding: '13px',
            border: '1px solid #cbd5e1',
            borderRadius: '8px',
            fontSize: '15px',
          }}
        />

        <button
          onClick={resetChecklist}
          style={{
            padding: '12px 18px',
            border: 'none',
            borderRadius: '8px',
            background: '#64748b',
            color: '#ffffff',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          🔄 Reset
        </button>
      </div>

      {/* Filter Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
        }}
      >
        {(['ALL', 'PENDING', 'COMPLETED'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            style={{
              padding: '10px 18px',
              border: 'none',
              borderRadius: '8px',
              background:
                filter === tab ? '#2563eb' : '#e2e8f0',
              color: filter === tab ? '#ffffff' : '#0f172a',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {tab === 'ALL'
              ? '📋 All'
              : tab === 'PENDING'
              ? '⏳ Pending'
              : '✅ Completed'}
          </button>
        ))}
      </div>

      {/* Conditional Rendering */}
      {filteredItems.length > 0 ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {filteredItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '15px',
                padding: '18px',
                border: '1px solid #cbd5e1',
                borderRadius: '12px',
                background:
                  item.status === 'Completed'
                    ? '#f0fdf4'
                    : '#ffffff',
              }}
            >
              {/* Subject Information */}
              <div>
                <h3
                  style={{
                    margin: '0 0 6px',
                    color: '#0f172a',
                  }}
                >
                  {item.subject}
                </h3>

                <p
                  style={{
                    margin: 0,
                    color: '#64748b',
                  }}
                >
                  📖 {item.topic}
                </p>
              </div>

              {/* Status + Button */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    padding: '7px 12px',
                    borderRadius: '20px',
                    fontWeight: 700,
                    background:
                      item.status === 'Completed'
                        ? '#dcfce7'
                        : '#fef3c7',
                    color:
                      item.status === 'Completed'
                        ? '#15803d'
                        : '#b45309',
                  }}
                >
                  {item.status === 'Completed'
                    ? '✅ Completed'
                    : '⏳ Pending'}
                </span>

                <button
                  onClick={() => toggleStatus(item.id)}
                  style={{
                    padding: '9px 14px',
                    border: 'none',
                    borderRadius: '7px',
                    background:
                      item.status === 'Completed'
                        ? '#f59e0b'
                        : '#16a34a',
                    color: '#ffffff',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {item.status === 'Completed'
                    ? '↩ Mark Pending'
                    : '✓ Mark Completed'}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div
          style={{
            textAlign: 'center',
            padding: '40px 20px',
            border: '2px dashed #94a3b8',
            borderRadius: '12px',
            background: '#f8fafc',
          }}
        >
          <div style={{ fontSize: '45px' }}>📭</div>

          <h3 style={{ color: '#0f172a' }}>
            No Exam Topics Found
          </h3>

          <p style={{ color: '#64748b' }}>
            Try another search or change the filter.
          </p>
        </div>
      )}

      {/* Concept Explanation */}
      <div
        style={{
          background: '#eff6ff',
          border: '1px solid #bfdbfe',
          padding: '18px',
          borderRadius: '10px',
        }}
      >
        <h3 style={{ marginTop: 0 }}>💡 React Concepts Used</h3>

        <ul style={{ lineHeight: 1.8 }}>
          <li>
            <strong>useState</strong> – stores exam checklist data.
          </li>
          <li>
            <strong>Search</strong> – filters subjects and topics.
          </li>
          <li>
            <strong>Conditional Rendering</strong> – displays results
            or an empty state.
          </li>
          <li>
            <strong>Stable Keys</strong> – uses
            <code> key={'{item.id}'}</code>.
          </li>
          <li>
            <strong>Array map()</strong> – renders the exam topics.
          </li>
          <li>
            <strong>Array filter()</strong> – implements search and
            status filtering.
          </li>
        </ul>
      </div>
    </div>
  );
};
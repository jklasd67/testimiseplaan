import { useEffect, useMemo, useState } from 'react';
import type { Filter, ShoppingItem } from './types';

const STORAGE_KEY = 'ainult-ostunimekiri-items';

const filterLabels: Record<Filter, string> = {
  all: 'Kõik',
  open: 'Ootel',
  bought: 'Ostetud',
};

const initialItems: ShoppingItem[] = [
  {
    id: 'milk',
    name: 'Piim',
    bought: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'bread',
    name: 'Leib',
    bought: true,
    createdAt: new Date().toISOString(),
  },
];

function loadItems(): ShoppingItem[] {
  if (typeof window === 'undefined') {
    return initialItems;
  }

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);
    if (!storedValue) {
      return initialItems;
    }

    const parsedValue = JSON.parse(storedValue) as ShoppingItem[];
    return Array.isArray(parsedValue) ? parsedValue : initialItems;
  } catch {
    return initialItems;
  }
}

function App() {
  const [items, setItems] = useState<ShoppingItem[]>(loadItems);
  const [draft, setDraft] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const visibleItems = useMemo(() => {
    if (filter === 'open') {
      return items.filter((item) => !item.bought);
    }

    if (filter === 'bought') {
      return items.filter((item) => item.bought);
    }

    return items;
  }, [items, filter]);

  const totalCount = items.length;
  const openCount = items.filter((item) => !item.bought).length;
  const boughtCount = totalCount - openCount;

  const addItem = () => {
    const trimmedValue = draft.trim();
    if (!trimmedValue) {
      return;
    }

    setItems((currentItems) => [
      {
        id: crypto.randomUUID(),
        name: trimmedValue,
        bought: false,
        createdAt: new Date().toISOString(),
      },
      ...currentItems,
    ]);
    setDraft('');
  };

  const toggleBought = (id: string) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item,
      ),
    );
  };

  const deleteItem = (id: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  };

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">Praktiline demo-rakendus</p>
        <h1>AinultOstunimekiri</h1>
        <p className="lead">
          Lihtne ostunimekirja rakendus, millega saab lisada tooteid, märkida
          neid ostetuks, kustutada kirjeid ja vahetada vaadet olukorra järgi.
        </p>

        <div className="stats" aria-label="Ülevaate statistika">
          <div>
            <strong>{totalCount}</strong>
            <span>Kokku</span>
          </div>
          <div>
            <strong>{openCount}</strong>
            <span>Ootel</span>
          </div>
          <div>
            <strong>{boughtCount}</strong>
            <span>Ostetud</span>
          </div>
        </div>
      </section>

      <section className="app-panel" aria-label="Ostunimekirja rakendus">
        <div className="input-row">
          <label className="sr-only" htmlFor="shopping-item">
            Lisa uus toode
          </label>
          <input
            id="shopping-item"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                addItem();
              }
            }}
            placeholder="Näiteks: banaanid"
          />
          <button type="button" onClick={addItem}>
            Lisa
          </button>
        </div>

        <div className="filter-row" role="tablist" aria-label="Filtrid">
          {Object.entries(filterLabels).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={filter === key ? 'filter active' : 'filter'}
              onClick={() => setFilter(key as Filter)}
              aria-pressed={filter === key}
            >
              {label}
            </button>
          ))}
        </div>

        <ul className="item-list">
          {visibleItems.length === 0 ? (
            <li className="empty-state">
              Selle filtri all pole veel ühtegi toodet.
            </li>
          ) : (
            visibleItems.map((item) => (
              <li key={item.id} className={item.bought ? 'item bought' : 'item'}>
                <button
                  type="button"
                  className="item-label"
                  onClick={() => toggleBought(item.id)}
                >
                  <span className="status-dot" aria-hidden="true" />
                  <span>{item.name}</span>
                </button>
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => deleteItem(item.id)}
                >
                  Kustuta
                </button>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  );
}

export default App;

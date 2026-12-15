import { useState } from 'react';
import type { MouseEvent } from 'react';

interface ListGroupProps {
  heading: string;
  items: string[];
  initialIndex?: number;
  onItemClick?: (item: string) => void;
}

export default function ListGroup({ heading, items, initialIndex, onItemClick }: ListGroupProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(initialIndex ?? null);

  const handleClick = (event: MouseEvent<HTMLLIElement>, index: number, item: string) => {
    console.log(`Item index: ${index}`, event);
    setSelectedIndex(index);
    onItemClick?.(item);
  };

  return (
    <>
      <h2 className="h5 mb-3">{heading}</h2>
      {items.length === 0 ? (
        <p className="text-body-secondary">No items available.</p>
      ) : (
        <ul className="list-group" aria-label={heading}>
          {items.map((item, index) => (
            <li
              key={item}
              className={`list-group-item list-group-item-action p-0 ${selectedIndex === index ? 'active' : ''}`}
              onClick={(event) => handleClick(event, index, item)}
            >
              <button
                type="button"
                className="btn btn-link rounded-0 text-start text-reset text-decoration-none w-100 px-3 py-3"
                aria-pressed={selectedIndex === index}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

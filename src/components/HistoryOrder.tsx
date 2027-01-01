import { useEffect, useRef } from "react";

interface HistoryItem {
  name: string;
  price: number;
  qty: number;
}

interface HistoryOrderProps {
  items: HistoryItem[];
}

function HistoryOrder({ items }: HistoryOrderProps) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [items.length]);

  return (
    <div className="m-2 px-3 py-2 border-2 border-gray-200 bg-gray-100">
      <p className="font-semibold mb-2">Riwayat Pesanan</p>
      <div ref={listRef} className="h-24 overflow-y-auto overflow-x-hidden">
        {items.length === 0 ? (
          <p className="text-sm text-gray-600">Belum ada pesanan.</p>
        ) : (
          <div className="space-y-1">
            {items.map((item, index) => (
              <div key={`${item.name}-${index}`} className="flex justify-between gap-3 text-sm">
                <span className="min-w-0 flex-1 break-words">
                  {index + 1}. {item.name}
                </span>
                <span className="shrink-0">{(item.price / 1000) * item.qty}k</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HistoryOrder;

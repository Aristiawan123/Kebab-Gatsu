export interface StockItem {
  id: number;
  current_stock: number;
  stock_items: {
    name: string;
    unit: string;
  } | null;
}

interface StockProps {
  stocks?: StockItem[];
}

function Stock({ stocks }: StockProps) {
  return (
    <>
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">Stok Inventory</h2>
        <p className="text-gray-600">Perubahan Stok ada dibawah kendali Admin Pusat.</p>
      </div>

      <main>
        {stocks?.map((item, index) => (
          <section
            key={item.id}
            className={`border border-gray-200 m-4 ${index === 0 ? "mt-0" : ""} p-4 rounded-md md:w-80 flex justify-between`}
          >
            <div>{item.stock_items?.name}</div>
            <div>{item.current_stock}</div>
          </section>
        ))}
      </main>
    </>
  );
}

export default Stock;

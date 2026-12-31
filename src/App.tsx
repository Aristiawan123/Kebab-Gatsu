import { useQuery } from "@tanstack/react-query"
import { supabase } from "./supabaseClient"
import { useState, useRef } from "react";
import Nav from "./components/Nav";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Stock, { type StockItem } from "./components/Stock";

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: null | string;
}

function App() {
  const [clickCounts, setClickCounts] = useState<Record<string, number>>({})
  const timersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({})
  
  const handleMenuClick = (id: string) => {
    setClickCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }))

    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id])
    }

    timersRef.current[id] = setTimeout(() => {
      setClickCounts((prev) => ({
        ...prev,
        [id]: 0,
      }))
    }, 3000)
  }

  const { data: menus, isPending, isError, error } = useQuery<Product[]>({
    queryKey: ['menus'],
    queryFn: async () => {
      const { data, error } = await supabase.from('menus').select('*')

      if (error) throw new Error(error.message)
      return data
    },
  })

  const { data: stocks, isError: isStockError, error: stockError } = useQuery<StockItem[]>({
  queryKey: ['stocks'],
  queryFn: async () => {
    const { data, error } = await supabase
      .from('branch_stocks')
      .select(`
        id,
        current_stock,
        stock_items (
          name,
          unit
        )
      `);

    console.log("Hasil query stocks:", { data, error }); // Cek di Inspect -> Console

    if (error) throw new Error(error.message);
    return data as unknown as StockItem[];
  },
});
``


  if (isPending) return <p className="p-2">Loading...</p>
  if (isError) return <p className="p-2">Error: {error.message}</p>

  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route
            path="/"
            element={
              <main className="grid grid-cols-2 md:grid-cols-5 gap-4 p-2">
                {menus?.map((item) => {
                  const count = clickCounts[item.id] || 0;

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleMenuClick(item.id)}
                      className="relative p-2 bg-gray-100 text-center"
                    >
                      {count > 0 && (
                        <span className="absolute top-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white shadow">
                          {count}
                        </span>
                      )}
                      {item.image_url && (
                        <img
                          src={`/${item.image_url}`}
                          alt={item.name}
                        />
                      )}
                      <h3 className="mt-2 font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-600">
                        Rp {item.price.toLocaleString("id-ID")}
                      </p>
                    </button>
                  );
                })}
              </main>
            }
          />
          <Route path="/stock" element={<Stock stocks={stocks} />} />

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App

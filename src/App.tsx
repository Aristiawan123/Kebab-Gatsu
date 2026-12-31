import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "./supabaseClient";
import { useState, useRef } from "react";
import Nav from "./components/Nav";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Stock, { type StockItem } from "./components/Stock";
import Login from "./components/Login";

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: null | string;
}

function App() {
  const queryClient = useQueryClient();
  const [clickCounts, setClickCounts] = useState<Record<string, number>>({});
  const timersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  // 1. Cek session pakai TanStack Query
  const { data: session, isPending: isSessionPending } = useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      return data.session;
    },
  });

  // Deduct recipe-based branch stock via Supabase RPC
  const orderMutation = useMutation({
    mutationFn: async ({ menuId, qty }: { menuId: string; qty: number }) => {
      const { data, error } = await supabase.rpc("process_order", {
        p_branch_id: 1,
        p_menu_id: Number(menuId),
        p_qty: qty,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stocks"] });
    },
    onError: (err) => {
      alert(`Stok gagal terpotong: ${err.message}`);
    },
  });

  // Batch rapid menu taps over a 3-second debounce window before committing order
  const handleMenuClick = (id: string) => {
    const nextCount = (clickCounts[id] || 0) + 1;

    setClickCounts((prev) => ({
      ...prev,
      [id]: nextCount,
    }));

    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
    }

    timersRef.current[id] = setTimeout(() => {
      orderMutation.mutate({ menuId: id, qty: nextCount });

      setClickCounts((prev) => ({
        ...prev,
        [id]: 0,
      }));
    }, 3000);
  };

  // Fetch menu catalog (cuma jalan kalau session ada)
  const { data: menus, isPending, isError, error } = useQuery<Product[]>({
    queryKey: ["menus"],
    enabled: !!session,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("menus")
        .select("*")
        .order("id", { ascending: true });

      if (error) throw new Error(error.message);
      return data;
    },
  });

  // Fetch current branch inventory levels (cuma jalan kalau session ada)
  const { data: stocks } = useQuery<StockItem[]>({
    queryKey: ["stocks"],
    enabled: !!session,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("branch_stocks")
        .select(`
          id,
          current_stock,
          stock_items (
            name,
            unit
          )
        `)
        .order("id", { ascending: true });

      if (error) throw new Error(error.message);
      return data as unknown as StockItem[];
    },
  });

  // Loading awal cek sesi
  if (isSessionPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Memuat sesi...
      </div>
    );
  }

  // Kalau belum login, tampilkan halaman Login
  if (!session) {
    return <Login />;
  }

  if (isPending) return <p className="p-2">Loading...</p>;
  if (isError) return <p className="p-2">Error: {error.message}</p>;

  return (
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
                    className="relative p-2 bg-gray-100 text-center border-2 border-gray-200"
                  >
                    {count > 0 && (
                      <span className="absolute top-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-yellow-400 text-xs font-bold shadow m-2">
                        {count}
                      </span>
                    )}
                    {item.image_url && (
                      <img src={`/${item.image_url}`} alt={item.name} />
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
  );
}

export default App;

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "./supabaseClient";
import { useEffect, useRef, useState } from "react";
import Nav from "./components/Nav";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Stock, { type StockItem } from "./components/Stock";
import Login from "./components/Login";
import Undo from "./components/Undo";
import HistoryOrder from "./components/HistoryOrder";

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: null | string;
}

type OrderRecord = { menuId: string; qty: number; price: number; name: string };

function App() {
  const queryClient = useQueryClient();
  const [clickCounts, setClickCounts] = useState<Record<string, number>>({});
  const [orderHistory, setOrderHistory] = useState<OrderRecord[]>([]);
  const initialStocksRef = useRef<StockItem[] | null>(null);
  const timersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const { data: session, isPending: isSessionPending } = useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      return data.session;
    },
  });

  const { data: profile } = useQuery({
    queryKey: ["profile", session?.user?.id],
    enabled: !!session?.user?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("branch_id")
        .eq("id", session!.user.id)
        .single();

      if (error) throw new Error(error.message);
      return data;
    },
  });

  const branchId = profile?.branch_id;
  const totalOmset = orderHistory.reduce((sum, o) => sum + o.price * o.qty, 0);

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

  const { data: stocks } = useQuery<StockItem[]>({
    queryKey: ["stocks", branchId],
    enabled: !!session && !!branchId,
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
        .eq("branch_id", branchId!)
        .order("id", { ascending: true });

      if (error) throw new Error(error.message);
      return data as unknown as StockItem[];
    },
  });

  useEffect(() => {
    if (stocks && !initialStocksRef.current) {
      initialStocksRef.current = stocks.map((s) => ({ ...s, stock_items: s.stock_items ? { ...s.stock_items } : null }));
    }
  }, [stocks]);

  const orderMutation = useMutation({
    mutationFn: async ({ menuId, qty }: { menuId: string; qty: number }) => {
      if (!branchId) throw new Error("ID Lapak tidak ditemukan");

      const { error } = await supabase.rpc("process_order", {
        p_branch_id: branchId,
        p_menu_id: Number(menuId),
        p_qty: qty,
      });
      if (error) throw error;
      return { menuId, qty };
    },
    onSuccess: ({ menuId, qty }) => {
      queryClient.invalidateQueries({ queryKey: ["stocks", branchId] });

      const item = menus?.find((m) => String(m.id) === String(menuId));
      if (item) {
        setOrderHistory((prev) => [...prev, { menuId, qty, price: item.price, name: item.name }]);
      }
    },
    onError: (err, { menuId, qty }) => {
      setClickCounts((prev) => ({ ...prev, [menuId]: Math.max(0, (prev[menuId] || 0) - qty) }));
      alert(`Stok gagal terpotong: ${err.message}`);
    },
  });

  const undoOrderMutation = useMutation({
    mutationFn: async (order: OrderRecord) => {
      if (!branchId) throw new Error("ID Lapak tidak ditemukan");
      const { error } = await supabase.rpc("process_order", {
        p_branch_id: branchId,
        p_menu_id: Number(order.menuId),
        p_qty: -order.qty,
      });
      if (error) throw error;
      return order;
    },
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: ["stocks", branchId] });
      setClickCounts((prev) => ({ ...prev, [order.menuId]: Math.max(0, (prev[order.menuId] || 0) - order.qty) }));
    },
    onError: (err) => {
      alert(`Stok gagal dikembalikan: ${err.message}`);
    },
  });

  const handleMenuClick = (id: string) => {
    setClickCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
    orderMutation.mutate({ menuId: id, qty: 1 });

    if (timersRef.current[id]) clearTimeout(timersRef.current[id]);
    timersRef.current[id] = setTimeout(() => {
      setClickCounts((prev) => ({ ...prev, [id]: 0 }));
      delete timersRef.current[id];
    }, 3000);
  };

  const handleUndo = () => {
    const lastOrder = orderHistory[orderHistory.length - 1];
    if (!lastOrder) return;

    setOrderHistory((prev) => prev.slice(0, -1));
    undoOrderMutation.mutate(lastOrder);
  };

  const canUndo = orderHistory.length > 0;

  if (isSessionPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Memuat sesi...
      </div>
    );
  }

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
            <div className="p-2">
              <main className="grid grid-cols-2 md:grid-cols-5 gap-4">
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
                        <img src={`/${item.image_url}`} alt={item.name} className="mx-auto block h-auto max-w-full" />
                      )}
                      <h3 className="mt-2 font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-600">
                        Rp {item.price.toLocaleString("id-ID")}
                      </p>
                    </button>
                  );
                })}
              </main>
              <div className="flex flex-wrap items-center justify-end gap-3 px-3 pt-4 pb-2">
                <Undo onUndo={handleUndo} disabled={!canUndo} />
              </div>
              <HistoryOrder items={orderHistory} />
              <div className="flex flex-wrap items-center justify-center gap-3 px-3 py-2 m-2">
                <span className="font-semibold text-base">Total Omset: <span className="text-green-600 font-bold text-lg">{totalOmset.toLocaleString("id-ID")}</span></span>
              </div>
            </div>
          }
        />
        <Route path="/stock" element={<Stock stocks={stocks} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { useQuery } from "@tanstack/react-query"
import { supabase } from "./supabaseClient"

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: null | string;
}

function App() {

  const { data: menus, isPending, isError, error } = useQuery<Product[]>({

    queryKey: ['menus'],
    queryFn: async () => {

      const { data, error } = await supabase.from('menus').select('*')

      if (error) throw new Error(error.message)
      return data
    },
  })

  if (isPending) return <p>Loading...</p>
  if (isError) return <p>Error: {error.message}</p>


    return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 p-2">
      {menus?.map((item) => (
        <div key={item.id} className="p-2 bg-gray-100 text-center">
            {item.image_url && <img src={item.image_url} alt={item.name} />}
              <h3>{item.name}</h3>
              <p>Rp {item.price}</p>
        </div>
      ))}
    </div>
  )

}

export default App

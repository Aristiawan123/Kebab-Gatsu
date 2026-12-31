import { useState } from "react";
import { supabase } from "./supabaseClient";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg(error.message);
    }
    setLoading(false);
  };

    return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-sm bg-white p-7 rounded-2xl shadow-md border border-gray-200 space-y-5"
      >

        <div className="flex flex-col items-center text-center space-y-2">
          <img
            src="/logo.png"
            alt="Logo Kebab Gatsu"
            className="w-20 h-20 object-contain"
          />
          <div>
            <h1 className="text-xl font-extrabold text-amber-950 tracking-tight">
              Kebab Gatsu POS
            </h1>
            <p className="text-xs">
              Masuk menggunakan akun resmi cabang
            </p>
          </div>
        </div>

        {errorMsg && (
          <p className="text-xs text-red-700 bg-red-50 p-2.5 rounded-lg border border-red-200">
            {errorMsg}
          </p>
        )}

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-amber-950 mb-1">
              Email Cabang
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="gatsu@kebab.com"
              className="w-full border border-orange-200 rounded-lg px-3 py-2 text-sm text-amber-950 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-200"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-amber-950 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-orange-200 rounded-lg px-3 py-2 text-sm text-amber-950 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-200"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-orange-600 hover:from-orange-700 hover:to-red-700 text-white font-semibold py-2.5 rounded-lg text-sm shadow-sm transition disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Memproses..." : "Masuk ke Kasir"}
        </button>
      </form>
    </div>
  );
}

export default Login;

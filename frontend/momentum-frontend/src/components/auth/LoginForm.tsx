import { useState } from "react";
import { Eye, EyeOff, Loader2, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login, isLoading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    try {
      await login({ email, password });
      navigate("/dashboard");
    } catch {
      // handled by AuthContext
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-6">
      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* EMAIL */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Email
        </label>
        <Input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="
            h-14
            rounded-2xl
            border-0
            bg-slate-800/80
            px-5
            text-white
            placeholder:text-slate-500
            shadow-none
            focus-visible:ring-2
            focus-visible:ring-indigo-500
          "
        />
      </div>

      {/* PASSWORD */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Password
        </label>
        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="
              h-14
              rounded-2xl
              border-0
              bg-slate-800/80
              px-5
              pr-14
              text-white
              placeholder:text-slate-500
              shadow-none
              focus-visible:ring-2
              focus-visible:ring-indigo-500
            "
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="
              absolute
              right-5
              top-1/2
              -translate-y-1/2
              text-slate-500
              hover:text-white
              transition
            "
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      {/* BUTTON */}
      <Button
        type="submit"
        disabled={isLoading}
        className="
          h-14
          w-full
          rounded-2xl
          bg-gradient-to-r
          from-indigo-600
          to-violet-500
          text-base
          font-semibold
          transition-all
          duration-300
          hover:scale-[1.02]
          hover:shadow-xl
          disabled:opacity-70
        "
      >
        {isLoading ? (
          <div className="flex items-center justify-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Signing In...</span>
          </div>
        ) : (
          "Sign In"
        )}
      </Button>

      {/* QUICK DEMO SIGN-IN */}
      <Button
        type="button"
        variant="outline"
        disabled={isLoading}
        onClick={async () => {
          setEmail("aryan@momentum.app");
          setPassword("password123");
          clearError();
          try {
            await login({ email: "aryan@momentum.app", password: "password123" });
            navigate("/dashboard");
          } catch {
            // handled by AuthContext
          }
        }}
        className="
          h-12
          w-full
          rounded-2xl
          border
          border-white/10
          bg-white/5
          text-sm
          font-medium
          text-slate-300
          transition-all
          duration-300
          hover:bg-white/10
          hover:text-white
        "
      >
        Quick Demo Sign-In (aryan@momentum.app)
      </Button>

      {/* FOOTER */}
      <div className="flex items-center justify-between pt-2 text-sm">
        <button
          type="button"
          onClick={() => alert("Demo Mode: You can log in with any credentials or reset via email!")}
          className="text-slate-500 transition hover:text-white"
        >
          Forgot password?
        </button>

        <button
          type="button"
          onClick={() => navigate("/register")}
          className="font-semibold text-indigo-400 transition hover:text-indigo-300"
        >
          Create account
        </button>
      </div>
    </form>
  );
}
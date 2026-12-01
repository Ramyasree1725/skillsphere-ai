import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { GlassCard } from "@/components/common/GlassCard";
import { loginRequest } from "@/services/authService";
import { setCredentials } from "@/store/slices/authSlice";
import { UserRole } from "@/types";

export function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fallbackRole, setFallbackRole] = useState<UserRole>("student");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await loginRequest({ email, password });
      dispatch(setCredentials({ user: res.user, token: res.accessToken }));
      navigate(`/${res.user.role}/dashboard`);
    } catch {
      setError("Backend unavailable or invalid credentials. Entering preview mode for selected role.");
      dispatch(
        setCredentials({
          user: {
            id: "preview-user",
            name: email.split("@")[0] || "SkillSphere User",
            email,
            role: fallbackRole,
          },
          token: "preview-token",
        })
      );
      navigate(`/${fallbackRole}/dashboard`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md px-4 py-16">
      <GlassCard className="w-full">
        <h1 className="text-2xl font-bold text-white">Sign in to SkillSphere AI</h1>
        <p className="mt-1 text-sm text-slate-400">
          JWT authentication connected to `/api/auth/login`.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@skillsphere.ai"
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Preview Portal Fallback Role
            </label>
            <select
              value={fallbackRole}
              onChange={(e) => setFallbackRole(e.target.value as UserRole)}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              <option value="student">Student</option>
              <option value="trainer">Trainer / Mentor</option>
              <option value="recruiter">Recruiter</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {error && <p className="text-xs text-amber-300">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="neon-gradient-btn w-full rounded-xl py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Enter Workspace"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-400">
          New to SkillSphere AI?{" "}
          <Link to="/register" className="text-blue-400 hover:underline">
            Create an account
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}

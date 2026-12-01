import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { GlassCard } from "@/components/common/GlassCard";
import { registerRequest } from "@/services/authService";
import { setCredentials } from "@/store/slices/authSlice";

type RegisterRole = "student" | "trainer" | "recruiter";

export function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<RegisterRole>("student");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await registerRequest({ name, email, password, role });
      dispatch(setCredentials({ user: res.user, token: res.accessToken }));
      navigate(`/${res.user.role}/dashboard`);
    } catch {
      setError("Backend unavailable or email already registered.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md px-4 py-16">
      <GlassCard className="w-full">
        <h1 className="text-2xl font-bold text-white">Create your account</h1>
        <p className="mt-1 text-sm text-slate-400">
          Join SkillSphere AI as a Student, Trainer, or Recruiter.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Full Name
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ramya Sri"
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ramya@example.com"
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Password (min 6 characters)
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Account Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as RegisterRole)}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              <option value="student">Student</option>
              <option value="trainer">Trainer / Mentor</option>
              <option value="recruiter">Recruiter</option>
            </select>
          </div>

          {error && <p className="text-xs text-amber-300">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="neon-gradient-btn w-full rounded-xl py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Register & Continue"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-400">
          Already registered?{" "}
          <Link to="/login" className="text-blue-400 hover:underline">
            Sign in
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}

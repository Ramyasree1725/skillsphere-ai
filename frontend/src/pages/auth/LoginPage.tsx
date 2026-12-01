import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { GlassCard } from "@/components/common/GlassCard";
import { setCredentials } from "@/store/slices/authSlice";
import { UserRole } from "@/types";

export function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("student");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    dispatch(
      setCredentials({
        user: {
          id: "demo-user",
          name: email.split("@")[0] || "SkillSphere User",
          email,
          role,
        },
        token: "phase1-preview-token",
      })
    );
    navigate(`/${role}/dashboard`);
  };

  return (
    <div className="mx-auto flex max-w-md px-4 py-16">
      <GlassCard className="w-full">
        <h1 className="text-2xl font-bold text-white">Sign in to SkillSphere AI</h1>
        <p className="mt-1 text-sm text-slate-400">
          Phase 1 preview sign-in (full JWT + MongoDB auth wired in Phase 2).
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
              Portal Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              <option value="student">Student</option>
              <option value="trainer">Trainer / Mentor</option>
              <option value="recruiter">Recruiter</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className="neon-gradient-btn w-full rounded-xl py-2.5 text-sm font-semibold"
          >
            Enter Workspace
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

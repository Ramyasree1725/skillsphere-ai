import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GlassCard } from "@/components/common/GlassCard";
import { UserRole } from "@/types";

export function RegisterPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole>("student");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/${role}/dashboard`, { state: { registeredName: name, email } });
  };

  return (
    <div className="mx-auto flex max-w-md px-4 py-16">
      <GlassCard className="w-full">
        <h1 className="text-2xl font-bold text-white">Create your account</h1>
        <p className="mt-1 text-sm text-slate-400">
          Join SkillSphere AI as a Student, Trainer, Recruiter, or Admin.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Sharma"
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
              placeholder="aarav@example.com"
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Account Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full rounded-xl border border-white/10 bg-[#06091A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              <option value="student">Student</option>
              <option value="trainer">Trainer / Mentor</option>
              <option value="recruiter">Recruiter</option>
            </select>
          </div>

          <button
            type="submit"
            className="neon-gradient-btn w-full rounded-xl py-2.5 text-sm font-semibold"
          >
            Register & Continue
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

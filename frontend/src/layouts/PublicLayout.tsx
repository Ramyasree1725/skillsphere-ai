import { Link, Outlet } from "react-router-dom";
import { Sparkles } from "lucide-react";

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06091A]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-neon-violet">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">
                SkillSphere <span className="neon-text">AI</span>
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="#modules" className="transition hover:text-white">
              20 Modules
            </a>
            <a href="#roles" className="transition hover:text-white">
              Portals
            </a>
            <a href="#architecture" className="transition hover:text-white">
              AI Flow
            </a>
            <Link to="/student/dashboard" className="transition hover:text-white">
              Dashboard Preview
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-blue-400/50 hover:text-white"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="neon-gradient-btn rounded-xl px-4 py-2 text-sm font-semibold"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-[#050816] py-8 text-center text-sm text-slate-400">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-medium text-slate-300">
            SkillSphere AI — Learn Skills. Build Projects. Shape Your Future.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            MERN + TypeScript + Python FastAPI AI Ecosystem (Phase 1 Foundation)
          </p>
        </div>
      </footer>
    </div>
  );
}

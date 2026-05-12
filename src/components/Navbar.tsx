import { motion } from "motion/react";
import { Logo } from "./Logo";
import { NAV_LINKS, ROUTES } from "../constants";
import { Button } from "./Button";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-primary-bg/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Logo className="w-10 h-10" />
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            NeuroForge
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.filter(link => link.href !== "/dashboard").map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href={ROUTES.LOGIN}>
            <Button variant="ghost" size="sm">Sign In</Button>
          </a>
          <a href={ROUTES.SIGNUP}>
            <Button variant="primary" size="sm">Get Started</Button>
          </a>
        </div>
      </div>
    </nav>
  );
}

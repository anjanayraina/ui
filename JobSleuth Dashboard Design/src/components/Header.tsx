import { Search, Settings, User, Bell } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="border-b border-slate-700 bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg">
            <Search className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-white">JobSleuth</h1>
            <p className="text-xs text-slate-400">Smart Job Discovery</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-slate-300 hover:text-white transition-colors">
            Dashboard
          </a>
          <a href="#" className="text-slate-300 hover:text-white transition-colors">
            Saved Jobs
          </a>
          <a href="#" className="text-slate-300 hover:text-white transition-colors">
            Applications
          </a>
          <a href="#" className="text-slate-300 hover:text-white transition-colors">
            Insights
          </a>
        </nav>

        {/* User Actions */}
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
            <Bell className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
            <Settings className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
            <User className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
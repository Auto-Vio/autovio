import { Settings, FolderOpen, ChevronRight, User, LogOut, Key, ChevronDown, Moon, Sun } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useStore } from "../store/useStore";
import { useAuthStore } from "../store/useAuthStore";
import { getProject } from "../storage/projectStorage";

interface LayoutProps {
  children: React.ReactNode;
  onShowTokens?: () => void;
}

export default function Layout({ children, onShowTokens }: LayoutProps) {
  const { setShowSettings, currentProjectId, currentWorkId, currentWorkName, loadingProject, goToProjectsList } = useStore();
  const { user, logout } = useAuthStore();
  const [projectName, setProjectName] = useState<string | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('darkMode');
      return stored !== null ? stored === 'true' : true;
    }
    return true;
  });
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    if (!currentProjectId) {
      setProjectName(null);
      return;
    }
    getProject(currentProjectId).then((p) => setProjectName(p?.name ?? null));
  }, [currentProjectId]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showBreadcrumb = currentProjectId && currentWorkId && currentWorkName && !loadingProject;

  const handleLogout = () => {
    logout();
    goToProjectsList();
  };

  const bgClass = darkMode ? "bg-gray-950" : "bg-gray-50";
  const textClass = darkMode ? "text-white" : "text-gray-900";

  return (
    <div className={`min-h-screen ${bgClass} ${textClass} transition-colors duration-200`}>
      <header className={`border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'} px-6 py-4 flex items-center justify-between`}>
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent flex-shrink-0">
            AutoVio
          </h1>
          <span className={`text-xs border rounded px-2 py-0.5 flex-shrink-0 ${darkMode ? 'text-gray-500 border-gray-700' : 'text-gray-500 border-gray-300'}`}>
            v0.1.0
          </span>
          {currentProjectId && (
            <div className="flex items-center gap-2 min-w-0">
              {showBreadcrumb ? (
                <nav className="flex items-center gap-1.5 text-sm min-w-0" aria-label="Breadcrumb">
                  <span className={`truncate max-w-[140px] sm:max-w-[180px] ${darkMode ? 'text-gray-500' : 'text-gray-500'}`} title={projectName ?? undefined}>
                    {projectName ?? "…"}
                  </span>
                  <ChevronRight size={14} className={darkMode ? 'text-gray-600' : 'text-gray-400'} aria-hidden />
                  <span className={`font-medium truncate max-w-[120px] sm:max-w-[160px] ${darkMode ? 'text-gray-300' : 'text-gray-700'}`} title={currentWorkName}>
                    {currentWorkName}
                  </span>
                </nav>
              ) : projectName ? (
                <span className={`text-sm truncate max-w-[180px] ${darkMode ? 'text-gray-500' : 'text-gray-500'}`} title={projectName}>
                  {projectName}
                </span>
              ) : null}
              <button
                onClick={goToProjectsList}
                className={`flex items-center gap-1.5 text-sm transition-colors flex-shrink-0 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                title="Back to projects"
              >
                <FolderOpen size={18} />
                Projects
              </button>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-200'}`}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <Sun size={20} className="text-gray-400" /> : <Moon size={20} className="text-gray-600" />}
          </button>
          <button
            onClick={() => setShowSettings(true)}
            className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-200'}`}
            title="Settings"
          >
            <Settings size={20} className={darkMode ? 'text-gray-400' : 'text-gray-600'} />
          </button>

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-200'}`}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <User size={16} className="text-white" />
              </div>
              <span className={`text-sm hidden sm:block max-w-[100px] truncate ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {user?.name}
              </span>
              <ChevronDown size={16} className={darkMode ? 'text-gray-500' : 'text-gray-400'} />
            </button>

            {showUserMenu && (
              <div className={`absolute right-0 mt-2 w-56 rounded-xl shadow-xl py-1 z-50 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border`}>
                <div className={`px-4 py-3 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <p className={`text-sm font-medium truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>{user?.name}</p>
                  <p className={`text-xs truncate ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{user?.email}</p>
                </div>
                {onShowTokens && (
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      onShowTokens();
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700/50' : 'text-gray-700 hover:bg-gray-100'}`}
                  >
                    <Key size={16} />
                    API Tokens
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${darkMode ? 'text-red-400 hover:bg-gray-700/50' : 'text-red-600 hover:bg-gray-100'}`}
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-8">{children}</main>
    </div>
  );
}

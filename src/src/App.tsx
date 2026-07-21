import { useState } from "react";
import EnhancedLandingPage from "./components/EnhancedLandingPage";
import EnhancedAboutPage from "./components/EnhancedAboutPage";
import EnhancedProjectsPage from "./components/EnhancedProjectsPage";
import EnhancedContactPage from "./components/EnhancedContactPage";
import { ThemeProvider } from "./components/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [currentPage, setCurrentPage] = useState("landing");

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "about":
        return (
          <EnhancedAboutPage onNavigate={handleNavigate} />
        );
      case "projects":
        return (
          <EnhancedProjectsPage onNavigate={handleNavigate} />
        );
      case "contact":
        return (
          <EnhancedContactPage onNavigate={handleNavigate} />
        );
      default:
        return (
          <EnhancedLandingPage onNavigate={handleNavigate} />
        );
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen relative transition-colors duration-500">
        {/* Professional Blue Gradient Background */}
        <div className="fixed inset-0 -z-10">
          {/* Base Gradient - Blue/Indigo Theme */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-900 to-violet-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />

          {/* Secondary Gradient Layer for Depth */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-800/50 via-transparent to-indigo-800/40 dark:from-gray-800/30 dark:via-transparent dark:to-gray-700/20" />

          {/* Animated Wave Effect */}
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="absolute w-full h-full opacity-20"
              style={{
                background: `
                  radial-gradient(circle at 20% 20%, #2b51c5 0%, transparent 50%),
                  radial-gradient(circle at 80% 80%, #8ea4e6 0%, transparent 50%),
                  radial-gradient(circle at 40% 40%, #c9d3f3 0%, transparent 50%)
                `,
                animation: "wave 20s ease-in-out infinite",
              }}
            />
          </div>

          {/* Floating Particles/Orbs */}
          <div className="absolute inset-0 overflow-hidden">
            {/* Large floating orbs */}
            <div
              className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl opacity-60"
              style={{
                top: "10%",
                left: "20%",
                animation: "float 8s ease-in-out infinite",
              }}
            />
            <div
              className="absolute w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl opacity-50"
              style={{
                top: "60%",
                right: "15%",
                animation: "float 10s ease-in-out infinite 2s",
              }}
            />
            <div
              className="absolute w-64 h-64 bg-violet-500/20 rounded-full blur-3xl opacity-40"
              style={{
                bottom: "20%",
                left: "10%",
                animation: "float 12s ease-in-out infinite 4s",
              }}
            />
            <div
              className="absolute w-72 h-72 bg-blue-400/15 rounded-full blur-3xl opacity-30"
              style={{
                top: "40%",
                left: "60%",
                animation: "float 9s ease-in-out infinite 1s",
              }}
            />

            {/* Small particles */}
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white/20 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animation: `particle-float ${5 + Math.random() * 5}s ease-in-out infinite ${Math.random() * 2}s`,
                }}
              />
            ))}
          </div>

          {/* Professional texture overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                radial-gradient(circle at 25% 25%, rgba(43, 81, 197, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 75% 75%, rgba(142, 164, 230, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, rgba(201, 211, 243, 0.05) 0%, transparent 50%)
              `,
            }}
          />

          {/* Subtle shine effect */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              background:
                "linear-gradient(45deg, transparent 40%, rgba(255, 255, 255, 0.1) 50%, transparent 60%)",
              animation: "shine 25s ease-in-out infinite",
            }}
          />
        </div>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Page Content */}
        <main className="relative z-10">{renderPage()}</main>

        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              color: "white",
            },
          }}
        />
      </div>
    </ThemeProvider>
  );
}
import React from "react";
import { GraduationCap, LayoutDashboard, LogOutIcon, Mails, School, Users, Zap } from "lucide-react";

const menuItems = [
  {
    id: "dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
  },
  {
    id: "students",
    icon: GraduationCap,
    label: "Students",
  },
  {
    id: "lecturers",
    icon: Users,
    label: "Lecturers",
  },
  {
    id: "classes",
    icon: School,
    label: "Classes",
  },
  {
    id: "applications",
    icon: Mails,
    label: "Applications",
  },
]

const SideMenu = ({ collapsed, onToggle, currentPage, onPageChange }) => {
  return (
    <div className={`${collapsed ? "w-20" : "w-72"} transition-all duration-300 ease-in-out bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/50 dark:boder-slate-700/50 flex flex-col relative z-10`}>
      {/* Logo Section */}
      <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50 ">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-linear-to-r from-blue-500 via-green-500 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
            <Zap className="text-white w-6 h-6" />
          </div>

          {/* Conditional Rendering */}
          {!collapsed && (
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-white">HAKEEMIYYAH</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Student Management System</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          return (
            <div key={item.id}>
              <button className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${currentPage === item.id || item.active ? "bg-emerald-100 text-emerald-700" : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50"}`} onClick={() => {onPageChange(item.id);
              }}>
                <div className="flex items-center space-x-3">
                  <item.icon className="w-5 h-5" />
                  {/* Conditional Rendering */}
                  <>
                    {!collapsed && (
                      <>
                        <span className="font-medium ml-2">{item.label}</span>
                      </>
                    )}
                  </>
                </div>
              </button>
            </div>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-200/50 dark:border-slate-700/50">
        <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          {!collapsed && (
            <div className="flex-1 min-w-0 items-center dark:text-slate-300">
              <button className="flex items-center justify-between gap-3">
                <span className="">Sign Out</span>
                <LogOutIcon className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SideMenu;

import React from "react";

const TeachersTable = () => {
  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-b-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
      <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
              <div className="">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                    Lecturers
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Lecturer Information
                  </p>
              </div>
              <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                View All
              </button>
          </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left p-4 text-sm font-semibold text-slate-600">
                No
              </th>
              <th className="text-left p-4 text-sm font-semibold text-slate-600">
                Name
              </th>
              <th className="text-left p-4 text-sm font-semibold text-slate-600">
                Contact
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
              <td className="p-4">
                <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  1
                </span>
              </td>
              <td className="p-4">
                <span className="text-sm text-slate-800 dark:text-white">
                  John Doe
                </span>
              </td>
              <td className="p-4">
                <span className="text-sm text-slate-800 dark:text-white">
                  0771234567
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeachersTable;

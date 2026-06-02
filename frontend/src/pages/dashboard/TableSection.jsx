import { MoreHorizontal } from "lucide-react";
import React from "react";

const TableSection = () => {

    const getStatusColor = (status) => {
        switch (status) {
            case "active":
                return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
            case "graduated":
                return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
            case "inactive":
                return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
            default:
                return "bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-400";
        }
    };

    const recentStudents = [
        {
            id: "1001",
            studentName: "John Doe",
            fatherGuardianName: "John Smith",
            contact: "+1234567890",
            admissionDate: "2024-06-15",
            status: "active"
        },
        {
            id: "1002",
            studentName: "Jane Doe",
            fatherGuardianName: "Jane Smith",
            contact: "+1234567890",
            admissionDate: "2024-06-14",
            status: "active"
        },
        {
            id: "1003",
            studentName: "Alice Johnson",
            fatherGuardianName: "Bob Johnson",
            contact: "+1234567890",
            admissionDate: "2024-06-13",
            status: "inactive"
        },
        {
            id: "1004",
            studentName: "Bob Brown",
            fatherGuardianName: "Charlie Brown",
            contact: "+1234567890",
            admissionDate: "2024-06-12",
            status: "graduated"
        },
    ];

    return (
        <div className="space-y-6">
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-b-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
                <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
                    <div className="flex items-center justify-between">
                        <div className="">
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                                Recent Students
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Latest Student Admissions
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
                                    Index No
                                </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                                    Student Name
                                </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                                    Father/Guardian Name
                                </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                                    Contact
                                </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                                    Admission Date
                                </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                                    Status
                                </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                                    More
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentStudents.map((student, index) => {
                                return (
                                    <tr className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="p-4" key={index}>
                                            <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                                                {student.id}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className="text-sm text-slate-800 dark:text-white">
                                                {student.studentName}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className="text-sm text-slate-800 dark:text-white">
                                                {student.fatherGuardianName}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className="text-sm text-slate-800 dark:text-white">
                                                {student.contact}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`text-slate-400 dark:text-white font-medium text-xs px-3 py-1 rounded-full`}>
                                                {student.admissionDate}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`text-slate-400 dark:text-white font-medium text-xs px-3 py-1 rounded-full ${getStatusColor(student.status)}`}>
                                                {student.status}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className="text-sm text-slate-800 dark:text-white">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </span>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TableSection;

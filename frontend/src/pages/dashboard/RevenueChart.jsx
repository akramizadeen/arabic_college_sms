import React from "react";

const RevenueChart = () => {
    
    const data = [
        { month: "Jan", revenue: 5000, expenses: 3000 },
        { month: "Feb", revenue: 7000, expenses: 4000 },
        { month: "Mar", revenue: 6000, expenses: 3500 },
        { month: "Apr", revenue: 8000, expenses: 4500 },
        { month: "May", revenue: 7500, expenses: 4000 },
        { month: "Jun", revenue: 9000, expenses: 5000 },
        { month: "Jul", revenue: 8500, expenses: 4500 },
        { month: "Aug", revenue: 9500, expenses: 5500 },
        { month: "Sep", revenue: 8000, expenses: 4000 },
        { month: "Oct", revenue: 7000, expenses: 3500 },
        { month: "Nov", revenue: 7500, expenses: 4000 },
        { month: "Dec", revenue: 9000, expenses: 5000 },
    ];

    return (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-b-2xl border border-slate-200/50 dark:border-slate-700/50 p-6">
            <div className="flex items-center justify-between mb-6">
                <div className="">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                        Revenue Chart
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Monthly Revenue and Expenses
                    </p>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-linear-to-r from-blue-500 to-purple-500 rounded-full"></div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                            <span>Revenue</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-linear-to-r from-slate-400 to-slate-500 rounded-full"></div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                            <span>Expenses</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="h-80"></div>
        </div>
    );
};

export default RevenueChart;

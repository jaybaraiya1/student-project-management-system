import React from 'react';
import { Card } from '@/components/ui/Card';
import { Users, FileText, CheckCircle, Clock } from 'lucide-react';

export default function DashboardPage() {
    const stats = [
        { title: 'Total Projects', value: '12', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30' },
        { title: 'Active Students', value: '45', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-100 dark:bg-indigo-900/30' },
        { title: 'Completed', value: '8', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/30' },
        { title: 'Pending Review', value: '4', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/30' },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
                <p className="text-gray-500 dark:text-gray-400">Welcome back, here's what's happening with your projects.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <Card key={index} className="p-0">
                        <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</p>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</h3>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Recent Activity / Projects */}
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card title="Recent Projects">
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 font-bold">
                                            P{i}
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 dark:text-white">AI Research Project {i}</h4>
                                            <p className="text-sm text-gray-500">Updated 2 hours ago</p>
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                        In Progress
                                    </span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                <div>
                    <Card title="Upcoming Deadlines">
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex gap-3 pb-3 border-b last:border-0 border-gray-100 dark:border-gray-800 last:pb-0">
                                    <div className="flex-shrink-0 w-12 text-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                                        <span className="block text-xs text-red-500 font-bold uppercase">Jan</span>
                                        <span className="block text-lg font-bold text-gray-900 dark:text-white">{10 + i}</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">Phase {i} Submission</p>
                                        <p className="text-xs text-gray-500">10:00 AM - 11:30 AM</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}

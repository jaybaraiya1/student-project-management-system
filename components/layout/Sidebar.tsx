'use client';

import React from 'react';
import { LayoutDashboard, FolderKanban, Users, FileText, UserCircle } from 'lucide-react';
import { SidebarItem } from './SidebarItem';
import { usePathname } from 'next/navigation';

export const Sidebar = () => {
    const pathname = usePathname();

    const navItems = [
        { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { label: 'Projects', href: '/dashboard/projects', icon: FolderKanban },
        { label: 'Meetings', href: '/dashboard/meetings', icon: Users },
        { label: 'Reports', href: '/dashboard/reports', icon: FileText },
        { label: 'Profile', href: '/dashboard/profile', icon: UserCircle },
    ];

    return (
        <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-full flex flex-col p-4">
            <div className="flex items-center gap-2 px-2 mb-8">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">SP</div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-400">
                    SPMS
                </span>
            </div>

            <nav className="flex flex-col gap-1 flex-1">
                {navItems.map((item) => (
                    <SidebarItem
                        key={item.href}
                        {...item}
                        active={pathname === item.href}
                    />
                ))}
            </nav>

            <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
                <div className="px-3 py-2">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">My Project</p>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">AI Research</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2">
                            <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: '60%' }}></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">60% Complete</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

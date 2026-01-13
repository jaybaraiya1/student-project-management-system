import React from 'react';
import { Card } from '@/components/ui/Card';

export default function PlaceholderPage({ title }: { title: string }) {
    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{title}</h1>
            <Card>
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4 text-2xl">
                        🚧
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Under Construction</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-sm">
                        This module is part of the next development phase. Check back soon!
                    </p>
                </div>
            </Card>
        </div>
    );
}

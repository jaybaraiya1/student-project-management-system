'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

export default function RegisterPage() {
    const [role, setRole] = useState<'student' | 'faculty'>('student');

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black p-4">
            <Card className="w-full max-w-md shadow-lg border-gray-200 dark:border-gray-800">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create an Account</h1>
                    <p className="text-sm text-gray-500 mt-2">Join SPMS to manage your projects</p>
                </div>

                <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-2 mb-4">
                        <button
                            type="button"
                            onClick={() => setRole('student')}
                            className={`py-2 text-sm font-medium rounded-lg border ${role === 'student'
                                    ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                                    : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                                }`}
                        >
                            Student
                        </button>
                        <button
                            type="button"
                            onClick={() => setRole('faculty')}
                            className={`py-2 text-sm font-medium rounded-lg border ${role === 'faculty'
                                    ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                                    : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                                }`}
                        >
                            Faculty
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input label="First Name" placeholder="John" required />
                        <Input label="Last Name" placeholder="Doe" required />
                    </div>

                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="you@college.edu"
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Create a password"
                        required
                    />
                    <Input
                        label="Confirm Password"
                        type="password"
                        placeholder="Confirm password"
                        required
                    />

                    <Button fullWidth size="lg" className="mt-6">
                        Create Account
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    Already have an account?{' '}
                    <Link href="/auth/login" className="text-indigo-600 hover:text-indigo-500 font-semibold">
                        Sign In
                    </Link>
                </div>
            </Card>
        </div>
    );
}

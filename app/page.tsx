import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { PageContainer } from '@/components/ui/PageContainer';
import { ArrowRight, CheckCircle, Layout, Users, Shield } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-white dark:bg-black pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        <PageContainer>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-sans tracking-tight text-gray-900 dark:text-white mb-8 text-balance">
              Manage Student Projects with <span className="text-indigo-600">Precision</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto text-balance">
              Streamline project submissions, track progress, and facilitate faculty collaboration in one unified platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/auth/register">
                <Button size="lg" className="rounded-full px-8">
                  Get Started <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button variant="outline" size="lg" className="rounded-full px-8">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <PageContainer>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                <Layout size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Centralized Dashboard</h3>
              <p className="text-gray-500 dark:text-gray-400">Everything you need in one place. Track deadlines, improved milestones, and grades easily.</p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Easy Collaboration</h3>
              <p className="text-gray-500 dark:text-gray-400">Seamless communication between students and faculty members for project guidance.</p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-xl flex items-center justify-center mb-6">
                <Shield size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Secure Access</h3>
              <p className="text-gray-500 dark:text-gray-400">Role-based access control sets strict permissions for admins, faculty, and students.</p>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-10 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800">
        <PageContainer>
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <p>&copy; 2026 SPMS. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-gray-900 dark:hover:text-white">Privacy</a>
              <a href="#" className="hover:text-gray-900 dark:hover:text-white">Terms</a>
              <a href="#" className="hover:text-gray-900 dark:hover:text-white">Contact</a>
            </div>
          </div>
        </PageContainer>
      </footer>
    </div>
  );
}

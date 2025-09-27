import { Link, usePage } from '@inertiajs/react';
import { ReactNode } from 'react';

interface Props {
    children: ReactNode;
}

export default function DashboardLayout({ children }: Props) {
    const { url, props } = usePage();
    const auth = props.auth;
    return (
        <div className="flex min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md dark:bg-gray-800">
                <div className="p-4 text-xl font-bold text-indigo-600 dark:text-indigo-400">ABAC</div>
                <nav className="mt-6 space-y-1">
                    <Link
                        href={'/dashboard/documents'}
                        className={`block rounded-md px-4 py-2 ${
                            url === '/dashboard/documents' ? 'bg-indigo-600 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                    >
                        Documents
                    </Link>
                    <Link
                        href={'/dashboard/documents/create'}
                        className={`block rounded-md px-4 py-2 ${
                            url === '/dashboard/documents/create' ? 'bg-indigo-600 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                    >
                        Create New Document
                    </Link>
                    <Link
                        href={'/dashboard/users/register'}
                        className={`block rounded-md px-4 py-2 ${
                            url === '/dashboard/users/register' ? 'bg-indigo-600 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                    >
                        Register New User
                    </Link>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex flex-1 flex-col">
                {/* Top Navbar */}
                <header className="flex items-center justify-between bg-white p-4 shadow dark:bg-gray-800">
                    <h1 className="text-lg font-semibold">{auth.user.name}</h1>
                    <Link href={'/logout'} method="post" as="button" className="text-sm text-red-600 hover:underline">
                        Logout
                    </Link>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    );
}

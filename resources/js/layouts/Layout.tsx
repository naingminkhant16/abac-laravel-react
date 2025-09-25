import React from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <main className="min-h-screen bg-white text-black transition-colors duration-300 dark:bg-gray-900 dark:text-white">
            <section>{children}</section>
        </main>
    );
}

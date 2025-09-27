import DashboardLayout from '@/layouts/DashboardLayout';
import { Head, Link } from '@inertiajs/react';
import React from 'react';

import { destroyDocument, editDocument, showDocument } from '@/actions/App/Http/Controllers/DashboardController';
import { Document } from '@/types';

interface Props {
    documents: Document[];
}

const Documents: React.FC<Props> = ({ documents }) => {
    console.log(documents);
    return (
        <DashboardLayout>
            <Head title="Documents" />

            <h2 className="mb-6 text-2xl font-bold">Documents</h2>

            <div className="overflow-x-auto rounded-lg bg-white shadow dark:bg-gray-800">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600 dark:text-gray-200">Title</th>
                            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600 dark:text-gray-200">Content</th>
                            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600 dark:text-gray-200">Owner</th>
                            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600 dark:text-gray-200">Department</th>
                            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600 dark:text-gray-200">Classification Level</th>
                            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-600 dark:text-gray-200">Created At</th>
                            <th className="px-4 py-2 text-center text-sm font-semibold text-gray-600 dark:text-gray-200">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {documents.map((doc) => (
                            <tr key={doc.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                <td className="px-4 py-2 text-sm">{doc.title}</td>
                                <td className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300">{doc.content}</td>
                                <td className="px-4 py-2 text-sm">{doc.owner}</td>
                                <td className="px-4 py-2 text-sm">{doc.department}</td>
                                <td className="px-4 py-2 text-sm">{doc.classification_level}</td>
                                <td className="px-4 py-2 text-sm">{doc.created_at}</td>
                                <td className="space-x-2 px-4 py-2 text-center text-sm">
                                    <Link href={showDocument(doc.id)} className="text-indigo-600 hover:underline dark:text-indigo-400">
                                        View
                                    </Link>
                                    <Link href={editDocument(doc.id)} className="text-yellow-600 hover:underline dark:text-yellow-400">
                                        Edit
                                    </Link>
                                    <Link
                                        href={destroyDocument(doc.id)}
                                        method="delete"
                                        onClick={(e) => {
                                            if (!confirm('Are you sure you want to delete this document?')) {
                                                e.preventDefault();
                                            }
                                        }}
                                        as="button"
                                        className="text-red-600 hover:underline dark:text-red-400"
                                    >
                                        Delete
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {documents.length === 0 && (
                            <tr>
                                <td colSpan={7} className="px-4 py-4 text-center text-gray-500 dark:text-gray-400">
                                    No documents found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    );
};
export default Documents;

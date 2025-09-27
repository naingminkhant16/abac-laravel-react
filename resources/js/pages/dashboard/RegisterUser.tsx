import DashboardLayout from '@/layouts/DashboardLayout';
import { Head, useForm } from '@inertiajs/react';

import { Department } from '@/types';
import React from 'react';

interface RegisterProps {
    departments: Department[];
}

export default function RegisterUser({ departments }: RegisterProps) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        department_id: '',
        clearance_level: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('register');
    };

    return (
        <DashboardLayout>
            <Head title="Register User" />

            <h2 className="mb-6 text-2xl font-bold">Register New User</h2>

            <form onSubmit={submit} className="max-w-lg space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">Name</label>
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 p-3 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                    {errors.name && <p className="text-sm text-red-600 dark:text-red-400">{errors.name}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">Email</label>
                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 p-3 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                    {errors.email && <p className="text-sm text-red-600 dark:text-red-400">{errors.email}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">Department</label>
                    <select
                        value={data.department_id}
                        onChange={(e) => setData('department_id', e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 p-3 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    >
                        <option value="">-- Select Department --</option>
                        {departments.map((dept) => (
                            <option key={dept.id} value={dept.id}>
                                {dept.name}
                            </option>
                        ))}
                    </select>
                    {errors.department_id && <p className="text-sm text-red-600 dark:text-red-400">{errors.department_id}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">Clearance Level</label>
                    <select
                        value={data.clearance_level}
                        onChange={(e) => setData('clearance_level', e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 p-3 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    >
                        <option value=""> Select Clearance Level </option>
                        {[1, 2, 3, 4, 5].map((level) => (
                            <option key={level} value={level}>
                                Level {level}
                            </option>
                        ))}
                    </select>
                    {errors.clearance_level && <p className="text-sm text-red-600 dark:text-red-400">{errors.clearance_level}</p>}
                </div>

                <div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-md bg-indigo-600 px-4 py-2 text-white shadow hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
                    >
                        {processing ? 'Registering...' : 'Register'}
                    </button>
                </div>
            </form>
        </DashboardLayout>
    );
}

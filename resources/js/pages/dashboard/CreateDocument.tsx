import DashboardLayout from '@/layouts/DashboardLayout';
import { PageProps } from '@inertiajs/core';
import { useForm } from '@inertiajs/react';
import React from 'react';
interface Department {
    id: number;
    name: string;
}
interface Props extends PageProps {
    departments: Department[];
}
const CreateDocument: React.FC<Props> = ({ departments }: Props) => {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        content: '',
        department: '',
        classification_level: '',
    });
    const createDocument = (e: React.FormEvent) => {
        e.preventDefault();
        post('/dashboard/documents/create');
    };
    return (
        <>
            <DashboardLayout>
                <form onSubmit={createDocument} className={'w-2xl space-y-4'}>
                    <h1 className={'text-center text-xl font-bold text-white'}>Create New Document</h1>
                    <div>
                        <label htmlFor="title" className={'block font-medium text-gray-700 dark:text-gray-200'}>
                            Title
                        </label>
                        <input
                            id={'title'}
                            type="text"
                            value={data.title}
                            onChange={(e) => {
                                setData('title', e.target.value);
                            }}
                            className="mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                            placeholder="Enter title"
                        />
                        {errors.title && <p className="mt-1 text-sm dark:text-red-400">{errors.title}</p>}
                    </div>
                    <div>
                        <label htmlFor="content" className={'block font-medium text-gray-700 dark:text-gray-200'}>
                            Content
                        </label>
                        <textarea
                            id={'content'}
                            value={data.content}
                            onChange={(e) => {
                                setData('content', e.target.value);
                            }}
                            className="mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                            placeholder="Enter content"
                            required
                        ></textarea>
                        {errors.content && <p className="mt-1 text-sm dark:text-red-400">{errors.content}</p>}
                    </div>
                    <div>
                        <label htmlFor="department" className={'block font-medium text-gray-700 dark:text-gray-200'}>
                            Department
                        </label>
                        <select
                            id="department"
                            name="department"
                            value={data.department}
                            onChange={(e) => setData('department', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300"
                        >
                            <option value="">Select Department</option>
                            {departments &&
                                departments.map((department: Department) => (
                                    <option key={department.id} value={department.id}>
                                        {department.name}
                                    </option>
                                ))}
                        </select>
                        {errors.department && <p className="mt-1 text-sm dark:text-red-400">{errors.department}</p>}
                    </div>
                    <div>
                        <label htmlFor="classification_level" className={'block font-medium text-gray-700 dark:text-gray-200'}>
                            Classification Level
                        </label>
                        <select
                            value={data.classification_level}
                            id="classification_level"
                            name="classification_level"
                            onChange={(e) => {
                                setData('classification_level', e.target.value);
                            }}
                            className="mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300"
                        >
                            <option value="">Select Classification Level</option>
                            {[1, 2, 3, 4, 5].map((level: number) => (
                                <option key={level} value={level}>
                                    {level}
                                </option>
                            ))}
                        </select>
                        {errors.classification_level && <p className="mt-1 text-sm dark:text-red-400">{errors.classification_level}</p>}
                    </div>
                    <div>
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none dark:focus:ring-offset-gray-900"
                        >
                            {processing ? 'Creating...' : 'Create'}
                        </button>
                    </div>
                </form>
            </DashboardLayout>
        </>
    );
};
export default CreateDocument;

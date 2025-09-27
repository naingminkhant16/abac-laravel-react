import { documents } from '@/actions/App/Http/Controllers/DashboardController';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Document } from '@/types';
import { Link } from '@inertiajs/react';
import React from 'react';

interface Props {
    document: Document;
}
const ShowDocument: React.FC<Props> = ({ document }: Props) => {
    return (
        <DashboardLayout>
            <div className={'w-2xl overflow-x-auto rounded-lg bg-white p-5 shadow dark:bg-gray-800'}>
                <h1 className={'mb-3 text-xl font-bold'}>{document.title}</h1>
                <hr className="mb-3 dark:text-gray-400" />
                <div className={''}>
                    <p className={'mb-3 font-bold italic dark:text-gray-400'}>Owner - {document.owner}</p>
                    <p className={'mb-3 font-bold italic dark:text-gray-400'}>Classification Level - {document.classification_level}</p>
                    <p className={'mb-3 font-bold italic dark:text-gray-400'}>Created At - {document.created_at}</p>
                </div>
                <p className={'dark:text-gray-300'}>{document.content}</p>
                <Link href={documents()} className={'my-3 underline'}>
                    Back
                </Link>
            </div>
        </DashboardLayout>
    );
};
export default ShowDocument;

import { Head, usePage } from '@inertiajs/react';
import { ButtonGroup } from '@/components/ui/button-group';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
    },
];

export default function Dashboard() {
    const { auth } = usePage().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className='flex items-center justify-between'>
                    <span className='flex flex-col'>
                        <h1 className='font-semibold text-3xl'>Hi {auth.user.name}</h1>
                        <p className='font-medium text-gray-400 text-sm'>
                            Track your savings, manage your wallets, and move
                            closer to your financial goals every day.
                        </p>
                    </span>
                    <span>
                        <ButtonGroup></ButtonGroup>
                    </span>
                </div>
            </div>
        </AppLayout>
    );
}

import { Head, Link, usePage } from '@inertiajs/react';
import { ChevronDown, Hand, HandCoins } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Progress } from '@/components/ui/progress';
import AppLayout from '@/layouts/app-layout';
import { dashboard, transactions } from '@/routes';
import type { BreadcrumbItem } from '@/types';
import { TargetDialog } from './Dialog/create-targets-dialog';
import { WalletDialog } from './Dialog/create-wallet-dialog';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
    },
];

type Wallet = {
    id: string;
    name: string;
    balance: string;
};

type Target = {
    id: string;
    name: string;
    target_amount: string;
    current_amount: number;
    wallet_id: string;
};

export default function Dashboard({
    wallets,
    targets,
}: {
    wallets: Wallet[];
    targets: Target[];
}) {
    const { auth } = usePage().props;

    function formatRupiah(value: string | number) {
        const number = Number(value);
        return new Intl.NumberFormat('id-ID').format(number);
    }

    function calculateProgress(current: number, target: string) {
        const targetNum = Number(target);
        const currentNum = Number(current);

        if (!targetNum || targetNum <= 0) return 0;

        return Math.min((currentNum / targetNum) * 100, 100);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="w-full space-y-15 p-4">
                <div className="space-y-5">
                    <div className="flex items-center justify-between">
                        <span className="flex flex-col">
                            <h1 className="flex items-center gap-2 text-3xl font-semibold">
                                Hi {auth.user.name}
                                <Hand />
                            </h1>
                            <p className="text-sm font-medium text-gray-400">
                                Track your savings, manage your wallets, and
                                move closer to your financial goals every day.
                            </p>
                        </span>
                        <span>
                            <ButtonGroup>
                                <Button variant="outline" asChild>
                                    <Link
                                        href={transactions()}
                                        className="font-semibold"
                                    >
                                        <HandCoins /> Transfer
                                    </Link>
                                </Button>
                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        className="data-[state=open] group"
                                        asChild
                                    >
                                        <Button variant="outline" size="icon">
                                            <ChevronDown className="transition-transform duration-200 group-data-[state=open]:rotate-180" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="-translate-x-4">
                                        <DropdownMenuGroup>
                                            <DropdownMenuLabel className="text-xs font-medium text-gray-400">
                                                Create
                                            </DropdownMenuLabel>
                                            <DropdownMenuItem
                                                onClick={(e) =>
                                                    e.preventDefault()
                                                }
                                            >
                                                <WalletDialog />
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onClick={(e) =>
                                                    e.preventDefault()
                                                }
                                            >
                                                <TargetDialog />
                                            </DropdownMenuItem>
                                        </DropdownMenuGroup>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </ButtonGroup>
                        </span>
                    </div>
                    <div>
                        <div className="grid grid-cols-6 gap-4">
                            {wallets.map((w) => (
                                <div
                                    key={w.id}
                                    className="rounded-xl border p-5"
                                >
                                    <div className="flex flex-col gap-1">
                                        <h1 className="text-md font-medium text-gray-400">
                                            {w.name}
                                        </h1>
                                        <span className="truncate text-3xl font-semibold">
                                            Rp {formatRupiah(w.balance)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="space-y-5">
                    {wallets
                        .filter((w) =>
                            targets.some((t) => t.wallet_id === w.id),
                        )
                        .map((w) => (
                            <div key={w.id} className="space-y-2">
                                <h1 className="text-xl font-semibold">
                                    {w.name}
                                </h1>
                                <div className="grid grid-cols-5 gap-4">
                                    {targets
                                        .filter((t) => t.wallet_id === w.id)
                                        .map((t) => {
                                            const progress = calculateProgress(
                                                t.current_amount,
                                                t.target_amount,
                                            );
                                            return (
                                                <div
                                                    key={t.id}
                                                    className="flex flex-col gap-3 rounded-xl border p-4"
                                                >
                                                    <h1 className="font-medium text-gray-400">
                                                        {t.name}
                                                    </h1>
                                                    <div className="space-y-2">
                                                        <div className="flex items-center justify-between">
                                                            <span className="font-semibold">
                                                                Rp{'  '}
                                                                {formatRupiah(
                                                                    t.current_amount,
                                                                )}
                                                                /
                                                                {formatRupiah(
                                                                    t.target_amount,
                                                                )}
                                                            </span>
                                                            <span className="font-semibold">
                                                                {Math.round(
                                                                    progress,
                                                                )}
                                                                %
                                                            </span>
                                                        </div>
                                                        <Progress
                                                            value={progress}
                                                            className="h-1"
                                                        />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                </div>
                            </div>
                        ))}
                </div>
            </div>
        </AppLayout>
    );
}

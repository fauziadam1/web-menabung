import { useForm, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { Calendar as Cal, ChevronDownIcon, PiggyBank } from 'lucide-react';
import { useState } from 'react';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';

type Wallet = {
    id: string;
    name: string;
    balance: number;
};

type WalletsProps = {
    wallets: Wallet[];
};

type Target = {
    name: string;
    target_amount: string;
    deadline: string;
    wallet_id: string;
};

export function TargetDialog() {
    const [open, setOpen] = useState(false);
    const { wallets } = usePage<WalletsProps>().props;
    const [calendar, setCalendar] = useState(false);
    const [date, setDate] = React.useState<Date>();

    const { post, setData, errors, processing, reset, data } = useForm<Target>({
        name: '',
        target_amount: '',
        deadline: '',
        wallet_id: '',
    });

    function submit() {
        post('/target', {
            onSuccess: () => {
                reset();
                setOpen(false);
            },
        });
    }

    function formatRupiah(value: string) {
        const number = value.replace(/\D/g, '');
        return new Intl.NumberFormat('id-ID').format(Number(number));
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className="flex cursor-pointer items-center gap-2 font-medium">
                <PiggyBank />
                Target
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add Saving Target</DialogTitle>
                    <DialogDescription>
                        Create your own saving target.
                    </DialogDescription>
                </DialogHeader>
                <form className="space-y-5">
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Name</label>
                        <Input
                            type="text"
                            value={data.name}
                            onKeyDown={(e) => e.stopPropagation()}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        {errors.name && (
                            <p className="text-sm text-destructive">
                                {errors.name}
                            </p>
                        )}
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Target</label>
                        <Input
                            type="text"
                            value={formatRupiah(data.target_amount)}
                            onKeyDown={(e) => e.stopPropagation()}
                            placeholder="10.000.000"
                            onChange={(e) => {
                                const raw = e.target.value.replace(/\D/g, '');
                                setData('target_amount', raw);
                            }}
                        />
                        {errors.target_amount && (
                            <p className="text-destructive">
                                {errors.target_amount}
                            </p>
                        )}
                    </div>
                    <div className="flex w-full items-center gap-5">
                        <div className='w-full'>
                            <Popover open={calendar} onOpenChange={setCalendar}>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        data-empty={!date}
                                        className="w-full justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
                                    >
                                        {date ? (
                                            format(date, 'PPP')
                                        ) : (
                                            <span className="flex items-center gap-2">
                                                <Cal /> Deadline
                                            </span>
                                        )}
                                        <ChevronDownIcon />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent
                                    align="start"
                                    className="w-auto p-0"
                                    onInteractOutside={(e) =>
                                        e.preventDefault()
                                    }
                                >
                                    <Calendar
                                        mode="single"
                                        selected={date}
                                        onSelect={(d) => {
                                            setDate(d);
                                            if (d) {
                                                setData(
                                                    'deadline',
                                                    format(d, 'yyyy-MM-dd'),
                                                );
                                                setCalendar(false);
                                            }
                                        }}
                                        defaultMonth={date}
                                    />
                                </PopoverContent>
                            </Popover>
                            {errors.target_amount && (
                                <p className="text-sm text-destructive">
                                    {errors.wallet_id}
                                </p>
                            )}
                        </div>
                        <div className='w-full'>
                            <Select
                                value={data.wallet_id}
                                onValueChange={(value) =>
                                    setData('wallet_id', value)
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Wallet" />
                                </SelectTrigger>
                                <SelectContent>
                                    {(wallets ?? []).map((w) => (
                                        <SelectItem
                                            key={w.id}
                                            value={String(w.id)}
                                        >
                                            {w.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.wallet_id && (
                                <p className="text-sm text-destructive">
                                    {errors.wallet_id}
                                </p>
                            )}
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button disabled={processing} onClick={submit}>
                            {processing && <Spinner />}
                            Create
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

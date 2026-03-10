<?php

namespace App\Http\Controllers;

use App\Models\Wallet;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WalletController extends Controller
{
    public function index(Request $request)
    {
        $wallet = Wallet::where('user_id', $request->user()->id)->get();

        return Inertia::render('dashboard', [
            'wallets' => $wallet
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
        ]);

        Wallet::create([
            'name' => $request->name,
            'user_id' => $request->user()->id
        ]);

        return redirect()->back();
    }
}

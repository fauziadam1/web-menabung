<?php

namespace App\Http\Controllers;

use App\Models\Wallet;
use Illuminate\Http\Request;

class WalletController extends Controller
{
    public function index() {}

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'balance' => 'required|decimal',
        ]);

        Wallet::create([
            'name' => $request->name,
            'balance' => $request->balance,
            'user_id' => $request->user()->id
        ]);

        return redirect()->back();
    }
}

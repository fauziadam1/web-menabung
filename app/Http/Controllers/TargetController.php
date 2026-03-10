<?php

namespace App\Http\Controllers;

use App\Models\Target;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TargetController extends Controller
{
    public function index(Request $request)
    {
        $target = Target::where('user_id', $request->user()->id)->get();

        return Inertia::render('dashboard', [
            'targets' => $target
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'target_amount' => 'required',
            'wallet_id' => 'required|exists:wallets,id',
            'deadline' => 'required|date'
        ]);

        Target::create([
            'name' => $request->name,
            'target_amount' => $request->target_amount,
            'wallet_id' => $request->wallet_id,
            'deadline' => $request->deadline,
            'user_id' => $request->user()->id
        ]);

        return redirect()->back();
    }
}

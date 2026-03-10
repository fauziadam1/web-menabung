<?php

use App\Http\Controllers\TargetController;
use App\Http\Controllers\WalletController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('/', 'dashboard')->name('dashboard');
    Route::inertia('/transactions', 'transactions')->name('transactions');

    Route::get('/wallets', [WalletController::class, 'index']);
    Route::post('/wallet', [WalletController::class, 'store']);

    Route::post('/target', [TargetController::class, 'store']);
});

require __DIR__ . '/settings.php';

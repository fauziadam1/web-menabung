<?php

use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('/', 'dashboard')->name('dashboard');
    Route::inertia('/transactions', 'transactions')->name('transactions');
});

require __DIR__ . '/settings.php';

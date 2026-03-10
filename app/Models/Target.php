<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Target extends Model
{
    protected $fillable = [
        'name',
        'target_amount',
        'current_amount',
        'deadline',
        'user_id',
        'wallet_id',
    ];

    public function wallet()
    {
        return $this->belongsTo(Wallet::class);
    }
}

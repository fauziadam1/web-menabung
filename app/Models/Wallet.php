<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Wallet extends Model
{
    protected $fillable = [
        'name',
        'balance',
        'user_id',
    ];

    public function target()
    {
        return $this->hasMany(Target::class);
    }
}

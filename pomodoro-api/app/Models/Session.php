<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Session extends Model
{
    protected $table = 'pomodoro_sessions'; // ← aponta para a tabela correta

    protected $fillable = [
        'type',
        'duration_minutes',
        'completed_at',
    ];

    protected $casts = [
        'completed_at' => 'datetime',
    ];
}
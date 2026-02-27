<?php

namespace App\Http\Controllers;

use App\Models\Session;
use Illuminate\Http\Request;
use Carbon\Carbon;

class SessionController extends Controller
{
    // POST /api/sessions — recebe uma sessão do Ember e guarda na BD
    public function store(Request $request)
    {
        $request->validate([
            'type'             => 'required|in:work,break',
            'duration_minutes' => 'required|integer|min:1',
        ]);

        $session = Session::create([
            'type'             => $request->type,
            'duration_minutes' => $request->duration_minutes,
            'completed_at'     => Carbon::now(),
        ]);

        return response()->json($session, 201);
    }

    // GET /api/stats — calcula e devolve as estatísticas
    public function stats()
    {
        $today = Session::where('type', 'work')
            ->whereDate('completed_at', Carbon::today())
            ->sum('duration_minutes');

        $week = Session::where('type', 'work')
            ->whereBetween('completed_at', [
                Carbon::now()->startOfWeek(),
                Carbon::now()->endOfWeek(),
            ])
            ->sum('duration_minutes');

        $total = Session::where('type', 'work')
            ->sum('duration_minutes');

        return response()->json([
            'today_minutes' => $today,
            'week_minutes'  => $week,
            'total_minutes' => $total,
        ]);
    }
}
<?php

use Illuminate\Http\Request;
use App\Http\Controllers\SessionController;
use Illuminate\Support\Facades\Route;

Route::post('/sessions', [SessionController::class, 'store']);
Route::get('/stats', [SessionController::class, 'stats']);

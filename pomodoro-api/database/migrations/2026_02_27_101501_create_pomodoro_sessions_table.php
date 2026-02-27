<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pomodoro_sessions', function (Blueprint $table) {
            $table->id();                          // id único autoincrement
            $table->string('type');                // 'work' ou 'break'
            $table->integer('duration_minutes');   // duração em minutos
            $table->timestamp('completed_at');     // quando terminou
            $table->timestamps();                  // created_at e updated_at
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pomodoro_sessions');
    }
};
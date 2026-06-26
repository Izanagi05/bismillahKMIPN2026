<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('role_id');
            $table->unsignedBigInteger('politeknik_id')->nullable();
            $table->unsignedBigInteger('politeknik_prodi_id')->nullable();

            $table->string('nama');
            $table->string('no_telp');
            $table->string('foto_profil')->nullable();
            $table->string('email')->unique();
            $table->boolean('is_active')->default(true);

            $table->foreign('role_id')->references('role_id')->on('roles');
            $table->foreign('politeknik_id')->references('politeknik_id')->on('politekniks');
            $table->foreign('politeknik_prodi_id')->references('politeknik_prodi_id')->on('politeknik_prodis');
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->rememberToken();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};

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
        Schema::create('admins', function (Blueprint $table) {
            $table->bigIncrements('admin_id');

            $table->unsignedBigInteger('role_id');
            $table->unsignedBigInteger('politeknik_id')->nullable();
            $table->unsignedBigInteger('politeknik_prodi_id')->nullable();

            $table->string('nama');
            $table->string('email')->unique();
            $table->text('password_hash');
            $table->text('foto_profil')->nullable();
            $table->boolean('is_active')->default(true);

            $table->timestamps();

            $table->foreign('role_id')->references('role_id')->on('roles');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('admins');
    }
};

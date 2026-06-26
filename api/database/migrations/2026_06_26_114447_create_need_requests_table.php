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
        Schema::create('need_requests', function (Blueprint $table) {
            $table->bigIncrements('need_request_id');
            $table->string('nama_pengirim', 255);
            $table->string('email_pengirim', 255);
            $table->string('nomor_telepon_pengirim', 20);
            $table->string('instansi', 255)->nullable();
            $table->text('deskripsi_masalah');
            $table->text('ekspektasi_solusi');
            $table->string('timeline', 255)->nullable();
            $table->text('ringkasan_ai')->nullable();
            $table->string('status', 50);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('need_requests');
    }
};

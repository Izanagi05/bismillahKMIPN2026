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
        Schema::create('politekniks', function (Blueprint $table) {
            $table->bigIncrements('politeknik_id');
            // $table->unsignedBigInteger('provinsi_id');
            $table->string('nama', 255);
            $table->string('singkatan', 20);
            $table->string('akreditasi', 100);
            $table->string('email', 100);
            $table->string('nomor_telepon', 100);
            $table->text('logo_url')->nullable();
            $table->text('website_url')->nullable();
            $table->boolean('status_kemitraan')->default(false);
            $table->timestamps();
            //  $table->foreign('provinsi_id')
            //     ->references('provinsi_id')
            //     ->on('provinsis')
            //     ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('politekniks');
    }
};

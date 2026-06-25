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
        Schema::create('politeknik_prodis', function (Blueprint $table) {
            $table->bigIncrements('politeknik_prodi_id');

            $table->unsignedBigInteger('politeknik_id');
            $table->unsignedBigInteger('prodi_id');

            $table->timestamps();

            $table->foreign('politeknik_id')
                ->references('politeknik_id')
                ->on('politekniks')
                ->onDelete('cascade');

            $table->foreign('prodi_id')
                ->references('prodi_id')
                ->on('prodis')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('politeknik_prodis');
    }
};

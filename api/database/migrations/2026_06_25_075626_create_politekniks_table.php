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
            $table->string('nama', 255);
            $table->text('logo_url')->nullable();
            $table->text('website_url')->nullable();
            $table->timestamps();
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

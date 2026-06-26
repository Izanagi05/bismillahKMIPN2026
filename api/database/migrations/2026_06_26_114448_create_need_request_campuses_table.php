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
        Schema::create('need_request_campuses', function (Blueprint $table) {
            $table->bigIncrements('need_request_campuses_id');
            $table->unsignedBigInteger('need_request_id');
            $table->unsignedBigInteger('politeknik_id');
            $table->string('status', 50);
            $table->timestamp('assigned_at')->nullable();

            $table->foreign('need_request_id')->references('need_request_id')->on('need_requests');
            $table->foreign('politeknik_id')->references('politeknik_id')->on('politekniks');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('need_request_campuses');
    }
};

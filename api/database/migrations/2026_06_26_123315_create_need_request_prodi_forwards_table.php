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
        Schema::create('need_request_prodi_forwards', function (Blueprint $table) {
            $table->id('forward_id');
            $table->unsignedBigInteger('need_request_id');
            $table->unsignedBigInteger('politeknik_prodi_id');
            $table->unsignedBigInteger('forwarded_by_user_id');
            $table->string('status', 50);
            $table->timestamp('forwarded_at');
            $table->foreign('need_request_id')
                ->references('need_request_id')
                ->on('need_requests')
                ->cascadeOnDelete();
            $table->foreign('politeknik_prodi_id')
                ->references('politeknik_prodi_id')
                ->on('politeknik_prodis')
                ->cascadeOnDelete();
            $table->foreign('forwarded_by_user_id')
                ->references('id')
                ->on('users')
                ->cascadeOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('need_request_prodi_forwards');
    }
};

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
        Schema::create('project_inquiries', function (Blueprint $table) {
            $table->bigIncrements('inquiry_id');
            $table->unsignedBigInteger('project_id');
            $table->string('nama_pengirim', 255);
            $table->string('email_pengirim', 255);
            $table->string('nomor_telepon_pengirim', 20)->nullable();
            $table->string('instansi', 255)->nullable();
            $table->text('pesan');
            $table->string('status');
            $table->text('reply_message')->nullable();
            $table->timestamp('replied_at')->nullable();
            $table->unsignedBigInteger('replied_by')->nullable();
            $table->timestamps();
            $table->foreign('project_id')->references('project_id')->on('projects');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('project_inquiries');
    }
};

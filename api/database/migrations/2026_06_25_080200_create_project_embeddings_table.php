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
        Schema::create('project_embeddings', function (Blueprint $table) {
          $table->bigIncrements('embedding_id');
    $table->unsignedBigInteger('project_id')->unique();
    $table->string('nama_model', 100);
    $table->text('embedding');
    $table->integer('dimensi');
    $table->string('content_hash', 255)->nullable();
    $table->foreign('project_id')->references('project_id')->on('projects');
    $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('project_embeddings');
    }
};

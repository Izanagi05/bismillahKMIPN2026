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

            $table->unsignedBigInteger('project_id');
            $table->string('model_name', 100);

            $table->text('embedding'); // VECTOR bisa nanti diganti pgvector
            $table->integer('dimension');
            $table->string('content_hash');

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

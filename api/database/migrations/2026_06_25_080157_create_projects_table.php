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
        Schema::create('projects', function (Blueprint $table) {
            $table->bigIncrements('project_id');

            $table->unsignedBigInteger('politeknik_prodi_id');
            $table->unsignedBigInteger('kategori_id');

            $table->string('judul');

            $table->text('deskripsi');

            $table->string('nama_author');
            $table->string('nama_pembimbing')->nullable();

            $table->text('thumbnail_url')->nullable();
            $table->text('demo_url')->nullable();
            $table->text('dokumentasi_url')->nullable();
            $table->text('repository_url')->nullable();

            $table->integer('view_count')->default(0);
            $table->integer('bookmark_count')->default(0);
            $table->boolean('is_published')->default(true);

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};

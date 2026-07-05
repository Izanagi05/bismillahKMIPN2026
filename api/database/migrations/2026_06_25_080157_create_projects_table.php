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
            $table->string('judul', 255);
            $table->text('deskripsi_singkat');
            $table->text('deskripsi_detail');
            $table->text('thumbnail_url')->nullable();
            $table->text('demo_url')->nullable();
            $table->text('timproject')->nullable;
            $table->text('dokumentasi_url')->nullable();
            $table->text('repository_url')->nullable();
            $table->integer('jumlah_dilihat')->default(0);
            $table->integer('jumlah_bookmark')->default(0);
            $table->boolean('is_published')->default(true);
            $table->timestamps();

            $table->foreign('politeknik_prodi_id')->references('politeknik_prodi_id')->on('politeknik_prodis');
            $table->foreign('kategori_id')->references('kategori_id')->on('kategoris');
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

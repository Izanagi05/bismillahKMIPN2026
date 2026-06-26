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
        Schema::create('project_supervisors', function (Blueprint $table) {
             $table->bigIncrements('supervisor_id');
    $table->unsignedBigInteger('project_id');
    $table->string('nama_dosen', 255);
    $table->timestamps();

    $table->foreign('project_id')->references('project_id')->on('projects');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('project_supervisors');
    }
};

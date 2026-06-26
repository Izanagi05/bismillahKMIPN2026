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
        Schema::create('project_bookmarks', function (Blueprint $table) {
            $table->bigIncrements('bookmark_id');
            $table->unsignedBigInteger('project_id');
            $table->string('visitor_token', 255);
            $table->timestamp('created_at')->nullable();
            $table->foreign('project_id')->references('project_id')->on('projects');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('project_bookmarks');
    }
};

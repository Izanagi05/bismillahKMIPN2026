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
        Schema::table('projects', function (Blueprint $table) {
            $table->string('slug', 255)->unique()->nullable()->after('judul');
            $table->string('subtitle', 255)->nullable()->after('slug');
            $table->text('tags')->nullable()->after('deskripsi_detail');
            $table->text('hardware_spec')->nullable()->after('tags');
            $table->text('software_spec')->nullable()->after('hardware_spec');
            $table->text('ml_spec')->nullable()->after('software_spec');
            $table->text('awards')->nullable()->after('ml_spec');
        });

        Schema::table('project_supervisors', function (Blueprint $table) {
            $table->string('spesialisasi', 255)->nullable()->after('nama_dosen');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn(['slug', 'subtitle', 'tags', 'hardware_spec', 'software_spec', 'ml_spec', 'awards']);
        });

        Schema::table('project_supervisors', function (Blueprint $table) {
            $table->dropColumn('spesialisasi');
        });
    }
};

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
            $table->string('contact_email', 255)->nullable()->after('repository_url');
            $table->string('contact_phone', 50)->nullable()->after('contact_email');
            $table->string('lokasi_riset', 255)->nullable()->after('contact_phone');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn(['contact_email', 'contact_phone', 'lokasi_riset']);
        });
    }
};

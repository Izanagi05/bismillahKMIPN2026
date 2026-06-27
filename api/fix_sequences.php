<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

$tables = [
    'users' => 'id',
    'prodis' => 'prodi_id',
    'politekniks' => 'politeknik_id',
    'politeknik_prodis' => 'politeknik_prodi_id'
];

foreach ($tables as $table => $pk) {
    try {
        DB::statement("SELECT setval(pg_get_serial_sequence('{$table}', '{$pk}'), coalesce(max({$pk}), 1), max({$pk}) IS NOT null) FROM {$table};");
        echo "Fixed sequence for {$table}\n";
    } catch (\Exception $e) {
        echo "Error on {$table}: " . $e->getMessage() . "\n";
    }
}

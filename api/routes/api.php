<?php

use App\Http\Controllers\PoliteknikController;
use App\Http\Controllers\PoliteknikProdiController;
use App\Http\Controllers\ProdiController;
use App\Http\Controllers\ProjectController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('/politeknik', [PoliteknikController::class, 'index']);
Route::post('/politeknik', [PoliteknikController::class, 'store']);
Route::get('/politeknik/{id}', [PoliteknikController::class, 'show']);
Route::put('/politeknik/{id}', [PoliteknikController::class, 'update']);
Route::delete('/politeknik/{id}', [PoliteknikController::class, 'destroy']);


Route::get('/prodi', [ProdiController::class, 'index']);
Route::post('/prodi', [ProdiController::class, 'store']);
Route::get('/prodi/{id}', [ProdiController::class, 'show']);
Route::put('/prodi/{id}', [ProdiController::class, 'update']);
Route::delete('/prodi/{id}', [ProdiController::class, 'destroy']);


Route::get('/politeknik-prodi', [PoliteknikProdiController::class, 'index']);
Route::post('/politeknik-prodi', [PoliteknikProdiController::class, 'store']);
Route::get('/politeknik-prodi/{id}', [PoliteknikProdiController::class, 'show']);
Route::put('/politeknik-prodi/{id}', [PoliteknikProdiController::class, 'update']);
Route::delete('/politeknik-prodi/{id}', [PoliteknikProdiController::class, 'destroy']);


Route::get('/projects', [ProjectController::class, 'index']);
Route::post('/projects', [ProjectController::class, 'store']);
Route::get('/projects/{id}', [ProjectController::class, 'show']);
Route::put('/projects/{id}', [ProjectController::class, 'update']);
Route::delete('/projects/{id}', [ProjectController::class, 'destroy']);

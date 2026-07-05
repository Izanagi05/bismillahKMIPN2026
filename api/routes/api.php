<?php

use App\Http\Controllers\CampusDashboardController;
use App\Http\Controllers\SuperadminDashboardController;
use App\Http\Controllers\SuperadminCampusAdminController;
use App\Http\Controllers\KaprodiController;
use App\Http\Controllers\KategoriController;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\NeedRequestCampusController;
use App\Http\Controllers\NeedRequestController;
use App\Http\Controllers\NeedRequestProdiForwardController;
use App\Http\Controllers\PoliteknikController;
use App\Http\Controllers\PoliteknikProdiController;
use App\Http\Controllers\ProdiController;
use App\Http\Controllers\ProjectBookmarkController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ProjectEmbeddingController;
use App\Http\Controllers\ProjectInquiryController;
use App\Http\Controllers\ProjectMediaController;
use App\Http\Controllers\ProjectMemberController;
use App\Http\Controllers\ProjectSupervisorController;
use App\Http\Controllers\ProjectViewController;
use App\Http\Controllers\ProvinsiController;
use App\Http\Controllers\SystemSettingController;
use App\Http\Controllers\UserController;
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

// Auth
Route::post('/login', [LoginController::class, 'login']);
Route::post('/logout', [LoginController::class, 'logout']);

Route::middleware('auth:api')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    Route::get('/me',[LoginController::class, 'me']);
    Route::put('/user/profile', [UserController::class, 'updateProfile']);

    // Dashboards
    Route::get('/dashboard/campus', [CampusDashboardController::class, 'index']);
    Route::get('/dashboard/superadmin', [SuperadminDashboardController::class, 'index']);

    // Campus Admin Kaprodi
    Route::get('/campus/kaprodi', [KaprodiController::class, 'index']);
    Route::get('/campus/kaprodiById/{id}', [KaprodiController::class, 'show']);
    Route::post('/campus/kaprodi', [KaprodiController::class, 'store']);
    Route::put('/campus/kaprodi/{id}', [KaprodiController::class, 'update']);
    Route::delete('/campus/kaprodi/{id}', [KaprodiController::class, 'destroy']);

    // Superadmin Campus Admin
    Route::get('/superadmin/campus-admin', [SuperadminCampusAdminController::class, 'index']);
    Route::post('/superadmin/campus-admin', [SuperadminCampusAdminController::class, 'store']);
    Route::put('/superadmin/campus-admin/{id}', [SuperadminCampusAdminController::class, 'update']);
    Route::delete('/superadmin/campus-admin/{id}', [SuperadminCampusAdminController::class, 'destroy']);

    // Projects
    Route::get('/kaprodi/projects', [ProjectController::class, 'kaprodiIndex']);
    Route::get('/kaprodi/inquiries', [ProjectInquiryController::class, 'kaprodiIndex']);
    Route::post('/projects', [ProjectController::class, 'store']);
    Route::put('/projects/{id}', [ProjectController::class, 'update']);
    Route::delete('/projects/{id}', [ProjectController::class, 'destroy']);


    Route::get('/project-inquiries/', [ProjectInquiryController::class, 'index']);
    Route::get('/project-inquiries/{id}', [ProjectInquiryController::class, 'show']);

    Route::post('/project-inquiries/reply', [ProjectInquiryController::class, 'reply']);
    Route::put('/project-inquiries/update/{id}', [ProjectInquiryController::class, 'update']);
    Route::delete('/project-inquiries/delete/{id}', [ProjectInquiryController::class, 'destroy']);

    });
    Route::post('/project-inquiries/create', [ProjectInquiryController::class, 'store']);
    Route::post('/searchSemantic', [ProjectController::class, 'searchSemantic']);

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


// Kategori
Route::get('/kategori', [KategoriController::class, 'index']);
Route::post('/kategori', [KategoriController::class, 'store']);
Route::get('/kategori/{id}', [KategoriController::class, 'show']);
Route::put('/kategori/{id}', [KategoriController::class, 'update']);
Route::delete('/kategori/{id}', [KategoriController::class, 'destroy']);

Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{id}', [ProjectController::class, 'show']);

Route::post('/chat', [ProjectController::class, 'chat']);



Route::get('/system-settings', [SystemSettingController::class, 'index']);
Route::post('/system-settings', [SystemSettingController::class, 'store']);
Route::get('/system-settings/{id}', [SystemSettingController::class, 'show']);
Route::post('/system-settings/{id}', [SystemSettingController::class, 'update']);
Route::delete('/system-settings/{id}', [SystemSettingController::class, 'destroy']);



Route::prefix('project-members')->group(function () {
    Route::get('/', [ProjectMemberController::class, 'index']);
    Route::get('/{id}', [ProjectMemberController::class, 'show']);
    Route::post('/create', [ProjectMemberController::class, 'store']);
    Route::post('/update/{id}', [ProjectMemberController::class, 'update']);
    Route::post('/delete/{id}', [ProjectMemberController::class, 'destroy']);
});

Route::prefix('project-supervisors')->group(function () {
    Route::get('/', [ProjectSupervisorController::class, 'index']);
    Route::get('/{id}', [ProjectSupervisorController::class, 'show']);
    Route::post('/create', [ProjectSupervisorController::class, 'store']);
    Route::post('/update/{id}', [ProjectSupervisorController::class, 'update']);
    Route::post('/delete/{id}', [ProjectSupervisorController::class, 'destroy']);

});



Route::prefix('project-bookmarks')->group(function () {

    Route::get('/', [ProjectBookmarkController::class, 'index']);
    Route::get('/{id}', [ProjectBookmarkController::class, 'show']);
    Route::post('/create', [ProjectBookmarkController::class, 'store']);
    Route::post('/delete/{id}', [ProjectBookmarkController::class, 'destroy']);

});


Route::prefix('project-views')->group(function () {

    Route::get('/', [ProjectViewController::class, 'index']);
    Route::get('/{id}', [ProjectViewController::class, 'show']);
    Route::post('/create', [ProjectViewController::class, 'store']);
    Route::post('/delete/{id}', [ProjectViewController::class, 'destroy']);

});

Route::prefix('tracking')->group(function () {
    Route::post('/visit', [\App\Http\Controllers\TrackingController::class, 'trackWebsiteVisit']);
    Route::post('/project/{id}', [\App\Http\Controllers\TrackingController::class, 'trackProjectView']);
});

Route::prefix('project-embeddings')->group(function () {

    Route::get('/', [ProjectEmbeddingController::class, 'index']);
    Route::get('/{id}', [ProjectEmbeddingController::class, 'show']);

    Route::post('/create', [ProjectEmbeddingController::class, 'store']);
    Route::post('/update/{id}', [ProjectEmbeddingController::class, 'update']);
    Route::post('/delete/{id}', [ProjectEmbeddingController::class, 'destroy']);

});


Route::prefix('need-requests')->group(function () {

    Route::get('/', [NeedRequestController::class, 'index']);
    Route::get('/{id}', [NeedRequestController::class, 'show']);

    Route::post('/create', [NeedRequestController::class, 'store']);
    Route::post('/update/{id}', [NeedRequestController::class, 'update']);
    Route::post('/delete/{id}', [NeedRequestController::class, 'destroy']);

});


Route::prefix('need-request-campuses')->group(function () {
    Route::get('/', [NeedRequestCampusController::class, 'index']);
    Route::get('/{id}', [NeedRequestCampusController::class, 'show']);
    Route::post('/create', [NeedRequestCampusController::class, 'store']);
    Route::post('/update/{id}', [NeedRequestCampusController::class, 'update']);
    Route::post('/delete/{id}', [NeedRequestCampusController::class, 'destroy']);

});


Route::prefix('project-media')->group(function () {

    Route::get('/', [ProjectMediaController::class, 'index']);
    Route::get('/{id}', [ProjectMediaController::class, 'show']);
    Route::post('/create', [ProjectMediaController::class, 'store']);
    Route::post('/update/{id}', [ProjectMediaController::class, 'update']);
    Route::post('/delete/{id}', [ProjectMediaController::class, 'destroy']);

});


Route::prefix('provinsi')->group(function () {

    Route::get('/', [ProvinsiController::class, 'index']);
    Route::get('/{id}', [ProvinsiController::class, 'show']);
    Route::post('/create', [ProvinsiController::class, 'store']);
    Route::post('/update/{id}', [ProvinsiController::class, 'update']);
    Route::post('/delete/{id}', [ProvinsiController::class, 'destroy']);

});

Route::prefix('need-request-prodi-forwards')->group(function () {

    Route::get('/', [NeedRequestProdiForwardController::class, 'index']);
    Route::get('/{id}', [NeedRequestProdiForwardController::class, 'show']);

    Route::post('/create', [NeedRequestProdiForwardController::class, 'store']);
    Route::post('/update/{id}', [NeedRequestProdiForwardController::class, 'update']);
    Route::post('/delete/{id}', [NeedRequestProdiForwardController::class, 'destroy']);

});

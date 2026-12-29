<?php

use App\Http\Controllers\Api\AppointmentController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BlogImportSourceController;
use App\Http\Controllers\Api\BlogPostController;
use App\Http\Controllers\Api\CommunityServiceController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\DoctorController;
use App\Http\Controllers\Api\PatientController;
use App\Http\Controllers\Api\ServicePriceController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\VisitController;
use App\Http\Controllers\Api\VitalController;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\SiteContentController;
use App\Http\Controllers\Api\ContactController;

Route::post('/login', [AuthController::class, 'login']);
Route::post('/contact', [ContactController::class, 'store']);
Route::post('/track', [VisitController::class, 'store']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    Route::put('/profile', [AuthController::class, 'updateProfile']);
    Route::put('/password', [AuthController::class, 'updatePassword']);

    Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
    Route::get('/dashboard/today-appointments', [DashboardController::class, 'todayAppointments']);
    Route::get('/dashboard/recent-patients', [DashboardController::class, 'recentPatients']);
    Route::middleware('can:admin')->get('/dashboard/traffic', [VisitController::class, 'summary']);

    Route::apiResource('patients', PatientController::class);
    Route::get('/doctors/available', [DoctorController::class, 'available']);
    Route::apiResource('doctors', DoctorController::class)->only(['index', 'show']);
    Route::apiResource('appointments', AppointmentController::class)->except(['update']);
    Route::patch('/appointments/{appointment}/status', [AppointmentController::class, 'updateStatus']);
    Route::put('/appointments/{appointment}', [AppointmentController::class, 'update']);
    Route::apiResource('users', UserController::class)->middleware('can:admin');
    Route::get('/vitals', [VitalController::class, 'index']);
    Route::post('/vitals', [VitalController::class, 'store']);
    Route::get('/vitals/{vital}', [VitalController::class, 'show']);

    Route::get('/service-prices', [ServicePriceController::class, 'index']);
    Route::put('/service-prices/{service_price}', [ServicePriceController::class, 'update']);
    Route::post('/service-prices/import', [ServicePriceController::class, 'bulkImport']);
    Route::get('/service-prices/template', [ServicePriceController::class, 'downloadTemplate']);

    Route::middleware('can:admin')->group(function () {
        Route::post('/blog-posts', [BlogPostController::class, 'store']);
        Route::put('/blog-posts/{blog_post}', [BlogPostController::class, 'update']);
        Route::delete('/blog-posts/{blog_post}', [BlogPostController::class, 'destroy']);
        Route::post('/upload-image', [BlogPostController::class, 'uploadImage']);
        Route::apiResource('blog-import-sources', BlogImportSourceController::class);
    });
});

Route::get('/site-contents', [SiteContentController::class, 'index']);

Route::get('/blog-posts', [BlogPostController::class, 'index']);
Route::get('/blog-posts/slug/{slug}', [BlogPostController::class, 'showBySlug']);
Route::get('/blog-posts/{blog_post}', [BlogPostController::class, 'show']);
Route::get('/blog-categories', [BlogPostController::class, 'categories']);

Route::get('/community-services', [CommunityServiceController::class, 'index']);
Route::get('/community-services/{community_service}', [CommunityServiceController::class, 'show']);
Route::get('/community-service-categories', [CommunityServiceController::class, 'categories']);

Route::middleware('auth:sanctum')->group(function () {
    Route::middleware('can:admin')->group(function () {
        Route::put('/site-contents/{section}', [SiteContentController::class, 'update']);
        Route::post('/upload-site-image', [SiteContentController::class, 'uploadImage']);
        Route::post('/community-services', [CommunityServiceController::class, 'store']);
        Route::put('/community-services/{community_service}', [CommunityServiceController::class, 'update']);
        Route::delete('/community-services/{community_service}', [CommunityServiceController::class, 'destroy']);
        Route::post('/upload-community-image', [CommunityServiceController::class, 'uploadImage']);
        Route::post('/upload-community-gallery-images', [CommunityServiceController::class, 'uploadGalleryImages']);
        Route::post('/upload-community-videos', [CommunityServiceController::class, 'uploadVideos']);
    });
});

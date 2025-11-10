<?php

use App\Http\Controllers\FileUploadController;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::post('/upload-file', [FileUploadController::class, 'upload'])->name('file.upload');
Route::get('/recent-uploads', [FileUploadController::class, 'recentUploads'])->name('recent.uploads');


require __DIR__ . '/settings.php';

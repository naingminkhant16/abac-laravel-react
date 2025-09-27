<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    if (Auth::check()) return redirect()->route('dashboard.documents');
    return redirect('/login');
})->name('home');

Route::get('/login', [AuthController::class, 'loginPage'])->middleware('guest')->name('login');
Route::post('/login', [AuthController::class, 'login'])->name('login');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');


Route::middleware(['auth'])->prefix('/dashboard')->group(function () {
    Route::get('/documents', [DashboardController::class, 'documents'])->name('dashboard.documents');
    Route::get('/documents/create', [DashboardController::class, 'createDocument'])->name('dashboard.document.create');
    Route::post('/documents/create', [DashboardController::class, 'storeDocument'])->name('dashboard.document.store');
    Route::get('/documents/{document}', [DashboardController::class, 'showDocument'])->name('dashboard.document.show');
    Route::get('/documents/{document}/edit', [DashboardController::class, 'editDocument'])->name('dashboard.document.edit');
    Route::put('/documents/{document}', [DashboardController::class, 'updateDocument'])->name('dashboard.document.update');
    Route::delete('/documents/{document}/delete', [DashboardController::class, 'destroyDocument'])->name('dashboard.document.destroy');

    Route::get('/users/register', [DashboardController::class, 'registerUser'])->name('dashboard.user.register');
    Route::post('/users/register', [DashboardController::class, 'storeUser'])->name('dashboard.user.store');
});

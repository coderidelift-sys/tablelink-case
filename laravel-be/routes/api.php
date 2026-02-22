<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ItemController;
use App\Http\Controllers\TransactionController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/items', [ItemController::class, 'index']);
Route::get('/transactions', [TransactionController::class, 'index']);

Route::prefix('dashboard')->group(function () {
    Route::get('/summary', [DashboardController::class, 'summary']);
    Route::get('/trend', [DashboardController::class, 'trend']);
    Route::get('/by-item', [DashboardController::class, 'byItem']);
    Route::get('/by-user-type', [DashboardController::class, 'byUserType']);
});

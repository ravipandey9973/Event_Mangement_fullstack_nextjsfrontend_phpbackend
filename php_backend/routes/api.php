<?php

use App\Http\Controllers\AttendeeController;
use App\Http\Controllers\EventController;
use Illuminate\Support\Facades\Route;

Route::apiResource('events', EventController::class)->only(['index', 'store']);

Route::prefix('events/{event}')->group(function () {
    Route::get('attendees', [AttendeeController::class, 'index']);
    Route::post('register', [AttendeeController::class, 'store']);
});
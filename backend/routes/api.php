<?php

use App\Http\Controllers\API\Auth\AuthController;
use Illuminate\Support\Facades\Route;

## V1 ENDPOINTS FOR AUTH 
Route::prefix("v1/auth")->group(function () {
     # Signup API
     Route::post('/signup', [AuthController::class, 'SignupUser']);
     # Signin API
     Route::post("/signin", [AuthController::class, "SinginUser"]);
     # Check User Verified API
     Route::get("/user-verify/{id}", [AuthController::class, 'CheckVerifyUser']);
     # Logout API
     # Refresh Token API
     # Me API 
     # Forgot Password API
     # Reset Password API 
     # Verify Email API  
     Route::get('/auth/email/verify/{id}/{hash}', [AuthController::class, 'VerifyEmail'])->middleware(['signed'])
          ->name('verification.verify');
});

Route::get("/", function () {
     return "TEST API";
});

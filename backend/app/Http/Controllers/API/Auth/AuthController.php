<?php

namespace App\Http\Controllers\API\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\API\Auth\SigninRequest;
use App\Http\Requests\API\Auth\SignupRequest;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Filesystem\AwsS3V3Adapter;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Symfony\Component\HttpFoundation\Request;

class AuthController extends Controller
{
    #> Singup Controller <#
    public function SignupUser(SignupRequest $request)
    {
        try {
            $user = User::create([
                "fullname" => $request->name,
                "email" => $request->email,
                "password" => Hash::make($request->password)
            ]);
            $token = $user->createToken(
                'access_token',
                ['*'],
                Carbon::now()->addMinutes(10)
            )->plainTextToken;

            event(new Registered($user));
            $user = $user->fresh();
            return response()->json([
                "success" => true,
                "message" => "User Registered Successfully",
                "token" => $token,
                "user" => $user
            ], 200);
        } catch (\Throwable $th) {
            return response([
                "success" => false,
                "message" => $th->getMessage()
            ], 500);
        }
    }

    #> Email Verify Controller <#
    public function VerifyEmail(Request $request, $id, $hash)
    {
        try {
            if (!$request->hasValidSignature()) {
                return response()->json([
                    "success" => false,
                    "message" => "Link Expired"
                ], 403);
            }
            $user = User::findOrFail($id);
            if (!hash_equals($hash, sha1($user->email))) {
                return response()->json([
                    "success" => false,
                    "message" => "Invalid Link"
                ], 400);
            }
            if ($user->hasVerifiedEmail()) {
                return response()->json(['message' => 'Already verified.']);
            }
            $user->markEmailAsVerified();
            //event(new Verified($user));
            return response()->json(['message' => 'Email verified successfully.']);
        } catch (\Throwable $th) {
            return response([
                "success" => false,
                "message" => $th->getMessage()
            ], 500);
        }
    }

    #> SignIn Controller <#
    public function SinginUser(SigninRequest $request)
    {
        try {
            $user = User::where("email", $request->email)->first();
            if (!$user || !Hash::check($request->password, $user['password'])) {
                return response([
                    "success" => false,
                    "message" => "Invalid Login Credentials"
                ], 401);
            }
            if (!$user->hasVerifiedEmail()) {
                $user->sendEmailVerificationNotification();
                return response([
                    "success" => false,
                    "message" => "Email not verified. Verification link sent again."
                ], 401);
            }
            $token = $user->createToken("Access_Token")->plainTextToken;
            return response()->json([
                "success" => true,
                "message" => "User Login Successfully",
                "token" => $token
            ], 200);
        } catch (\Throwable $th) {
            return response([
                "success" => false,
                "message" => $th->getMessage()
            ], 500);
        }
    }

    #> Check Verify User Controller <#
    public function CheckVerifyUser($id)
    {
        try {
            $user = User::findOrFail($id);
            if ($user->email_verified_at === null) {
                return response()->json([
                    "success" => false,
                    "message" =>  "User Not Verified"
                ], 401);
            }
            return response()->json([
                "success" => true,
                "message" => "User Verified"
            ], 200);
        } catch (\Throwable $th) {
            return response([
                "success" => false,
                "message" => $th->getMessage()
            ], 500);
        }
    }
}

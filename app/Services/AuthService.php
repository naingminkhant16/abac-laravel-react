<?php

namespace App\Services;

use App\Enums\UserRole;
use App\Mail\TemporaryPasswordSend;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Random\RandomException;
use Throwable;

class AuthService
{
    public function login(string $email, string $password): RedirectResponse
    {
        if (Auth::attempt(['email' => $email, 'password' => $password])) {
            return redirect()->intended(route('dashboard.documents'));
        } else {
            return redirect()->back()->withErrors(['email' => 'Email or password incorrect']);
        }
    }

    /**
     * @throws RandomException
     * @throws Throwable
     */
    public function registerUser(string $name, string $email, int $department_id, int $clearance_level): void
    {
        DB::beginTransaction();
        try {
            $tempPassword = random_int(10000000, 99999999);
            User::create([
                'name' => $name,
                'email' => $email,
                'password' => Hash::make($tempPassword),
                'department_id' => $department_id,
                'clearance_level' => $clearance_level,
                'role' => UserRole::USER,
            ]);

            // Send temp password to user email
            Mail::to($email)->send(new TemporaryPasswordSend($tempPassword));
            DB::commit();
        } catch (\Exception $exception) {
            DB::rollBack();
            Log::error($exception->getMessage());
        }
    }

    public function logout(): void
    {
        Auth::logout();
    }
}

<?php

namespace App\Services;

use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;

class AuthService
{
    public function login(string $email, string $password): RedirectResponse
    {
        if (Auth::attempt(['email' => $email, 'password' => $password])) {
            return redirect()->intended(route('dashboard.home'));
        } else {
            return redirect()->back()->withErrors(['email' => 'Email or password incorrect']);
        }
    }
}

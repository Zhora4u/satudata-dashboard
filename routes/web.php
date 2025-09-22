<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Halaman utama
Route::get('/', function () {
    return Inertia::render('Home');
});

// Halaman lain
Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
});

Route::get('/welcome', function () {
    return Inertia::render('Welcome');
});

Route::get('/about', function () {
    return Inertia::render('About');
});

// Halaman blade biasa
Route::get('/test-tailwind', function () {
    return view('test');
});

// Halaman Users (React + Inertia)
Route::get('/users', function () {
    return Inertia::render('Users'); // render ke resources/js/Pages/Users.jsx
});


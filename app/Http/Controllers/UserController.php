<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;

class UserController extends Controller
{
    public function index(): JsonResponse
    {
        $users = Cache::remember('users', 600, function () {
            return [
                ['id' => 1, 'name' => 'Izra'],
                ['id' => 2, 'name' => 'Dennis'],
            ];
        });

        return response()->json($users, 200);
    }
}

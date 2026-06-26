<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(
        Request $request,
        Closure $next,
        ...$roles
    ) {

        $user = Auth::user();

        if (!$user) {
            return response()->json([
                'status' => false,
                'code' => 401,
                'message' => 'Unauthorized',
                'data' => null
            ], 401);
        }

        $userRole = $user->role->nama;

        if (!in_array($userRole, $roles)) {
            return response()->json([
                'status' => false,
                'code' => 403,
                'message' => 'Forbidden',
                'data' => null
            ], 403);
        }

        return $next($request);
    }
}

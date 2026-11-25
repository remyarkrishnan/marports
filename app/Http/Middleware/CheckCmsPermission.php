<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckCmsPermission
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next, string $permission): Response
    {
        $user = $request->user();

        if (! $user) {
            return redirect()->route('admin.login');
        }

        if (! $user->hasPermission($permission)) {
            if ($request->wantsJson()) {
                return response()->json([
                    'message' => "Access denied. You do not have the '{$permission}' permission.",
                ], 403);
            }

            abort(403, "Access Denied: You do not have permission to access '{$permission}'. Please contact a Super Admin.");
        }

        return $next($request);
    }
}

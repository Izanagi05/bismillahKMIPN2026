<?php

namespace App\Http\Controllers;

use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Routing\Controller as BaseController;

class Controller extends BaseController
{
    use AuthorizesRequests, ValidatesRequests;
     protected function successResponse(
        $data = null,
        string $message = 'Success',
        int $code = 200
    ) {
        return response()->json([
            'status' => true,
            'code' => $code,
            'message' => $message,
            'data' => $data
        ], $code);
    }

    protected function errorResponse(
        string $message = 'Terjadi kesalahan',
        int $code = 500,
        $errors = null
    ) {
        return response()->json([
            'status' => false,
            'code' => $code,
            'message' => $message,
            'errors' => $errors,
            'data' => null
        ], $code);
    }

    protected function exceptionResponse(\Throwable $e)
    {
        return response()->json([
            'status' => false,
            'code' => 500,
            'message' => 'Internal Server Error',
            'error' => $e->getMessage(),
            'data' => null
        ], 500);
    }
}

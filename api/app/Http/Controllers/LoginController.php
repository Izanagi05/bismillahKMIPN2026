<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Validator;

class LoginController extends Controller
{
    public function me()
{
    $user = Auth::user();

    $user->load([
        'role',
        'politeknik',
        'politeknikProdi.prodi'
    ]);

    return $this->successResponse([

        'role_name'           => str_replace(' ', '-', strtolower($user->role->nama ?? '')),
        'politeknik_id'       => $user->politeknik_id,
        'politeknik_prodi_id' => $user->politeknik_prodi_id,
        'politeknik_name'     => $user->politeknik->nama ?? '',
        'prodi_id'          => $user->politeknikProdi->prodi->prodi_id ?? '',
        'prodi_name'          => $user->politeknikProdi->prodi->nama ?? '',
        'nama'                => $user->nama,
        'email'               => $user->email,
        'no_telp'             => $user->no_telp,
        'foto_profil'         => $user->foto_profil,
        'is_active'           => $user->is_active,
    ]);
}

  public function login(Request $request)
    {
        try {

            $validator = Validator::make($request->all(), [
                'email' => 'required|email',
                'password' => 'required|min:8'
            ]);

            if ($validator->fails()) {
                return $this->errorResponse(
                    $validator->errors()->first(),
                    422,
                    $validator->errors()
                );
            }

            $credentials = [
                'email' => $request->email,
                'password' => $request->password
            ];

            if (!$token = JWTAuth::attempt($credentials)) {
                return $this->errorResponse(
                    'Email atau password salah',
                    401
                );
            }

            $user = Auth::user();
            $user->load(['role', 'politeknik', 'politeknikProdi.prodi']);

            User::where('id', $user->id)
                ->update(['is_active' => true]);

            $data = [
                'token' => $token,
                'user'  => [
                    'user_id'             => $user->id,
                    'role_id'             => $user->role_id,
                    'role_name'           => str_replace(' ', '-', strtolower($user->role->nama ?? '')),
                    'politeknik_id'       => $user->politeknik_id,
                    'politeknik_prodi_id' => $user->politeknik_prodi_id,
                    'politeknik_name'     => $user->politeknik->nama ?? '',
                    'prodi_name'          => $user->politeknikProdi->prodi->nama ?? '',
                    'nama'                => $user->nama,
                    'email'               => $user->email,
                    'no_telp'             => $user->no_telp,
                    'foto_profil'         => $user->foto_profil,
                    'is_active'           => true,
                ]
            ];

            return $this->successResponse(
                $data,
                'Berhasil login'
            );

        } catch (\Throwable $e) {

            return $this->exceptionResponse($e);
        }
    }

    public function logout()
    {
        try {

            $user = Auth::user();

            if (!$user) {
                return $this->errorResponse(
                    'User tidak ditemukan',
                    401
                );
            }

            User::where('user_id', $user->user_id)
                ->update([
                    'is_active' => false
                ]);

            JWTAuth::invalidate(JWTAuth::getToken());

            Auth::logout();

            return $this->successResponse(
                null,
                'Berhasil logout'
            );

        } catch (\Throwable $e) {

            return $this->exceptionResponse($e);
        }
    }

}

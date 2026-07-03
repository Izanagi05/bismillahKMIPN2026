<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function updateProfile(Request $request)
    {
        $user = Auth::user();
        if (!$user) {
            return $this->errorResponse('Unauthenticated', 401);
        }

        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
            'no_telp' => 'nullable|string|max:20',
            'current_password' => 'nullable|string',
            'new_password' => 'nullable|string|min:6',
        ]);

        $user->nama = $validated['nama'];
        $user->email = $validated['email'];
        if (array_key_exists('no_telp', $validated)) {
            $user->no_telp = $validated['no_telp'];
        }

        if (!empty($validated['new_password'])) {
            if (empty($validated['current_password'])) {
                return $this->errorResponse('Password saat ini wajib diisi untuk mengubah password.', 422);
            }
            if (!Hash::check($validated['current_password'], $user->password)) {
                return $this->errorResponse('Password saat ini tidak cocok.', 422);
            }
            $user->password = Hash::make($validated['new_password']);
        }

        $user->save();

        // Prepare return payload matching User type
        $prodiName = $user->politeknikProdi && $user->politeknikProdi->prodi ? $user->politeknikProdi->prodi->nama : null;
        $politeknikName = $user->politeknik ? $user->politeknik->nama : null;

        $userResponse = [
            'id' => $user->id,
            'role_id' => $user->role_id,
            'nama' => $user->nama,
            'email' => $user->email,
            'no_telp' => $user->no_telp,
            'politeknik_id' => $user->politeknik_id,
            'politeknik_prodi_id' => $user->politeknik_prodi_id,
            'prodi_name' => $prodiName,
            'politeknik_name' => $politeknikName,
        ];

        return $this->successResponse($userResponse, 'Profil berhasil diperbarui');
    }
}

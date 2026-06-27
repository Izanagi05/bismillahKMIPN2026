<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class SuperadminCampusAdminController extends Controller
{
    public function index()
    {
        // Get all campus admin users (role_id 2)
        $campusAdmins = User::with('politeknik')
                            ->where('role_id', 2)
                            ->get();
                            
        return $this->successResponse($campusAdmins, 'Berhasil mengambil daftar campus admin');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'no_telp' => 'required|string|max:20',
            'politeknik_id' => 'required|exists:politekniks,politeknik_id',
            'password' => 'required|string|min:6',
        ]);

        $user = User::create([
            'nama' => $validated['nama'],
            'email' => $validated['email'],
            'no_telp' => $validated['no_telp'],
            'password' => Hash::make($validated['password']),
            'role_id' => 2, // Campus Admin
            'politeknik_id' => $validated['politeknik_id'],
            'is_active' => 1
        ]);

        return $this->successResponse($user, 'Campus Admin berhasil dibuat', 201);
    }

    public function update(Request $request, $id)
    {
        $user = User::find($id);
        if (!$user) {
            return $this->errorResponse('Admin tidak ditemukan', 404);
        }

        $validated = $request->validate([
            'nama' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|unique:users,email,'.$id.',user_id',
            'no_telp' => 'sometimes|required|string|max:20',
            'politeknik_id' => 'sometimes|required|exists:politekniks,politeknik_id',
            'is_active' => 'sometimes|boolean',
        ]);

        $user->update($validated);

        return $this->successResponse($user, 'Campus Admin berhasil diupdate');
    }

    public function destroy($id)
    {
        $user = User::find($id);
        if (!$user) {
            return $this->errorResponse('Admin tidak ditemukan', 404);
        }

        $user->delete();
        return $this->successResponse(null, 'Campus Admin berhasil dihapus');
    }
}

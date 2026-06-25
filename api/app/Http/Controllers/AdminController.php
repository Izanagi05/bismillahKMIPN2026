<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'role_id' => 'required|integer',
            'nama' => 'required',
            'email' => 'required|email|unique:admins,email',
            'password_hash' => 'required',
        ]);

        $data = Admin::create([
            'role_id' => $request->role_id,
            'politeknik_id' => $request->politeknik_id,
            'politeknik_prodi_id' => $request->politeknik_prodi_id,
            'nama' => $request->nama,
            'email' => $request->email,
            'password_hash' => bcrypt($request->password_hash),
            'foto_profil' => $request->foto_profil,
            'is_active' => true
        ]);

        return response()->json($data);
    }
}

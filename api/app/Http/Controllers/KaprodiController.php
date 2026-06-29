<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class KaprodiController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $kaprodis = User::with('politeknikProdi.prodi')
            ->where('role_id', 3)
            ->where('politeknik_id', $user->politeknik_id)
            ->get();

        return $this->successResponse($kaprodis, 'Berhasil mengambil daftar kaprodi');
    }
    public function show($id)
    {
        try {

            $kaprodi = User::with([
                'politeknikProdi.prodi'
            ])
                ->where('role_id', 3)
                ->find($id);

            if (!$kaprodi) {
                return $this->errorResponse(
                    'Kaprodi tidak ditemukan',
                    404
                );
            }

            return $this->successResponse(
                $kaprodi,
                'Berhasil mengambil detail kaprodi'
            );
        } catch (\Throwable $e) {

            return $this->handleException($e);
        }
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'no_telp' => 'nullable|string|max:20',
            'password' => 'required|string|min:6',
            'prodi_id' => 'required|numeric',
        ]);

        $user = Auth::user();

        $prodi = \App\Models\Prodi::firstOrCreate(['prodi_id' => $validated['prodi_id']]);
        $politeknikProdi = \App\Models\PoliteknikProdi::firstOrCreate([
            'politeknik_id' => $user->politeknik_id,
            'prodi_id' => $prodi->prodi_id,
        ]);

        $kaprodi = User::create([
            'role_id' => 3,
            'politeknik_id' => $user->politeknik_id,
            'politeknik_prodi_id' => $prodi->prodi_id,
            'nama' => $validated['nama'],
            'email' => $validated['email'],
            'no_telp' => $validated['no_telp'],
            'password' => Hash::make($validated['password']),
            'is_active' => true,
        ]);

        return $this->successResponse($kaprodi, 'Berhasil menambahkan kaprodi', 201);
    }

    public function update(Request $request, $id)
    {
        $kaprodi = User::findOrFail($id);

        $validated = $request->validate([
            'nama' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|string|email|max:255|unique:users,email,' . $id,
            'no_telp' => 'nullable|string|max:20',
            'is_active' => 'sometimes|boolean',
            'politeknik_prodi_id'=>'required|numeric'
        ]);

        $user = Auth::user();

        if (isset($validated['politeknik_prodi_id'])) {
            $prodi = \App\Models\Prodi::firstOrCreate(['prodi_id' => $validated['politeknik_prodi_id']]);
            $politeknikProdi = \App\Models\PoliteknikProdi::firstOrCreate([
                'politeknik_id' => $user->politeknik_id,
                'prodi_id' => $prodi->prodi_id,
            ]);
            $validated['politeknik_prodi_id'] = $prodi->prodi_id;
            // unset($validated['program']);
        }

        $kaprodi->update($validated);

        return $this->successResponse($kaprodi, 'Berhasil memperbarui kaprodi');
    }

    public function destroy($id)
    {
        $kaprodi = User::findOrFail($id);
        $kaprodi->delete();
        return $this->successResponse(null, 'Berhasil menghapus kaprodi');
    }
}

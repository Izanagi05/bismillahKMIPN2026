<?php

namespace App\Http\Controllers;

use App\Models\Prodi;
use Illuminate\Http\Request;
class ProdiController extends Controller
{
    public function index()
{
    try {
        $data = Prodi::orderBy('prodi_id', 'desc')->get();

        return $this->successResponse(
            $data,
            'Data prodi berhasil diambil'
        );
    } catch (\Exception $e) {
        return $this->errorResponse($e->getMessage());
    }
}

public function show($id)
{
    try {
        $data = Prodi::find($id);

        if (!$data) {
            return $this->notFoundResponse(
                'Prodi tidak ditemukan'
            );
        }

        return $this->successResponse(
            $data,
            'Detail prodi berhasil diambil'
        );
    } catch (\Exception $e) {
        return $this->errorResponse($e->getMessage());
    }
}

public function store(Request $request)
{
    try {
        $validated = $request->validate([
            'nama' => 'required|string|max:255'
        ]);

        $data = Prodi::create($validated);

        return $this->successResponse(
            $data,
            'Prodi berhasil dibuat',
            201
        );
    } catch (\Exception $e) {
        return $this->errorResponse($e->getMessage());
    }
}

public function update(Request $request, $id)
{
    try {
        $data = Prodi::find($id);

        if (!$data) {
            return $this->notFoundResponse(
                'Prodi tidak ditemukan'
            );
        }

        $validated = $request->validate([
            'nama' => 'required|string|max:255'
        ]);

        $data->update($validated);

        return $this->successResponse(
            $data->fresh(),
            'Prodi berhasil diperbarui'
        );
    } catch (\Exception $e) {
        return $this->errorResponse($e->getMessage());
    }
}

public function destroy($id)
{
    try {
        $data = Prodi::find($id);

        if (!$data) {
            return $this->notFoundResponse(
                'Prodi tidak ditemukan'
            );
        }

        $data->delete();

        return $this->successResponse(
            null,
            'Prodi berhasil dihapus'
        );
    } catch (\Exception $e) {
        return $this->errorResponse($e->getMessage());
    }
}
}

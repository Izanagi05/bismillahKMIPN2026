<?php

namespace App\Http\Controllers;

use App\Models\Kategori;
use Illuminate\Http\Request;

class KategoriController extends Controller
{
    public function index()
    {
        return Kategori::all();
    }

    public function show($id)
    {
        $kategori = Kategori::find($id);
        if (!$kategori) {
            return $this->errorResponse('Kategori tidak ditemukan', 404);
        }
        return $this->successResponse($kategori, 'Kategori ditemukan');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama'      => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
        ]);
        $kategori = Kategori::create($validated);
        return $this->successResponse($kategori, 'Kategori berhasil ditambahkan', 201);
    }

    public function update(Request $request, $id)
    {
        $kategori = Kategori::find($id);
        if (!$kategori) {
            return $this->errorResponse('Kategori tidak ditemukan', 404);
        }
        $validated = $request->validate([
            'nama'      => 'sometimes|required|string|max:255',
            'deskripsi' => 'nullable|string',
        ]);
        $kategori->update($validated);
        return $this->successResponse($kategori, 'Kategori berhasil diperbarui');
    }

    public function destroy($id)
    {
        $kategori = Kategori::find($id);
        if (!$kategori) {
            return $this->errorResponse('Kategori tidak ditemukan', 404);
        }
        $kategori->delete();
        return $this->successResponse(null, 'Kategori berhasil dihapus');
    }
}


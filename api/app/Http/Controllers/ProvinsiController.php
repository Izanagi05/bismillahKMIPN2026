<?php

namespace App\Http\Controllers;

use App\Models\Provinsi;
use Illuminate\Http\Request;


class ProvinsiController extends Controller
{
    public function index()
    {
        $data = Provinsi::orderBy('nama')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data provinsi berhasil diambil',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        $data = Provinsi::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Provinsi tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $data
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:100|unique:provinsi,nama'
        ]);

        $data = Provinsi::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Provinsi berhasil ditambahkan',
            'data' => $data
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $data = Provinsi::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Provinsi tidak ditemukan'
            ], 404);
        }

        $validated = $request->validate([
            'nama' => 'required|string|max:100|unique:provinsi,nama,' . $id . ',provinsi_id'
        ]);

        $data->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Provinsi berhasil diperbarui',
            'data' => $data->fresh()
        ]);
    }

    public function destroy($id)
    {
        $data = Provinsi::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Provinsi tidak ditemukan'
            ], 404);
        }

        $data->delete();

        return response()->json([
            'success' => true,
            'message' => 'Provinsi berhasil dihapus'
        ]);
    }

}

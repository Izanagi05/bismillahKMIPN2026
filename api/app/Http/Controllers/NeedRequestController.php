<?php

namespace App\Http\Controllers;

use App\Models\NeedRequest;
use Illuminate\Http\Request;


class NeedRequestController extends Controller
{
    public function index()
    {
        $data = NeedRequest::orderBy('need_request_id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data need request berhasil diambil',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        $data = NeedRequest::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Need request tidak ditemukan'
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
            'nama_pengirim' => 'required|string|max:255',
            'email_pengirim' => 'required|email|max:255',
            'nomor_telepon_pengirim' => 'required|string|max:20',
            'instansi' => 'nullable|string|max:255',
            'deskripsi_masalah' => 'required|string',
            'ekspektasi_solusi' => 'required|string',
            'timeline' => 'nullable|string|max:255',
            'ringkasan_ai' => 'nullable|string',
            'status' => 'required|string|max:50'
        ]);

        $data = NeedRequest::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Need request berhasil dibuat',
            'data' => $data
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $data = NeedRequest::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Need request tidak ditemukan'
            ], 404);
        }

        $validated = $request->validate([
            'nama_pengirim' => 'required|string|max:255',
            'email_pengirim' => 'required|email|max:255',
            'nomor_telepon_pengirim' => 'required|string|max:20',
            'instansi' => 'nullable|string|max:255',
            'deskripsi_masalah' => 'required|string',
            'ekspektasi_solusi' => 'required|string',
            'timeline' => 'nullable|string|max:255',
            'ringkasan_ai' => 'nullable|string',
            'status' => 'required|string|max:50'
        ]);

        $data->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Need request berhasil diperbarui',
            'data' => $data->fresh()
        ]);
    }

    public function destroy($id)
    {
        $data = NeedRequest::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Need request tidak ditemukan'
            ], 404);
        }

        $data->delete();

        return response()->json([
            'success' => true,
            'message' => 'Need request berhasil dihapus'
        ]);
    }
}

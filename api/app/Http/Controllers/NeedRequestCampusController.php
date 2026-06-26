<?php

namespace App\Http\Controllers;

use App\Models\NeedRequestCampus;
use Illuminate\Http\Request;

class NeedRequestCampusController extends Controller
{
    public function index()
    {
        $data = NeedRequestCampus::orderByDesc('need_request_campuses_id')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil diambil',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        $data = NeedRequestCampus::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan'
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
            'need_request_id' => 'required|exists:need_requests,need_request_id',
            'politeknik_id' => 'required|exists:politeknik,politeknik_id',
            'status' => 'required|string|max:50',
            'assigned_at' => 'required|date'
        ]);

        $data = NeedRequestCampus::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Need request berhasil ditugaskan',
            'data' => $data
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $data = NeedRequestCampus::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan'
            ], 404);
        }

        $validated = $request->validate([
            'need_request_id' => 'required|exists:need_requests,need_request_id',
            'politeknik_id' => 'required|exists:politeknik,politeknik_id',
            'status' => 'required|string|max:50',
            'assigned_at' => 'required|date'
        ]);

        $data->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil diperbarui',
            'data' => $data->fresh()
        ]);
    }

    public function destroy($id)
    {
        $data = NeedRequestCampus::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan'
            ], 404);
        }

        $data->delete();

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil dihapus'
        ]);
    }
}

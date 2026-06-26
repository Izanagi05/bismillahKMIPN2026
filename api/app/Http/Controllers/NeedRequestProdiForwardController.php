<?php

namespace App\Http\Controllers;

use App\Models\NeedRequestProdiForward;
use Illuminate\Http\Request;


class NeedRequestProdiForwardController extends Controller
{
    public function index()
    {
        $data = NeedRequestProdiForward::orderByDesc('forward_id')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data berhasil diambil',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        $data = NeedRequestProdiForward::find($id);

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
            'politeknik_prodi_id' => 'required|exists:politeknik_prodi,politeknik_prodi_id',
            'forwarded_by_user_id' => 'required|exists:users,user_id',
            'status' => 'required|in:forwarded,accepted,rejected,in_review,completed',
            'forwarded_at' => 'required|date'
        ]);

        $data = NeedRequestProdiForward::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Need request berhasil diteruskan ke program studi',
            'data' => $data
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $data = NeedRequestProdiForward::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan'
            ], 404);
        }

        $validated = $request->validate([
            'need_request_id' => 'required|exists:need_requests,need_request_id',
            'politeknik_prodi_id' => 'required|exists:politeknik_prodi,politeknik_prodi_id',
            'forwarded_by_user_id' => 'required|exists:users,user_id',
            'status' => 'required|in:forwarded,accepted,rejected,in_review,completed',
            'forwarded_at' => 'required|date'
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
        $data = NeedRequestProdiForward::find($id);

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

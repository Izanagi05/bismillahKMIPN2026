<?php

namespace App\Http\Controllers;

use App\Models\ProjectMedia;
use Illuminate\Http\Request;


class ProjectMediaController extends Controller
{
    public function index()
    {
        $data = ProjectMedia::orderByDesc('media_id')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data media berhasil diambil',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        $data = ProjectMedia::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Media tidak ditemukan'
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
            'project_id' => 'required|exists:projects,project_id',
            'media_type' => 'required|string|max:50',
            'media_url' => 'required|string'
        ]);

        $data = ProjectMedia::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Media berhasil ditambahkan',
            'data' => $data
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $data = ProjectMedia::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Media tidak ditemukan'
            ], 404);
        }

        $validated = $request->validate([
            'project_id' => 'required|exists:projects,project_id',
            'media_type' => 'required|string|max:50',
            'media_url' => 'required|string'
        ]);

        $data->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Media berhasil diperbarui',
            'data' => $data->fresh()
        ]);
    }

    public function destroy($id)
    {
        $data = ProjectMedia::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Media tidak ditemukan'
            ], 404);
        }

        $data->delete();

        return response()->json([
            'success' => true,
            'message' => 'Media berhasil dihapus'
        ]);
    }
}

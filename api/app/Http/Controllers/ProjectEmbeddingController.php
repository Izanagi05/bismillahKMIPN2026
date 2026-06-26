<?php

namespace App\Http\Controllers;

use App\Models\ProjectEmbedding;
use Illuminate\Http\Request;


class ProjectEmbeddingController extends Controller
{
    public function index()
    {
        $data = ProjectEmbedding::orderBy('embedding_id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data embedding berhasil diambil',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        $data = ProjectEmbedding::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Embedding tidak ditemukan'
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
            'nama_model' => 'required|string|max:100',
            'embedding' => 'required',
            'dimensi' => 'required|integer|min:1',
            'content_hash' => 'required|string|max:255'
        ]);

        $data = ProjectEmbedding::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Embedding berhasil disimpan',
            'data' => $data
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $data = ProjectEmbedding::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Embedding tidak ditemukan'
            ], 404);
        }

        $validated = $request->validate([
            'project_id' => 'required|exists:projects,project_id',
            'nama_model' => 'required|string|max:100',
            'embedding' => 'required',
            'dimensi' => 'required|integer|min:1',
            'content_hash' => 'required|string|max:255'
        ]);

        $data->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Embedding berhasil diperbarui',
            'data' => $data->fresh()
        ]);
    }

    public function destroy($id)
    {
        $data = ProjectEmbedding::find($id);
        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Embedding tidak ditemukan'
            ], 404);
        }
        $data->delete();
        return response()->json([
            'success' => true,
            'message' => 'Embedding berhasil dihapus'
        ]);
    }
}

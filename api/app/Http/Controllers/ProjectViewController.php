<?php

namespace App\Http\Controllers;

use App\Models\ProjectView;
use Illuminate\Http\Request;

class ProjectViewController extends Controller
{
    public function index()
    {
        $data = ProjectView::orderBy('view_id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data view berhasil diambil',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        $data = ProjectView::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'View tidak ditemukan'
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
            'visitor_token' => 'required|string|max:255',
            'ip_address' => 'nullable|string|max:100'
        ]);

        $data = ProjectView::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'View berhasil dicatat',
            'data' => $data
        ], 201);
    }

    public function destroy($id)
    {
        $data = ProjectView::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'View tidak ditemukan'
            ], 404);
        }
        $data->delete();

        return response()->json([
            'success' => true,
            'message' => 'View berhasil dihapus'
        ]);
    }
}

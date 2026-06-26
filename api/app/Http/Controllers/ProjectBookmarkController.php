<?php

namespace App\Http\Controllers;

use App\Models\ProjectBookmark;
use Illuminate\Http\Request;


class ProjectBookmarkController extends Controller
{
    public function index()
    {
        $data = ProjectBookmark::orderBy('bookmark_id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data bookmark berhasil diambil',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        $data = ProjectBookmark::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Bookmark tidak ditemukan'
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
            'visitor_token' => 'required|string|max:255'
        ]);

        $existing = ProjectBookmark::where('project_id', $validated['project_id'])
            ->where('visitor_token', $validated['visitor_token'])
            ->first();

        if ($existing) {
            return response()->json([
                'success' => false,
                'message' => 'Project sudah di-bookmark'
            ], 409);
        }

        $data = ProjectBookmark::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Bookmark berhasil ditambahkan',
            'data' => $data
        ], 201);
    }

    public function destroy($id)
    {
        $data = ProjectBookmark::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Bookmark tidak ditemukan'
            ], 404);
        }

        $data->delete();

        return response()->json([
            'success' => true,
            'message' => 'Bookmark berhasil dihapus'
        ]);
    }
}

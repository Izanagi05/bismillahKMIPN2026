<?php

namespace App\Http\Controllers;

use App\Models\ProjectMember;
use Illuminate\Http\Request;

class ProjectMemberController extends Controller
{
    public function index()
    {
        $data = ProjectMember::orderBy('member_id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data anggota proyek berhasil diambil',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        $data = ProjectMember::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Anggota proyek tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Detail anggota proyek',
            'data' => $data
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'project_id' => 'required|exists:projects,project_id',
            'nama' => 'required|string|max:255',
            'peran' => 'required|string|max:100',
            'tanggung_jawab' => 'required|string|max:255'
        ]);

        $data = ProjectMember::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Anggota proyek berhasil ditambahkan',
            'data' => $data
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $data = ProjectMember::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Anggota proyek tidak ditemukan'
            ], 404);
        }

        $validated = $request->validate([
            'project_id' => 'required|exists:projects,project_id',
            'nama' => 'required|string|max:255',
            'peran' => 'required|string|max:100',
            'tanggung_jawab' => 'required|string|max:255'
        ]);

        $data->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Anggota proyek berhasil diperbarui',
            'data' => $data->fresh()
        ]);
    }

    public function destroy($id)
    {
        $data = ProjectMember::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Anggota proyek tidak ditemukan'
            ], 404);
        }

        $data->delete();

        return response()->json([
            'success' => true,
            'message' => 'Anggota proyek berhasil dihapus'
        ]);
    }
}

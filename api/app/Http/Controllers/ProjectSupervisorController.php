<?php

namespace App\Http\Controllers;

use App\Models\ProjectSupervisor;
use Illuminate\Http\Request;


class ProjectSupervisorController extends Controller
{
    public function index()
    {
        $data = ProjectSupervisor::orderBy('supervisor_id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data dosen pembimbing berhasil diambil',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        $data = ProjectSupervisor::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Dosen pembimbing tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Detail dosen pembimbing',
            'data' => $data
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'project_id' => 'required|exists:projects,project_id',
            'nama_dosen' => 'required|string|max:255'
        ]);

        $data = ProjectSupervisor::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Dosen pembimbing berhasil ditambahkan',
            'data' => $data
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $data = ProjectSupervisor::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Dosen pembimbing tidak ditemukan'
            ], 404);
        }

        $validated = $request->validate([
            'project_id' => 'required|exists:projects,project_id',
            'nama_dosen' => 'required|string|max:255'
        ]);

        $data->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Dosen pembimbing berhasil diperbarui',
            'data' => $data->fresh()
        ]);
    }

    public function destroy($id)
    {
        $data = ProjectSupervisor::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Dosen pembimbing tidak ditemukan'
            ], 404);
        }
        $data->delete();

        return response()->json([
            'success' => true,
            'message' => 'Dosen pembimbing berhasil dihapus'
        ]);
    }
}

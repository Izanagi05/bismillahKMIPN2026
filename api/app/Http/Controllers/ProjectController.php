<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
   public function index()
{
    try {
        $data = Project::orderBy('project_id', 'desc')
            ->limit(20)
            ->get();

        return $this->successResponse(
            $data,
            'Data project berhasil diambil'
        );
    } catch (\Exception $e) {
        return $this->errorResponse($e->getMessage());
    }
}

public function show($id)
{
    try {
        $data = Project::find($id);

        if (!$data) {
            return $this->notFoundResponse(
                'Project tidak ditemukan'
            );
        }

        return $this->successResponse(
            $data,
            'Detail project berhasil diambil'
        );
    } catch (\Exception $e) {
        return $this->errorResponse($e->getMessage());
    }
}

public function store(Request $request)
{
    try {
        $validated = $request->validate([
            'politeknik_prodi_id' => 'required|exists:politeknik_prodis,politeknik_prodi_id',
            'kategori_id' => 'required|exists:kategoris,kategori_id',
            'judul' => 'required|string|max:255',
            'deskripsi_singkat' => 'required|string',
            'deskripsi_detail' => 'required|string',
            'thumbnail_url' => 'nullable|string',
            'demo_url' => 'nullable|string',
            'dokumentasi_url' => 'nullable|string',
            'repository_url' => 'nullable|string',
            'jumlah_dilihat' => 'nullable|integer|min:0',
            'jumlah_bookmark' => 'nullable|integer|min:0',
            'is_published' => 'nullable|boolean',
        ]);

        $data = Project::create($validated);

        return $this->successResponse(
            $data,
            'Project berhasil dibuat',
            201
        );
    } catch (\Exception $e) {
        return $this->errorResponse($e->getMessage());
    }
}

public function update(Request $request, $id)
{
    try {
        $data = Project::find($id);

        if (!$data) {
            return $this->notFoundResponse(
                'Project tidak ditemukan'
            );
        }

        $validated = $request->validate([
            'politeknik_prodi_id' => 'required|exists:politeknik_prodis,politeknik_prodi_id',
            'kategori_id' => 'required|exists:kategoris,kategori_id',
            'judul' => 'required|string|max:255',
            'deskripsi_singkat' => 'required|string',
            'deskripsi_detail' => 'required|string',
            'thumbnail_url' => 'nullable|string',
            'demo_url' => 'nullable|string',
            'dokumentasi_url' => 'nullable|string',
            'repository_url' => 'nullable|string',
            'jumlah_dilihat' => 'nullable|integer|min:0',
            'jumlah_bookmark' => 'nullable|integer|min:0',
            'is_published' => 'nullable|boolean',
        ]);

        $data->update($validated);

        return $this->successResponse(
            $data->fresh(),
            'Project berhasil diperbarui'
        );
    } catch (\Exception $e) {
        return $this->errorResponse($e->getMessage());
    }
}

public function destroy($id)
{
    try {
        $data = Project::find($id);

        if (!$data) {
            return $this->notFoundResponse(
                'Project tidak ditemukan'
            );
        }

        $data->delete();

        return $this->successResponse(
            null,
            'Project berhasil dihapus'
        );
    } catch (\Exception $e) {
        return $this->errorResponse($e->getMessage());
    }
}
}

<?php

namespace App\Http\Controllers;

use App\Models\ProjectMember;
use Illuminate\Http\Request;

class ProjectMemberController extends Controller
{
     public function index()
    {
        try {
            $data = ProjectMember::orderByDesc('member_id')->get();

            return $this->successResponse(
                $data,
                'Data anggota proyek berhasil diambil'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function show($id)
    {
        try {
            $data = ProjectMember::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Anggota proyek tidak ditemukan',
                    404
                );
            }

            return $this->successResponse(
                $data,
                'Detail anggota proyek berhasil diambil'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'project_id' => 'required|exists:projects,project_id',
                'nama' => 'required|string|max:255',
                'peran' => 'required|string|max:100',
                'tanggung_jawab' => 'required|string|max:255'
            ]);

            $data = ProjectMember::create($validated);

            return $this->successResponse(
                $data,
                'Anggota proyek berhasil ditambahkan',
                201
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $data = ProjectMember::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Anggota proyek tidak ditemukan',
                    404
                );
            }

            $validated = $request->validate([
                'project_id' => 'required|exists:projects,project_id',
                'nama' => 'required|string|max:255',
                'peran' => 'required|string|max:100',
                'tanggung_jawab' => 'required|string|max:255'
            ]);

            $data->update($validated);

            return $this->successResponse(
                $data->fresh(),
                'Anggota proyek berhasil diperbarui'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function destroy($id)
    {
        try {
            $data = ProjectMember::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Anggota proyek tidak ditemukan',
                    404
                );
            }

            $data->delete();

            return $this->successResponse(
                null,
                'Anggota proyek berhasil dihapus'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }
}

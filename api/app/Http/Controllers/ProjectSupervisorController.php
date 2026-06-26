<?php

namespace App\Http\Controllers;

use App\Models\ProjectSupervisor;
use Illuminate\Http\Request;


class ProjectSupervisorController extends Controller
{
     public function index()
    {
        try {
            $data = ProjectSupervisor::orderByDesc('supervisor_id')->get();

            return $this->successResponse(
                $data,
                'Data dosen pembimbing berhasil diambil'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function show($id)
    {
        try {
            $data = ProjectSupervisor::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Dosen pembimbing tidak ditemukan',
                    404
                );
            }

            return $this->successResponse(
                $data,
                'Detail dosen pembimbing berhasil diambil'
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
                'nama_dosen' => 'required|string|max:255'
            ]);

            $data = ProjectSupervisor::create($validated);

            return $this->successResponse(
                $data,
                'Dosen pembimbing berhasil ditambahkan',
                201
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $data = ProjectSupervisor::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Dosen pembimbing tidak ditemukan',
                    404
                );
            }

            $validated = $request->validate([
                'project_id' => 'required|exists:projects,project_id',
                'nama_dosen' => 'required|string|max:255'
            ]);

            $data->update($validated);

            return $this->successResponse(
                $data->fresh(),
                'Dosen pembimbing berhasil diperbarui'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function destroy($id)
    {
        try {
            $data = ProjectSupervisor::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Dosen pembimbing tidak ditemukan',
                    404
                );
            }

            $data->delete();

            return $this->successResponse(
                null,
                'Dosen pembimbing berhasil dihapus'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }
}

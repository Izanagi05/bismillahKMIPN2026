<?php

namespace App\Http\Controllers;

use App\Models\ProjectMedia;
use Illuminate\Http\Request;


class ProjectMediaController extends Controller
{
    public function index()
    {
        try {
            $data = ProjectMedia::orderByDesc('media_id')
                ->get();

            return $this->successResponse(
                $data,
                'Data media berhasil diambil'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function show($id)
    {
        try {
            $data = ProjectMedia::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Media tidak ditemukan',
                    404
                );
            }

            return $this->successResponse(
                $data,
                'Detail media berhasil diambil'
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
                'media_type' => 'required|string|max:50',
                'media_url' => 'required|string'
            ]);

            $data = ProjectMedia::create($validated);

            return $this->successResponse(
                $data,
                'Media berhasil ditambahkan',
                201
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $data = ProjectMedia::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Media tidak ditemukan',
                    404
                );
            }

            $validated = $request->validate([
                'project_id' => 'required|exists:projects,project_id',
                'media_type' => 'required|string|max:50',
                'media_url' => 'required|string'
            ]);

            $data->update($validated);

            return $this->successResponse(
                $data->fresh(),
                'Media berhasil diperbarui'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function destroy($id)
    {
        try {
            $data = ProjectMedia::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Media tidak ditemukan',
                    404
                );
            }

            $data->delete();

            return $this->successResponse(
                null,
                'Media berhasil dihapus'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }
}

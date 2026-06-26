<?php

namespace App\Http\Controllers;

use App\Models\ProjectEmbedding;
use Illuminate\Http\Request;


class ProjectEmbeddingController extends Controller
{

    public function index()
    {
        try {
            $data = ProjectEmbedding::orderByDesc('embedding_id')
                ->get();

            return $this->successResponse(
                $data,
                'Data embedding berhasil diambil'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function show($id)
    {
        try {
            $data = ProjectEmbedding::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Embedding tidak ditemukan',
                    404
                );
            }

            return $this->successResponse(
                $data,
                'Detail embedding berhasil diambil'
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
                'nama_model' => 'required|string|max:100',
                'embedding' => 'required',
                'dimensi' => 'required|integer|min:1',
                'content_hash' => 'required|string|max:255'
            ]);

            $data = ProjectEmbedding::create($validated);

            return $this->successResponse(
                $data,
                'Embedding berhasil disimpan',
                201
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $data = ProjectEmbedding::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Embedding tidak ditemukan',
                    404
                );
            }

            $validated = $request->validate([
                'project_id' => 'required|exists:projects,project_id',
                'nama_model' => 'required|string|max:100',
                'embedding' => 'required',
                'dimensi' => 'required|integer|min:1',
                'content_hash' => 'required|string|max:255'
            ]);

            $data->update($validated);

            return $this->successResponse(
                $data->fresh(),
                'Embedding berhasil diperbarui'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function destroy($id)
    {
        try {
            $data = ProjectEmbedding::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Embedding tidak ditemukan',
                    404
                );
            }

            $data->delete();

            return $this->successResponse(
                null,
                'Embedding berhasil dihapus'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }
}


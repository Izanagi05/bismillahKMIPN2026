<?php

namespace App\Http\Controllers;

use App\Models\ProjectView;
use Illuminate\Http\Request;

class ProjectViewController extends Controller
{
    public function index()
    {
        try {
            $data = ProjectView::orderByDesc('view_id')->get();

            return $this->successResponse(
                $data,
                'Data view berhasil diambil'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function show($id)
    {
        try {
            $data = ProjectView::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'View tidak ditemukan',
                    404
                );
            }

            return $this->successResponse(
                $data,
                'Detail view berhasil diambil'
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
                'visitor_token' => 'required|string|max:255',
                'ip_address' => 'nullable|string|max:100'
            ]);

            $data = ProjectView::create($validated);

            return $this->successResponse(
                $data,
                'View berhasil dicatat',
                201
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function destroy($id)
    {
        try {
            $data = ProjectView::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'View tidak ditemukan',
                    404
                );
            }

            $data->delete();

            return $this->successResponse(
                null,
                'View berhasil dihapus'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }
}

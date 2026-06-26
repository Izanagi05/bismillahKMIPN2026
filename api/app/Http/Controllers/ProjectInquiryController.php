<?php

namespace App\Http\Controllers;

use App\Models\ProjectInquiry;
use Illuminate\Http\Request;


class ProjectInquiryController extends Controller
{
     public function index()
    {
        try {
            $data = ProjectInquiry::orderByDesc('inquiry_id')
                ->get();

            return $this->successResponse(
                $data,
                'Data inquiry berhasil diambil'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function show($id)
    {
        try {
            $data = ProjectInquiry::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Inquiry tidak ditemukan',
                    404
                );
            }

            return $this->successResponse(
                $data,
                'Detail inquiry berhasil diambil'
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
                'nama_pengirim' => 'required|string|max:255',
                'email_pengirim' => 'required|email|max:255',
                'nomor_telepon_pengirim' => 'nullable|string|max:20',
                'instansi' => 'nullable|string|max:255',
                'pesan' => 'required|string',
                'status' => 'required|string|max:50'
            ]);

            $data = ProjectInquiry::create($validated);

            return $this->successResponse(
                $data,
                'Inquiry berhasil dikirim',
                201
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $data = ProjectInquiry::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Inquiry tidak ditemukan',
                    404
                );
            }

            $validated = $request->validate([
                'project_id' => 'required|exists:projects,project_id',
                'nama_pengirim' => 'required|string|max:255',
                'email_pengirim' => 'required|email|max:255',
                'nomor_telepon_pengirim' => 'nullable|string|max:20',
                'instansi' => 'nullable|string|max:255',
                'pesan' => 'required|string',
                'status' => 'required|string|max:50'
            ]);

            $data->update($validated);

            return $this->successResponse(
                $data->fresh(),
                'Inquiry berhasil diperbarui'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function destroy($id)
    {
        try {
            $data = ProjectInquiry::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Inquiry tidak ditemukan',
                    404
                );
            }

            $data->delete();

            return $this->successResponse(
                null,
                'Inquiry berhasil dihapus'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }
}

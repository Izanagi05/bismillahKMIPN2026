<?php

namespace App\Http\Controllers;

use App\Models\NeedRequest;
use Illuminate\Http\Request;


class NeedRequestController extends Controller
{
    public function index()
{
    try {

        $data = NeedRequest::orderBy(
            'need_request_id',
            'desc'
        )->get();

        return $this->successResponse(
            $data,
            'Data need request berhasil diambil'
        );

    } catch (\Throwable $e) {

        return $this->handleException($e);

    }
}

public function show($id)
{
    try {

        $data = NeedRequest::find($id);

        if (!$data) {
            return $this->errorResponse(
                'Need request tidak ditemukan',
                404
            );
        }

        return $this->successResponse(
            $data,
            'Detail need request berhasil diambil'
        );

    } catch (\Throwable $e) {

        return $this->handleException($e);

    }
}

public function store(Request $request)
{
    try {

        $validated = $request->validate([
            'nama_pengirim' => 'required|string|max:255',
            'email_pengirim' => 'required|email|max:255',
            'nomor_telepon_pengirim' => 'required|string|max:20',
            'instansi' => 'nullable|string|max:255',
            'deskripsi_masalah' => 'required|string',
            'ekspektasi_solusi' => 'required|string',
            'timeline' => 'nullable|string|max:255',
            'ringkasan_ai' => 'nullable|string',
            'status' => 'required|string|max:50'
        ]);

        $data = NeedRequest::create($validated);

        return $this->successResponse(
            $data,
            'Need request berhasil dibuat',
            201
        );

    } catch (\Throwable $e) {

        return $this->handleException($e);

    }
}

public function update(Request $request, $id)
{
    try {

        $data = NeedRequest::find($id);

        if (!$data) {
            return $this->errorResponse(
                'Need request tidak ditemukan',
                404
            );
        }

        $validated = $request->validate([
            'nama_pengirim' => 'required|string|max:255',
            'email_pengirim' => 'required|email|max:255',
            'nomor_telepon_pengirim' => 'required|string|max:20',
            'instansi' => 'nullable|string|max:255',
            'deskripsi_masalah' => 'required|string',
            'ekspektasi_solusi' => 'required|string',
            'timeline' => 'nullable|string|max:255',
            'ringkasan_ai' => 'nullable|string',
            'status' => 'required|string|max:50'
        ]);

        $data->update($validated);

        return $this->successResponse(
            $data->fresh(),
            'Need request berhasil diperbarui'
        );

    } catch (\Throwable $e) {

        return $this->handleException($e);

    }
}

public function destroy($id)
{
    try {

        $data = NeedRequest::find($id);

        if (!$data) {
            return $this->errorResponse(
                'Need request tidak ditemukan',
                404
            );
        }

        $data->delete();

        return $this->successResponse(
            null,
            'Need request berhasil dihapus'
        );

    } catch (\Throwable $e) {

        return $this->handleException($e);

    }
}
}

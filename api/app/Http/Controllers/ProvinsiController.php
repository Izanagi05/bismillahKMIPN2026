<?php

namespace App\Http\Controllers;

use App\Models\Provinsi;
use Illuminate\Http\Request;


class ProvinsiController extends Controller
{
     public function index()
    {
        try {
            $data = Provinsi::orderBy('nama')->get();

            return $this->successResponse(
                $data,
                'Data provinsi berhasil diambil'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function show($id)
    {
        try {
            $data = Provinsi::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Provinsi tidak ditemukan',
                    404
                );
            }

            return $this->successResponse(
                $data,
                'Detail provinsi berhasil diambil'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'nama' => 'required|string|max:100|unique:provinsis,nama'
            ]);

            $data = Provinsi::create($validated);

            return $this->successResponse(
                $data,
                'Provinsi berhasil ditambahkan',
                201
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $data = Provinsi::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Provinsi tidak ditemukan',
                    404
                );
            }

            $validated = $request->validate([
                'nama' => 'required|string|max:100|unique:provinsis,nama,' . $id . ',provinsi_id'
            ]);

            $data->update($validated);

            return $this->successResponse(
                $data->fresh(),
                'Provinsi berhasil diperbarui'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }

    public function destroy($id)
    {
        try {
            $data = Provinsi::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Provinsi tidak ditemukan',
                    404
                );
            }

            $data->delete();

            return $this->successResponse(
                null,
                'Provinsi berhasil dihapus'
            );
        } catch (\Throwable $e) {
            return $this->exceptionResponse($e);
        }
    }
}

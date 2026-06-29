<?php

namespace App\Http\Controllers;

use App\Models\Politeknik;
use Illuminate\Http\Request;

class PoliteknikController extends Controller
{
    public function index()
    {
        try {

            $data = Politeknik::all();

            return $this->successResponse(
                $data,
                'Data politeknik berhasil diambil'
            );
        } catch (\Throwable $e) {

            return $this->handleException($e);
        }
    }

    public function store(Request $request)
    {
        try {

            $validated = $request->validate([
                'nama' => 'required|string|max:255',
                'logo_url' => 'nullable|string',
                'website_url' => 'nullable|url'
            ]);

            $data = Politeknik::create($validated);

            return $this->successResponse(
                $data,
                'Politeknik berhasil ditambahkan',
                201
            );
        } catch (\Throwable $e) {

            return $this->handleException($e);
        }
    }

    public function show($id)
    {
        try {

            $data = Politeknik::with(['prodis'])->find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Politeknik tidak ditemukan',
                    404
                );
            }

            return $this->successResponse(
                $data,
                'Detail politeknik berhasil diambil'
            );
        } catch (\Throwable $e) {

            return $this->handleException($e);
        }
    }

    public function update(Request $request, $id)
    {
        try {

            $data = Politeknik::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Politeknik tidak ditemukan',
                    404
                );
            }

            $validated = $request->validate([
                'nama' => 'required|string|max:255',
                'logo_url' => 'nullable|string',
                'website_url' => 'nullable|url'
            ]);

            $data->update($validated);

            return $this->successResponse(
                $data->fresh(),
                'Politeknik berhasil diperbarui'
            );
        } catch (\Throwable $e) {

            return $this->handleException($e);
        }
    }

    public function destroy($id)
    {
        try {

            $data = Politeknik::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Politeknik tidak ditemukan',
                    404
                );
            }

            $data->delete();

            return $this->successResponse(
                null,
                'Politeknik berhasil dihapus'
            );
        } catch (\Throwable $e) {
            return $this->handleException($e);
        }
    }
}

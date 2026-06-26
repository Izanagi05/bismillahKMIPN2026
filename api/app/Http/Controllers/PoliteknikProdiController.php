<?php

namespace App\Http\Controllers;

use App\Models\PoliteknikProdi;
use Illuminate\Http\Request;
class PoliteknikProdiController extends Controller
{
  public function index()
{
    try {

        $data = PoliteknikProdi::all();

        return $this->successResponse(
            $data,
            'Data relasi politeknik prodi berhasil diambil'
        );

    } catch (\Throwable $e) {

        return $this->handleException($e);

    }
}

public function show($id)
{
    try {

        $data = PoliteknikProdi::find($id);

        if (!$data) {
            return $this->errorResponse(
                'Relasi politeknik prodi tidak ditemukan',
                404
            );
        }

        return $this->successResponse(
            $data,
            'Detail relasi berhasil diambil'
        );

    } catch (\Throwable $e) {

        return $this->handleException($e);

    }
}

public function store(Request $request)
{
    try {

        $validated = $request->validate([
            'politeknik_id' => 'required|exists:politeknik,politeknik_id',
            'prodi_id' => 'required|exists:prodi,prodi_id'
        ]);

        $data = PoliteknikProdi::create($validated);

        return $this->successResponse(
            $data,
            'Relasi politeknik prodi berhasil ditambahkan',
            201
        );

    } catch (\Throwable $e) {

        return $this->handleException($e);

    }
}

public function update(Request $request, $id)
{
    try {

        $data = PoliteknikProdi::find($id);

        if (!$data) {
            return $this->errorResponse(
                'Relasi politeknik prodi tidak ditemukan',
                404
            );
        }

        $validated = $request->validate([
            'politeknik_id' => 'required|exists:politeknik,politeknik_id',
            'prodi_id' => 'required|exists:prodi,prodi_id'
        ]);

        $data->update($validated);

        return $this->successResponse(
            $data->fresh(),
            'Relasi politeknik prodi berhasil diperbarui'
        );

    } catch (\Throwable $e) {

        return $this->handleException($e);

    }
}

public function destroy($id)
{
    try {

        $data = PoliteknikProdi::find($id);

        if (!$data) {
            return $this->errorResponse(
                'Relasi politeknik prodi tidak ditemukan',
                404
            );
        }

        $data->delete();

        return $this->successResponse(
            null,
            'Relasi politeknik prodi berhasil dihapus'
        );

    } catch (\Throwable $e) {

        return $this->handleException($e);

    }
}
}

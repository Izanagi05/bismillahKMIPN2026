<?php

namespace App\Http\Controllers;

use App\Models\NeedRequestCampus;
use Illuminate\Http\Request;

class NeedRequestCampusController extends Controller
{
     public function index()
    {
        try {

            $data = NeedRequestCampus::orderByDesc(
                'need_request_campuses_id'
            )->get();

            return $this->successResponse(
                $data,
                'Data berhasil diambil'
            );

        } catch (\Throwable $e) {

            return $this->handleException($e);

        }
    }

    public function show($id)
    {
        try {

            $data = NeedRequestCampus::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Data tidak ditemukan',
                    404
                );
            }

            return $this->successResponse(
                $data,
                'Detail data berhasil diambil'
            );

        } catch (\Throwable $e) {

            return $this->handleException($e);

        }
    }

    public function store(Request $request)
    {
        try {

            $validated = $request->validate([
                'need_request_id' => 'required|exists:need_requests,need_request_id',
                'politeknik_id' => 'required|exists:politeknik,politeknik_id',
                'status' => 'required|string|max:50',
                'assigned_at' => 'required|date'
            ]);

            $data = NeedRequestCampus::create($validated);

            return $this->successResponse(
                $data,
                'Need request berhasil ditugaskan',
                201
            );

        } catch (\Throwable $e) {

            return $this->handleException($e);

        }
    }

    public function update(Request $request, $id)
    {
        try {

            $data = NeedRequestCampus::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Data tidak ditemukan',
                    404
                );
            }

            $validated = $request->validate([
                'need_request_id' => 'required|exists:need_requests,need_request_id',
                'politeknik_id' => 'required|exists:politeknik,politeknik_id',
                'status' => 'required|string|max:50',
                'assigned_at' => 'required|date'
            ]);

            $data->update($validated);

            return $this->successResponse(
                $data->fresh(),
                'Data berhasil diperbarui'
            );

        } catch (\Throwable $e) {

            return $this->handleException($e);

        }
    }

    public function destroy($id)
    {
        try {

            $data = NeedRequestCampus::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Data tidak ditemukan',
                    404
                );
            }

            $data->delete();

            return $this->successResponse(
                null,
                'Data berhasil dihapus'
            );
        } catch (\Throwable $e) {
            return $this->handleException($e);
        }
    }
}

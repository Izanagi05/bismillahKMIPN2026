<?php

namespace App\Http\Controllers;

use App\Models\NeedRequestProdiForward;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class NeedRequestProdiForwardController extends Controller
{
 public function index()
    {
        try {

            $data = NeedRequestProdiForward::orderByDesc(
                'forward_id'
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

            $data = NeedRequestProdiForward::find($id);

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
                'politeknik_prodi_id' => 'required|exists:politeknik_prodi,politeknik_prodi_id',
                'forwarded_by_user_id' => 'nullable|exists:users,id',
                'status' => 'required|in:forwarded,accepted,rejected,in_review,completed',
                'forwarded_at' => 'required|date'
            ]);
               $user = Auth::user();
               $validated['forwarded_by_user_id'] = $user->id;
            $data = NeedRequestProdiForward::create($validated);

            return $this->successResponse(
                $data,
                'Need request berhasil diteruskan ke program studi',
                201
            );

        } catch (\Throwable $e) {

            return $this->handleException($e);

        }
    }

    public function update(Request $request, $id)
    {
        try {

            $data = NeedRequestProdiForward::find($id);

            if (!$data) {
                return $this->errorResponse(
                    'Data tidak ditemukan',
                    404
                );
            }

            $validated = $request->validate([
                'need_request_id' => 'required|exists:need_requests,need_request_id',
                'politeknik_prodi_id' => 'required|exists:politeknik_prodi,politeknik_prodi_id',
                'forwarded_by_user_id' => 'nullable|exists:users,id',
                'status' => 'required|in:forwarded,accepted,rejected,in_review,completed',
                'forwarded_at' => 'required|date'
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

            $data = NeedRequestProdiForward::find($id);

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

<?php

namespace App\Http\Controllers;

use App\Models\NeedRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class NeedRequestController extends Controller
{
    public function analyzeNeed(Request $request)
{
    $validated = $request->validate([
        'deskripsi_masalah' => 'required|string|max:5000',
        'ekspektasi_solusi' => 'required|string|max:5000',
        'timeline' => 'nullable|string|max:255',
        'instansi' => 'nullable|string|max:255'
    ]);

    $payload = [
        'deskripsi_masalah' =>
            $validated['deskripsi_masalah'],

        'ekspektasi_solusi' =>
            $validated['ekspektasi_solusi'],

        'timeline' =>
            $validated['timeline'] ?? null,

        'instansi' =>
            $validated['instansi'] ?? null,
    ];

    $response = Http::timeout(60)
        ->post(
            'http://127.0.0.1:8001/need/process',
            $payload
        );

    if ($response->failed()) {

        return response()->json([
            'status' => 'error',
            'message' => 'AI service error',
            'detail' => $response->body()
        ], 500);
    }

    $aiData = $response->json();

    if (
        isset($aiData['data']['error'])
    ) {

        return response()->json([
            'status' => 'error',
            'message' => 'Failed to process need request',
            'detail' => $aiData['data']
        ], 500);
    }

    return response()->json([
        'status' => 'success',

        'structured_need' =>
            $aiData['data']['structured_need'] ?? null,

        'sdg_results' =>
            $aiData['data']['sdg_results'] ?? [],

        'sdg_query' =>
            $aiData['data']['sdg_query'] ?? ''
    ]);
}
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
        $response = $data->toArray();
        $response['analysis'] = null;
        if (!empty($data->ringkasan_ai)) {
            $decoded = json_decode(
                $data->ringkasan_ai,
                true
            );
            if (json_last_error() === JSON_ERROR_NONE) {
                $response['analysis'] = $decoded;
            }
        }
        unset($response['ringkasan_ai']);
        return $this->successResponse(
            $response,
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
        ]);
        $validated['status'] = 'pending';
        try {
            $response = Http::timeout(60)
                ->post(
                    'http://127.0.0.1:8001/need/process',
                    [
                        'deskripsi_masalah' =>
                            $validated['deskripsi_masalah'],
                        'ekspektasi_solusi' =>
                            $validated['ekspektasi_solusi'],
                        'instansi' =>
                            $validated['instansi'] ?? null
                    ]
                );
            if ($response->successful()) {
                $aiData = $response->json();
                $validated['ringkasan_ai'] = json_encode([
                    'structured_need' =>
                        $aiData['data']['structured_need'] ?? null,
                    'sdg_results' =>
                        $aiData['data']['sdg_results'] ?? [],
                    'sdg_query' =>
                        $aiData['data']['sdg_query'] ?? ''
                ], JSON_UNESCAPED_UNICODE);
            } else {
                $validated['ringkasan_ai'] = null;
            }
        } catch (\Throwable $e) {
            // kalau AI service mati, request tetap disimpan
            $validated['ringkasan_ai'] = null;
        }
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

<?php

namespace App\Http\Controllers;

use App\Models\ProjectInquiry;
use Illuminate\Http\Request;


class ProjectInquiryController extends Controller
{
    public function kaprodiIndex(Request $request)
    {
        $user = auth('api')->user();
        if (!$user) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $data = ProjectInquiry::with('project')
            ->whereHas('project', function ($query) use ($user) {
                $query->where('politeknik_prodi_id', $user->politeknik_prodi_id);
            })
            ->orderBy('inquiry_id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data inquiry berhasil diambil',
            'data' => $data
        ]);
    }

    public function index()
    {
        $data = ProjectInquiry::with('project')->orderBy('inquiry_id', 'desc')->get();

        return response()->json([
            'success' => true,
            'message' => 'Data inquiry berhasil diambil',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        $data = ProjectInquiry::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Inquiry tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Detail inquiry',
            'data' => $data
        ]);
    }

    public function store(Request $request)
    {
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

        return response()->json([
            'success' => true,
            'message' => 'Inquiry berhasil dikirim',
            'data' => $data
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $data = ProjectInquiry::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Inquiry tidak ditemukan'
            ], 404);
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

        return response()->json([
            'success' => true,
            'message' => 'Inquiry berhasil diperbarui',
            'data' => $data->fresh()
        ]);
    }

    public function destroy($id)
    {
        $data = ProjectInquiry::find($id);

        if (!$data) {
            return response()->json([
                'success' => false,
                'message' => 'Inquiry tidak ditemukan'
            ], 404);
        }

        $data->delete();

        return response()->json([
            'success' => true,
            'message' => 'Inquiry berhasil dihapus'
        ]);
    }
}

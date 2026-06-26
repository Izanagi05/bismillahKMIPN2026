<?php

namespace App\Http\Controllers;

use App\Models\SystemSetting;
use Illuminate\Http\Request;

class SystemSettingController extends Controller
{
    public function index()
    {
        $settings = SystemSetting::orderBy('setting_key')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data system setting berhasil diambil',
            'data' => $settings
        ]);
    }

    public function show($id)
    {
        $setting = SystemSetting::find($id);

        if (!$setting) {
            return response()->json([
                'success' => false,
                'message' => 'System setting tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Detail system setting',
            'data' => $setting
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'setting_key' => 'required|string|max:100|unique:system_settings,setting_key',
            'setting_value' => 'required',
            'description' => 'nullable|string',
            'is_encrypted' => 'required|boolean'
        ]);

        $setting = SystemSetting::create([
            'setting_key' => $validated['setting_key'],
            'setting_value' => $validated['setting_value'],
            'description' => $validated['description'] ?? null,
            'is_encrypted' => $validated['is_encrypted']
        ]);

        return response()->json([
            'success' => true,
            'message' => 'System setting berhasil ditambahkan',
            'data' => $setting
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $setting = SystemSetting::find($id);

        if (!$setting) {
            return response()->json([
                'success' => false,
                'message' => 'System setting tidak ditemukan'
            ], 404);
        }

        $validated = $request->validate([
            'setting_key' => 'required|string|max:100|unique:system_settings,setting_key,' . $id . ',setting_id',
            'setting_value' => 'required',
            'description' => 'nullable|string',
            'is_encrypted' => 'required|boolean'
        ]);

        $setting->update([
            'setting_key' => $validated['setting_key'],
            'setting_value' => $validated['setting_value'],
            'description' => $validated['description'] ?? null,
            'is_encrypted' => $validated['is_encrypted']
        ]);

        return response()->json([
            'success' => true,
            'message' => 'System setting berhasil diperbarui',
            'data' => $setting->fresh()
        ]);
    }

    public function destroy($id)
    {
        $setting = SystemSetting::find($id);

        if (!$setting) {
            return response()->json([
                'success' => false,
                'message' => 'System setting tidak ditemukan'
            ], 404);
        }

        $setting->delete();

        return response()->json([
            'success' => true,
            'message' => 'System setting berhasil dihapus'
        ]);
    }
}

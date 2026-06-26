<?php

namespace App\Http\Controllers;

use App\Models\SystemSetting;
use Illuminate\Http\Request;

class SystemSettingController extends Controller
{
   public function index()
{
    try {
        $settings = SystemSetting::orderBy('setting_key')->get();

        return $this->successResponse(
            $settings,
            'Data system setting berhasil diambil'
        );
    } catch (\Throwable $e) {
        return $this->exceptionResponse($e);
    }
}

public function show($id)
{
    try {
        $setting = SystemSetting::find($id);

        if (!$setting) {
            return $this->errorResponse(
                'System setting tidak ditemukan',
                404
            );
        }

        return $this->successResponse(
            $setting,
            'Detail system setting berhasil diambil'
        );
    } catch (\Throwable $e) {
        return $this->exceptionResponse($e);
    }
}

public function store(Request $request)
{
    try {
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

        return $this->successResponse(
            $setting,
            'System setting berhasil ditambahkan',
            201
        );
    } catch (\Throwable $e) {
        return $this->exceptionResponse($e);
    }
}

public function update(Request $request, $id)
{
    try {
        $setting = SystemSetting::find($id);

        if (!$setting) {
            return $this->errorResponse(
                'System setting tidak ditemukan',
                404
            );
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

        return $this->successResponse(
            $setting->fresh(),
            'System setting berhasil diperbarui'
        );
    } catch (\Throwable $e) {
        return $this->exceptionResponse($e);
    }
}

public function destroy($id)
{
    try {
        $setting = SystemSetting::find($id);

        if (!$setting) {
            return $this->errorResponse(
                'System setting tidak ditemukan',
                404
            );
        }

        $setting->delete();

        return $this->successResponse(
            null,
            'System setting berhasil dihapus'
        );
    } catch (\Throwable $e) {
        return $this->exceptionResponse($e);
    }
}
}

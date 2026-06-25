<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index()
    {
        return Project::all();
    }

    public function store(Request $request)
    {
        $request->validate([
            'politeknik_prodi_id' => 'required|integer',
            'kategori_id' => 'required|integer',
            'judul' => 'required|string|max:255',
            'deskripsi' => 'required|string',
            'nama_author' => 'required|string|max:255',
            'nama_pembimbing' => 'nullable|string|max:255',
            'thumbnail_url' => 'nullable|string',
            'demo_url' => 'nullable|string',
            'dokumentasi_url' => 'nullable|string',
            'repository_url' => 'nullable|string'
        ]);

        $data = Project::create($request->all());

        return response()->json([
            'message' => 'Project created',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        return Project::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'deskripsi' => 'required|string'
        ]);

        $data = Project::findOrFail($id);
        $data->update($request->all());

        return response()->json([
            'message' => 'Project updated',
            'data' => $data
        ]);
    }

    public function destroy($id)
    {
        Project::destroy($id);

        return response()->json([
            'message' => 'Project deleted'
        ]);
    }
}

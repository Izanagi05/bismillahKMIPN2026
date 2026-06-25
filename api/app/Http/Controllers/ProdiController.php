<?php

namespace App\Http\Controllers;

use App\Models\Prodi;
use Illuminate\Http\Request;
class ProdiController extends Controller
{
    public function index()
    {
        return Prodi::all();
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|max:255'
        ]);

        $data = Prodi::create($request->all());

        return response()->json([
            'message' => 'Prodi created',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        return Prodi::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'nama' => 'required|string|max:255'
        ]);

        $data = Prodi::findOrFail($id);
        $data->update($request->all());

        return response()->json([
            'message' => 'Prodi updated',
            'data' => $data
        ]);
    }

    public function destroy($id)
    {
        Prodi::destroy($id);

        return response()->json([
            'message' => 'Prodi deleted'
        ]);
    }
}

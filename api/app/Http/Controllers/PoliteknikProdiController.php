<?php

namespace App\Http\Controllers;

use App\Models\PoliteknikProdi;
use Illuminate\Http\Request;
class PoliteknikProdiController extends Controller
{
    public function index()
    {
        return PoliteknikProdi::all();
    }

    public function store(Request $request)
    {
        $request->validate([
            'politeknik_id' => 'required|exists:politekniks,politeknik_id',
            'prodi_id' => 'required|exists:prodis,prodi_id'
        ]);

        $data = PoliteknikProdi::create($request->all());

        return response()->json([
            'message' => 'Relasi created',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        return PoliteknikProdi::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'politeknik_id' => 'required|exists:politekniks,politeknik_id',
            'prodi_id' => 'required|exists:prodis,prodi_id'
        ]);

        $data = PoliteknikProdi::findOrFail($id);
        $data->update($request->all());

        return response()->json([
            'message' => 'Relasi updated',
            'data' => $data
        ]);
    }

    public function destroy($id)
    {
        PoliteknikProdi::destroy($id);

        return response()->json([
            'message' => 'Relasi deleted'
        ]);
    }
}

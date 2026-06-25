<?php

namespace App\Http\Controllers;

use App\Models\Politeknik;
use Illuminate\Http\Request;
class PoliteknikController extends Controller
{
    public function index()
    {
        return Politeknik::all();
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|max:255',
            'logo_url' => 'nullable|string',
            'website_url' => 'nullable|url'
        ]);

        $data = Politeknik::create($request->all());

        return response()->json([
            'message' => 'Politeknik created',
            'data' => $data
        ]);
    }

    public function show($id)
    {
        return Politeknik::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'nama' => 'required|string|max:255',
            'logo_url' => 'nullable|string',
            'website_url' => 'nullable|url'
        ]);

        $data = Politeknik::findOrFail($id);
        $data->update($request->all());

        return response()->json([
            'message' => 'Politeknik updated',
            'data' => $data
        ]);
    }

    public function destroy($id)
    {
        Politeknik::destroy($id);

        return response()->json([
            'message' => 'Politeknik deleted'
        ]);
    }
}

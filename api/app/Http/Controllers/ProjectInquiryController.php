<?php

namespace App\Http\Controllers;

use App\Mail\InquiryReplyMail;
use App\Models\PoliteknikProdi;
use App\Models\ProjectInquiry;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use Nette\Schema\ValidationException;

class ProjectInquiryController extends Controller
{
    public function kaprodiIndex(Request $request)
    {
        $user = auth('api')->user();
        if (!$user) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
 $politeknikProdi = PoliteknikProdi::where('politeknik_id', $user->politeknik_id)
            ->where('prodi_id', $user->politeknik_prodi_id)
            ->first();
        $data = ProjectInquiry::with('project')
            ->whereHas('project', function ($query) use ($politeknikProdi) {
                $query->where('politeknik_prodi_id', $politeknikProdi->politeknik_prodi_id);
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

    public function reply(Request $request)
    {
        try {

            $request->validate([
                'inquiry_id' => 'required|integer',
                'tipe' => 'required|in:manual,project_available,project_collaboration,project_demo',
                'reply_message' => 'nullable|string',
            ]);

            $inquiry = ProjectInquiry::findOrFail(
                $request->inquiry_id
            );
// return $inquiry->email_pengirim;
            switch ($request->tipe) {

                case 'project_available':
                    $message = "
Terima kasih atas ketertarikan Anda terhadap project kami.

Project masih aktif dan dapat didiskusikan lebih lanjut dengan tim pengembang.

Salam,
Tim InnoForge
";
                    break;

                case 'project_collaboration':
                    $message = "
Terima kasih atas minat kolaborasi Anda.

Tim kami akan meninjau permintaan dan menghubungi Anda kembali apabila terdapat peluang kerja sama yang sesuai.

Salam,
Tim InnoForge
";
                    break;

                case 'project_demo':
                    $message = "
Terima kasih atas permintaan demo project.

Tim kami akan menghubungi Anda untuk menjadwalkan sesi demonstrasi lebih lanjut.

Salam,
Tim InnoForge
";
                    break;

                case 'manual':
                default:

                    if (empty($request->reply_message)) {
                        return response()->json([
                            'success' => false,
                            'message' => 'Pesan balasan wajib diisi untuk tipe manual'
                        ], 422);
                    }

                    $message = $request->reply_message;
                    break;
            }

            Mail::to('izanagifarisaslam5@gmail.com')
                ->send(
                    new InquiryReplyMail(
                        $inquiry,
                        $message
                    )
                );
 $user = auth('api')->user();
            $inquiry->update([
                'status' => 'replied',
                'reply_message' => $message,
                'replied_at' => now(),
                'replied_by' => $user ? $user->id : null,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Email berhasil dikirim'
            ], 200);
        } catch (ModelNotFoundException $e) {

            return response()->json([
                'success' => false,
                'message' => 'Inquiry tidak ditemukan'
            ], 404);
        } catch (ValidationException $e) {

            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {

            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan saat mengirim email',
                'error' => $e->getMessage()
            ], 500);
        }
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

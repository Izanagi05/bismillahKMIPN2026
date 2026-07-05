<?php

namespace App\Http\Controllers;

use App\Models\PoliteknikProdi;
use App\Models\Project;
use App\Models\ProjectMember;
use App\Models\ProjectSupervisor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class ProjectController extends Controller
{
    public function chat(Request $request)
    {
        $validated = $request->validate([
            'message' => 'required|string|max:2000',
            'page' => 'required|string',
            'project_id' => 'nullable|integer',
            'conversation_summary' => 'nullable'
        ]);
        $projectContext = null;

        if (
            $validated['page'] === 'detail'
            && !empty($validated['project_id'])
        ) {

            $project = Project::with([
                'kategori',
                'politeknikProdi.prodi',
                'politeknikProdi.politeknik'
            ])->find($validated['project_id']);

            if ($project) {

                $projectContext = [
                    'judul' => $project->judul,
                    'kategori_nama' => $project->kategori?->nama,
                    'deskripsi_singkat' => $project->deskripsi_singkat,
                    'tim_project'=>$project->timproject??'tidak ada tim project'

                ];
            }
        }
        $payload = [
            'message' => $validated['message'],
            'page' => $validated['page'],
            'conversation_summary' =>$validated['conversation_summary'] ?? 'belum ada ringkasan',
            'project' => $projectContext
        ];
        $response = Http::timeout(60)
            ->post(
                'http://127.0.0.1:8001/chat',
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
        if (($aiData['intent'] ?? null) === 'SEARCH') {

            $searchResults = $aiData['search_result']['results'] ?? [];

            $projectIds = collect($searchResults)
                ->pluck('project_id')
                ->toArray();

            $scoreMap = collect($searchResults)
                ->keyBy('project_id');

            $projects = Project::with([
                'kategori',
                'politeknikProdi.politeknik'
            ])
                ->whereIn('project_id', $projectIds)
                ->get();

            $mappedProjects = $projects
                ->map(function ($project) use ($scoreMap) {

                    $score =
                        $scoreMap[$project->project_id]['score']
                        ?? 0;

                    return [
                        'id' =>
                        $project->project_id,

                        'title' =>
                        $project->judul,

                        'campus' =>
                        $project->politeknikProdi?->politeknik?->nama,

                        'category' =>
                        $project->kategori?->nama,

                        'trl' =>
                        $project->trl ?? '-',

                        'match' =>
                        round($score * 100),

                        'score' =>
                        $score,
                    ];
                })
                ->sortByDesc('score')
                ->values();
        }
        return response()->json([
            'status' => 'success',
            'intent' => $aiData['intent'],
            'answer' => $aiData['answer'],
            'conversation_summary' =>
            $aiData['conversation_summary'] ?? '',
            'projects' =>
            $mappedProjects??null
        ]);
    }
    public function searchSemantic(Request $request)
    {

        try {
            $validated = $request->validate([
                'query' => 'required|string|min:2|max:255',
                'top_k' => 'nullable|integer|min:1|max:100',
                'kategori_id' => 'nullable|integer|exists:kategoris,kategori_id',
                'politeknik_id' => 'nullable|integer|exists:politekniks,politeknik_id',
            ]);
            $payload = [
                'query' => $validated['query'],
                'top_k' => $validated['top_k'] ?? 50,
            ];
            if (isset($validated['kategori_id'])) {
                $payload['kategori_id'] = $validated['kategori_id'];
            }
            if (isset($validated['politeknik_id'])) {
                $payload['politeknik_id'] = $validated['politeknik_id'];
            }

            $response = Http::timeout(60)
                ->post(
                    'http://127.0.0.1:8001/search',
                    $payload
                );
            // dd($response->body());
            if ($response->failed()) {

                return response()->json([
                    'status' => 'error',
                    'message' => 'AI service error',
                    'detail' => $response->body()
                ], 500);
            }

            $aiData = $response->json();

            $aiResults = collect(
                $aiData['results']
            );

            $projectIds = $aiResults
                ->pluck('project_id')
                ->toArray();

            $scoreMap = $aiResults
                ->keyBy('project_id');

            $projects = Project::with([
                'kategori',
                'politeknikProdi.prodi',
                'politeknikProdi.politeknik'
            ])
                ->whereIn(
                    'project_id',
                    $projectIds
                )
                ->get();

            $results = $projects
                ->map(function ($project) use ($scoreMap) {
                    return [
                        'project_id' =>
                        $project->project_id,
                        'judul' =>
                        $project->judul,
                        'deskripsi_singkat' =>
                        $project->deskripsi_singkat,
                        'deskripsi_detail' =>
                        $project->deskripsi_detail,
                        'thumbnail_url' =>
                        $project->thumbnail_url,
                        'demo_url' =>
                        $project->demo_url,
                        'repository_url' =>
                        $project->repository_url,
                        'score' =>
                        $scoreMap[$project->project_id]['score'] ?? 0,
                        'kategori_id' =>
                        $project->kategori?->kategori_id,
                        'kategori' =>
                        $project->kategori?->nama,
                        'prodi' =>
                        $project->politeknikProdi?->prodi?->nama,
                        'politeknik_id' =>
                        $project->politeknikProdi?->politeknik?->politeknik_id,
                        'politeknik' =>
                        $project->politeknikProdi?->politeknik?->nama,
                    ];
                })
                ->sortByDesc('score')
                ->values();

            return response()->json([

                'status' => 'success',
                'original_query' =>
                $aiData['original_query'],
                'rewritten_query' =>
                $aiData['rewritten_query'],
                'total' =>
                $results->count(),
                'results' =>
                $results
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Cannot connect to AI service',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    public function index(Request $request)
    {
        // Public endpoint: return all published projects
        $query = Project::with(['members', 'supervisors', 'kategori', 'politeknikProdi.politeknik', 'politeknikProdi.prodi'])
            ->where('is_published', true);
        return $query->take(80)->get();
    }

    public function kaprodiIndex(Request $request)
    {
        $user = auth('api')->user();
        if (!$user || $user->role_id != 3) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        $politeknikProdi = PoliteknikProdi::where('politeknik_id', $user->politeknik_id)
            ->where('prodi_id', $user->politeknik_prodi_id)
            ->first();
        // dd($politeknikProdi->politeknik_prodi_id);
        $query = Project::with(['members', 'supervisors', 'kategori', 'politeknikProdi.politeknik', 'politeknikProdi.prodi'])
            ->where('politeknik_prodi_id', $politeknikProdi->politeknik_prodi_id);

        return $query->get();
    }

    public function store(Request $request)
    {
        $user = auth('api')->user();
        if (!$user || $user->role_id != 3) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'kategori_id' => 'required|integer',
            'judul' => 'required|string|max:255',
            'deskripsi' => 'required|string',
            'teamLeader' => 'required|string|max:255', // mapped to member table
            'teamMembers' => 'nullable|array',
            'supervisorName' => 'nullable|string|max:255',
            'supervisorSpec' => 'nullable|string|max:255',
            'thumbnail_url' => 'nullable|string',
            'demo_url' => 'nullable|string',
            'dokumentasi_url' => 'nullable|string',
            'repository_url' => 'nullable|string',
            'contactEmail' => 'nullable|string|email|max:255',
            'contactPhone' => 'nullable|string|max:50',
            'location' => 'nullable|string|max:255'
        ]);

        try {
            DB::beginTransaction();

            $tagsString = null;
            if ($request->has('tags') && is_array($request->tags)) {
                $tagsString = implode(',', array_filter($request->tags));
            } elseif ($request->has('tags') && is_string($request->tags)) {
                $tagsString = $request->tags;
            }

            // Create Project
            $politeknikProdi = PoliteknikProdi::where('politeknik_id', $user->politeknik_id)
                ->where('prodi_id', $user->politeknik_prodi_id)
                ->first();
            $project = Project::create([
                'politeknik_prodi_id' => $politeknikProdi->politeknik_prodi_id,
                'kategori_id' => $request->kategori_id,
                'judul' => $request->judul,
                'slug' => Str::slug($request->judul) . '-' . time(),
                'subtitle' => $request->subtitle,
                'deskripsi_singkat' => Str::limit($request->deskripsi, 150),
                'deskripsi_detail' => $request->deskripsi,
                'tags' => $tagsString,
                'hardware_spec' => $request->hardware,
                'software_spec' => $request->software,
                'ml_spec' => $request->mlInfo,
                'awards' => $request->awards,
                'thumbnail_url' => $request->imageUrl ?? $request->thumbnail_url,
                'demo_url' => $request->demoUrl ?? $request->demo_url,
                'dokumentasi_url' => $request->docLink ?? $request->dokumentasi_url,
                'repository_url' => $request->prototypeLink ?? $request->repository_url,
                'contact_email' => $request->contactEmail,
                'contact_phone' => $request->contactPhone,
                'lokasi_riset' => $request->location,
                'is_published' => $request->has('is_published') ? filter_var($request->is_published, FILTER_VALIDATE_BOOLEAN) : true,
            ]);

            // Insert Team Leader
            ProjectMember::create([
                'project_id' => $project->project_id,
                'nama' => $request->teamLeader,
                'peran' => 'Ketua Tim',
                'tanggung_jawab' => 'Ketua'
            ]);

            // Insert Team Members
            if ($request->has('teamMembers') && is_array($request->teamMembers)) {
                foreach ($request->teamMembers as $member) {
                    if (trim($member) !== "") {
                        ProjectMember::create([
                            'project_id' => $project->project_id,
                            'nama' => $member,
                            'peran' => 'Anggota',
                            'tanggung_jawab' => 'Anggota'
                        ]);
                    }
                }
            }

            // Insert Supervisor
            if ($request->has('supervisorName') && trim($request->supervisorName) !== "") {
                ProjectSupervisor::create([
                    'project_id' => $project->project_id,
                    'nama_dosen' => $request->supervisorName,
                    'spesialisasi' => $request->supervisorSpec
                ]);
            }

            DB::commit();

            return response()->json([
                'message' => 'Project successfully published',
                'data' => $project
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Failed to publish project',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function show($id)
    {
        return Project::with(['members', 'supervisors', 'kategori', 'politeknikProdi.politeknik', 'politeknikProdi.prodi', 'kaprodi'])->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $user = auth('api')->user();
        if (!$user || $user->role_id != 3) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'kategori_id' => 'required|integer',
            'judul' => 'required|string|max:255',
            'deskripsi' => 'required|string',
            'teamLeader' => 'required|string|max:255',
            'teamMembers' => 'nullable|array',
            'supervisorName' => 'nullable|string|max:255',
            'supervisorSpec' => 'nullable|string|max:255',
            'thumbnail_url' => 'nullable|string',
            'demo_url' => 'nullable|string',
            'dokumentasi_url' => 'nullable|string',
            'repository_url' => 'nullable|string',
            'contactEmail' => 'nullable|string|email|max:255',
            'contactPhone' => 'nullable|string|max:50',
            'location' => 'nullable|string|max:255'
        ]);

        try {
            DB::beginTransaction();

            $data = Project::findOrFail($id);
            $politeknikProdi = PoliteknikProdi::where('politeknik_id', $user->politeknik_id)
                ->where('prodi_id', $user->politeknik_prodi_id)
                ->first();
            if ($data->politeknik_prodi_id != $politeknikProdi->politeknik_prodi_id) {
                return response()->json(['message' => 'Forbidden'], 403);
            }

            $tagsString = null;
            if ($request->has('tags') && is_array($request->tags)) {
                $tagsString = implode(',', array_filter($request->tags));
            } elseif ($request->has('tags') && is_string($request->tags)) {
                $tagsString = $request->tags;
            }

            $data->update([
                'kategori_id' => $request->kategori_id,
                'judul' => $request->judul,
                'subtitle' => $request->subtitle,
                'deskripsi_singkat' => Str::limit($request->deskripsi, 150),
                'deskripsi_detail' => $request->deskripsi,
                'tags' => $tagsString,
                'hardware_spec' => $request->hardware,
                'software_spec' => $request->software,
                'ml_spec' => $request->mlInfo,
                'awards' => $request->awards,
                'thumbnail_url' => $request->imageUrl ?? $request->thumbnail_url,
                'demo_url' => $request->demoUrl ?? $request->demo_url,
                'dokumentasi_url' => $request->docLink ?? $request->dokumentasi_url,
                'repository_url' => $request->prototypeLink ?? $request->repository_url,
                'contact_email' => $request->contactEmail,
                'contact_phone' => $request->contactPhone,
                'lokasi_riset' => $request->location,
                'is_published' => $request->has('is_published') ? filter_var($request->is_published, FILTER_VALIDATE_BOOLEAN) : true,
            ]);

            // Clear old members and supervisors
            ProjectMember::where('project_id', $id)->delete();
            ProjectSupervisor::where('project_id', $id)->delete();

            // Insert Team Leader
            ProjectMember::create([
                'project_id' => $id,
                'nama' => $request->teamLeader,
                'peran' => 'Ketua Tim',
                'tanggung_jawab' => 'Ketua'
            ]);

            // Insert Team Members
            if ($request->has('teamMembers') && is_array($request->teamMembers)) {
                foreach ($request->teamMembers as $member) {
                    if (trim($member) !== "") {
                        ProjectMember::create([
                            'project_id' => $id,
                            'nama' => $member,
                            'peran' => 'Anggota',
                            'tanggung_jawab' => 'Anggota'
                        ]);
                    }
                }
            }

            // Insert Supervisor
            if ($request->has('supervisorName') && trim($request->supervisorName) !== "") {
                ProjectSupervisor::create([
                    'project_id' => $id,
                    'nama_dosen' => $request->supervisorName,
                    'spesialisasi' => $request->supervisorSpec
                ]);
            }

            DB::commit();

            return response()->json([
                'message' => 'Project updated successfully',
                'data' => $data
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Failed to update project',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
    {
        $user = auth('api')->user();
        if (!$user || $user->role_id != 3) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        try {
            DB::beginTransaction();

            $project = Project::findOrFail($id);
            if ($project->politeknik_prodi_id != $user->politeknik_prodi_id) {
                return response()->json(['message' => 'Forbidden'], 403);
            }

            ProjectMember::where('project_id', $id)->delete();
            ProjectSupervisor::where('project_id', $id)->delete();
            // TODO: Delete ProjectMedia, ProjectInquiries, etc if they exist.
            Project::destroy($id);

            DB::commit();
            return response()->json([
                'message' => 'Project deleted successfully'
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Failed to delete project',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}

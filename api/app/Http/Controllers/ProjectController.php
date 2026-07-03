<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\ProjectMember;
use App\Models\ProjectSupervisor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ProjectController extends Controller
{
    public function index(Request $request)
    {
        // Public endpoint: return all published projects
        $query = Project::with(['members', 'supervisors', 'kategori', 'politeknikProdi.politeknik', 'politeknikProdi.prodi', 'kaprodi'])
            ->where('is_published', true);
        return $query->get();
    }

    public function kaprodiIndex(Request $request)
    {
        $user = auth('api')->user();
        if (!$user || $user->role_id != 3) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $query = Project::with(['members', 'supervisors', 'kategori', 'politeknikProdi.politeknik', 'politeknikProdi.prodi', 'kaprodi'])
            ->where('politeknik_prodi_id', $user->politeknik_prodi_id);
            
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
            $project = Project::create([
                'politeknik_prodi_id' => $user->politeknik_prodi_id,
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
            
            if ($data->politeknik_prodi_id != $user->politeknik_prodi_id) {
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

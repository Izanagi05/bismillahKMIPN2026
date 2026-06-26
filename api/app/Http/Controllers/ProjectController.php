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
    public function index()
    {
        return Project::with(['members', 'supervisors'])->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'politeknik_prodi_id' => 'required|integer',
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
            'repository_url' => 'nullable|string'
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
                'politeknik_prodi_id' => $request->politeknik_prodi_id,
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
        return Project::with(['members', 'supervisors'])->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'politeknik_prodi_id' => 'required|integer',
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
            'repository_url' => 'nullable|string'
        ]);

        try {
            DB::beginTransaction();

            $data = Project::findOrFail($id);
            
            $tagsString = null;
            if ($request->has('tags') && is_array($request->tags)) {
                $tagsString = implode(',', array_filter($request->tags));
            } elseif ($request->has('tags') && is_string($request->tags)) {
                $tagsString = $request->tags;
            }

            $data->update([
                'politeknik_prodi_id' => $request->politeknik_prodi_id,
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
        try {
            DB::beginTransaction();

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

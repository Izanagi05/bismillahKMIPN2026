<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\PoliteknikProdi;
use App\Models\Project;
use App\Models\NeedRequestCampus;
use App\Models\ProjectInquiry;
use Illuminate\Support\Facades\Auth;

class CampusDashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = Auth::user();
        if (!$user || !$user->politeknik_id) {
            return $this->errorResponse('Unauthorized atau tidak memiliki politeknik_id', 403);
        }

        $politeknikId = $user->politeknik_id;

        // 1. Total Prodi
        $totalProdi = PoliteknikProdi::where('politeknik_id', $politeknikId)->count();

        // 2. Proyek dari kampus ini
        // Kita butuh politeknik_prodi_ids untuk kampus ini
        $prodiIds = PoliteknikProdi::where('politeknik_id', $politeknikId)->pluck('politeknik_prodi_id');
        
        $totalProject = Project::whereIn('politeknik_prodi_id', $prodiIds)->count();
        $totalViews = Project::whereIn('politeknik_prodi_id', $prodiIds)->sum('jumlah_dilihat');
        $totalBookmarks = Project::whereIn('politeknik_prodi_id', $prodiIds)->sum('jumlah_bookmark');

        $topProjectQuery = Project::whereIn('politeknik_prodi_id', $prodiIds)
                                  ->orderBy('jumlah_dilihat', 'desc')
                                  ->first();
        $topProject = $topProjectQuery ? $topProjectQuery->judul : 'Belum ada proyek';

        // 3. Incoming Need Requests
        $incomingNeedRequests = NeedRequestCampus::where('politeknik_id', $politeknikId)
                                                 ->where('status', 'pending') // asumsi status pending
                                                 ->count();

        // 4. Recent Inquiries (Inquiries untuk project dari kampus ini)
        $recentInquiries = ProjectInquiry::whereHas('project', function($query) use ($prodiIds) {
            $query->whereIn('politeknik_prodi_id', $prodiIds);
        })->count();

        $data = [
            'total_prodi'            => $totalProdi,
            'total_project'          => $totalProject,
            'top_project'            => $topProject,
            'total_views'            => (int)$totalViews,
            'total_bookmarks'        => (int)$totalBookmarks,
            'incoming_need_requests' => $incomingNeedRequests,
            'recent_inquiries'       => $recentInquiries,
        ];

        return $this->successResponse($data, 'Berhasil mengambil data dashboard campus admin');
    }
}

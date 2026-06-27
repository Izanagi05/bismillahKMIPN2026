<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Politeknik;
use App\Models\PoliteknikProdi;
use App\Models\Project;
use App\Models\Kategori;

class SuperadminDashboardController extends Controller
{
    public function index(Request $request)
    {
        // 1. National KPIs
        $totalPoliteknik = Politeknik::count();
        $totalProdi = PoliteknikProdi::count();
        $totalInovasi = Project::count();
        $totalViews = Project::sum('jumlah_dilihat');

        // 2. Visit Data (Mocked for now, can be real time series later)
        $visitData = [
            ["day" => "Sen", "visits" => rand(1000, 2000), "innovations" => rand(30, 80)],
            ["day" => "Sel", "visits" => rand(1000, 2000), "innovations" => rand(30, 80)],
            ["day" => "Rab", "visits" => rand(1000, 2000), "innovations" => rand(30, 80)],
            ["day" => "Kam", "visits" => rand(1000, 2000), "innovations" => rand(30, 80)],
            ["day" => "Jum", "visits" => rand(1000, 2000), "innovations" => rand(30, 80)],
            ["day" => "Sab", "visits" => rand(500, 1500), "innovations" => rand(20, 50)],
            ["day" => "Min", "visits" => rand(500, 1500), "innovations" => rand(10, 40)],
        ];

        // 3. Category Data (Pie Chart)
        $categories = Kategori::all();
        $categoryData = [];
        $colors = ["#2563EB", "#14B8A6", "#F59E0B", "#EF4444", "#8B5CF6", "#10B981", "#F43F5E", "#6366F1"];
        foreach($categories as $index => $cat) {
            $count = Project::where('kategori_id', $cat->kategori_id)->count();
            if ($count > 0) {
                $categoryData[] = [
                    "name" => $cat->nama,
                    "value" => $count,
                    "color" => $colors[$index % count($colors)]
                ];
            }
        }
        if (empty($categoryData)) {
            $categoryData = [
                ["name" => "Belum Ada", "value" => 1, "color" => "#9CA3AF"]
            ];
        }

        // 4. Pending Projects
        $pendingProjectsQuery = Project::with(['politeknikProdi.politeknik', 'politeknikProdi.prodi'])
                                       ->where('is_published', 0)
                                       ->orderBy('created_at', 'desc')
                                       ->take(5)
                                       ->get();
        $pendingProjects = $pendingProjectsQuery->map(function($p) {
            return [
                "id" => $p->project_id,
                "title" => $p->judul,
                "campus" => $p->politeknikProdi && $p->politeknikProdi->politeknik ? $p->politeknikProdi->politeknik->nama : "Unknown",
                "prodi" => $p->politeknikProdi && $p->politeknikProdi->prodi ? $p->politeknikProdi->prodi->nama : "Unknown",
                "submitted" => $p->created_at->format('Y-m-d'),
                "status" => "pending"
            ];
        });

        // 5. Recent Activities (Mocked based on projects)
        $latestProjects = Project::orderBy('created_at', 'desc')->take(3)->get();
        $recentActivities = $latestProjects->map(function($p) {
            return [
                "type" => "new_project",
                "text" => "Proyek baru ditambahkan: " . $p->judul,
                "time" => $p->created_at->diffForHumans(),
                "color" => "text-blue-600 bg-blue-50"
            ];
        });

        $data = [
            'kpi' => [
                'politeknik_aktif' => $totalPoliteknik,
                'program_studi' => $totalProdi,
                'total_inovasi' => $totalInovasi,
                'kunjungan' => (int)$totalViews,
            ],
            'visitData' => $visitData,
            'categoryData' => $categoryData,
            'pendingProjects' => $pendingProjects,
            'recentActivities' => $recentActivities
        ];

        return $this->successResponse($data, 'Berhasil mengambil data dashboard superadmin');
    }
}

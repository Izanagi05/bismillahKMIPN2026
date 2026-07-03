<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackingController extends Controller
{
    public function trackWebsiteVisit(Request $request)
    {
        $sessionToken = $request->input('session_token');
        $ipAddress = $request->ip();

        if ($sessionToken) {
            $exists = \App\Models\WebsiteVisit::where('session_token', $sessionToken)->exists();
            if (!$exists) {
                \App\Models\WebsiteVisit::create([
                    'session_token' => $sessionToken,
                    'ip_address' => $ipAddress,
                ]);
            }
        }

        $totalVisits = \App\Models\WebsiteVisit::count();

        // Include dummy baseline if they want a large number (e.g. 5000 + real visits)
        // For now just return the real visits.
        return response()->json([
            'status' => 'success',
            'total_visits' => $totalVisits
        ]);
    }

    public function trackProjectView(Request $request, $id)
    {
        $project = \App\Models\Project::find($id);
        
        if (!$project) {
            return response()->json(['message' => 'Project not found'], 404);
        }

        $sessionToken = $request->input('session_token');
        $ipAddress = $request->ip();

        if ($sessionToken) {
            // Prevent spam within 1 hour
            $recentView = \Illuminate\Support\Facades\DB::table('project_views')
                ->where('project_id', $id)
                ->where('visitor_token', $sessionToken)
                ->where('created_at', '>=', now()->subHours(1))
                ->exists();
                
            if (!$recentView) {
                \Illuminate\Support\Facades\DB::table('project_views')->insert([
                    'project_id' => $id,
                    'visitor_token' => $sessionToken,
                    'ip_address' => $ipAddress,
                    'created_at' => now(),
                ]);

                $project->increment('jumlah_dilihat');
            }
        } else {
            $project->increment('jumlah_dilihat');
        }

        return response()->json([
            'status' => 'success',
            'jumlah_dilihat' => $project->jumlah_dilihat
        ]);
    }
}

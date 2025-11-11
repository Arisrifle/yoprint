<?php

namespace App\Http\Controllers;

use App\Http\Resources\FileUploadResource;
use App\Jobs\ProcessCsvUpload;
use App\Jobs\ProcessFileUpload;
use App\Models\FileUpload;
use Illuminate\Container\Attributes\Storage;
use Illuminate\Http\Request;

class FileUploadController extends Controller
{
    //
    public function upload(Request $request)
    {
        $request->validate([
            'file' => 'required|mimes:csv,txt',
        ]);

        $file = $request->file('file');
        $filename = $file->getClientOriginalName();
        // $path = $file->storeAs('csv_uploads', $filename);

        // $path = $request->file('file')->store('csv_uploads');
        $path = $file->storeAs('csv_uploads', $filename, 'public');
        // $path = $request->file('file')->store('csv_uploads', 'public');

        $file_upload = FileUpload::create([
            'file_name' => $request->file('file')->getClientOriginalName(),
            'file_path' => $path,
            'user_id' => $request->user()->id ?? null,
            'upload_status' => 'pending'
        ]);

        // ProcessFileUpload::dispatch($request->user()->id, $filename, $path);
        ProcessCsvUpload::dispatch($file_upload);
    }

    public function recentUploads()
    {
        // Fetch recent uploads for the current user
        $uploads = FileUpload::where('user_id', auth()->id())
            ->orderBy('created_at', 'desc')
            ->take(10) // Limit to 10 uploads
            ->get();

        return FileUploadResource::collection($uploads);
    }
}

<?php

namespace App\Jobs;

use App\Models\FileUpload;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;

class ProcessFileUpload implements ShouldQueue
{
    use Queueable;

    public $user_id;
    public $filename;
    public $filepath;

    /**
     * Create a new job instance.
     */
    public function __construct($user_id, $filename, $filepath)
    {
        //
        $this->user_id = $user_id;
        $this->filename = $filename;
        $this->filepath = $filepath;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        //
        $file_upload = new FileUpload();

        $file_upload->user_id = $this->user_id;
        $file_upload->file_name = $this->filename;
        $file_upload->file_path = $this->filepath;
        $file_upload->upload_status = 'uploaded';

        $file_upload->save();

        Log::info($file_upload);
    }
}

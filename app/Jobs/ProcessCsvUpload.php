<?php

namespace App\Jobs;

use App\Models\FileUpload;
use App\Models\Product;
use App\Services\CsvParserService;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

class ProcessCsvUpload implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $path;
    public $userId;

    /**
     * Create a new job instance.
     */
    public function __construct(public FileUpload $file_upload)
    {
        //
    }

    /**
     * Execute the job.
     *
     * @param CsvParserService $csvParser
     * @return void
     */
    public function handle()
    {
        Log::info($this->file_upload->file_path);
        $this->file_upload->update(['upload_status' => 'processing']);
        try {
            $contents = Storage::disk('public')->get($this->file_upload->file_path);
            // $contents = mb_convert_encoding($contents, 'UTF-8', 'UTF-8');
            $contents = preg_replace('/^\xEF\xBB\xBF/', '', $contents);
            $contents = mb_convert_encoding($contents, 'UTF-8', mb_detect_encoding($contents, ['UTF-8', 'UTF-16', 'UTF-32', 'ISO-8859-1'], true));

            $rows = array_map(fn($line) => str_getcsv($line), preg_split('/\r\n|\n|\r/', trim($contents)));
            $header = array_shift($rows);
            $header = array_map('trim', $header);

            foreach ($rows as $row) {
                if (count($row) < count($header)) continue;
                $data = array_combine($header, $row);
                Product::updateOrCreate(
                    ['unique_key' => $data['UNIQUE_KEY']],
                    [
                        'product_title' => $data['PRODUCT_TITLE'] ?? '',
                        'product_description' => $data['PRODUCT_DESCRIPTION'] ?? '',
                        'style_number' => $data['STYLE#'] ?? '',
                        'sanmar_mainframe_color' => $data['SANMAR_MAINFRAME_COLOR'] ?? '',
                        'size' => $data['SIZE'] ?? '',
                        'color_name' => $data['COLOR_NAME'] ?? '',
                        'piece_price' => $data['PIECE_PRICE'] ?? 0,
                    ]
                );
            }

            $this->file_upload->update([
                'upload_status' => 'completed',
                'processed_at' => now()
            ]);
        } catch (\Throwable $e) {
            $this->file_upload->update(['upload_status' => 'failed']);
            Log::error("CSV processing failed: " . $e->getMessage());
        }
    }
}

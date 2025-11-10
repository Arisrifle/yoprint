<?php

namespace App\Services;

use Illuminate\Support\Facades\Log;

class CsvParserService
{
    /**
     * Parse and clean a CSV file.
     * 
     * @param string $path The path to the CSV file.
     * @return array Parsed and cleaned data.
     */
    public function parseAndClean($path)
    {
        // Make sure the path is correct
        $filePath = file_exists($path) ? $path : base_path($path);

        if (!file_exists($filePath)) {
            Log::error("CSV file not found: {$filePath}");
            return [];
        }

        // Open the CSV file for reading
        $file = fopen($filePath, 'r');

        if (!$file) {
            Log::error("Unable to open CSV file: {$filePath}");
            return [];
        }

        $cleanedData = [];

        while (($row = fgetcsv($file)) !== false) {
            // Skip empty rows
            if (empty(array_filter($row))) {
                continue;
            }

            $cleanedRow = array_map(fn($field) => $this->cleanUtf8($field), $row);

            $cleanedData[] = [
                'unique_key' => $cleanedRow[0] ?? null,
                'product_title' => $cleanedRow[1] ?? null,
                'product_description' => $cleanedRow[2] ?? null,
                'style_number' => $cleanedRow[3] ?? null,
                'sanmar_mainframe_color' => $cleanedRow[4] ?? null,
                'size' => $cleanedRow[5] ?? null,
                'color_name' => $cleanedRow[6] ?? null,
                'piece_price' => $cleanedRow[7] ?? null,
            ];
        }

        // Close the file resource
        fclose($file);

        return $cleanedData;
    }

    /**
     * Clean non-UTF-8 characters from the string.
     * 
     * @param string $str The string to clean.
     * @return string The cleaned string.
     */
    private function cleanUtf8($str)
    {
        // Convert the string to UTF-8 encoding
        return mb_convert_encoding($str, 'UTF-8', 'UTF-8');
    }
}

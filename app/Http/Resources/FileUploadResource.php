<?php

// app/Http/Resources/FileUploadResource.php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class FileUploadResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array
     */
    public function toArray($request)
    {
        // Format the data returned for a file upload
        return [
            'id' => $this->id,
            'filename' => $this->file_name,
            // 'file_size' => $this->file_size, // You could format this if needed (e.g., convert to MB)
            'uploaded_at' => $this->created_at->toDateTimeString(), // Return as a string
            'status' => $this->upload_status,
            'status_label' => $this->status_label, // This will be a method to get a human-readable status
        ];
    }
}


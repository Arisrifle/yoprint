<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FileUpload extends Model
{
    //
    protected $table = 'file_uploads';
    protected $fillable = ['user_id', 'file_name', 'file_path', 'upload_status', 'processed_at'];
}

import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\FileUploadController::upload
 * @see app/Http/Controllers/FileUploadController.php:15
 * @route '/upload-file'
 */
export const upload = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: upload.url(options),
    method: 'post',
})

upload.definition = {
    methods: ["post"],
    url: '/upload-file',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\FileUploadController::upload
 * @see app/Http/Controllers/FileUploadController.php:15
 * @route '/upload-file'
 */
upload.url = (options?: RouteQueryOptions) => {
    return upload.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\FileUploadController::upload
 * @see app/Http/Controllers/FileUploadController.php:15
 * @route '/upload-file'
 */
upload.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: upload.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\FileUploadController::upload
 * @see app/Http/Controllers/FileUploadController.php:15
 * @route '/upload-file'
 */
    const uploadForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: upload.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\FileUploadController::upload
 * @see app/Http/Controllers/FileUploadController.php:15
 * @route '/upload-file'
 */
        uploadForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: upload.url(options),
            method: 'post',
        })
    
    upload.form = uploadForm
/**
* @see \App\Http\Controllers\FileUploadController::recentUploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
export const recentUploads = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: recentUploads.url(options),
    method: 'get',
})

recentUploads.definition = {
    methods: ["get","head"],
    url: '/recent-uploads',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\FileUploadController::recentUploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
recentUploads.url = (options?: RouteQueryOptions) => {
    return recentUploads.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\FileUploadController::recentUploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
recentUploads.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: recentUploads.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\FileUploadController::recentUploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
recentUploads.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: recentUploads.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\FileUploadController::recentUploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
    const recentUploadsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: recentUploads.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\FileUploadController::recentUploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
        recentUploadsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: recentUploads.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\FileUploadController::recentUploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
        recentUploadsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: recentUploads.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    recentUploads.form = recentUploadsForm
const FileUploadController = { upload, recentUploads }

export default FileUploadController
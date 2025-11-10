import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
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
const file = {
    upload: Object.assign(upload, upload),
}

export default file
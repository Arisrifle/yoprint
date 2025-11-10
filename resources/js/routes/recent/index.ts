import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\FileUploadController::uploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
export const uploads = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: uploads.url(options),
    method: 'get',
})

uploads.definition = {
    methods: ["get","head"],
    url: '/recent-uploads',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\FileUploadController::uploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
uploads.url = (options?: RouteQueryOptions) => {
    return uploads.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\FileUploadController::uploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
uploads.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: uploads.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\FileUploadController::uploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
uploads.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: uploads.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\FileUploadController::uploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
    const uploadsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: uploads.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\FileUploadController::uploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
        uploadsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: uploads.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\FileUploadController::uploads
 * @see app/Http/Controllers/FileUploadController.php:40
 * @route '/recent-uploads'
 */
        uploadsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: uploads.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    uploads.form = uploadsForm
const recent = {
    uploads: Object.assign(uploads, uploads),
}

export default recent
<script setup lang="ts">
import { dashboard, login, register } from '@/routes';
import { Head, Link, useForm } from '@inertiajs/vue3';
import { onMounted, ref } from 'vue';

withDefaults(
    defineProps<{
        canRegister: boolean;
    }>(),
    {
        canRegister: true,
    },
);

const form = useForm({
    file: null
})

const uploads = ref<any[]>([]);

const uploadFile = async (e: Event) => {
    const fileInput = e.target as HTMLInputElement;

    if (fileInput && fileInput.files) {
        const file = fileInput.files[0];
        if (file) {
            form.file = file;  // Update the form with the selected file

            // Optionally, perform form validation before submitting
            if (form.file) {
                try {
                    // Submit the form to the backend (Laravel route for file upload)
                    await form.post('/upload-file', {
                        forceFormData: true,
                        onStart() {
                            console.log('Uploading file...');
                        },
                        onSuccess() {
                            console.log('File uploaded successfully');
                        },
                        onError(error) {
                            console.error('Error uploading file', error);
                        },
                    });
                } catch (error) {
                    console.error('Failed to upload file:', error);
                }
            }
        }
    }
};

const fetchUploads = async () => {
    try {
        const response = await fetch('/recent-uploads');
        const data = await response.json();

        uploads.value = data.data;  // Update the uploads list with the fetched data
    } catch (error) {
        console.error('Error fetching recent uploads:', error);
    }
};

// Poll every 3 seconds to get the latest status
onMounted(() => {
    fetchUploads();
    setInterval(fetchUploads, 3000); // Poll every 3 seconds
});
</script>

<template>

    <Head title="Welcome">
        <link rel="preconnect" href="https://rsms.me/" />
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
    </Head>
    <div
        class="flex min-h-screen flex-col bg-[#FDFDFC] p-6 text-[#1b1b18] lg:p-8 dark:bg-[#0a0a0a]">
        <div
            class="flex w-full items-center justify-center opacity-100 transition-opacity duration-750 lg:grow starting:opacity-0">
            <main
                class="flex w-full max-w-[335px] flex-col-reverse overflow-hidden rounded-lg lg:max-w-4xl lg:flex-row">
                <div class="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                    <div class="flex items-center justify-center w-full">
                        <label for="dropzone-file"
                            class="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                            <div class="flex flex-col items-center justify-center pt-5 pb-6">
                                <svg class="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                                </svg>
                                <p class="mb-2 text-sm text-gray-500 dark:text-gray-400"><span
                                        class="font-semibold">Click to
                                        upload</span> or drag and drop</p>
                                <p class="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX.
                                    800x400px)</p>
                            </div>
                            <input id="dropzone-file" type="file" @change="uploadFile" class="hidden" />
                        </label>
                    </div>


                    <div class="overflow-x-auto">
                        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                            <thead
                                class="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                    <th scope="col" class="px-6 py-3 rounded-s-lg">File Name</th>
                                    <th scope="col" class="px-6 py-3">Upload Time</th>
                                    <th scope="col" class="px-6 py-3 rounded-e-lg">Status</th>
                                </tr>
                            </thead>
                            <tbody v-if="uploads.length > 0">
                                <!-- Loop through the list of recent uploads -->
                                <tr v-for="upload in uploads" :key="upload.id" class="bg-white dark:bg-gray-800">
                                    <th scope="row"
                                        class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                        {{ upload.filename }}
                                    </th>
                                    <td class="px-6 py-4">
                                        {{ new Date(upload.uploaded_at).toLocaleString() }}
                                    </td>
                                    <td class="px-6 py-4">
                                        <span :class="{
                                            'text-green-500': upload.status === 'completed',
                                            'text-yellow-500': upload.status === 'processing',
                                            'text-red-500': upload.status === 'failed'
                                        }">
                                            {{ upload.status }}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                            <tbody v-else>
                                <tr>
                                    <td colspan="999">
                                        <p class="text-center py-6">There is no available data</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
        <div class="hidden h-14.5 lg:block"></div>
    </div>
</template>

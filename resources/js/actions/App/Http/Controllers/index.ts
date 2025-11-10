import FileUploadController from './FileUploadController'
import Settings from './Settings'
const Controllers = {
    FileUploadController: Object.assign(FileUploadController, FileUploadController),
Settings: Object.assign(Settings, Settings),
}

export default Controllers
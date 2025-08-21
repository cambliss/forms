import React, { useCallback } from 'react';
import { Upload, X, FileText, Image } from 'lucide-react';

interface FileUploadProps {
  label: string;
  accept?: string;
  multiple?: boolean;
  files: File | File[] | null;
  onChange: (files: File | File[] | null) => void;
  error?: string;
  required?: boolean;
  description?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({
  label,
  accept = "*/*",
  multiple = false,
  files,
  onChange,
  error,
  required = false,
  description
}) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    if (multiple) {
      onChange(selectedFiles);
    } else {
      onChange(selectedFiles[0] || null);
    }
  }, [multiple, onChange]);

  const removeFile = useCallback((index?: number) => {
    if (multiple && Array.isArray(files)) {
      if (typeof index === 'number') {
        const newFiles = files.filter((_, i) => i !== index);
        onChange(newFiles.length > 0 ? newFiles : null);
      }
    } else {
      onChange(null);
    }
  }, [multiple, files, onChange]);

  const renderFileList = () => {
    if (!files) return null;

    const fileArray = Array.isArray(files) ? files : [files];

    return (
      <div className="mt-3 space-y-2">
        {fileArray.map((file, index) => (
          <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
            <div className="flex items-center space-x-3">
              {file.type.startsWith('image/') ? (
                <Image size={20} className="text-blue-500" />
              ) : (
                <FileText size={20} className="text-gray-500" />
              )}
              <div>
                <p className="text-sm font-medium text-gray-900">{file.name}</p>
                <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => removeFile(multiple ? index : undefined)}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {description && (
        <p className="text-sm text-gray-500">{description}</p>
      )}
      
      <div className="relative">
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          error ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-blue-400 bg-gray-50'
        }`}>
          <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
          <p className="text-sm text-gray-600">
            <span className="font-medium text-blue-600">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {accept === "image/*" ? "PNG, JPG, JPEG up to 5MB" : "PDF, DOC, DOCX up to 5MB"}
          </p>
        </div>
      </div>

      {renderFileList()}

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default FileUpload;
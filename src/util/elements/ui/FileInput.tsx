import React, { useState, useEffect } from "react";
import { FiUpload } from "react-icons/fi";

interface FileInputProps {
    value?: File | null;
    onChange?: (file: File | null) => void;
    onBlur?: () => void;
    disabled?: boolean;
    accept?: string;
    maxFileSizeKB?: number;
    existingFileName?: string;
}

const FileInput: React.FC<FileInputProps> = ({
    value,
    onChange,
    onBlur,
    disabled,
    accept = "*",
    maxFileSizeKB = 1024, // 1 MB
    existingFileName,
}) => {
    const [fileName, setFileName] = useState("Choose file");

    useEffect(() => {
        if (value && value.name) {
            setFileName(value.name);
        } else if (existingFileName) {
            setFileName(existingFileName);
        } else {
            setFileName("Choose file");
        }
    }, [value, existingFileName]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > maxFileSizeKB * 1024) {
                alert(`File size must be less than ${maxFileSizeKB} KB`);
                onChange?.(null);
                e.target.value = "";
                return;
            }
            onChange?.(file);
        }
    };

    return (
        <div className="w-full">
            <div className="relative">
                <label
                    htmlFor="file-upload"
                    className={`flex items-center justify-between border border-gray-300 rounded-md px-2 py-1 cursor-pointer bg-white hover:bg-gray-50 ${disabled ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                >
                    <span className="truncate text-gray-700">{fileName}</span>
                    <span className="ml-4 px-2 py-1 rounded">
                        <FiUpload className="text-xl text-gray-600" />
                    </span>
                </label>
                <input
                    id="file-upload"
                    type="file"
                    accept={accept}
                    className="hidden"
                    disabled={disabled}
                    onChange={handleChange}
                    onBlur={onBlur}
                />
            </div>
        </div>
    );
};

export default FileInput;

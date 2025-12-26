'use client';

import React, { useState, useCallback, useRef } from 'react';
import { Upload, FileCode, X, AlertCircle } from 'lucide-react';

interface FileUploaderProps {
    onFileSelect: (content: string, fileName: string) => void;
    isDisabled?: boolean;
}

const ALLOWED_EXTENSIONS = ['.js', '.jsx', '.ts', '.tsx', '.py', '.java', '.cpp', '.c', '.cs', '.go', '.rb', '.php', '.swift', '.kt', '.rs', '.vue', '.html', '.css', '.scss', '.sql'];

export default function FileUploader({ onFileSelect, isDisabled = false }: FileUploaderProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFile, setSelectedFile] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const validateFile = (file: File): boolean => {
        const extension = '.' + file.name.split('.').pop()?.toLowerCase();
        if (!ALLOWED_EXTENSIONS.includes(extension)) {
            setError(`Desteklenmeyen dosya türü. İzin verilen uzantılar: ${ALLOWED_EXTENSIONS.join(', ')}`);
            return false;
        }
        if (file.size > 1024 * 1024) { // 1MB limit
            setError('Dosya boyutu 1MB\'dan küçük olmalıdır.');
            return false;
        }
        return true;
    };

    const handleFile = async (file: File) => {
        setError(null);
        if (!validateFile(file)) return;

        try {
            const content = await file.text();
            setSelectedFile(file.name);
            onFileSelect(content, file.name);
        } catch (err) {
            setError('Dosya okunamadı. Lütfen tekrar deneyin.');
        }
    };

    const handleDragEnter = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            handleFile(files[0]);
        }
    };

    const handleClick = () => {
        if (!isDisabled) {
            fileInputRef.current?.click();
        }
    };

    const clearSelection = () => {
        setSelectedFile(null);
        setError(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className="w-full max-w-3xl mx-auto">
            {/* Drop Zone */}
            <div
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={handleClick}
                className={`
          drop-zone relative rounded-2xl p-12 cursor-pointer
          transition-all duration-300 ease-out
          ${isDragging ? 'dragging' : ''}
          ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${selectedFile ? 'border-primary/50 bg-primary/5' : ''}
        `}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    accept={ALLOWED_EXTENSIONS.join(',')}
                    onChange={handleInputChange}
                    className="hidden"
                    disabled={isDisabled}
                />

                <div className="flex flex-col items-center justify-center text-center">
                    {selectedFile ? (
                        <>
                            <div className="relative">
                                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                                    <FileCode size={40} className="text-primary" />
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        clearSelection();
                                    }}
                                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-error flex items-center justify-center hover:bg-error/80 transition-colors"
                                >
                                    <X size={14} className="text-white" />
                                </button>
                            </div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">{selectedFile}</h3>
                            <p className="text-muted">Dosya yüklendi - Analiz etmek için butona tıklayın</p>
                        </>
                    ) : (
                        <>
                            <div className={`w-20 h-20 rounded-2xl bg-card flex items-center justify-center mb-6 transition-transform ${isDragging ? 'scale-110' : ''}`}>
                                <Upload size={40} className={`transition-colors ${isDragging ? 'text-primary' : 'text-muted'}`} />
                            </div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">
                                {isDragging ? 'Dosyayı bırakın' : 'Kod dosyanızı sürükleyin veya tıklayın'}
                            </h3>
                            <p className="text-muted mb-4">
                                Desteklenen formatlar: JS, TS, Python, Java, C++, Go, Ruby, PHP, Swift ve daha fazlası
                            </p>
                            <div className="flex flex-wrap gap-2 justify-center">
                                {['.js', '.py', '.ts', '.java', '.cpp'].map((ext) => (
                                    <span key={ext} className="px-3 py-1 rounded-full text-xs bg-card text-muted border border-border">
                                        {ext}
                                    </span>
                                ))}
                                <span className="px-3 py-1 rounded-full text-xs bg-card text-muted border border-border">
                                    +{ALLOWED_EXTENSIONS.length - 5} daha
                                </span>
                            </div>
                        </>
                    )}
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-primary/30" />
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary/30" />
                <div className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-primary/30" />
                <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-primary/30" />
            </div>

            {/* Error Message */}
            {error && (
                <div className="mt-4 p-4 rounded-xl bg-error/10 border border-error/20 flex items-start gap-3 fade-in">
                    <AlertCircle size={20} className="text-error shrink-0 mt-0.5" />
                    <p className="text-error text-sm">{error}</p>
                </div>
            )}
        </div>
    );
}

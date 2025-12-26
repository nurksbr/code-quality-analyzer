'use client';

import React from 'react';
import { Code, Sparkles, Shield, Zap } from 'lucide-react';

interface LoadingAnimationProps {
    fileName?: string;
}

export default function LoadingAnimation({ fileName }: LoadingAnimationProps) {
    const steps = [
        { icon: Code, label: 'Kod ayrıştırılıyor...', color: 'text-blue-400' },
        { icon: Shield, label: 'Güvenlik analizi yapılıyor...', color: 'text-green-400' },
        { icon: Zap, label: 'Performans kontrol ediliyor...', color: 'text-yellow-400' },
        { icon: Sparkles, label: 'Öneriler hazırlanıyor...', color: 'text-purple-400' },
    ];

    return (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="text-center p-8 max-w-md">
                {/* Main spinner */}
                <div className="relative w-32 h-32 mx-auto mb-8">
                    {/* Outer ring */}
                    <div className="absolute inset-0 rounded-full border-4 border-border" />
                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" />

                    {/* Inner glow */}
                    <div className="absolute inset-4 rounded-full bg-primary/10 pulse-glow flex items-center justify-center">
                        <Code size={32} className="text-primary" />
                    </div>

                    {/* Orbiting dots */}
                    <div className="absolute inset-0 animate-spin-slow">
                        <div className="absolute top-0 left-1/2 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50" />
                    </div>
                    <div className="absolute inset-0 animate-spin-slow" style={{ animationDelay: '-1s' }}>
                        <div className="absolute top-1/2 right-0 w-3 h-3 -mr-1.5 -mt-1.5 rounded-full bg-green-400 shadow-lg shadow-green-400/50" />
                    </div>
                    <div className="absolute inset-0 animate-spin-slow" style={{ animationDelay: '-2s' }}>
                        <div className="absolute bottom-0 left-1/2 w-3 h-3 -ml-1.5 -mb-1.5 rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/50" />
                    </div>
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-foreground mb-2">Kod Analizi Yapılıyor</h2>
                {fileName && (
                    <p className="text-muted mb-6 font-mono text-sm bg-card px-4 py-2 rounded-lg inline-block">
                        {fileName}
                    </p>
                )}

                {/* Steps */}
                <div className="space-y-3 text-left">
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <div
                                key={index}
                                className="flex items-center gap-3 p-3 rounded-xl bg-card/50 border border-border fade-in"
                                style={{ animationDelay: `${index * 0.2}s` }}
                            >
                                <div className={`w-8 h-8 rounded-lg bg-card flex items-center justify-center ${step.color}`}>
                                    <Icon size={18} />
                                </div>
                                <span className="text-foreground text-sm">{step.label}</span>
                                <div className="ml-auto">
                                    <div className="w-4 h-4 rounded-full border-2 border-border border-t-primary animate-spin" />
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Progress bar */}
                <div className="mt-8">
                    <div className="h-1 rounded-full bg-card overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-primary via-purple-500 to-pink-500 animate-pulse" style={{ width: '60%' }} />
                    </div>
                    <p className="text-xs text-muted mt-2">AI modeli analiz ediyor...</p>
                </div>
            </div>
        </div>
    );
}

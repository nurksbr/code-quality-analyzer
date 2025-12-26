'use client';

import React from 'react';

interface ScoreCircleProps {
    score: number;
    size?: number;
}

export default function ScoreCircle({ score, size = 180 }: ScoreCircleProps) {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    const getScoreColor = (score: number): string => {
        if (score >= 80) return '#22c55e'; // green
        if (score >= 60) return '#f59e0b'; // yellow
        if (score >= 40) return '#f97316'; // orange
        return '#ef4444'; // red
    };

    const getScoreLabel = (score: number): string => {
        if (score >= 90) return 'Mükemmel';
        if (score >= 80) return 'Çok İyi';
        if (score >= 70) return 'İyi';
        if (score >= 60) return 'Orta';
        if (score >= 40) return 'Düşük';
        return 'Kritik';
    };

    const scoreColor = getScoreColor(score);
    const scoreLabel = getScoreLabel(score);

    return (
        <div className="relative inline-flex items-center justify-center">
            <svg width={size} height={size} viewBox="0 0 100 100" className="-rotate-90">
                {/* Background circle */}
                <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-border"
                />

                {/* Score circle */}
                <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke={scoreColor}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    className="score-circle"
                    style={{
                        filter: `drop-shadow(0 0 8px ${scoreColor}50)`,
                        transition: 'stroke-dashoffset 1.5s ease-out',
                    }}
                />

                {/* Glow effect */}
                <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke={scoreColor}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    opacity="0.3"
                    className="score-circle"
                    style={{
                        filter: `blur(4px)`,
                        transition: 'stroke-dashoffset 1.5s ease-out',
                    }}
                />
            </svg>

            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                    className="text-4xl font-bold"
                    style={{ color: scoreColor }}
                >
                    {score}
                </span>
                <span className="text-xs text-muted uppercase tracking-wider mt-1">
                    {scoreLabel}
                </span>
            </div>
        </div>
    );
}

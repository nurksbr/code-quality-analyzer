import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const SYSTEM_PROMPT = `Sen uzman bir kod denetçisisin. Gönderilen kodu; okunabilirlik, güvenlik, performans ve olası hatalar açısından incele. Yanıtını SADECE geçerli bir JSON formatında ver. JSON şeması şöyle olmalı: { "score": number, "summary": string, "issues": [{ "type": "error"|"warning", "line": number, "message": string }], "suggestions": string[] }.

Değerlendirme kriterleri:
1. Okunabilirlik: Değişken isimleri, kod yapısı, yorumlar
2. Güvenlik: SQL injection, XSS, güvensiz işlemler
3. Performans: Gereksiz döngüler, bellek sızıntıları, optimize edilmemiş algoritmalar
4. Hata potansiyeli: Null/undefined kontrolleri, hata yönetimi, edge case'ler

Puan hesaplama:
- 90-100: Mükemmel kod kalitesi
- 70-89: İyi, küçük iyileştirmeler gerekli
- 50-69: Orta, önemli iyileştirmeler gerekli
- 0-49: Düşük, ciddi sorunlar mevcut

Her zaman yapıcı ve öğretici ol. Türkçe açıklamalar yaz.`;

export async function POST(request: NextRequest) {
    try {
        // Check for API key
        const apiKey = process.env.OPENAI_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { error: 'OpenAI API anahtarı yapılandırılmamış. Lütfen .env.local dosyasına OPENAI_API_KEY ekleyin.' },
                { status: 500 }
            );
        }

        // Parse request body
        const body = await request.json();
        const { content, fileName } = body;

        if (!content) {
            return NextResponse.json(
                { error: 'Kod içeriği gerekli.' },
                { status: 400 }
            );
        }

        // Initialize OpenAI client
        const openai = new OpenAI({
            apiKey: apiKey,
        });

        // Create chat completion
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: SYSTEM_PROMPT,
                },
                {
                    role: 'user',
                    content: `Dosya adı: ${fileName || 'unknown'}\n\nKod içeriği:\n\`\`\`\n${content}\n\`\`\``,
                },
            ],
            temperature: 0.3,
            max_tokens: 2000,
            response_format: { type: 'json_object' },
        });

        // Extract response
        const responseContent = completion.choices[0]?.message?.content;

        if (!responseContent) {
            return NextResponse.json(
                { error: 'AI modelinden yanıt alınamadı.' },
                { status: 500 }
            );
        }

        // Parse JSON response
        try {
            const analysisResult = JSON.parse(responseContent);

            // Validate response structure
            if (
                typeof analysisResult.score !== 'number' ||
                typeof analysisResult.summary !== 'string' ||
                !Array.isArray(analysisResult.issues) ||
                !Array.isArray(analysisResult.suggestions)
            ) {
                throw new Error('Invalid response structure');
            }

            // Ensure score is within bounds
            analysisResult.score = Math.min(100, Math.max(0, Math.round(analysisResult.score)));

            return NextResponse.json(analysisResult);
        } catch (parseError) {
            console.error('JSON parse error:', parseError);
            return NextResponse.json(
                { error: 'AI yanıtı işlenemedi. Lütfen tekrar deneyin.' },
                { status: 500 }
            );
        }
    } catch (error: any) {
        console.error('API Error:', error);

        // Handle specific OpenAI errors
        if (error?.code === 'insufficient_quota') {
            return NextResponse.json(
                { error: 'OpenAI API kotası aşıldı. Lütfen hesabınızı kontrol edin.' },
                { status: 429 }
            );
        }

        if (error?.code === 'invalid_api_key') {
            return NextResponse.json(
                { error: 'Geçersiz OpenAI API anahtarı.' },
                { status: 401 }
            );
        }

        if (error?.code === 'rate_limit_exceeded') {
            return NextResponse.json(
                { error: 'Çok fazla istek gönderildi. Lütfen birkaç saniye bekleyin.' },
                { status: 429 }
            );
        }

        return NextResponse.json(
            { error: 'Bir hata oluştu. Lütfen tekrar deneyin.' },
            { status: 500 }
        );
    }
}

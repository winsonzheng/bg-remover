import { NextRequest, NextResponse } from 'next/server';
import FormData from 'form-data';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('image') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const apiKey = process.env.REMOVEBG_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    // 将文件转换为 Buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 调用 Remove.bg API
    const removebgFormData = new FormData();
    removebgFormData.append('image_file', buffer, {
      filename: file.name,
      contentType: file.type,
    });
    removebgFormData.append('size', 'auto');

    const response = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: {
        'X-Api-Key': apiKey,
        ...removebgFormData.getHeaders(),
      },
      body: removebgFormData as any,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.errors?.[0]?.title || 'Background removal failed');
    }

    const resultBuffer = await response.arrayBuffer();
    
    return new NextResponse(resultBuffer, {
      headers: {
        'Content-Type': 'image/png',
        'X-Credits-Charged': response.headers.get('X-Credits-Charged') || '1',
      },
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to process image' },
      { status: 500 }
    );
  }
}

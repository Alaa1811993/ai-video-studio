import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { script } = await req.json();

    if (!script || typeof script !== 'string') {
      return NextResponse.json({ error: 'Script is required' }, { status: 400 });
    }

    // Split text by line breaks or sentences to create distinct scenes
    const sentences = script
      .split(/(?<=[.!?])\s+/)
      .filter((line) => line.trim().length > 5);

    const scenes = sentences.map((sentence, index) => {
      const sceneNum = index + 1;
      return {
        id: `scene-${Date.now()}-${sceneNum}`,
        sceneNumber: sceneNum,
        narration: sentence.trim(),
        visualPrompt: `Cinematic movie scene depicting: ${sentence.trim()}, highly detailed, photorealistic, 8k resolution`,
        durationInSeconds: 5,
        imageUrl: '', // Blank until the user clicks "Render Scene Image"
      };
    });

    return NextResponse.json({ scenes });
  } catch (error) {
    console.error('Scene generation error:', error);
    return NextResponse.json(
      { error: 'Failed to break down script into scenes' },
      { status: 500 }
    );
  }
}
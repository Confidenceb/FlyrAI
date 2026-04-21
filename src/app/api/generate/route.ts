import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const { designType, businessType, textContent, colorPreference, style } = payload;

    console.log(`Generating: ${designType} for ${businessType}. Style: ${style}, Color: ${colorPreference}`);
    console.log(`Text Content: ${textContent}`);

    // Simulate an AI generation delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Return a mock generated image based loosely on style
    let mockImageUrl = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80';
    if (style === 'Clean') mockImageUrl = 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=600&q=80';
    if (style === 'Bold') mockImageUrl = 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=600&q=80';
    if (style === 'Luxury') mockImageUrl = 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?auto=format&fit=crop&w=600&q=80';
    if (style === 'Playful') mockImageUrl = 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80';
    
    return NextResponse.json({
      success: true,
      imageUrl: mockImageUrl,
      metadata: payload
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to generate' }, { status: 500 });
  }
}

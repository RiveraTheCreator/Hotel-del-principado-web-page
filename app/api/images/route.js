import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const folder = url.searchParams.get('folder') || 'AREAS_DEL_HOTEL';
    const base = path.join(process.cwd(), 'public', 'FOTOS_REALES_DEL_HOTEL', folder);
    const files = fs.existsSync(base) ? fs.readdirSync(base) : [];
    const images = files.filter(f => /\.(jpe?g|png|webp|gif|avif)$/i.test(f)).map(f => `/FOTOS_REALES_DEL_HOTEL/${folder}/${encodeURIComponent(f)}`);
    return NextResponse.json(images);
  } catch (err) {
    return NextResponse.json([], { status: 500 });
  }
}

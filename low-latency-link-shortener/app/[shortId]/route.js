import { NextResponse } from 'next/server';
import { waitUntil } from '@vercel/functions'; // Keep server alive for background work
import redis from '@/lib/redis';
import db from '@/lib/db';
import Url from '@/models/Url';

export async function GET(req, { params })
{
  const { shortId } = await params;

  const cache = await redis.get(shortId);

  if (cache) 
  {
    waitUntil(incrementClicks(shortId));
    return NextResponse.redirect(cache);
  }
  await db();
  const urlEntry = await Url.findOne({ short: shortId });
  if (!urlEntry)
  {
    return NextResponse.json({ error: "Link not found" }, { status: 404 });
  }
  await redis.set(shortId, urlEntry.original, 'EX', 3600); 
  waitUntil(incrementClicks(shortId));
  return NextResponse.redirect(urlEntry.original);
}
async function incrementClicks(shortId) 
{
  await redis.incr(`stats:${shortId}`);
  await db();
  await Url.updateOne(
    { short: shortId },
    { $inc: { clicks: 1 } }
  );
}
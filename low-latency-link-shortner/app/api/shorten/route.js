import { NextResponse } from 'next/server';
import { nanoid } from 'nanoid';
import redis from '@/lib/redis';
import db from "../../../lib/db";
import Ur from '@/models/Url';
export async function POST(req) 
{
    const body = await req.json();
    const { url } = body;
    const ip = req.headers.get('x-forwarded-for') ;
    const key = `limit:${ip}`;
    const count = await redis.get(key);
    if (count && parseInt(count) >= 10) 
    {
        return NextResponse.json({ error: "Limit reached, wait 1 min" }, { status: 429 });
    }
    await redis.incr(key);
    if (!count) await redis.expire(key, 60);
    await db();
    const existingData = await Ur.findOne({ original: url });
    if (existingData) {
        return NextResponse.json({ short: existingData.short });
    }
    const short = nanoid(6);
    await Ur.create({ original: url, short: short });
    return NextResponse.json({ short });
}
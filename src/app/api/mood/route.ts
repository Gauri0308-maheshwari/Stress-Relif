import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Mood from '@/models/Mood';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { mood, note } = await req.json();
    if (!mood) {
      return NextResponse.json({ message: 'Mood is required' }, { status: 400 });
    }

    await dbConnect();
    
    const newMood = await Mood.create({
      userId: (session.user as any).id,
      mood,
      note,
    });

    return NextResponse.json({ message: 'Mood saved successfully', data: newMood }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Error saving mood', error }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    
    const moods = await Mood.find({ userId: (session.user as any).id }).sort({ createdAt: -1 });

    return NextResponse.json({ data: moods }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching moods', error }, { status: 500 });
  }
}

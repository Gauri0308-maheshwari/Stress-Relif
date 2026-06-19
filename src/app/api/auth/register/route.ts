import { NextResponse } from 'next-server';
// Wait, actually I should import from 'next/server'
import { NextRequest, NextResponse as ServerResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();
    
    if (!name || !email || !password) {
      return ServerResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    await dbConnect();
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return ServerResponse.json({ message: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return ServerResponse.json({ message: 'User created successfully' }, { status: 201 });
  } catch (error) {
    return ServerResponse.json({ message: 'Error creating user', error }, { status: 500 });
  }
}

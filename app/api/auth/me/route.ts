import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifyToken } from '@/lib/auth';

const prisma = new PrismaClient();

export async function GET(request: Request) {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);

    if (!payload) {
        return NextResponse.json({ message: 'Invalid or expired token' }, { status: 401 });
    }

    try {
        let user: any = null;

        if (payload.role === 'staff') {
            user = await prisma.staff.findUnique({ where: { staff_id: payload.id } });
        } else if (payload.role === 'student') {
            user = await prisma.student.findUnique({ where: { student_id: payload.id } });
        }

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        // Return safe user data (exclude password)
        const { password, ...safeUser } = user;

        return NextResponse.json({
            user: {
                ...safeUser,
                role: payload.role
            }
        });

    } catch (error) {
        console.error('Auth check error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}

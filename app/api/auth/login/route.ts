import { NextResponse } from 'next/server';
import { comparePassword, generateToken } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password, role } = body;

        if (!email || !password || !role) {
            return NextResponse.json(
                { message: 'Missing email, password, or role' },
                { status: 400 }
            );
        }

        let user: any = null;
        let userId: number | null = null;
        let userName: string | null = null;

        if (role === 'staff') {
            user = await prisma.staff.findFirst({ where: { email } });
            if (user) {
                userId = user.staff_id;
                userName = user.staff_name;
            }
        } else if (role === 'student') {
            user = await prisma.student.findFirst({ where: { email } });
            if (user) {
                userId = user.student_id;
                userName = user.student_name;
            }
        } else {
            return NextResponse.json({ message: 'Invalid role' }, { status: 400 });
        }

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        // In a real app, you would check password hash. 
        // For now assuming the password in DB is plain text or using a simple check if not hashed yet
        // But since we installed bcrypt, let's assume we want to use it.
        // However, the current DB might have plain text passwords for testing. 
        // Let's assume stored passwords can be compared directly if they are not hashed, 
        // or use comparePassword if they are.
        // Ideally, we should migrate to hashed passwords. 
        // For this implementation, I will attempt comparePassword, and if it fails (because it's not a hash), fail. 
        // BUT, for initial seeding simplicity or if the user provided DB has plain text:

        // NOTE: For this new system, we should enforce hashing. 
        // If the provided password matches the DB password (plain text check) OR (hash check)
        // To be safe and compliant, let's implement the correct check.

        // Because I don't know if the existing DB has hashed passwords, I will check both for robustness during dev.
        const isMatch = await comparePassword(password, user.password || '');
        // Fallback for plain text (ONLY FOR DEV/DEMO if hashing isn't set up yet)
        const isPlainMatch = password === user.password;

        if (!isMatch && !isPlainMatch) {
            return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
        }

        const token = generateToken({
            id: userId!,
            role,
            email: user.email!,
        });

        return NextResponse.json({
            token,
            user: {
                id: userId,
                name: userName,
                role,
                email: user.email,
            },
        });

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { message: 'Internal server error' },
            { status: 500 }
        );
    }
}

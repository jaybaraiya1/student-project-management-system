import { NextResponse } from 'next/server';
import { hashPassword } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET /api/staff - List all staff
export async function GET() {
    try {
        const staff = await prisma.staff.findMany({
            select: {
                staff_id: true,
                staff_name: true,
                email: true,
                phone: true,
                description: true,
                created: true
            }
        });
        return NextResponse.json(staff);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching staff' }, { status: 500 });
    }
}

// POST /api/staff - Create new staff
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { staff_name, email, phone, password, description } = body;

        // Basic validation
        if (!staff_name || !email || !password) {
            return NextResponse.json(
                { message: 'Name, email and password are required' },
                { status: 400 }
            );
        }

        // Check if exists
        const existing = await prisma.staff.findFirst({ where: { email } });
        if (existing) {
            return NextResponse.json({ message: 'Email already registered' }, { status: 409 });
        }

        const hashedPassword = await hashPassword(password);

        const newStaff = await prisma.staff.create({
            data: {
                staff_name,
                email,
                phone,
                password: hashedPassword,
                description
            }
        });

        const { password: _, ...safeStaff } = newStaff;

        return NextResponse.json(safeStaff, { status: 201 });

    } catch (error) {
        console.error('Error creating staff:', error);
        return NextResponse.json({ message: 'Error creating staff' }, { status: 500 });
    }
}

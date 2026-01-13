import { NextResponse } from 'next/server';
import { hashPassword } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET /api/students - List all students
export async function GET() {
    try {
        const students = await prisma.student.findMany({
            select: {
                student_id: true,
                student_name: true,
                email: true,
                phone: true,
                description: true,
                created: true
            }
        });
        return NextResponse.json(students);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching students' }, { status: 500 });
    }
}

// POST /api/students - Create new student
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { student_name, email, phone, password, description } = body;

        if (!student_name || !email || !password) {
            return NextResponse.json(
                { message: 'Name, email, and password are required' },
                { status: 400 }
            );
        }

        const existing = await prisma.student.findFirst({ where: { email } });
        if (existing) {
            return NextResponse.json({ message: 'Email already registered' }, { status: 409 });
        }

        const hashedPassword = await hashPassword(password);

        const newStudent = await prisma.student.create({
            data: {
                student_name,
                email,
                phone,
                password: hashedPassword,
                description
            }
        });

        const { password: _, ...safeStudent } = newStudent;

        return NextResponse.json(safeStudent, { status: 201 });

    } catch (error) {
        console.error('Error creating student:', error);
        return NextResponse.json({ message: 'Error creating student' }, { status: 500 });
    }
}

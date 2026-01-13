import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST /api/groups/[id]/members
export async function POST(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { student_id, is_group_leader } = body;

        if (!student_id) {
            return NextResponse.json({ message: 'Student ID is required' }, { status: 400 });
        }

        // Check if group exists
        const group = await prisma.project_group.findUnique({
            where: { project_group_id: Number(id) }
        });
        if (!group) {
            return NextResponse.json({ message: 'Group not found' }, { status: 404 });
        }

        // Add member
        const member = await prisma.project_group_member.create({
            data: {
                project_group_id: Number(id),
                student_id: Number(student_id),
                is_group_leader: is_group_leader || false
            }
        });

        return NextResponse.json(member, { status: 201 });

    } catch (error) {
        console.error('Error adding member:', error);
        return NextResponse.json({ message: 'Error adding member' }, { status: 500 });
    }
}

// GET /api/groups/[id]/members - List members
export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const members = await prisma.project_group_member.findMany({
            where: { project_group_id: Number(id) },
            include: {
                student: true
            }
        });
        return NextResponse.json(members);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching members' }, { status: 500 });
    }
}

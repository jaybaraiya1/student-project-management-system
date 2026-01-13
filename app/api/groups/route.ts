import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET /api/groups
export async function GET(request: Request) {
    try {
        const groups = await prisma.project_group.findMany({
            include: {
                project_type: true,
                project_group_member: {
                    include: {
                        student: true
                    }
                },
                staff_project_group_convener_staff_idTostaff: {
                    select: { staff_name: true }
                }
            }
        });
        return NextResponse.json(groups);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: 'Error fetching groups' }, { status: 500 });
    }
}

// POST /api/groups
export async function POST(request: Request) {
    try {
        const authHeader = request.headers.get('Authorization');
        // Ensure only authenticated users (likely students or staff) can create?
        // Requirement says Student Leader creates group.

        const body = await request.json();
        const {
            project_group_name,
            project_type_id,
            project_title,
            project_area,
            description,

            leader_student_id, // Backward compatibility
            members // Expecting array of { student_id, is_group_leader }
        } = body;

        if (!project_group_name || !project_title) {
            return NextResponse.json({ message: 'Group Name and Project Title are required' }, { status: 400 });
        }

        // Create group and members
        const newGroup = await prisma.project_group.create({
            data: {
                project_group_name,
                project_type_id: Number(project_type_id),
                project_title,
                project_area,
                description,
                project_group_member: {
                    create: members && Array.isArray(members)
                        ? members.map((m: any) => ({
                            student_id: Number(m.student_id),
                            is_group_leader: m.is_group_leader || false,
                            description: 'Initial member'
                        }))
                        : leader_student_id ? [{
                            student_id: Number(leader_student_id),
                            is_group_leader: true
                        }] : []
                }
            }
        });

        return NextResponse.json(newGroup, { status: 201 });

    } catch (error) {
        console.error('Error creating group:', error);
        return NextResponse.json({ message: 'Error creating group' }, { status: 500 });
    }
}

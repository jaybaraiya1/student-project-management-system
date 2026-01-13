import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/meetings - List meetings
// Optional query params: group_id, staff_id
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const group_id = searchParams.get('group_id');
        const staff_id = searchParams.get('staff_id');

        const where: any = {};
        if (group_id) where.project_group_id = Number(group_id);
        if (staff_id) where.guide_staff_id = Number(staff_id);

        const meetings = await prisma.project_meeting.findMany({
            where,
            include: {
                project_group: true,
                staff: { select: { staff_name: true } }
            },
            orderBy: { meeting_datetime: 'desc' }
        });

        return NextResponse.json(meetings);

    } catch (error) {
        return NextResponse.json({ message: 'Error fetching meetings' }, { status: 500 });
    }
}

// POST /api/meetings - Schedule meeting
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {
            project_group_id,
            guide_staff_id,
            meeting_datetime,
            meeting_purpose,
            meeting_location
        } = body;

        if (!project_group_id || !meeting_datetime) {
            return NextResponse.json({ message: 'Group ID and Date/Time are required' }, { status: 400 });
        }

        const newMeeting = await prisma.project_meeting.create({
            data: {
                project_group_id: Number(project_group_id),
                guide_staff_id: guide_staff_id ? Number(guide_staff_id) : undefined,
                meeting_datetime: new Date(meeting_datetime),
                meeting_purpose,
                meeting_location,
                meeting_status: 'Scheduled'
            }
        });

        return NextResponse.json(newMeeting, { status: 201 });

    } catch (error) {
        console.error('Error creating meeting:', error);
        return NextResponse.json({ message: 'Error creating meeting' }, { status: 500 });
    }
}

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/reports/attendance/[groupId]
export async function GET(
    request: Request,
    { params }: { params: Promise<{ groupId: string }> }
) {
    try {
        const { groupId } = await params;

        // Get all meetings for this group and attendance records
        const meetings = await prisma.project_meeting.findMany({
            where: { project_group_id: Number(groupId) },
            include: {
                project_meeting_attendance: {
                    include: { student: true }
                }
            },
            orderBy: { meeting_datetime: 'desc' }
        });

        // Calculate stats per student?
        // Let's return raw meeting attendance data structured for report.

        const report = meetings.map((m: any) => ({
            meeting_id: m.project_meeting_id,
            date: m.meeting_datetime,
            purpose: m.meeting_purpose,
            attendance: m.project_meeting_attendance.map((a: any) => ({
                student_name: a.student?.student_name,
                is_present: a.is_present,
                remarks: a.attendance_remarks
            }))
        }));

        return NextResponse.json(report);

    } catch (error) {
        console.error('Error fetching attendance report:', error);
        return NextResponse.json({ message: 'Error fetching attendance report' }, { status: 500 });
    }
}

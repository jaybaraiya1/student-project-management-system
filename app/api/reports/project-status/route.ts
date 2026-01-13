import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/reports/project-status
export async function GET() {
    try {
        // Aggregate data: List all groups with meeting counts? 
        // For simple report: List groups and their "status" based on meetings or type.

        const groups = await prisma.project_group.findMany({
            include: {
                _count: {
                    select: { project_meeting: true }
                }
            }
        });

        const report = groups.map((g: any) => ({
            project_group_id: g.project_group_id,
            project_title: g.project_title,
            meeting_count: g._count.project_meeting,
            // Calculate attendance? Need more complex query.
            // For now, return basic status.
            status: g._count.project_meeting > 0 ? 'Active' : 'No Meetings'
        }));

        return NextResponse.json(report);

    } catch (error) {
        console.error('Error fetching project status report:', error);
        return NextResponse.json({ message: 'Error fetching report' }, { status: 500 });
    }
}

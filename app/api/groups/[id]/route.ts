import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/groups/[id]
export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const group = await prisma.project_group.findUnique({
            where: { project_group_id: Number(id) },
            include: {
                project_type: true,
                project_group_member: {
                    include: { student: true }
                },
                staff_project_group_convener_staff_idTostaff: true, // Assuming relation names from schema
                staff_project_group_expert_staff_idTostaff: true
            }
        });

        if (!group) {
            return NextResponse.json({ message: 'Group not found' }, { status: 404 });
        }

        return NextResponse.json(group);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching group' }, { status: 500 });
    }
}

// PUT /api/groups/[id]
export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const {
            guide_staff_name,
            convener_staff_id,
            expert_staff_id,
            status // This field doesn't explicitly exist in schema project_group main table? 
            // Checking schema... project_group has `description` but no explicit `status` column?
            // Ah, `project_meeting` has status. `project_group` columns: 
            // project_group_id, project_group_name, project_type_id, guide_staff_name, project_title, project_area, ...
            // It seems there is no status column in project_group.
            // Maybe it's implicitly tracked or I missed it.
            // Re-reading schema Step 10: 
            // 11: model project_group { ... 19: average_cpi ... 20: convener_staff_id ... }
            // No status column. I will just update editable fields.
        } = body;

        const updatedGroup = await prisma.project_group.update({
            where: { project_group_id: Number(id) },
            data: {
                guide_staff_name,
                convener_staff_id: convener_staff_id ? Number(convener_staff_id) : undefined,
                expert_staff_id: expert_staff_id ? Number(expert_staff_id) : undefined,
                modified: new Date()
            }
        });

        return NextResponse.json(updatedGroup);

    } catch (error) {
        console.error('Error updating group:', error);
        return NextResponse.json({ message: 'Error updating group' }, { status: 500 });
    }
}

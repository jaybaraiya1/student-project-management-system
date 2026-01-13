import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/project-types
export async function GET() {
    try {
        const types = await prisma.project_type.findMany();
        return NextResponse.json(types);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching project types' }, { status: 500 });
    }
}

// POST /api/project-types
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { project_type_name, description } = body;

        if (!project_type_name) {
            return NextResponse.json({ message: 'Project type name is required' }, { status: 400 });
        }

        const newType = await prisma.project_type.create({
            data: {
                project_type_name,
                description
            }
        });

        return NextResponse.json(newType, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: 'Error creating project type' }, { status: 500 });
    }
}

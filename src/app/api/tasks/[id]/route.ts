import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/db";
import { tasks } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createSuccessResponse, createErrorResponse, ApiError } from "@/lib/utils";

// GET /api/tasks/[id] - Get a single task
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const [task] = await db
      .select()
      .from(tasks)
      .where(eq(tasks.id, params.id));

    if (!task) {
      throw new ApiError(404, "Task not found");
    }

    return NextResponse.json(
      createSuccessResponse(task, "Task retrieved successfully"),
      { status: 200 }
    );
  } catch (error) {
    const response = createErrorResponse(error);
    return NextResponse.json(response, { status: response.statusCode });
  }
}

// PUT /api/tasks/[id] - Update a task
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { title, description, priority, status, categoryId, dueDate } = body;

    // Verify task exists
    const [existingTask] = await db
      .select()
      .from(tasks)
      .where(eq(tasks.id, params.id));

    if (!existingTask) {
      throw new ApiError(404, "Task not found");
    }

    const updateData: Record<string, any> = {};

    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (priority !== undefined) updateData.priority = priority;
    if (status !== undefined) updateData.status = status;
    if (categoryId !== undefined) updateData.categoryId = categoryId;
    if (dueDate !== undefined) updateData.dueDate = dueDate ? new Date(dueDate) : null;
    if (status === "completed" && !existingTask.completedAt) {
      updateData.completedAt = new Date();
    } else if (status !== "completed") {
      updateData.completedAt = null;
    }

    updateData.updatedAt = new Date();

    const [updatedTask] = await db
      .update(tasks)
      .set(updateData)
      .where(eq(tasks.id, params.id))
      .returning();

    return NextResponse.json(
      createSuccessResponse(updatedTask, "Task updated successfully"),
      { status: 200 }
    );
  } catch (error) {
    const response = createErrorResponse(error);
    return NextResponse.json(response, { status: response.statusCode });
  }
}

// DELETE /api/tasks/[id] - Delete a task
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Verify task exists
    const [existingTask] = await db
      .select()
      .from(tasks)
      .where(eq(tasks.id, params.id));

    if (!existingTask) {
      throw new ApiError(404, "Task not found");
    }

    const [deletedTask] = await db
      .delete(tasks)
      .where(eq(tasks.id, params.id))
      .returning();

    return NextResponse.json(
      createSuccessResponse(deletedTask, "Task deleted successfully"),
      { status: 200 }
    );
  } catch (error) {
    const response = createErrorResponse(error);
    return NextResponse.json(response, { status: response.statusCode });
  }
}

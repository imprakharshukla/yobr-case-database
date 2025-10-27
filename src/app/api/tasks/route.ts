import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/db";
import { tasks, categories } from "@/db/schema";
import { eq, and, like, gte, lte, desc } from "drizzle-orm";
import { createSuccessResponse, createErrorResponse, ApiError } from "@/lib/utils";

// GET /api/tasks - Get all tasks with filtering
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get("userId");
    const categoryId = searchParams.get("categoryId");
    const status = searchParams.get("status");
    const priority = searchParams.get("priority");
    const showOverdue = searchParams.get("showOverdue") === "true";
    const search = searchParams.get("search");

    if (!userId) {
      throw new ApiError(400, "userId is required");
    }

    const conditions = [eq(tasks.userId, userId)];

    if (categoryId) {
      conditions.push(eq(tasks.categoryId, categoryId));
    }

    if (status) {
      conditions.push(eq(tasks.status, status));
    }

    if (priority) {
      conditions.push(eq(tasks.priority, priority));
    }

    if (search) {
      conditions.push(
        like(tasks.title, `%${search}%`)
      );
    }

    if (showOverdue) {
      const now = new Date();
      conditions.push(
        and(
          lte(tasks.dueDate, now),
          eq(tasks.status, "pending")
        )
      );
    }

    const result = await db
      .select()
      .from(tasks)
      .where(and(...conditions))
      .orderBy(desc(tasks.createdAt));

    return NextResponse.json(
      createSuccessResponse(result, "Tasks retrieved successfully"),
      { status: 200 }
    );
  } catch (error) {
    const response = createErrorResponse(error);
    return NextResponse.json(response, { status: response.statusCode });
  }
}

// POST /api/tasks - Create a new task
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, categoryId, title, description, priority, dueDate } = body;

    if (!userId || !title) {
      throw new ApiError(400, "userId and title are required");
    }

    const [newTask] = await db
      .insert(tasks)
      .values({
        userId,
        categoryId: categoryId || null,
        title,
        description: description || null,
        priority: priority || "medium",
        status: "pending",
        dueDate: dueDate ? new Date(dueDate) : null,
      })
      .returning();

    return NextResponse.json(
      createSuccessResponse(newTask, "Task created successfully"),
      { status: 201 }
    );
  } catch (error) {
    const response = createErrorResponse(error);
    return NextResponse.json(response, { status: response.statusCode });
  }
}

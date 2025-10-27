import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/db";
import { categories } from "@/db/schema";
import { eq, and, like, desc } from "drizzle-orm";
import { createSuccessResponse, createErrorResponse, ApiError } from "@/lib/utils";

// GET /api/categories - Get all categories for a user
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get("userId");
    const search = searchParams.get("search");

    if (!userId) {
      throw new ApiError(400, "userId is required");
    }

    const conditions = [eq(categories.userId, userId)];

    if (search) {
      conditions.push(
        like(categories.name, `%${search}%`)
      );
    }

    const result = await db
      .select()
      .from(categories)
      .where(and(...conditions))
      .orderBy(desc(categories.createdAt));

    return NextResponse.json(
      createSuccessResponse(result, "Categories retrieved successfully"),
      { status: 200 }
    );
  } catch (error) {
    const response = createErrorResponse(error);
    return NextResponse.json(response, { status: response.statusCode });
  }
}

// POST /api/categories - Create a new category
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, name, description, color } = body;

    if (!userId || !name) {
      throw new ApiError(400, "userId and name are required");
    }

    const [newCategory] = await db
      .insert(categories)
      .values({
        userId,
        name,
        description: description || null,
        color: color || "#3b82f6",
      })
      .returning();

    return NextResponse.json(
      createSuccessResponse(newCategory, "Category created successfully"),
      { status: 201 }
    );
  } catch (error) {
    const response = createErrorResponse(error);
    return NextResponse.json(response, { status: response.statusCode });
  }
}

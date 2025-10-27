import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/db";
import { categories } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createSuccessResponse, createErrorResponse, ApiError } from "@/lib/utils";

// GET /api/categories/[id] - Get a single category
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const [category] = await db
      .select()
      .from(categories)
      .where(eq(categories.id, params.id));

    if (!category) {
      throw new ApiError(404, "Category not found");
    }

    return NextResponse.json(
      createSuccessResponse(category, "Category retrieved successfully"),
      { status: 200 }
    );
  } catch (error) {
    const response = createErrorResponse(error);
    return NextResponse.json(response, { status: response.statusCode });
  }
}

// PUT /api/categories/[id] - Update a category
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { name, description, color } = body;

    // Verify category exists
    const [existingCategory] = await db
      .select()
      .from(categories)
      .where(eq(categories.id, params.id));

    if (!existingCategory) {
      throw new ApiError(404, "Category not found");
    }

    const updateData: Record<string, any> = {};

    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (color !== undefined) updateData.color = color;

    updateData.updatedAt = new Date();

    const [updatedCategory] = await db
      .update(categories)
      .set(updateData)
      .where(eq(categories.id, params.id))
      .returning();

    return NextResponse.json(
      createSuccessResponse(updatedCategory, "Category updated successfully"),
      { status: 200 }
    );
  } catch (error) {
    const response = createErrorResponse(error);
    return NextResponse.json(response, { status: response.statusCode });
  }
}

// DELETE /api/categories/[id] - Delete a category
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Verify category exists
    const [existingCategory] = await db
      .select()
      .from(categories)
      .where(eq(categories.id, params.id));

    if (!existingCategory) {
      throw new ApiError(404, "Category not found");
    }

    const [deletedCategory] = await db
      .delete(categories)
      .where(eq(categories.id, params.id))
      .returning();

    return NextResponse.json(
      createSuccessResponse(deletedCategory, "Category deleted successfully"),
      { status: 200 }
    );
  } catch (error) {
    const response = createErrorResponse(error);
    return NextResponse.json(response, { status: response.statusCode });
  }
}

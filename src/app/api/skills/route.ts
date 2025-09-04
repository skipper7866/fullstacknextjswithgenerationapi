import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { skills } from '@/lib/db/schema';

/**
 * @swagger
 * /api/skills:
 *   get:
 *     summary: Get all skills
 *     description: Retrieve a list of all skills in the portfolio
 *     tags:
 *       - Skills
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Skill'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
export async function GET() {
  try {
    const allSkills = await db.select().from(skills);
    return NextResponse.json(allSkills);
  } catch (error) {
    console.error('Error fetching skills:', error);
    return NextResponse.json(
      { error: 'Failed to fetch skills' },
      { status: 500 }
    );
  }
}

/**
 * @swagger
 * /api/skills:
 *   post:
 *     summary: Create a new skill
 *     description: Add a new skill to the portfolio
 *     tags:
 *       - Skills
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - category
 *               - proficiency
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 100
 *                 description: Name of the skill
 *               category:
 *                 type: string
 *                 maxLength: 50
 *                 description: Category of the skill (e.g., frontend, backend)
 *               proficiency:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 100
 *                 description: Proficiency level from 1-100
 *               icon:
 *                 type: string
 *                 maxLength: 100
 *                 description: Icon identifier for the skill
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Skill created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Skill'
 *       400:
 *         description: Bad request - missing required fields or invalid proficiency
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const newSkill = await db
      .insert(skills)
      .values(body)
      .returning();

    return NextResponse.json(newSkill[0], { status: 201 });
  } catch (error) {
    console.error('Error creating skill:', error);
    return NextResponse.json(
      { error: 'Failed to create skill' },
      { status: 500 }
    );
  }
}
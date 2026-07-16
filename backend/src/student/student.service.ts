import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

const SUBJECTS = {
  math: 'toan',
  literature: 'ngu_van',
  foreignLanguage: 'ngoai_ngu',
  physics: 'vat_li',
  chemistry: 'hoa_hoc',
  biology: 'sinh_hoc',
  history: 'lich_su',
  geography: 'dia_li',
  civicEducation: 'gdcd',
}

const GROUPS = {
  A: ['toan', 'vat_li', 'hoa_hoc'],
  B: ['toan', 'hoa_hoc', 'sinh_hoc'],
  C: ['ngu_van', 'lich_su', 'dia_li'],
  D: ['toan', 'ngu_van', 'ngoai_ngu'],
}

@Injectable()
export class StudentService {

  constructor(private readonly prisma: PrismaService) {}

  async getStatistics(subject: string) {
    const column = SUBJECTS[subject];

    // NOTE: column aliases must use double quotes ("...") for PostgreSQL —
    // single quotes ('...') are string literals in Postgres, not identifiers.
    // NOTE: SUM(...) on Postgres returns `bigint` by default, which Prisma
    // maps to JS BigInt — and JSON.stringify can't serialize BigInt. Casting
    // to ::int avoids that (safe here since counts are always small).
    const results = await this.prisma.$queryRawUnsafe(
      `SELECT
            SUM(CASE WHEN ${column} >=0 AND ${column} <2 THEN 1 ELSE 0 END)::int AS "0-2",
            SUM(CASE WHEN ${column} >=2 AND ${column} <4 THEN 1 ELSE 0 END)::int AS "2-4",
            SUM(CASE WHEN ${column} >=4 AND ${column} <6 THEN 1 ELSE 0 END)::int AS "4-6",
            SUM(CASE WHEN ${column} >=6 AND ${column} <8 THEN 1 ELSE 0 END)::int AS "6-8",
            SUM(CASE WHEN ${column} >=8 AND ${column} <=10 THEN 1 ELSE 0 END)::int AS "8-10"
        FROM students
        WHERE ${column} IS NOT NULL;`
    );

    return results;
  }

  async findBySbd(sbd: string) {
    const student = await this.prisma.student.findUnique({
      where: {
        sbd,
      },
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    return student;
  }

  async getTopByGroup(group: string) {
    const subjects = GROUPS[group];
    
    const results = await this.prisma.$queryRawUnsafe(
      `SELECT sbd, ${subjects[0]}, ${subjects[1]}, ${subjects[2]}, (${subjects.map((subject) => `${subject}`).join(' + ')}) AS total_score
        FROM students
        WHERE ${subjects.map((subject) => `${subject} IS NOT NULL`).join(' AND ')}
        ORDER BY total_score DESC
        LIMIT 10;`
    );

    return results;
  }
}
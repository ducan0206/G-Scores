import 'dotenv/config';
import { PrismaClient, Prisma } from "@prisma/client";
import fs from "fs";
import path from "path";
import csv from "csv-parser";

const prisma = new PrismaClient();

const BATCH_SIZE = 1000;

/** * Chuyển chuỗi điểm sang số */
function parseScore(value: string): number | null {
  if (!value || value.trim() === "") {
    return null;
  }

  return parseFloat(value);
}

/** * Mapping 1 dòng CSV sang Student */
function mapRowToStudent(row: any): Prisma.StudentCreateManyInput {
  return {
    sbd: row.sbd,

    math: parseScore(row.toan),
    literature: parseScore(row.ngu_van),
    foreignLanguage: parseScore(row.ngoai_ngu),

    physics: parseScore(row.vat_li),
    chemistry: parseScore(row.hoa_hoc),
    biology: parseScore(row.sinh_hoc),

    history: parseScore(row.lich_su),
    geography: parseScore(row.dia_li),
    civicEducation: parseScore(row.gdcd),

    foreignLanguageCode:
      row.ma_ngoai_ngu?.trim() === ""
        ? null
        : row.ma_ngoai_ngu,
  };
}

/** * Đọc CSV */
async function readCSV(): Promise<Prisma.StudentCreateManyInput[]> {
  return new Promise((resolve, reject) => {

    const students: Prisma.StudentCreateManyInput[] = [];

    const filePath = path.join(
      process.cwd(),
      "dataset",
      "diem_thi_thpt_2024.csv"
    );

    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => {
        students.push(mapRowToStudent(row));
      })
      .on("end", () => {
        resolve(students);
      })
      .on("error", (err) => {
        reject(err);
      });

  });
}

/** * Import theo batch */
async function importStudents(
  students: Prisma.StudentCreateManyInput[]
) {

  console.log(`Read ${students.length} students`);
  console.log("Start importing...\n");

  for (let i = 0; i < students.length; i += BATCH_SIZE) {

    const batch = students.slice(i, i + BATCH_SIZE);

    await prisma.student.createMany({
      data: batch,
      skipDuplicates: true,
    });

    console.log(
      `Imported ${Math.min(
        i + batch.length,
        students.length
      )}/${students.length}`
    );
  }

  console.log("\nImport completed.");
}

async function main() {

  console.log("=================================");
  console.log("THPT 2024 CSV Seeder");
  console.log("=================================\n");

  const students = await readCSV();

  await importStudents(students);

}

main()
  .catch((err) => {
    console.error("Seeder failed:");
    console.error(err);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
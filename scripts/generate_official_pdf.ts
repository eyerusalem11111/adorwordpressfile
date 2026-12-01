import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import * as fs from 'fs';
import * as path from 'path';

async function generateMonthlyReportTemplate() {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4 in points
  const { width, height } = page.getSize();

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  // Palette
  const navy = rgb(15 / 255, 30 / 255, 65 / 255);
  const blue = rgb(29 / 255, 78 / 255, 216 / 255);
  const darkGray = rgb(30 / 255, 41 / 255, 59 / 255);
  const lightGray = rgb(100 / 255, 116 / 255, 139 / 255);
  const bgBox = rgb(241 / 255, 245 / 255, 249 / 255);
  const borderBox = rgb(203 / 255, 213 / 255, 225 / 255);

  let y = height - 40;

  // Header banner bar
  page.drawRectangle({
    x: 36,
    y: y - 55,
    width: width - 72,
    height: 55,
    color: navy,
  });

  page.drawText('ADOR TUTORIAL CENTER', {
    x: 52,
    y: y - 24,
    size: 16,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  page.drawText('OFFICIAL MONTHLY ACADEMIC PERFORMANCE & EVALUATION REPORT', {
    x: 52,
    y: y - 40,
    size: 8.5,
    font: fontBold,
    color: rgb(191 / 255, 219 / 255, 254 / 255),
  });

  page.drawText('TEMPL-2025/26', {
    x: width - 140,
    y: y - 32,
    size: 10,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  y -= 75;

  // Contact sub-banner
  page.drawText('Headquarters: Addis Ababa, Ethiopia  |  Web: adortutorial.com  |  Email: reports@adortutorial.com  |  Tel: +251 912 629 431', {
    x: 40,
    y: y,
    size: 7.5,
    font: fontRegular,
    color: lightGray,
  });

  y -= 18;

  // Student & Tutor Details Box
  page.drawRectangle({
    x: 36,
    y: y - 80,
    width: width - 72,
    height: 80,
    color: bgBox,
    borderColor: borderBox,
    borderWidth: 1,
  });

  page.drawText('1. SESSION & STUDENT METADATA (Fill all fields)', {
    x: 48,
    y: y - 16,
    size: 9,
    font: fontBold,
    color: navy,
  });

  const row1Y = y - 38;
  page.drawText('Student Full Name: _________________________________', {
    x: 48,
    y: row1Y,
    size: 8.5,
    font: fontRegular,
    color: darkGray,
  });
  page.drawText('Grade / Level: ___________________', {
    x: 340,
    y: row1Y,
    size: 8.5,
    font: fontRegular,
    color: darkGray,
  });

  const row2Y = y - 58;
  page.drawText('Tutor Full Name:    _________________________________', {
    x: 48,
    y: row2Y,
    size: 8.5,
    font: fontRegular,
    color: darkGray,
  });
  page.drawText('Evaluation Month: _______________', {
    x: 340,
    y: row2Y,
    size: 8.5,
    font: fontRegular,
    color: darkGray,
  });

  const row3Y = y - 76;
  page.drawText('Subject(s) Taught: _________________________________', {
    x: 48,
    y: row3Y,
    size: 8.5,
    font: fontRegular,
    color: darkGray,
  });
  page.drawText('Total Hours Delivered: _________ hrs', {
    x: 340,
    y: row3Y,
    size: 8.5,
    font: fontRegular,
    color: darkGray,
  });

  y -= 105;

  // Section 2: Academic Competencies & Quantitative Scores
  page.drawRectangle({
    x: 36,
    y: y - 160,
    width: width - 72,
    height: 160,
    color: rgb(1, 1, 1),
    borderColor: borderBox,
    borderWidth: 1,
  });

  page.drawRectangle({
    x: 36,
    y: y - 24,
    width: width - 72,
    height: 24,
    color: rgb(224 / 255, 231 / 255, 255 / 255),
  });

  page.drawText('2. ACADEMIC COMPETENCIES & MONTHLY METRICS', {
    x: 48,
    y: y - 16,
    size: 9,
    font: fontBold,
    color: blue,
  });

  const competencies = [
    { title: 'Core Concept Comprehension & Subject Fluency', desc: 'Understanding fundamental theories, definitions & methods', defaultScore: '[     ] / 100' },
    { title: 'Homework Completion & Independent Problem Solving', desc: 'Consistency and accuracy in self-directed problem sets', defaultScore: '[     ] / 100' },
    { title: 'Exam / Quiz Readiness & Time Management', desc: 'Performance on mock tests, speed and analytical reasoning', defaultScore: '[     ] / 100' },
    { title: 'Student Engagement, Focus & Moral Discipline', desc: 'Active participation, attentiveness and academic integrity', defaultScore: '[     ] / 100' },
  ];

  let compY = y - 44;
  competencies.forEach((c) => {
    page.drawText(c.title, {
      x: 48,
      y: compY,
      size: 8.5,
      font: fontBold,
      color: darkGray,
    });
    page.drawText(c.desc, {
      x: 48,
      y: compY - 11,
      size: 7.5,
      font: fontRegular,
      color: lightGray,
    });
    page.drawText(c.defaultScore, {
      x: 440,
      y: compY - 4,
      size: 9,
      font: fontBold,
      color: navy,
    });
    compY -= 32;
  });

  y -= 185;

  // Section 3: Detailed Qualitative Observations
  page.drawRectangle({
    x: 36,
    y: y - 180,
    width: width - 72,
    height: 180,
    color: bgBox,
    borderColor: borderBox,
    borderWidth: 1,
  });

  page.drawText('3. QUALITATIVE ASSESSMENT & PEDAGOGICAL NOTES', {
    x: 48,
    y: y - 16,
    size: 9,
    font: fontBold,
    color: navy,
  });

  page.drawText('A. Significant Academic Strengths & Breakthroughs Observed This Month:', {
    x: 48,
    y: y - 34,
    size: 8,
    font: fontBold,
    color: darkGray,
  });
  page.drawLine({ start: { x: 48, y: y - 50 }, end: { x: width - 48, y: y - 50 }, color: borderBox, thickness: 1 });
  page.drawLine({ start: { x: 48, y: y - 66 }, end: { x: width - 48, y: y - 66 }, color: borderBox, thickness: 1 });

  page.drawText('B. Targeted Areas for Growth & Next Month Remedial Plan:', {
    x: 48,
    y: y - 86,
    size: 8,
    font: fontBold,
    color: darkGray,
  });
  page.drawLine({ start: { x: 48, y: y - 102 }, end: { x: width - 48, y: y - 102 }, color: borderBox, thickness: 1 });
  page.drawLine({ start: { x: 48, y: y - 118 }, end: { x: width - 48, y: y - 118 }, color: borderBox, thickness: 1 });

  page.drawText('C. Recommended Additional Study Hours & Home Practice Frequency:', {
    x: 48,
    y: y - 138,
    size: 8,
    font: fontBold,
    color: darkGray,
  });
  page.drawLine({ start: { x: 48, y: y - 154 }, end: { x: width - 48, y: y - 154 }, color: borderBox, thickness: 1 });
  page.drawLine({ start: { x: 48, y: y - 170 }, end: { x: width - 48, y: y - 170 }, color: borderBox, thickness: 1 });

  y -= 205;

  // Section 4: Signatures & Compliance
  page.drawRectangle({
    x: 36,
    y: y - 120,
    width: width - 72,
    height: 120,
    color: rgb(1, 1, 1),
    borderColor: borderBox,
    borderWidth: 1,
  });

  page.drawText('4. OFFICIAL VERIFICATION & ENDORSEMENT SIGNATURES', {
    x: 48,
    y: y - 16,
    size: 9,
    font: fontBold,
    color: navy,
  });

  // 3 Columns: Tutor, Parent, Center Stamp
  const col1X = 48;
  const col2X = 210;
  const col3X = 380;

  // Column 1: Tutor
  page.drawText('Assigned Tutor Declaration:', { x: col1X, y: y - 35, size: 8, font: fontBold, color: darkGray });
  page.drawText('I confirm the hours & metrics are accurate.', { x: col1X, y: y - 46, size: 6.5, font: fontOblique, color: lightGray });
  page.drawText('Signature: ______________________', { x: col1X, y: y - 80, size: 7.5, font: fontRegular, color: darkGray });
  page.drawText('Date:      ______________________', { x: col1X, y: y - 98, size: 7.5, font: fontRegular, color: darkGray });

  // Column 2: Parent
  page.drawText('Parent / Guardian Acknowledgment:', { x: col2X, y: y - 35, size: 8, font: fontBold, color: darkGray });
  page.drawText('I have reviewed the progress report.', { x: col2X, y: y - 46, size: 6.5, font: fontOblique, color: lightGray });
  page.drawText('Signature: ______________________', { x: col2X, y: y - 80, size: 7.5, font: fontRegular, color: darkGray });
  page.drawText('Date:      ______________________', { x: col2X, y: y - 98, size: 7.5, font: fontRegular, color: darkGray });

  // Column 3: Ador Stamp
  page.drawRectangle({
    x: col3X,
    y: y - 105,
    width: 140,
    height: 75,
    color: rgb(248 / 255, 250 / 255, 252 / 255),
    borderColor: blue,
    borderWidth: 1,
  });
  page.drawText('ADOR ACADEMIC QA STAMP', { x: col3X + 10, y: y - 45, size: 7.5, font: fontBold, color: blue });
  page.drawText('Verified & Archived', { x: col3X + 22, y: y - 62, size: 7, font: fontBold, color: darkGray });
  page.drawText('ISO 9001:2015 Compliant Tutoring', { x: col3X + 12, y: y - 85, size: 6, font: fontRegular, color: lightGray });

  // Footer notes
  page.drawText('Instructions for Tutor: Please complete, sign, ensure parent review, and upload via the Tutor Portal (size strictly < 2MB).', {
    x: 48,
    y: 28,
    size: 7,
    font: fontBold,
    color: darkGray,
  });
  page.drawText('Document ID: ADOR-EVAL-MR3 • Official Template • Confidential Student Academic Record', {
    x: 48,
    y: 18,
    size: 6.5,
    font: fontRegular,
    color: lightGray,
  });

  const pdfBytes = await pdfDoc.save();
  const outPath = path.resolve('public/Monthly report3.pdf');
  fs.writeFileSync(outPath, pdfBytes);
  console.log('Successfully generated official template at:', outPath, 'Bytes:', pdfBytes.length);
}

generateMonthlyReportTemplate().catch(console.error);

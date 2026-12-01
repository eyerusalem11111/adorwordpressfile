import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

async function generateReport() {
  const doc = await PDFDocument.create();
  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await doc.embedFont(StandardFonts.HelveticaOblique);

  const PAGE_WIDTH = 595.28; // A4
  const PAGE_HEIGHT = 841.89;

  const NAVY = rgb(15 / 255, 30 / 255, 66 / 255);
  const ACCENT_BLUE = rgb(0 / 255, 90 / 255, 156 / 255);
  const LIGHT_BLUE = rgb(235 / 255, 245 / 255, 255 / 255);
  const TEXT_DARK = rgb(30 / 255, 41 / 255, 59 / 255);
  const TEXT_MUTED = rgb(100 / 255, 116 / 255, 139 / 255);
  const WHITE = rgb(1, 1, 1);
  const BORDER_COLOR = rgb(20 / 255, 30 / 255, 50 / 255);

  function drawDoubleBorder(page) {
    // Outer border
    page.drawRectangle({
      x: 20,
      y: 20,
      width: PAGE_WIDTH - 40,
      height: PAGE_HEIGHT - 40,
      borderColor: BORDER_COLOR,
      borderWidth: 3,
    });
    // Inner border
    page.drawRectangle({
      x: 24,
      y: 24,
      width: PAGE_WIDTH - 48,
      height: PAGE_HEIGHT - 48,
      borderColor: BORDER_COLOR,
      borderWidth: 1,
    });
  }

  function drawHeader(page) {
    page.drawText('Info@adortutorial.com', {
      x: 40,
      y: PAGE_HEIGHT - 45,
      size: 10,
      font: fontBold,
      color: ACCENT_BLUE,
    });
    const phone = '+251912629431';
    const phoneWidth = fontBold.widthOfTextAtSize(phone, 10);
    page.drawText(phone, {
      x: PAGE_WIDTH - 40 - phoneWidth,
      y: PAGE_HEIGHT - 45,
      size: 10,
      font: fontBold,
      color: ACCENT_BLUE,
    });
    page.drawLine({
      start: { x: 40, y: PAGE_HEIGHT - 52 },
      end: { x: PAGE_WIDTH - 40, y: PAGE_HEIGHT - 52 },
      thickness: 1,
      color: rgb(200 / 255, 220 / 255, 240 / 255),
    });
  }

  function drawWatermark(page) {
    page.drawText('ADOR ACADEMY', {
      x: 120,
      y: 260,
      size: 42,
      font: fontBold,
      color: rgb(220 / 255, 230 / 255, 245 / 255),
      rotate: { type: 'degrees', angle: 45 },
    });
  }

  // ================= PAGE 1 =================
  const p1 = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawDoubleBorder(p1);
  drawHeader(p1);
  drawWatermark(p1);

  // Logo stylized
  p1.drawRectangle({
    x: PAGE_WIDTH / 2 - 35,
    y: PAGE_HEIGHT - 130,
    width: 70,
    height: 45,
    color: NAVY,
  });
  p1.drawText('A', {
    x: PAGE_WIDTH / 2 - 12,
    y: PAGE_HEIGHT - 125,
    size: 32,
    font: fontBold,
    color: WHITE,
  });
  p1.drawText('Ador Tutorial Center', {
    x: PAGE_WIDTH / 2 - 65,
    y: PAGE_HEIGHT - 146,
    size: 12,
    font: fontBold,
    color: NAVY,
  });

  // Slogan
  p1.drawText('“Seniority Tutors for all” Where Every Child Thrive”', {
    x: 95,
    y: PAGE_HEIGHT - 185,
    size: 14,
    font: fontBold,
    color: NAVY,
  });

  p1.drawText('MONTHLY REPORT', {
    x: PAGE_WIDTH / 2 - 80,
    y: PAGE_HEIGHT - 215,
    size: 16,
    font: fontBold,
    color: ACCENT_BLUE,
  });

  // Ribbon: Vision, Mission & Values
  p1.drawRectangle({
    x: 60,
    y: PAGE_HEIGHT - 265,
    width: PAGE_WIDTH - 120,
    height: 36,
    color: NAVY,
  });
  p1.drawText('OUR VISION, MISSION & VALUES', {
    x: PAGE_WIDTH / 2 - 125,
    y: PAGE_HEIGHT - 253,
    size: 13,
    font: fontBold,
    color: WHITE,
  });

  // Sub-ribbon
  p1.drawRectangle({
    x: 120,
    y: PAGE_HEIGHT - 305,
    width: PAGE_WIDTH - 240,
    height: 24,
    color: ACCENT_BLUE,
  });
  p1.drawText('BUILDING FUTURES ONE STUDENT AT TIME', {
    x: PAGE_WIDTH / 2 - 110,
    y: PAGE_HEIGHT - 296,
    size: 9,
    font: fontBold,
    color: WHITE,
  });

  // Mission & Vision Section Headers
  p1.drawRectangle({
    x: 40,
    y: PAGE_HEIGHT - 380,
    width: PAGE_WIDTH - 80,
    height: 36,
    color: NAVY,
  });
  p1.drawText('OUR MISSION', {
    x: 100,
    y: PAGE_HEIGHT - 368,
    size: 13,
    font: fontBold,
    color: WHITE,
  });
  p1.drawText('OUR VISION', {
    x: 360,
    y: PAGE_HEIGHT - 368,
    size: 13,
    font: fontBold,
    color: WHITE,
  });

  // Circles for Mission & Vision
  // Left circle (Mission)
  p1.drawEllipse({
    x: 175,
    y: PAGE_HEIGHT - 550,
    xScale: 110,
    yScale: 110,
    color: NAVY,
  });
  const missionText = [
    'At Ador Tutorial Center, our',
    'mission is to deliver',
    'personalized, high-quality, and',
    'affordable tutoring that',
    'empowers students of all levels',
    'to master their subjects, develop',
    'critical thinking, and cultivate a',
    'lifelong love of learning guided by',
    'dedicated educators who care',
    "deeply about every child's success.",
  ];
  missionText.forEach((line, i) => {
    const w = fontRegular.widthOfTextAtSize(line, 9);
    p1.drawText(line, {
      x: 175 - w / 2,
      y: PAGE_HEIGHT - 490 - i * 13,
      size: 9,
      font: fontRegular,
      color: WHITE,
    });
  });

  // Right circle (Vision)
  p1.drawEllipse({
    x: 420,
    y: PAGE_HEIGHT - 550,
    xScale: 110,
    yScale: 110,
    color: NAVY,
  });
  const visionText = [
    'To be the most trusted and',
    'transformative leading',
    'tutoring center in Ethiopia,',
    'a place where every child',
    'discovers their potential, builds',
    'unshakeable confidence, and',
    'achieves academic excellence',
    'that opens doors to a',
    'brighter future.',
  ];
  visionText.forEach((line, i) => {
    const w = fontRegular.widthOfTextAtSize(line, 9);
    p1.drawText(line, {
      x: 420 - w / 2,
      y: PAGE_HEIGHT - 495 - i * 13,
      size: 9,
      font: fontRegular,
      color: WHITE,
    });
  });

  // ================= PAGE 2 =================
  const p2 = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawDoubleBorder(p2);
  drawHeader(p2);
  drawWatermark(p2);

  p2.drawRectangle({
    x: 50,
    y: PAGE_HEIGHT - 110,
    width: PAGE_WIDTH - 100,
    height: 36,
    color: NAVY,
  });
  p2.drawText('STRATEGIC OBJECTIVES', {
    x: PAGE_WIDTH / 2 - 85,
    y: PAGE_HEIGHT - 98,
    size: 13,
    font: fontBold,
    color: WHITE,
  });

  const objectives = [
    "Provide individualized learning plans tailored to each student's unique strengths, challenges, and academic goals.",
    "Employ passionate, qualified, and continuously trained tutors who inspire confidence and joy in learning.",
    "Foster a safe, inclusive, and encouraging learning environment where every student feels valued and supported.",
    "Maintain transparent and consistent communication with parents through monthly progress reports and regular feedback.",
    "Continuously improve our teaching methods and curriculum by embracing best educational practices and innovation.",
    "Grow as a trusted community institution that families rely on for academic guidance from early childhood through secondary school.",
  ];

  let objY = PAGE_HEIGHT - 160;
  objectives.forEach((obj) => {
    p2.drawRectangle({
      x: 60,
      y: objY - 2,
      width: 12,
      height: 12,
      color: ACCENT_BLUE,
    });
    // wrap text roughly into 2 lines
    const words = obj.split(' ');
    let line1 = '';
    let line2 = '';
    for (const w of words) {
      if ((line1 + ' ' + w).length < 65) {
        line1 += (line1 ? ' ' : '') + w;
      } else {
        line2 += (line2 ? ' ' : '') + w;
      }
    }
    p2.drawText(line1, {
      x: 82,
      y: objY,
      size: 11,
      font: fontBold,
      color: TEXT_DARK,
    });
    if (line2) {
      p2.drawText(line2, {
        x: 82,
        y: objY - 16,
        size: 11,
        font: fontBold,
        color: TEXT_DARK,
      });
      objY -= 48;
    } else {
      objY -= 36;
    }
  });

  // ================= PAGE 3 =================
  const p3 = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawDoubleBorder(p3);
  drawHeader(p3);
  drawWatermark(p3);

  p3.drawRectangle({
    x: 50,
    y: PAGE_HEIGHT - 110,
    width: PAGE_WIDTH - 100,
    height: 36,
    color: NAVY,
  });
  p3.drawText('OUR CORE VALUES', {
    x: PAGE_WIDTH / 2 - 70,
    y: PAGE_HEIGHT - 98,
    size: 13,
    font: fontBold,
    color: WHITE,
  });

  const coreValues = [
    { title: '01 Excellence', desc: 'We hold ourselves to the highest standard in every lesson, every interaction, and every outcome we pursue for our students.' },
    { title: '02 Integrity', desc: 'We act with honesty and transparency in everything we do with students, parents, and our community.' },
    { title: '03 Compassion', desc: 'We see the whole child not just their grades. We nurture emotional well-being alongside academic growth.' },
    { title: '04 Innovation', desc: 'We embrace creative and adaptive teaching approaches to meet every learner where they are and take them further.' },
    { title: '05 Partnership', desc: 'We believe parents and tutors are partners. Open, respectful collaboration is at the heart of each student’s success.' },
    { title: '06 Empowerment', desc: 'We equip students with skills, confidence, and mindset to become independent, self-motivated lifelong learners.' },
  ];

  coreValues.forEach((cv, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = col === 0 ? 55 : 305;
    const y = PAGE_HEIGHT - 170 - row * 160;

    p3.drawRectangle({
      x,
      y: y - 80,
      width: 235,
      height: 110,
      color: NAVY,
      borderRadius: 12,
    });
    p3.drawText(cv.title, {
      x: x + 15,
      y: y + 10,
      size: 12,
      font: fontBold,
      color: WHITE,
    });
    // wrap desc
    const words = cv.desc.split(' ');
    let l1 = '', l2 = '', l3 = '';
    for (const w of words) {
      if ((l1 + ' ' + w).length < 28) l1 += (l1 ? ' ' : '') + w;
      else if ((l2 + ' ' + w).length < 28) l2 += (l2 ? ' ' : '') + w;
      else l3 += (l3 ? ' ' : '') + w;
    }
    p3.drawText(l1, { x: x + 15, y: y - 10, size: 9.5, font: fontRegular, color: WHITE });
    if (l2) p3.drawText(l2, { x: x + 15, y: y - 24, size: 9.5, font: fontRegular, color: WHITE });
    if (l3) p3.drawText(l3, { x: x + 15, y: y - 38, size: 9.5, font: fontRegular, color: WHITE });
  });

  // ================= PAGE 4 =================
  const p4 = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawDoubleBorder(p4);
  drawHeader(p4);
  drawWatermark(p4);

  p4.drawRectangle({
    x: 50,
    y: PAGE_HEIGHT - 130,
    width: PAGE_WIDTH - 100,
    height: 46,
    color: NAVY,
  });
  p4.drawText('OUR SERVICES', {
    x: PAGE_WIDTH / 2 - 55,
    y: PAGE_HEIGHT - 114,
    size: 15,
    font: fontBold,
    color: WHITE,
  });

  const services = [
    'KG - UNIVERSITY',
    'COMPUTER SKILL',
    'LANGUAGE SKILL',
    'EXIT & COC EXAM PREPARATION',
    'ONLINE TUTORING & TRAINING',
  ];

  services.forEach((srv, i) => {
    const y = PAGE_HEIGHT - 220 - i * 75;
    p4.drawRectangle({
      x: 80,
      y: y - 2,
      width: 18,
      height: 18,
      color: ACCENT_BLUE,
    });
    p4.drawText(srv, {
      x: 115,
      y,
      size: 14,
      font: fontBold,
      color: NAVY,
    });
    p4.drawLine({
      start: { x: 115, y: y - 8 },
      end: { x: PAGE_WIDTH - 80, y: y - 8 },
      thickness: 1,
      color: rgb(220 / 255, 230 / 255, 245 / 255),
    });
  });

  // ================= PAGE 5 =================
  const p5 = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawDoubleBorder(p5);
  drawHeader(p5);
  drawWatermark(p5);

  function drawSectionBanner(page, text, y) {
    page.drawRectangle({
      x: 45,
      y,
      width: PAGE_WIDTH - 90,
      height: 24,
      color: NAVY,
    });
    page.drawText(text, {
      x: 55,
      y: y + 7,
      size: 11,
      font: fontBold,
      color: WHITE,
    });
  }

  // Section 1: STUDENT DETAILS
  drawSectionBanner(p5, 'STUDENT DETAILS', PAGE_HEIGHT - 100);
  const details = [
    ['Student Grade Level:', 'Grade 5'],
    ['Student Name:', 'Katriel Frezer'],
    ["Parent's name:", 'W/ro Ruhama Hailu'],
    ['Location:', 'Addis Abeba, Kality'],
    ['Date:', '08/01/2019 E.C'],
    ['Period of reporting:', '07/12/2018 E.C upto 08/01/2019 E.C'],
    ['Tutor name:', 'Ms Bezawit Zerihun'],
  ];
  details.forEach(([lbl, val], i) => {
    const y = PAGE_HEIGHT - 122 - i * 18;
    p5.drawRectangle({ x: 55, y: y - 2, width: 8, height: 8, color: ACCENT_BLUE });
    p5.drawText(lbl, { x: 70, y, size: 9.5, font: fontBold, color: TEXT_DARK });
    p5.drawText(val, { x: 210, y, size: 9.5, font: fontRegular, color: TEXT_DARK });
  });

  // Section 2: SESSION SUMMARY
  drawSectionBanner(p5, 'SESSION SUMMARY', PAGE_HEIGHT - 270);
  const sessionSummary = [
    'Subjects covered – Mathematics, English, Amharic, Science',
    'Contact Hours - 1 hour per day for 12 days',
    'Total sessions held - 12 hours per month',
    'Duration of each session - 1 hour per day for 12 days',
  ];
  sessionSummary.forEach((line, i) => {
    const y = PAGE_HEIGHT - 292 - i * 18;
    p5.drawRectangle({ x: 55, y: y - 2, width: 8, height: 8, color: ACCENT_BLUE });
    p5.drawText(line, { x: 70, y, size: 9.5, font: fontRegular, color: TEXT_DARK });
  });

  // Section 3: Focus Areas
  drawSectionBanner(p5, 'Focus Areas', PAGE_HEIGHT - 390);
  const focusText = 'The sessions focused on doing questions on Mathematics workbook, English workbook, science workbook and study mathematics, English and science reading books in detail.';
  p5.drawRectangle({ x: 55, y: PAGE_HEIGHT - 414, width: 8, height: 8, color: ACCENT_BLUE });
  p5.drawText(focusText.slice(0, 85), { x: 70, y: PAGE_HEIGHT - 412, size: 9.5, font: fontRegular, color: TEXT_DARK });
  p5.drawText(focusText.slice(85), { x: 70, y: PAGE_HEIGHT - 426, size: 9.5, font: fontRegular, color: TEXT_DARK });

  // Section 4: Student Progress
  drawSectionBanner(p5, 'Student Progress', PAGE_HEIGHT - 460);
  const progressBullets = [
    'Mathematical word problems: Rounding, multiplication, and division of decimals, understanding concepts of geometry, understanding Cartesian coordinate plane, finding multiples and factors, addition and subtraction.',
    'English: Studying about tenses, modal auxiliaries, sentence structuring, and comprehension writing.',
    'Amharic: Reading and writing exercises practiced; targeted support provided to improve fluency.',
    'Science: Excellent understanding of key topics including circulatory system, respiratory system, and reproductive biology.',
  ];
  let progY = PAGE_HEIGHT - 485;
  progressBullets.forEach((bullet) => {
    p5.drawRectangle({ x: 55, y: progY - 2, width: 8, height: 8, color: ACCENT_BLUE });
    const words = bullet.split(' ');
    let l1 = '', l2 = '', l3 = '';
    for (const w of words) {
      if ((l1 + ' ' + w).length < 75) l1 += (l1 ? ' ' : '') + w;
      else if ((l2 + ' ' + w).length < 75) l2 += (l2 ? ' ' : '') + w;
      else l3 += (l3 ? ' ' : '') + w;
    }
    p5.drawText(l1, { x: 70, y: progY, size: 9.5, font: fontRegular, color: TEXT_DARK });
    progY -= 14;
    if (l2) {
      p5.drawText(l2, { x: 70, y: progY, size: 9.5, font: fontRegular, color: TEXT_DARK });
      progY -= 14;
    }
    if (l3) {
      p5.drawText(l3, { x: 70, y: progY, size: 9.5, font: fontRegular, color: TEXT_DARK });
      progY -= 14;
    }
    progY -= 6;
  });

  // ================= PAGE 6 =================
  const p6 = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawDoubleBorder(p6);
  drawHeader(p6);
  drawWatermark(p6);

  let p6Y = PAGE_HEIGHT - 100;
  function addP6Section(title, content) {
    drawSectionBanner(p6, title, p6Y);
    p6Y -= 20;
    p6.drawRectangle({ x: 55, y: p6Y - 2, width: 8, height: 8, color: ACCENT_BLUE });
    const words = content.split(' ');
    let line = '';
    for (const w of words) {
      if ((line + ' ' + w).length < 82) {
        line += (line ? ' ' : '') + w;
      } else {
        p6.drawText(line, { x: 70, y: p6Y, size: 9, font: fontRegular, color: TEXT_DARK });
        p6Y -= 14;
        line = w;
      }
    }
    if (line) {
      p6.drawText(line, { x: 70, y: p6Y, size: 9, font: fontRegular, color: TEXT_DARK });
      p6Y -= 14;
    }
    p6Y -= 12;
  }

  addP6Section('Engagement and Participation', 'Katriel was generally engaged and participated well during tutoring sessions. She showed commitment to learning and worked carefully on the material covered.');
  addP6Section('Strengths Identified', 'The student is dedicated, attentive, and studies carefully. She demonstrates a strong willingness to understand the lessons and prepare seriously for tutorial.');
  addP6Section('Skill Development', 'The student developed her understanding on mathematical problem solving and calculation skills, Amharic and English reading skills as well as vocabulary studying skills and science concepts.');
  addP6Section('Student Attendance and Punctuality', 'She has good attendance and is punctual. On minor occasions, adjustments to tutoring schedules were accommodated collaboratively with the family.');
  addP6Section('Notable Improvements', '1. Mathematical problem solving and long division.  2. English vocabulary and reading comprehension.  3. Science conceptual grasp improved significantly.');
  addP6Section('Conclusion & Forward Plan', 'Overall, it has been a pleasure tutoring her over the past month; she is an exceptionally punctual, well-mannered, and dedicated student. Throughout our sessions, we have covered a substantial amount of material, thoroughly working through math, English, science, and Amharic coursework. To ensure continued success, a clear forward plan has been established focusing on practice questions and Checkpoint exam readiness.');

  // ================= PAGE 7 =================
  const p7 = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawDoubleBorder(p7);
  drawHeader(p7);
  drawWatermark(p7);

  p7.drawRectangle({
    x: 50,
    y: PAGE_HEIGHT - 120,
    width: PAGE_WIDTH - 100,
    height: 40,
    color: NAVY,
  });
  p7.drawText('CONTACT US', {
    x: PAGE_WIDTH / 2 - 50,
    y: PAGE_HEIGHT - 106,
    size: 14,
    font: fontBold,
    color: WHITE,
  });

  const contacts = [
    ['Direct Phone Lines:', '+251 912 629 431  /  +251 961 173 718'],
    ['Official Email:', 'Info@adortutorial.com'],
    ['Official Website:', 'www.adortutorial.com'],
    ['Regional Tutoring Hubs:', 'Addis Ababa, Adama, Bishoftu, Hawasa, Bahirdar & regional centers'],
    ['Telegram Channel:', '@ADORTUTORIALACADEMY'],
    ['Academic Advisory Desk:', 'Seniority Tutors for All — Where Every Child Thrives'],
  ];

  contacts.forEach(([lbl, val], idx) => {
    const y = PAGE_HEIGHT - 200 - idx * 55;
    p7.drawRectangle({
      x: 55,
      y: y - 10,
      width: PAGE_WIDTH - 110,
      height: 44,
      color: LIGHT_BLUE,
      borderColor: ACCENT_BLUE,
      borderWidth: 1,
    });
    p7.drawText(lbl, {
      x: 75,
      y: y + 16,
      size: 10,
      font: fontBold,
      color: NAVY,
    });
    p7.drawText(val, {
      x: 75,
      y: y + 2,
      size: 11,
      font: fontBold,
      color: TEXT_DARK,
    });
  });

  // Footer message
  p7.drawText('Ador Tutorial Center — Empowering Ethiopian Students with Academic Excellence Since 2020', {
    x: 55,
    y: 50,
    size: 9,
    font: fontBold,
    color: NAVY,
  });

  const pdfBytes = await doc.save();
  fs.writeFileSync('public/Monthly report3.pdf', pdfBytes);
  fs.writeFileSync('public/monthly-report3.pdf', pdfBytes);
  console.log('Successfully generated official 7-page PDF Monthly report3.pdf and monthly-report3.pdf!');
}

generateReport().catch(console.error);

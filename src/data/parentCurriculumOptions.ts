import React, { useState } from 'react';

export interface InternationalCurriculumDefinition {
  id: string;
  name: string;
  grades: string[];
}

export const NATIONAL_CURRICULUM_GRADES = [
  'KG 1 (Ages 3-4)',
  'KG 2 (Ages 4-5)',
  'KG 3 (Ages 5-6)',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6 (Regional / Ministry Exam Prep)',
  'Grade 7',
  'Grade 8 (Regional / Ministry Exam Prep)',
  'Grade 9',
  'Grade 10',
  'Grade 11 (Preparatory Natural/Social)',
  'Grade 12 (National Entrance Exam Prep)',
  'University / College Level'
];

export const INTERNATIONAL_CURRICULA_LIST: InternationalCurriculumDefinition[] = [
  {
    id: 'british_cambridge',
    name: 'British / Cambridge International',
    grades: [
      'Play-based / Early Years (Ages 3-5)',
      'Primary Checkpoint (Years 1-6)',
      'Lower Secondary Checkpoint (Years 7-9)',
      'IGCSE / O-Level (Years 10-11)',
      'AS & A-Level (Years 12-13)'
    ]
  },
  {
    id: 'ib',
    name: 'International Baccalaureate (IB)',
    grades: [
      'Primary Years Programme (PYP, Ages 3-12)',
      'Middle Years Programme (MYP 1-5, Ages 11-16)',
      'Diploma Programme (DP 1-2, Ages 16-19)',
      'Career-related Programme (CP)'
    ]
  },
  {
    id: 'american',
    name: 'American / Common Core & AP',
    grades: [
      'Pre-K & Kindergarten',
      'Elementary School (Grades 1-5)',
      'Middle School (Grades 6-8)',
      'High School (Grades 9-12 • AP / Honors)'
    ]
  },
  {
    id: 'canadian',
    name: 'Canadian Provincial (OSSD / BC)',
    grades: [
      'Elementary (Grades 1-6)',
      'Middle School (Grades 7-9)',
      'High School / OSSD (Grades 10-12)'
    ]
  },
  {
    id: 'australian',
    name: 'Australian Curriculum',
    grades: [
      'Foundation / Early Years',
      'Primary (Years 1-6)',
      'Junior Secondary (Years 7-10)',
      'Senior Secondary / VCE / HSC (Years 11-12)'
    ]
  },
  {
    id: 'indian',
    name: 'Indian CBSE / ICSE',
    grades: [
      'Kindergarten / Pre-Primary',
      'Primary (Classes 1-5)',
      'Middle School (Classes 6-8)',
      'Secondary (Classes 9-10 • Board Exam)',
      'Senior Secondary (Classes 11-12)'
    ]
  },
  {
    id: 'french',
    name: 'French International (AEFE)',
    grades: [
      'Maternelle (École Maternelle)',
      'École Élémentaire (CP to CM2)',
      'Collège (6e to 3e • Brevet)',
      'Lycée (2nde to Terminale • Baccalauréat)'
    ]
  },
  {
    id: 'german',
    name: 'German International (DAS / ZfA)',
    grades: [
      'Vorschule / Kindergarten',
      'Grundschule (Grades 1-4)',
      'Sekundarstufe I (Grades 5-10)',
      'Sekundarstufe II / Abitur (Grades 11-12)'
    ]
  },
  {
    id: 'south_african',
    name: 'South African CAPS',
    grades: [
      'Foundation Phase (Grades R-3)',
      'Intermediate Phase (Grades 4-6)',
      'Senior Phase (Grades 7-9)',
      'FET Phase (Grades 10-12 • Matric)'
    ]
  },
  {
    id: 'turkish',
    name: 'Turkish National & International',
    grades: [
      'Anaokulu / Primary Prep',
      'Ilkokul (Grades 1-4)',
      'Ortaokul (Grades 5-8 • LGS Prep)',
      'Lise (Grades 9-12 • YKS Prep)'
    ]
  },
  {
    id: 'chinese',
    name: 'Chinese International Curriculum',
    grades: [
      'Primary School (Grades 1-6)',
      'Junior High School (Grades 7-9)',
      'Senior High School (Grades 10-12 • Gaokao / AP / A-Level)'
    ]
  }
];

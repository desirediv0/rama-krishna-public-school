export type SchoolDocument = { title: string; file: string; date?: string; note?: string }

const doc = (title: string, name: string, extra: Partial<SchoolDocument> = {}): SchoolDocument => ({
  title,
  file: `/documents/${name}.pdf`,
  ...extra,
})

export const circulars = [
  doc('Term 1 PTM Circular', 'term-1-ptm-circular', { date: '2026-10-07', note: 'RKPS/GGN/CIR/26-27/53' }),
]

export const academicDocuments = [
  doc('Classes III–VIII: Unit I and Term I, Session 2025–26', 'classes-iii-to-viiiunit-1-and-term-1-session-2025-2026'),
  doc('Classes III–VIII: Unit II and Term II, Session 2025–26', 'unit-ii-and-term-ii-session-2025-2026'),
]

export const disclosureDocuments = [
  doc('Recognition Certificate (Affiliation / RTE)', 'recognition-certificate-by-govt'),
  doc('Society Registration Certificate', 'society-reg-certificate-2'),
  doc('No Objection Certificate (NOC)', 'noc-certificate'),
  doc('Building Safety Certificate', 'building-safety-certificate'),
  doc('Fire Safety Certificate', 'fire-safety-certificate'),
  doc('Self-Certification Proforma', 'self-certification-proforma'),
  doc('Water, Health and Sanitation Certificate', 'water-and-sanitary-condition-certificate-1'),
  doc('School Management Committee (SMC)', 'smc'),
  doc('Governing Council and Parents Teachers Association', 'governing-council-parents-teacher-association'),
  doc('Grievance Redressal Committee', 'grievancecomplaint-redressal-committee'),
  doc('Sexual Harassment (POSH) Committee', 'sexual-harrasment-committee'),
  doc('Audit Report 2022', 'audit-report-2022'),
  doc('Audit Report 2023', 'audit-report-2023'),
  doc('Audit Report 2024', 'audit-report-2024'),
]

// PDFs shown on a page. Put the file in public/documents and add it here, for example:
// '/fee-structure': [{ title: 'Fee Structure', file: '/documents/fee-structure.pdf' }]
export const pageDocuments: Record<string, SchoolDocument[]> = {}

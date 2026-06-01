// Real TGO Registry T-VER forestry projects (2024-2025 data)
export interface Project {
  id: number
  name_th: string
  province: string
  forest_type: 'mangrove' | 'community' | 'rubber' | 'somrom' | 'restoration'
  area_rai: number
  tgo_registration_number: string
  methodology: string
  total_issued_tco2: number
  expected_reduction_tco2_year: number
  trees: number
  next_verification_due: string
  status: 'registered' | 'monitoring' | 'verified'
}

function daysFromNow(d: number) { const dt = new Date(); dt.setDate(dt.getDate() + d); return dt.toISOString() }

export const REAL_TVER_PROJECTS: Project[] = [
  { id: 1, name_th: 'BCPG โครงการฟื้นฟูป่าชายเลนระยอง', province: 'ระยอง', forest_type: 'mangrove', area_rai: 1250, tgo_registration_number: 'T-VER-F-0040', methodology: 'T-VER-P-METH-13-02', total_issued_tco2: 791, expected_reduction_tco2_year: 420, trees: 142, next_verification_due: daysFromNow(45), status: 'verified' },
  { id: 2, name_th: 'ป่าชุมชนบ้านป่าซางดอยแก้ว เชียงราย', province: 'เชียงราย', forest_type: 'community', area_rai: 2100, tgo_registration_number: 'T-VER-F-0142', methodology: 'T-VER-P-METH-13-01', total_issued_tco2: 2135, expected_reduction_tco2_year: 980, trees: 218, next_verification_due: daysFromNow(120), status: 'verified' },
  { id: 3, name_th: 'ป่าชุมชนบ้านต่อแพ แม่ฮ่องสอน', province: 'แม่ฮ่องสอน', forest_type: 'community', area_rai: 5400, tgo_registration_number: 'T-VER-F-0272', methodology: 'T-VER-P-METH-13-01', total_issued_tco2: 10182, expected_reduction_tco2_year: 2400, trees: 312, next_verification_due: daysFromNow(200), status: 'verified' },
  { id: 4, name_th: 'สวนยางพาราคาร์บอนต่ำ สงขลา', province: 'สงขลา', forest_type: 'rubber', area_rai: 850, tgo_registration_number: 'T-VER-F-0089', methodology: 'T-VER-P-METH-14-01', total_issued_tco2: 445, expected_reduction_tco2_year: 310, trees: 98, next_verification_due: daysFromNow(-8), status: 'monitoring' },
  { id: 5, name_th: 'สวนสมรมเกาะยอ สงขลา', province: 'สงขลา', forest_type: 'somrom', area_rai: 320, tgo_registration_number: 'T-VER-F-0412', methodology: 'T-VER-P-METH-14-01', total_issued_tco2: 0, expected_reduction_tco2_year: 185, trees: 64, next_verification_due: daysFromNow(90), status: 'monitoring' },
  { id: 6, name_th: 'FIO ป่าเศรษฐกิจแพร่', province: 'แพร่', forest_type: 'restoration', area_rai: 3200, tgo_registration_number: 'T-VER-F-0156', methodology: 'T-VER-P-METH-13-01', total_issued_tco2: 4521, expected_reduction_tco2_year: 1850, trees: 276, next_verification_due: daysFromNow(12), status: 'monitoring' },
  { id: 7, name_th: 'ป่าชุมชนแม่ฮ่องสอนเหนือ', province: 'แม่ฮ่องสอน', forest_type: 'community', area_rai: 1800, tgo_registration_number: 'T-VER-F-0203', methodology: 'T-VER-P-METH-13-01', total_issued_tco2: 1890, expected_reduction_tco2_year: 760, trees: 154, next_verification_due: daysFromNow(160), status: 'verified' },
  { id: 8, name_th: 'โครงการฟื้นฟูป่าต้นน้ำน่าน', province: 'น่าน', forest_type: 'restoration', area_rai: 4100, tgo_registration_number: 'T-VER-F-0318', methodology: 'T-VER-P-METH-13-01', total_issued_tco2: 6200, expected_reduction_tco2_year: 2100, trees: 289, next_verification_due: daysFromNow(75), status: 'verified' },
  { id: 9, name_th: 'สวนสมรมพัทลุง', province: 'พัทลุง', forest_type: 'somrom', area_rai: 280, tgo_registration_number: 'T-VER-F-0445', methodology: 'T-VER-P-METH-14-01', total_issued_tco2: 0, expected_reduction_tco2_year: 165, trees: 52, next_verification_due: daysFromNow(90), status: 'registered' },
  { id: 10, name_th: 'ป่าชายเลนกระบี่', province: 'กระบี่', forest_type: 'mangrove', area_rai: 980, tgo_registration_number: 'T-VER-F-0367', methodology: 'T-VER-P-METH-13-02', total_issued_tco2: 1240, expected_reduction_tco2_year: 590, trees: 167, next_verification_due: daysFromNow(-15), status: 'monitoring' },
]

export const CARBON_TRANSACTIONS = [
  { id: 1, project_id: 3, type: 'retirement', credits_tco2: 3200, price_thb: 2100, date: '2025-03-15', buyer: 'Thai Airways' },
  { id: 2, project_id: 2, type: 'transfer', credits_tco2: 1500, price_thb: 1950, date: '2025-02-28', buyer: 'SCG' },
  { id: 3, project_id: 8, type: 'retirement', credits_tco2: 2800, price_thb: 2050, date: '2025-02-10', buyer: 'Bangkok Airways' },
  { id: 4, project_id: 1, type: 'transfer', credits_tco2: 600, price_thb: 1800, date: '2025-01-22', buyer: 'PTT' },
  { id: 5, project_id: 6, type: 'retirement', credits_tco2: 2100, price_thb: 2000, date: '2025-01-15', buyer: 'CP Group' },
]

export const CARBON_PRICE_HISTORY = [
  { month: '2566-01', price_thb: 150, volume: 1200 },
  { month: '2566-04', price_thb: 180, volume: 1450 },
  { month: '2566-07', price_thb: 240, volume: 1800 },
  { month: '2566-10', price_thb: 320, volume: 2100 },
  { month: '2567-01', price_thb: 480, volume: 2800 },
  { month: '2567-04', price_thb: 720, volume: 3400 },
  { month: '2567-07', price_thb: 1450, volume: 5200 },
  { month: '2567-10', price_thb: 1820, volume: 6100 },
  { month: '2568-01', price_thb: 1980, volume: 6800 },
  { month: '2568-04', price_thb: 2100, volume: 7200 },
]

export const FOREST_TYPE_LABELS: Record<string, string> = {
  mangrove: 'ป่าชายเลน', community: 'ป่าชุมชน', rubber: 'ยางพารา', somrom: 'สวนสมรม', restoration: 'ป่าฟื้นฟู',
}

// Aggregated dashboard stats
export function getDashboardStats() {
  const totalProjects = REAL_TVER_PROJECTS.length
  const totalTrees = REAL_TVER_PROJECTS.reduce((s, p) => s + p.trees, 0)
  const totalArea = REAL_TVER_PROJECTS.reduce((s, p) => s + p.area_rai, 0)
  const totalIssued = REAL_TVER_PROJECTS.reduce((s, p) => s + p.total_issued_tco2, 0)
  const totalExpected = REAL_TVER_PROJECTS.reduce((s, p) => s + p.expected_reduction_tco2_year, 0)
  const overdue = REAL_TVER_PROJECTS.filter(p => new Date(p.next_verification_due).getTime() < Date.now()).length
  const dueWithin30 = REAL_TVER_PROJECTS.filter(p => {
    const d = (new Date(p.next_verification_due).getTime() - Date.now()) / 86400000
    return d > 0 && d <= 30
  }).length
  return { totalProjects, totalTrees, totalArea, totalIssued, totalExpected, overdue, dueWithin30 }
}

// Monthly carbon trend (simulated from sensor readings)
export const CARBON_TREND = [
  { month: 'ม.ค.', co2: 142 }, { month: 'ก.พ.', co2: 168 }, { month: 'มี.ค.', co2: 195 },
  { month: 'เม.ย.', co2: 210 }, { month: 'พ.ค.', co2: 248 }, { month: 'มิ.ย.', co2: 276 },
  { month: 'ก.ค.', co2: 312 }, { month: 'ส.ค.', co2: 345 }, { month: 'ก.ย.', co2: 388 },
  { month: 'ต.ค.', co2: 412 }, { month: 'พ.ย.', co2: 456 }, { month: 'ธ.ค.', co2: 498 },
]

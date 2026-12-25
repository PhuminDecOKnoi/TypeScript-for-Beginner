// โมเดลผลลัพธ์แบบ discriminated union ป้องกันสถานะที่ขัดแย้งกัน
export interface Learner {
  id: number
  name: string
  score: number
}
export type DashboardState =
  | { status: "loading" }
  | { status: "success"; data: readonly Learner[] }
  | { status: "error"; message: string }

// ตรวจข้อมูลภายนอกก่อนนำเข้าระบบ ไม่ใช้ type assertion แทน validation
export function isLearner(value: unknown): value is Learner {
  if (typeof value !== "object" || value === null) return false
  return "id" in value && typeof value.id === "number" &&
    Number.isInteger(value.id) && "name" in value &&
    typeof value.name === "string" && "score" in value &&
    typeof value.score === "number" && Number.isFinite(value.score) &&
    value.score >= 0 && value.score <= 100
}

export function filterLearners(data: readonly Learner[], query: string): Learner[] {
  return data.filter(learner => learner.name.toLowerCase().includes(query.trim().toLowerCase()))
}

export function summarize(data: readonly Learner[]): string {
  const mean = data.length ? data.reduce((sum, item) => sum + item.score, 0) / data.length : 0
  return `Mock insight: ${data.length} learners; average ${mean.toFixed(1)}`
}

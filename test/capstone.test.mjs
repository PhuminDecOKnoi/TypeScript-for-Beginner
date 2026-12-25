import { test } from "node:test"
import assert from "node:assert/strict"
import { filterLearners, isLearner, summarize } from "../dist/capstone.js"

const data = [{ id: 1, name: "Ada", score: 90 }, { id: 2, name: "Lin", score: 70 }]
test("validates external records and rejects invalid scores", () => {
  assert.equal(isLearner(data[0]), true)
  for (const value of [null, {}, { ...data[0], score: NaN }, { ...data[0], score: 101 }]) {
    assert.equal(isLearner(value), false)
  }
})
test("filters without mutation and normalizes search", () => {
  assert.deepEqual(filterLearners(data, " ADA "), [data[0]])
  assert.equal(data.length, 2)
})
test("summarizes normal and empty datasets", () => {
  assert.equal(summarize(data), "Mock insight: 2 learners; average 80.0")
  assert.equal(summarize([]), "Mock insight: 0 learners; average 0.0")
})

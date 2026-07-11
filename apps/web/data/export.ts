#!/usr/bin/env bun
import { Database } from 'bun:sqlite'
import { writeFileSync } from 'fs'
import path from 'path'

const DATA_DIR = import.meta.dir
const db = new Database(path.join(DATA_DIR, 'sqlite.db'))

const rounds = ['rd1', 'rd2', 'rd3', 'physical', 'total'] as const

for (const round of rounds) {
  let rows: unknown[]

  if (round === 'total') {
    rows = db
      .query('SELECT userId, fullname, "group", total FROM leaderboard ORDER BY total DESC')
      .all()
  } else {
    rows = db
      .query(`SELECT userId, fullname, "group", ${round} FROM leaderboard ORDER BY ${round} DESC`)
      .all()
  }

  writeFileSync(path.join(DATA_DIR, `${round}.json`), JSON.stringify(rows), 'utf-8')
  console.log(`  ${round}.json — ${rows.length} rows`)
}

db.close()
console.log('Done exporting leaderboard data.')

/**
 * Fills the singleton documents with the site's default copy without overwriting anything.
 * Missing documents are created; existing documents only get the fields that are still empty.
 *
 * Run from studio/:  npm run seed   (needs `npx sanity login` first)
 */
import {readFileSync} from 'node:fs'
import {getCliClient} from 'sanity/cli'
import {missingFieldPatches, type Json} from './missing-field-patches'

async function main() {
  const client = getCliClient({apiVersion: '2026-12-21'})
  const docs = readFileSync(new URL('../seed/initial-content.ndjson', import.meta.url), 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line) as Json & {_id: string; _type: string})

  for (const doc of docs) {
    const patches = missingFieldPatches(doc)
    let tx = client.transaction().createIfNotExists({_id: doc._id, _type: doc._type})
    for (const [path, value] of patches) {
      tx = tx.patch(doc._id, (patch) => patch.setIfMissing({[path]: value}))
    }
    await tx.commit()
    console.log(`✓ ${doc._id}: filled any empty fields (${patches.length} checked)`)
  }
  console.log('Done. Open the Studio to review; nothing that was already filled in was changed.')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

// icon-changelog.json: for every release, the filled and duotone icons it added, renamed,
// removed or redrew. It is read from the source SVGs at each release, not from the changesets,
// so it never names a framework and can't disagree with what shipped. Needs the full git
// history and tags: CI checks out with fetch-depth: 0.
//
//   npm run changelog                  add the releases the file doesn't have yet, including the
//                                      version `changeset version` has just set (runs in
//                                      `version-packages`, so it lands in the version PR)
//   npm run changelog -- --rebuild     recompute every release
//   npm run changelog:check            fail if the pending changesets leave out an icon change
//                                      made since the last version, or get its variants wrong
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import fg from 'fast-glob'
import { ROOT, VARIANTS, type Variant } from './lib.ts'

export const OUTPUT = path.join(ROOT, 'icon-changelog.json')

export type VariantChanges = {
  added: string[]
  renamed: { from: string; to: string }[]
  removed: { name: string; mergedInto?: string }[]
  redrawn: string[]
}
/**
 * - `icons`: at least one icon was added, renamed, removed or redrawn
 * - `no-visible-change`: SVG files changed, but no icon looks different (e.g. 0.13.1's re-export)
 * - `framework-only`: no SVG file changed
 */
export type ReleaseKind = 'icons' | 'no-visible-change' | 'framework-only'
export type Release = {
  version: string
  date: string
  lucideVersion: string | null
  kind: ReleaseKind
} & Record<Variant, VariantChanges>
export type IconChangelog = { releases: Release[] }

/** A git commit or tag, or `null` for the files on disk. */
type Ref = string | null
type Point = { version: string; ref: Ref; date: string }

/**
 * Releases without a tag of their own. 0.1.0 was published from 3af97f6 on 2026-09-26, before
 * the package had release tags; its SVGs were the same from f86e263 until 0.2.0.
 */
const UNTAGGED: { version: string; ref: string }[] = [{ version: '0.1.0', ref: '3af97f6' }]

// ── git ──────────────────────────────────────────────────────────────────────

const git = (args: string[], input?: string) =>
  execFileSync('git', args, { cwd: ROOT, input, encoding: 'utf8', maxBuffer: 1 << 30, stdio: ['pipe', 'pipe', 'pipe'] })

const gitBuffer = (args: string[], input: string) =>
  execFileSync('git', args, { cwd: ROOT, input, maxBuffer: 1 << 30 })

const SEMVER = /^\d+\.\d+\.\d+$/
export const compareVersions = (a: string, b: string) => {
  const x = a.split('.').map(Number)
  const y = b.split('.').map(Number)
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i]
  return 0
}

const refDate = (ref: string) => git(['log', '-1', '--format=%cs', ref]).trim()
const today = () => new Date().toISOString().slice(0, 10)

/**
 * Every published version and where its SVGs are: the `v<version>` tag, or for 0.4.1 to 0.11.0
 * the `lucide-extended-react@<version>` tag, plus the untagged releases above. Oldest first.
 */
function releasedPoints(): Point[] {
  const byVersion = new Map<string, string>()
  for (const tag of git(['tag', '--list', 'v*', 'lucide-extended-react@*']).split('\n').filter(Boolean)) {
    const version = tag.replace(/^(v|lucide-extended-react@)/, '')
    if (!SEMVER.test(version)) continue
    // Prefer v<version> when both exist.
    if (!byVersion.has(version) || tag.startsWith('v')) byVersion.set(version, tag)
  }
  for (const { version, ref } of UNTAGGED) if (!byVersion.has(version)) byVersion.set(version, ref)
  if (byVersion.size === 0) {
    throw new Error('No release tags found. Fetch them first (git fetch --tags, or fetch-depth: 0 in CI).')
  }
  return [...byVersion]
    .map(([version, ref]) => ({ version, ref, date: refDate(ref) }))
    .sort((a, b) => compareVersions(a.version, b.version))
}

/** The version every package is on now: the one `changeset version` set, if it has run. */
async function currentVersion(): Promise<string> {
  return JSON.parse(await readFile(path.join(ROOT, 'packages/react/package.json'), 'utf8')).version
}

// ── SVG snapshots ────────────────────────────────────────────────────────────

/** `filled/heart` → blob id, for every source SVG at a ref. */
type Snapshot = Map<string, string>

const keyOf = (file: string) => file.replace(/^svg\//, '').replace(/\.svg$/, '')
const splitKey = (key: string) => key.split('/') as [Variant, string]

async function snapshot(ref: Ref): Promise<Snapshot> {
  const out: Snapshot = new Map()
  if (ref === null) {
    const files = (await fg(VARIANTS.map((v) => `svg/${v}/*.svg`), { cwd: ROOT })).sort()
    if (files.length === 0) return out
    const ids = git(['hash-object', '--stdin-paths'], files.join('\n') + '\n').trim().split('\n')
    files.forEach((file, i) => out.set(keyOf(file), ids[i]))
    return out
  }
  const listing = git(['ls-tree', '-r', ref, '--', ...VARIANTS.map((v) => `svg/${v}`)])
  for (const line of listing.split('\n').filter(Boolean)) {
    const [meta, file] = line.split('\t')
    if (file.endsWith('.svg')) out.set(keyOf(file), meta.split(' ')[2])
  }
  return out
}

/** Reads many blobs with one `git cat-file --batch`. */
function readBlobs(ids: string[]): Map<string, string> {
  const out = new Map<string, string>()
  const unique = [...new Set(ids)]
  if (unique.length === 0) return out
  const buf = gitBuffer(['cat-file', '--batch'], unique.join('\n') + '\n')
  let at = 0
  for (const id of unique) {
    const headerEnd = buf.indexOf(0x0a, at)
    const size = Number(buf.toString('utf8', at, headerEnd).split(' ')[2])
    out.set(id, buf.toString('utf8', headerEnd + 1, headerEnd + 1 + size))
    at = headerEnd + 1 + size + 1
  }
  return out
}

/** Every alias in a ref's icons.json, mapped to the icon it now points at. */
async function aliasesAt(ref: Ref): Promise<Map<string, string>> {
  let raw: string
  try {
    raw = ref === null ? await readFile(path.join(ROOT, 'icons.json'), 'utf8') : git(['show', `${ref}:icons.json`])
  } catch {
    return new Map()
  }
  const out = new Map<string, string>()
  for (const icon of JSON.parse(raw).icons ?? []) {
    for (const alias of icon.aliases ?? []) out.set(typeof alias === 'string' ? alias : alias.name, icon.name)
  }
  return out
}

async function lucideVersionAt(ref: Ref): Promise<string | null> {
  try {
    const raw = ref === null ? await readFile(path.join(ROOT, 'icons.json'), 'utf8') : git(['show', `${ref}:icons.json`])
    return JSON.parse(raw).lucideVersion ?? null
  } catch {
    return null
  }
}

// ── rendering ────────────────────────────────────────────────────────────────

/** Icons are drawn at 24px; rendering at 4× makes a sub-pixel redraw still show. */
const RENDER_SIZE = 96
/** How far apart two pixels' alpha must be (0–255) to count as different. Tints are 0.15 ≈ 38. */
const PIXEL_TOLERANCE = 16
/**
 * How many pixels (of 96 × 96) may differ before an icon counts as redrawn. Calibrated on the
 * history: in 0.13.1's Figma re-export (rounding, merged paths) 2,696 of 2,715 files score 0 and
 * the worst, `cloud-off`, 43 for a sliver along one edge; the smallest real redraws score 86
 * (0.2.0's duotone `monitor-play`) and 0.16.0's `mountain` 679.
 */
export const REDRAW_PIXELS = 64

function alpha(svg: string): Uint8Array {
  // Icons have no text, and loading the system fonts costs ~350 ms a render.
  const { pixels } = new Resvg(svg, {
    fitTo: { mode: 'width', value: RENDER_SIZE },
    font: { loadSystemFonts: false },
  }).render()
  const out = new Uint8Array(pixels.length / 4)
  for (let i = 0; i < out.length; i++) out[i] = pixels[i * 4 + 3]
  return out
}

/** The number of pixels that look different between two SVGs. */
export function visualDifference(a: string, b: string): number {
  const x = alpha(a)
  const y = alpha(b)
  let n = 0
  for (let i = 0; i < x.length; i++) if (Math.abs(x[i] - y[i]) > PIXEL_TOLERANCE) n++
  return n
}

// ── one release ──────────────────────────────────────────────────────────────

const emptyChanges = (): VariantChanges => ({ added: [], renamed: [], removed: [], redrawn: [] })

/** What changed in the icons between two refs. */
export async function compare(from: Ref | undefined, to: Ref): Promise<Omit<Release, 'version' | 'date'>> {
  const [before, after, aliases, lucideVersion] = await Promise.all([
    from === undefined ? new Map<string, string>() : snapshot(from),
    snapshot(to),
    aliasesAt(to),
    lucideVersionAt(to),
  ])

  const changed = [...after].filter(([key, id]) => before.has(key) && before.get(key) !== id).map(([key]) => key)
  const gone = [...before.keys()].filter((key) => !after.has(key))
  const fresh = [...after.keys()].filter((key) => !before.has(key))

  // Only the files a visual comparison needs are read. Files on disk may not be in git yet.
  const blobs = readBlobs([
    ...[...changed, ...gone].map((key) => before.get(key)!),
    ...(to === null ? [] : [...changed, ...fresh].map((key) => after.get(key)!)),
  ])
  const sourceBefore = (key: string) => blobs.get(before.get(key)!)!
  const sourceAfter = async (key: string) =>
    to === null ? readFile(path.join(ROOT, 'svg', `${key}.svg`), 'utf8') : blobs.get(after.get(key)!)!
  const looksTheSame = async (beforeKey: string, afterKey: string) =>
    before.get(beforeKey) === after.get(afterKey) ||
    visualDifference(sourceBefore(beforeKey), await sourceAfter(afterKey)) <= REDRAW_PIXELS

  const out = { filled: emptyChanges(), duotone: emptyChanges() } as Record<Variant, VariantChanges>

  for (const key of changed) {
    const [variant, name] = splitKey(key)
    if (!(await looksTheSame(key, key))) out[variant].redrawn.push(name)
  }

  for (const variant of VARIANTS) {
    const removed = gone.filter((key) => key.startsWith(`${variant}/`))
    const added = new Set(fresh.filter((key) => key.startsWith(`${variant}/`)))
    for (const oldKey of removed) {
      const [, oldName] = splitKey(oldKey)
      const target = aliases.get(oldName)
      const targetKey = target && `${variant}/${target}`
      // A rename: Lucide lists the old name as an alias of a new icon, or the new file looks the same.
      let renamedTo: string | undefined
      if (targetKey && added.has(targetKey)) renamedTo = targetKey
      else {
        for (const newKey of added) {
          if (await looksTheSame(oldKey, newKey)) {
            renamedTo = newKey
            break
          }
        }
      }
      if (renamedTo) {
        added.delete(renamedTo)
        const [, newName] = splitKey(renamedTo)
        out[variant].renamed.push({ from: oldName, to: newName })
        if (!(await looksTheSame(oldKey, renamedTo))) out[variant].redrawn.push(newName)
      } else if (targetKey && after.has(targetKey)) {
        // Merged into an icon that already existed, as Lucide merged them.
        out[variant].removed.push({ name: oldName, mergedInto: target })
      } else {
        out[variant].removed.push({ name: oldName })
      }
    }
    out[variant].added.push(...[...added].map((key) => splitKey(key)[1]))
  }

  for (const variant of VARIANTS) {
    const changes = out[variant]
    changes.added.sort()
    changes.redrawn.sort()
    changes.renamed.sort((a, b) => a.to.localeCompare(b.to))
    changes.removed.sort((a, b) => a.name.localeCompare(b.name))
  }

  const anyIconChange = VARIANTS.some((v) => Object.values(out[v]).some((list) => list.length > 0))
  const anyFileChange = changed.length + gone.length + fresh.length > 0
  const kind: ReleaseKind = anyIconChange ? 'icons' : anyFileChange ? 'no-visible-change' : 'framework-only'
  return { lucideVersion, kind, ...out }
}

// ── the whole file ───────────────────────────────────────────────────────────

async function readChangelog(): Promise<IconChangelog> {
  if (!existsSync(OUTPUT)) return { releases: [] }
  return JSON.parse(await readFile(OUTPUT, 'utf8'))
}

/**
 * Adds every release the file doesn't have yet (all of them with `rebuild`), keeping the
 * entries it has. The current version gets an entry too once `changeset version` has set it,
 * compared against the last release with the files on disk.
 */
export async function updateChangelog({ rebuild = false } = {}): Promise<string[]> {
  const existing = rebuild ? { releases: [] } : await readChangelog()
  const have = new Set(existing.releases.map((r) => r.version))
  const points = releasedPoints()

  const current = await currentVersion()
  if (!points.some((p) => p.version === current) && compareVersions(current, points.at(-1)!.version) > 0) {
    points.push({ version: current, ref: null, date: today() })
  }

  const added: string[] = []
  const releases = [...existing.releases]
  for (let i = 0; i < points.length; i++) {
    const point = points[i]
    if (have.has(point.version)) continue
    const previous = i === 0 ? undefined : points[i - 1].ref
    const changes = await compare(previous, point.ref)
    releases.push({ version: point.version, date: point.date, ...changes })
    added.push(point.version)
  }

  releases.sort((a, b) => compareVersions(b.version, a.version))
  await writeFile(OUTPUT, JSON.stringify({ releases }, null, 2) + '\n')
  return added
}

// ── checking the pending changesets ──────────────────────────────────────────

/** `navigation-2` → `Navigation2`, the start of the component name the changesets use. */
export const pascal = (name: string) =>
  name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Whether the changesets name an icon: `heart`, or a component like `HeartFilled` or `Heart…`. */
function mentions(text: string, name: string): boolean {
  return text.includes(`\`${name}\``) || new RegExp(`\`${escape(pascal(name))}(Filled|Duotone|…|\`)`).test(text)
}

/**
 * Problems with the pending changesets, given the icon changes since the last version:
 * an icon they don't name, a count that's off, or a variant they get wrong in a
 * `- Lucide x.y.z: a, b, and filled only: c` line.
 */
export function checkChangesets(changes: Record<Variant, VariantChanges>, texts: string[]): string[] {
  const text = texts.join('\n\n')
  const errors: string[] = []
  // The names an entry of each list stands for: a rename counts as its new name.
  const names: Record<keyof VariantChanges, (c: VariantChanges) => string[]> = {
    added: (c) => c.added,
    redrawn: (c) => c.redrawn,
    renamed: (c) => c.renamed.map((r) => r.to),
    removed: (c) => c.removed.map((r) => r.name),
  }
  const variantsOf = (list: keyof VariantChanges, name: string) =>
    VARIANTS.filter((v) => names[list](changes[v]).includes(name))
  const describe = (vs: Variant[]) => (vs.length === 2 ? 'filled and duotone' : `${vs[0]} only`)

  const anyChange = VARIANTS.some((v) => Object.values(changes[v]).some((list) => list.length > 0))
  if (anyChange && texts.length === 0) {
    return ['Icons changed since the last version, but there is no changeset. Add one with `npx changeset`.']
  }

  const need = (name: string, what: string) => {
    if (!mentions(text, name)) errors.push(`The changesets don't mention \`${name}\` (${what}).`)
  }
  const seen = new Set<string>()
  for (const v of VARIANTS) {
    for (const name of changes[v].added) if (!seen.has(`a:${name}`) && seen.add(`a:${name}`)) need(name, `added, ${describe(variantsOf('added', name))}`)
    for (const name of changes[v].redrawn) if (!seen.has(`d:${name}`) && seen.add(`d:${name}`)) need(name, `redrawn, ${describe(variantsOf('redrawn', name))}`)
    for (const { from, to } of changes[v].renamed) {
      if (seen.has(`r:${from}`)) continue
      seen.add(`r:${from}`)
      need(from, `renamed to \`${to}\``)
      need(to, `renamed from \`${from}\``)
    }
    for (const { name, mergedInto } of changes[v].removed) {
      if (seen.has(`x:${name}`)) continue
      seen.add(`x:${name}`)
      need(name, mergedInto ? `merged into \`${mergedInto}\`` : 'removed')
    }
  }

  // "Add 15 filled and 11 duotone icons" (or one of the two), summed over every changeset.
  let claimedFilled = 0
  let claimedDuotone = 0
  let claimed = false
  for (const m of text.matchAll(/\bAdd (\d+) (filled|duotone)(?: and (\d+) (filled|duotone))? icons?\b/gi)) {
    claimed = true
    const add = (count: string | undefined, variant: string | undefined) => {
      if (variant?.toLowerCase() === 'filled') claimedFilled += Number(count)
      if (variant?.toLowerCase() === 'duotone') claimedDuotone += Number(count)
    }
    add(m[1], m[2])
    add(m[3], m[4])
  }
  if (claimed) {
    if (claimedFilled !== changes.filled.added.length) {
      errors.push(`The changesets say ${claimedFilled} filled icons were added, but ${changes.filled.added.length} were.`)
    }
    if (claimedDuotone !== changes.duotone.added.length) {
      errors.push(`The changesets say ${claimedDuotone} duotone icons were added, but ${changes.duotone.added.length} were.`)
    }
  }

  // "- Lucide 1.92.0: `a`, `b`, and filled only: `c`": before a marker both variants, after it one.
  for (const line of text.split('\n')) {
    if (!/^\s*[-*]\s+Lucide \d+\.\d+\.\d+:/.test(line)) continue
    let variants: Variant[] = [...VARIANTS]
    for (const part of line.split(/\b(filled|duotone) only:?/i)) {
      if (/^(filled|duotone)$/i.test(part)) {
        variants = [part.toLowerCase() as Variant]
        continue
      }
      for (const [, name] of part.matchAll(/`([a-z0-9-]+)`/g)) {
        const actual = variantsOf('added', name)
        if (actual.length === 0) continue // not added: the line may name it for another reason
        if (actual.length !== variants.length || !actual.every((v) => variants.includes(v))) {
          errors.push(`\`${name}\` is listed as ${describe(variants)}, but ${describe(actual)} was added.`)
        }
      }
    }
  }
  return errors
}

/** The commit that set the current version: everything after it is unreleased. */
function lastVersionCommit(): string {
  const commit = git(['log', '-1', '--format=%H', '-G', '"version":', '--', 'packages/react/package.json']).trim()
  if (!commit) throw new Error('No version commit found. Fetch the full history first (fetch-depth: 0 in CI).')
  return commit
}

async function pendingChangesets(): Promise<string[]> {
  const files = (await fg('.changeset/*.md', { cwd: ROOT, ignore: ['.changeset/README.md'] })).sort()
  return Promise.all(
    files.map(async (file) => (await readFile(path.join(ROOT, file), 'utf8')).replace(/^---\n[\s\S]*?\n---\n/, '')),
  )
}

export async function checkPending(): Promise<string[]> {
  const base = lastVersionCommit()
  const committed = JSON.parse(git(['show', `${base}:packages/react/package.json`])).version
  if (committed !== (await currentVersion())) {
    // `changeset version` has run but isn't committed: it consumed the changesets on purpose.
    console.log(`The version is being bumped from ${committed}; the changesets are already consumed.`)
    return []
  }
  const changes = await compare(base, null)
  if (changes.kind !== 'icons') {
    console.log(`No icon changes since ${base.slice(0, 7)}.`)
    return []
  }
  for (const v of VARIANTS) {
    const c = changes[v]
    console.log(
      `${v}: ${c.added.length} added, ${c.renamed.length} renamed, ${c.removed.length} removed, ${c.redrawn.length} redrawn`,
    )
  }
  return checkChangesets(changes, await pendingChangesets())
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) {
  const args = process.argv.slice(2)
  if (args.includes('--check')) {
    const errors = await checkPending()
    if (errors.length > 0) {
      console.error(errors.map((e) => `✗ ${e}`).join('\n'))
      process.exit(1)
    }
    console.log('The changesets cover every icon change.')
  } else {
    const added = await updateChangelog({ rebuild: args.includes('--rebuild') })
    console.log(added.length ? `icon-changelog.json: added ${added.join(', ')}` : 'icon-changelog.json is up to date.')
  }
}

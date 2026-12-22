import { readFileSync } from 'node:fs'

const version = process.argv[2]
const changelog = readFileSync('CHANGELOG.md', 'utf8')
const start = changelog.indexOf(`## [${version}]`)

if (!version || start < 0) {
  console.error(`CHANGELOG.md has no section for ${version}`)
  process.exit(1)
}

const body = changelog.slice(changelog.indexOf('\n', start) + 1)
const end = body.search(/^(## \[|\[[^\]]+\]: )/m)
const section = end < 0 ? body : body.slice(0, end)

const unwrapped = section
  .trim()
  .split('\n')
  .reduce((lines, line) => {
    const previous = lines.at(-1)
    const continues =
      previous &&
      line.trim() &&
      !previous.startsWith('#') &&
      !/^(- |#)/.test(line)
    return continues
      ? [...lines.slice(0, -1), `${previous} ${line.trim()}`]
      : [...lines, line]
  }, [])

console.log(unwrapped.join('\n'))

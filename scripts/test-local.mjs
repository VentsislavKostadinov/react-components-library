// Build this library and install it into another local project.
// Usage: npm run test:local -- <other-repo-folder-name>
// The other repo must be a sibling folder of this one.
import { execSync } from 'node:child_process'
import { existsSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const targetRepo = process.argv[2]
if (!targetRepo) {
    console.error('Usage: npm run test:local -- <other-repo-folder-name>')
    process.exit(1)
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const target = path.resolve(root, '..', targetRepo)

if (!existsSync(target)) {
    console.error(`Repo '${targetRepo}' not found next to ${path.basename(root)} (${target})`)
    process.exit(1)
}

const run = (command, cwd) => execSync(command, { cwd, stdio: 'inherit' })

run('npm run build:lib', root)

const tarball = execSync(`npm pack --silent --pack-destination "${root}"`, { cwd: root })
    .toString()
    .trim()
    .split(/\r?\n/)
    .pop()
const tarballPath = path.join(root, tarball)
console.log(`Packed ${tarball}`)

try {
    run(`npm install --no-save "${tarballPath}"`, target)
} finally {
    rmSync(tarballPath, { force: true })
}
console.log(`Installed into ${target}`)

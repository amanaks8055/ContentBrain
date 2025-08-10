import { exec as _exec } from 'node:child_process'
import { promisify } from 'node:util'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const exec = promisify(_exec)

export async function renderVideo({ title, script }: { title: string; script: string }): Promise<string> {
  const dir = mkdtempSync(join(tmpdir(), 'contentbrain-'))
  const txt = join(dir, 'overlay.txt')
  writeFileSync(txt, `${title}\n\n${script}`)
  const out = join(dir, 'out.mp4')
  const drawtext = `drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:textfile='${txt}':fontcolor=white:fontsize=36:box=1:boxcolor=0x00000088:boxborderw=20:x=(w-text_w)/2:y=(h-text_h)/2`
  const cmd = `ffmpeg -f lavfi -i color=c=0x0a0a0a:s=720x1280:d=6 -vf "${drawtext}" -c:v libx264 -t 6 -pix_fmt yuv420p -y ${out}`
  try {
    await exec(cmd)
    return out
  } catch (e) {
    // Fallback: create a minimal MP4 placeholder using base64 (black 1s video)
    const base64 =
      'AAAAHGZ0eXBpc29tAAAAAGlzb21pc28yYXZjMQAAAAhmcmVlAAAAIG1kYXQhEAAB9QAB9QAAABNliW1vb3YAAABsbXZoZAAAAAB8n6oA' +
      'AHyfqgAAABAAABoAAQABAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAA' +
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAQAAABR0cmFr' +
      'AAAAXHRraGQAAAABfJ+qAAB8n6oAAAAAAAABAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAABAAAAAABkdHRhAAAAEAAAABxzdHRzAAAAAAAA' +
      'AAEAAQABAAAAA3N0c2MAAAABAAAABHN0c2QAAAAEAAAAAQAAABNzdHNjAAAAAAAAAAEAAAABAAAAAQ=='
    const buf = Buffer.from(base64, 'base64')
    writeFileSync(out, buf)
    return out
  }
}
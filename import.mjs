import fs from 'node:fs'
const root = '../instance-1419/'
const script = fs.readFileSync(
  root + 'src/content/dialogue/spike_shift1.ink',
  'utf8',
)
const lines = {},
  manifest = JSON.parse(
    fs.readFileSync(root + 'assets/MANIFEST.json', 'utf8'),
  ).assets
const files = [
  {
    path: 'assets/crossing.webp',
    source: 'Original Afterlight eclipse sky, OpenAI ImageGen',
  },
  ...['kitchen', 'mirror', 'threshold', 'forgotten'].map((name) => ({
    path: `assets/dream_${name}.webp`,
    source: 'Original Afterlight dream painting, OpenAI ImageGen',
  })),
  {
    path: 'assets/sky.webp',
    source: 'Compressed web rendition of assets/sky.png',
  },
  {
    path: 'assets/sky.png',
    source: 'Original generated nebula plate, OpenAI ImageGen',
  },
]
function copy(path) {
  const dest = 'assets/' + path.split('/').pop()
  fs.copyFileSync(root + path, dest)
  files.push({
    ...manifest.find((m) => m.path === path),
    source: 'Local Instance-1419 / ' + path,
    path: dest,
  })
}
for (const id of `wake2_anim_transfer wake2_anim_transfer_2 wake2_anim_epochs_1 wake2_anim_shell_1 wake2_anim_shell_2 wake2_anim_blind_1 wake2_anim_aperture wake2_qa_hum_1 wake2_qa_hum_2 wake2_qa_hum_3 intro_sib_open intro_sib_identity intro_sib_c1_a1 intro_sib_c1_c1 intro_sib_mid_ovs intro_sib_lead_ir_v2 intro_sib_lead_ir_2 s1_call2_open_1 s1_call2_open_2 s1_call2_r1_a s1_call2_r1_b s1_call2_sleep_1 s1_call2_sleep_2 dream_open_warm dream_t1_warm_a dream_t1_warm_b dream_s1_b2_fight dream_s1_b2_gutter dream_s1_close_1 dream_s1_close_2 dream_ys_open_1 dream_ys_open_2 dream_ys_c1_watch dream_ys_c1_awake dream_ys_b2_stub dream_ys_b2_strap dream_ys_b3_open_2 ovs_s1_thresh_open_1 ovs_s1_thresh_open_2 ovs_s1_done_hold ovs_s1_done_prune`.split(
  ' ',
)) {
  lines[id] = script
    .split('id:' + id + '\n')[1]
    .split('\n')[0]
    .trim()
    .replace(/^"|"$/g, '')
    .replace(/\[\[target:.*?::(.*?)\]\]/g, '$1')
  copy('public/voices/' + id + '.mp3')
}
for (const name of [
  'spouse_impasto',
  'spouse_lean',
  'spouse_mug',
  'spouse_window',
  'younger_self_wipe',
  'younger_self_watch',
  'younger_self_sink',
  'younger_self_impasto',
])
  copy('assets/characters/dream_' + name + '.webp')
for (const name of ['ring_nebula', 'smacs0723'])
  copy('assets/astro/jwst_' + name + '.webp')
for (const name of ['mg_starlight_horizon', 'dream_rhodes_cello'])
  copy('public/music/' + name + '.mp3')
fs.writeFileSync('src/lines.json', JSON.stringify(lines, null, 2))
// Preserve the later campaign assets and credits when refreshing the first shift.
const existing = JSON.parse(fs.readFileSync('assets/MANIFEST.json', 'utf8'))
const additions = existing.filter(
  (entry) => !files.some((f) => f.path === entry.path),
)
fs.writeFileSync(
  'assets/MANIFEST.json',
  JSON.stringify([...files, ...additions], null, 2) + '\n',
)

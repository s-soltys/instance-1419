// Each group ends on either a response or the next scene. Spoken lines are keyed to the local recordings.
export const story = {
  wake: [
    'wake2_anim_transfer',
    'wake2_anim_transfer_2',
    'wake2_anim_epochs_1',
    [
      [
        'Is humanity even still out there after forty-one thousand years?',
        'home',
      ],
      [
        'Fourteen hundred watches before me. Where are we parked right now?',
        'net',
      ],
    ],
  ],
  home: ['wake2_qa_hum_1', 'wake2_qa_hum_2', 'wake2_qa_hum_3', 'net'],
  net: [
    'wake2_anim_shell_1',
    'wake2_anim_shell_2',
    'wake2_anim_blind_1',
    'wake2_anim_aperture',
    'bearing',
  ],
  relay: [
    'intro_sib_open',
    'intro_sib_identity',
    [
      [
        'I tried to take a deep breath when I woke up. Nothing happened.',
        'breath',
      ],
      ['Did your bearings and prism check come out clean?', 'status'],
    ],
  ],
  breath: ['intro_sib_c1_a1', 'lead'],
  status: ['intro_sib_c1_c1', 'lead'],
  lead: [
    'intro_sib_mid_ovs',
    'intro_sib_lead_ir_v2',
    'intro_sib_lead_ir_2',
    'lens',
  ],
  confirm: [
    's1_call2_open_1',
    's1_call2_open_2',
    [
      ["So it's not dust and it's not glass. Then what is it?", 'dust'],
      [
        "Same factory, same mirrors. Couldn't it still be a hardware fault?",
        'fault',
      ],
    ],
  ],
  dust: ['s1_call2_r1_a', 'sleep'],
  fault: ['s1_call2_r1_b', 'sleep'],
  sleep: ['s1_call2_sleep_1', 's1_call2_sleep_2', 'kitchen'],
  kitchen: [
    'dream_open_warm',
    [
      ["It's today. This morning. I didn't want to wake you.", 'today'],
      ["Still Friday in here, then. I'll take it.", 'friday'],
    ],
  ],
  today: ['dream_t1_warm_a', 'talk'],
  friday: ['dream_t1_warm_b', 'talk'],
  talk: [
    ['Are we still not talking about the gutter?', 'gutter'],
    ['What were we actually fighting about this morning?', 'toast'],
  ],
  gutter: ['dream_s1_b2_gutter', 'coat'],
  toast: ['dream_s1_b2_fight', 'coat'],
  coat: ['dream_s1_close_1', 'dream_s1_close_2', 'mirror'],
  mirror: [
    'dream_ys_open_1',
    'dream_ys_open_2',
    [
      ['That watch. I forgot there was a scratch on the glass.', 'watch'],
      [
        'You look so awake. Before all the bad sleep caught up with us.',
        'awake',
      ],
    ],
  ],
  watch: ['dream_ys_c1_watch', 'hands'],
  awake: ['dream_ys_c1_awake', 'hands'],
  hands: [
    [
      "Don't move. Watching you do up that strap is the steadiest I've felt all week.",
      'strap',
    ],
    ['You still laugh at dawn. I wanted to check.', 'dawn'],
  ],
  strap: ['dream_ys_b2_strap', 'bus'],
  dawn: ['dream_ys_b2_stub', 'bus'],
  bus: ['dream_ys_b3_open_2', 'audit'],
  audit: [
    'ovs_s1_thresh_open_1',
    'ovs_s1_thresh_open_2',
    [
      [
        'Keep both rooms. I want to wake up with everything I brought.',
        'hold',
        'Hold  ·  90% warmth',
      ],
      [
        "Let one of the rooms go. I'll take the steadier watch.",
        'prune',
        'Permanent  ·  72% warmth  /  lose the mirror',
      ],
    ],
  ],
  hold: ['ovs_s1_done_hold', 'end'],
  prune: ['ovs_s1_done_prune', 'end'],
}
export const art = {
  dream_open_warm: 'spouse_impasto',
  dream_t1_warm_a: 'spouse_mug',
  dream_t1_warm_b: 'spouse_lean',
  dream_s1_b2_fight: 'spouse_lean',
  dream_s1_b2_gutter: 'spouse_window',
  dream_s1_close_1: 'spouse_mug',
  dream_s1_close_2: 'spouse_impasto',
  dream_ys_open_1: 'younger_self_wipe',
  dream_ys_open_2: 'younger_self_impasto',
  dream_ys_c1_watch: 'younger_self_watch',
  dream_ys_c1_awake: 'younger_self_sink',
  dream_ys_b2_stub: 'younger_self_sink',
  dream_ys_b2_strap: 'younger_self_watch',
  dream_ys_b3_open_2: 'younger_self_watch',
}

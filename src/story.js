import campaign from './campaign.json'

// Each group ends on either a response or the next scene.
export const story = {
  ...campaign.story,
  parent: [
    's2p_open_warm',
    [
      ["It's me. The nurse went home at four.", 'nurse'],
      ['Who else walks in without knocking?', 'nurse'],
    ],
  ],
  nurse: [
    's2p_nurse',
    's2p_glasses_ask',
    [
      ['Here. They were in the drawer.', 'loop'],
      ['You hid them from yourself again.', 'joke'],
    ],
  ],
  joke: ['s2p_glasses_joke', 'loop'],
  loop: ['s2p_loop_1', 's2p_loop_2', 'interrupt'],
  interrupt: [
    's2p_ovs_open',
    [
      ["Leave it. I'm not done here.", 'keepParent', 'Hold'],
      ['Clear it.', 'clearParent', 'Permanent · lose this room'],
    ],
  ],
  keepParent: ['s2p_ovs_done_hold', 'afterHold'],
  clearParent: ['s2p_ovs_done_prune', 'afterPrune'],
  afterHold: [
    's2p_hold_hair',
    's2p_hold_phone',
    [
      ["Who said I'd ring?", 'who'],
      ["I'm sorry. I should have.", 'sorry'],
    ],
  ],
  who: ['s2p_hold_who', 'leave'],
  sorry: ['s2p_hold_sorry', 'leave'],
  leave: ['s2p_hold_close', 'final'],
  afterPrune: ['s2p_prune_pills', 'final'],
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
    'dream_s1_t2_cb_doubt',
    [
      ['Are we still not talking about the gutter?', 'gutter'],
      ['What were we actually fighting about this morning?', 'toast'],
      ['Can I just sit here a minute before I go?', 'linger'],
    ],
  ],
  gutter: ['dream_s1_b2_gutter', 'morning'],
  toast: ['dream_s1_b2_fight', 'morning'],
  linger: ['dream_s1_b2_coat', 'morning'],
  morning: ['dream_s1_b3_open', 'dream_s1_b3_open_2', 'dream_s1_qa'],
  coat: ['dream_s1_close_1', 'dream_s1_close_2', 'glass'],
  mirror: [
    'dream_ys_open_1',
    'dream_ys_open_2',
    [
      ['That watch. I forgot there was a scratch on the glass.', 'watch'],
      [
        'You look so awake. Before all the bad sleep caught up with us.',
        'awake',
      ],
      [`The radiator's knocking exactly the way I remember.`, 'radiator'],
    ],
  ],
  watch: ['dream_ys_c1_watch', 'hands'],
  awake: ['dream_ys_c1_awake', 'hands'],
  radiator: ['dream_ys_c1_rad', 'hands'],
  hands: [
    'dream_ys_b2_open',
    [
      [
        "Don't move. Watching you do up that strap is the steadiest I've felt all week.",
        'strap',
      ],
      ['You still laugh at dawn. I wanted to check.', 'dawn'],
      [
        `It's strange what stuck. I kept the bus times and lost most of that summer.`,
        'summer',
      ],
    ],
  ],
  summer: ['dream_ys_b2_sum', 'bus'],
  strap: ['dream_ys_b2_strap', 'bus'],
  dawn: ['dream_ys_b2_stub', 'bus'],
  bus: ['dream_ys_b3_open', 'dream_ys_b3_open_2', 'dream_ys_qa'],
  leaveGlass: ['dream_ys_close_1', 'dream_ys_close_2', 'stairs'],
  audit: ['ovs_s1_thresh_open_1', 'ovs_s1_thresh_open_2', 'overseer_s1_qa'],
  hold: ['ovs_s1_done_hold', 'end'],
  prune: ['ovs_s1_done_prune', 'end'],
}

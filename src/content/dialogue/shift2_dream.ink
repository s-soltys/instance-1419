// VO: pending (text-only until the Director plays Shift 2; then one voice pass)
// ============================================================================
// SHIFT 2 · DREAM 2 · THE PARENT (phantom_parent, Fixed Anchor)
// Spine: the glasses errand. The Overseer cuts in mid-errand (a loop), so the
// first permanent prune lands on something small. Draft reviewed per beat
// (pitches 2026-12-16) and by an independent prose critic.
// ============================================================================

=== dream_shift2_parent ===
~ set_active_persona("phantom_parent")
# visual:dream_parent # portrait:phantom_parent # audio:dream_enter
{
  - parent_pruned or humanity < 45:
    # speaker:phantom_parent # emotion:fractured # tableau:base # id:s2p_open_low
    "Nurse? No. The nurse says my name when she comes in."
    -> s2p_glasses
  - humanity >= 70:
    # speaker:phantom_parent # emotion:warm # tableau:base # id:s2p_open_warm
    "Is that you, or the nurse again? Come round this side. You're all coat from here."
  - else:
    # speaker:phantom_parent # emotion:warm # tableau:base # id:s2p_open_mid
    "Is that you? Say something. The lamp's turned everyone into shapes."
}

* ["It's me. The nurse went home at four." # kind:reply # weight:consequential # affinity:warm]
    -> s2p_nurse
* ["Who else walks in without knocking?" # kind:reply # weight:consequential]
    -> s2p_nurse

= s2p_nurse
# speaker:phantom_parent # emotion:warm # tableau:base # id:s2p_nurse
"Four. She says four and leaves at half three. Mind the telly."
-> s2p_glasses

=== s2p_glasses ===
# speaker:phantom_parent # emotion:warm # tableau:glasses # id:s2p_glasses_ask
"My glasses. I put them somewhere clever so I'd remember. No, not there."

* ["Here. They were in the drawer." # kind:action # weight:consequential # affinity:warm]
    -> s2p_loop
* ["You hid them from yourself again." # kind:reply # weight:consequential]
    # speaker:phantom_parent # emotion:warm # tableau:glasses # id:s2p_glasses_joke
    "Don't. You sound like the man at the pharmacy."
    -> s2p_loop

=== s2p_loop ===
// Interrupt method for this room: a loop. His line repeats word for word, then the room holds still.
# speaker:phantom_parent # emotion:warm # tableau:glasses # id:s2p_loop_1
"I put them somewhere clever."
# speaker:phantom_parent # emotion:fractured # tableau:glasses # auto_interrupt:dream_s2_overseer # id:s2p_loop_2
"I put them somewhere clever."
-> DONE

=== dream_s2_overseer ===
# panel:overseer # speaker:overseer # emotion:measured # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:s2p_ovs_open
Sorry. Your readings jumped just now. Whatever you're holding, I can clear this room for good. Or you keep it.

* ["Clear it." # kind:prune # weight:permanent # hint:Permanent · sharpens optics, this room fades for good # affinity:cold]
    ~ prune_humanity(18, "phantom_parent")
    ~ set_audit_outcome("pruned")
    # speaker:overseer # emotion:blunt # audit:inactive # resume_dream:s2p_after_prune # audio:prune_cut # id:s2p_ovs_done_prune
    Cleared. Go back in for a minute.
    -> DONE

* ["Leave it. I'm not done here." # kind:reply # weight:consequential # affinity:warm]
    ~ record_suspicion(1)
    ~ shift_chaos(-10)
    ~ set_audit_outcome("held")
    # speaker:overseer # emotion:measured # audit:inactive # resume_dream:s2p_after_hold # id:s2p_ovs_done_hold
    Noted. Go on, then.
    -> DONE

=== s2p_after_hold ===
# speaker:phantom_parent # emotion:tender # tableau:beat3_warm # id:s2p_hold_hair
"You've had your hair cut. Ask for your money back."
# speaker:phantom_parent # emotion:warm # tableau:beat3_warm # id:s2p_hold_phone
"The phone's been on the bed since Sunday. They said you'd ring."

* ["Who said I'd ring?" # kind:ask # weight:consequential]
    # speaker:phantom_parent # emotion:warm # tableau:beat3_warm # id:s2p_hold_who
    "Your lot from the office. Rang twice to say you'd ring."
    -> s2p_leave
* ["I'm sorry. I should have." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_parent # emotion:tender # tableau:beat3_warm # id:s2p_hold_sorry
    "Should have. Well. You can start by finding my slippers."
    -> s2p_leave

= s2p_leave
# speaker:phantom_parent # emotion:warm # tableau:beat3_warm # return_cloud:1 # id:s2p_hold_close
"When you go, put the glasses where I'll find them. Not the drawer."
-> DONE

=== s2p_after_prune ===
// No choice. He reads a pill packet and never looks up.
# speaker:phantom_parent # emotion:fractured # tableau:farewell # return_cloud:1 # id:s2p_prune_pills
"Twice daily, with food. Who prints these so small?"
-> DONE

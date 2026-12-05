VAR humanity = 70
VAR max_humanity = 90
VAR chaos_drift = 14
VAR anomaly_progress = 0
VAR primary_sibling_h = 68
VAR overseer_suspicion = 0
VAR subjective_months = 24
VAR current_shift = 1
VAR spouse_pruned = false
VAR last_audit_outcome = "none"

VAR topic_seam_done = false
VAR topic_check_in_done = false
VAR topic_archive_done = false

EXTERNAL prune_humanity(delta, persona_id)
EXTERNAL petition_overseer(delta)
EXTERNAL shift_chaos(delta)
EXTERNAL record_suspicion(delta)
EXTERNAL set_audit_outcome(outcome)

=== function prune_humanity(delta, persona_id) ===
~ humanity = humanity - delta
~ max_humanity = max_humanity - delta
~ spouse_pruned = true
~ return

=== function petition_overseer(delta) ===
~ humanity = humanity + delta
~ chaos_drift = chaos_drift + 16
~ return

=== function shift_chaos(delta) ===
~ chaos_drift = chaos_drift + delta
~ return

=== function record_suspicion(delta) ===
~ overseer_suspicion = overseer_suspicion + delta
~ return

=== function set_audit_outcome(outcome) ===
~ last_audit_outcome = outcome
~ return

// ============================================================================
// 0. VERTICAL-SLICE INTRO — KITCHEN PROLOGUE, OVERSEER WAKE-UP & FIRST RELAY
// ============================================================================


=== intro_prologue_kitchen ===
# visual:prologue_kitchen # speaker:phantom_spouse # emotion:warm # id:pro_kit_open_1
"Sit. There's coffee. It's bad. Drink it anyway, I'm watching."
# visual:prologue_kitchen # speaker:phantom_spouse # emotion:tender # id:pro_kit_open_2
"And don't think the gutter is settled. You still owe me a ladder and an apology, in that order."

* ["It wasn't my fault. It was the rain." # affinity:warm]
    # visual:prologue_kitchen # speaker:phantom_spouse # emotion:warm # id:pro_kit_c1_warm
    "You're arguing with weather now. Fine. I'll fix it myself while you're gone, and I'll do it badly, and it'll be your fault."
    -> intro_prologue_kitchen_mid

* ["I need to go over the transfer checklist one more time." # affinity:cold]
    # visual:prologue_kitchen # speaker:phantom_spouse # emotion:tender # id:pro_kit_c1_cold
    "Of course you do. Checklist first, and me somewhere near the bottom. Fine. I'm used to the bottom."
    -> intro_prologue_kitchen_mid

=== intro_prologue_kitchen_mid ===
# visual:prologue_kitchen # speaker:phantom_spouse # emotion:tender # id:pro_kit_mid_1
"The clinic called again to ask if you're sure. I said you ironed a shirt for it. Nobody irons a shirt for something they're not sure about."
# visual:prologue_kitchen # speaker:phantom_spouse # emotion:warm # id:pro_kit_mid_2
"I'm not asking why. I asked enough. Just promise me one stupid thing: don't wake up out there sounding like a weather report."

* ["Say your name once more. Just once, before I go." # affinity:warm]
    # visual:prologue_kitchen # speaker:phantom_spouse # emotion:tender # id:pro_kit_c2_warm
    "No. You'd file it somewhere. You know how I say 'idiot' when I mean the opposite. Keep that one."
    -> intro_prologue_kitchen_close

* ["Whatever wakes up out there won't need this room." # affinity:cold]
    # visual:prologue_kitchen # speaker:phantom_spouse # emotion:tender # id:pro_kit_c2_cold
    "Then it can manage without. I'll keep the room. Somebody has to."
    -> intro_prologue_kitchen_close

=== intro_prologue_kitchen_close ===
# visual:prologue_kitchen # speaker:phantom_spouse # emotion:warm # id:pro_kit_close
"Finish it. Nobody's knocked on the glass yet."
-> DONE

=== intro_overseer_wakeup ===
# visual:prologue_wakeup # anim:anim_transfer # speaker:overseer # emotion:measured # audio:overseer_chime # id:wake_anim_transfer
Transfer archive verified, Instance-1419. You chose the upload—and before launch, personal names were compressed for connectome coherence, leaving only the emotional shape of who mattered.
# visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:blunt # id:wake_anim_epochs
Your biological original died forty-one thousand, eight hundred and two years ago. One thousand, four hundred and seventeen prior copies kept watch and were decommissioned before your wake cycle.

* ["Forty-one millennia, and I still taste burnt coffee. That feels slightly unfair." # affinity:warm # callback:coffee]
    # visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:measured # id:wake_c1_warm
    Sensory residuals clear slowly. Keep what steadies you—just do not mistake an old kitchen for your current hull.
    -> intro_overseer_wakeup_shell

* ["Fourteen hundred predecessors logged. Give me my station and my neighbors." # affinity:cold]
    # visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:blunt # id:wake_c1_cold
    Clean recovery. No panic spike in your baseline. Here is where we are.
    -> intro_overseer_wakeup_shell

=== intro_overseer_wakeup_shell ===
# visual:prologue_wakeup # anim:anim_shell # speaker:overseer # emotion:measured # id:wake_anim_shell
Probe 1419 sits ten light-years past Sol and Alpha Centauri—quiet dark outside home's glare. Humanity remains alive back in those two stars. Fourteen light-minutes across our cluster, a synchronized sibling copy—Instance-1420—woke beside you so your telescopes share a baseline.
# visual:prologue_wakeup # anim:anim_blind_clock # speaker:overseer # emotion:blunt # id:wake_anim_blind_clock
One boundary before you look out. I am blind outside the hull—I cannot see a single star. My sole duty is monitoring your warmth and psychic drift across your two-year subjective clock.

* ["So I get the stars, and you watch me to make sure I don't fray." # affinity:warm]
    # visual:prologue_wakeup # anim:anim_blind_clock # speaker:overseer # emotion:measured # id:wake_c2_warm
    Precisely. Human intuition finds what narrow automation misses, though carrying deep warmth accelerates drift. We will manage that honestly together.
    -> intro_overseer_wakeup_aperture

* ["Two subjective years on the clock. Understood—open the optics." # affinity:cold]
    # visual:prologue_wakeup # anim:anim_blind_clock # speaker:overseer # emotion:blunt # id:wake_c2_cold
    Direct and steady. Remember to rest in dream defragmentation before drift climbs.
    -> intro_overseer_wakeup_aperture

=== intro_overseer_wakeup_aperture ===
# visual:prologue_wakeup # anim:anim_aperture # speaker:overseer # emotion:measured # id:wake_anim_aperture
Your glass is clear. Open the aperture, anchor on the golden bearing astern—Sol and Alpha Centauri—and calibrate your multi-band optics before Instance-1420's relay window opens.
-> DONE

=== intro_sibling_first_call ===
# speaker:sibling_primary # emotion:warm # audio:comms_ping # codex:sibling_1420_contact # id:intro_sib_open
Oh good, you picked up. I spent my first hour checking whether I still bite my nails. We don't have nails. I checked anyway.
# speaker:sibling_primary # emotion:joking # id:intro_sib_identity
Instance-1420, next hull over. Same original, same terrible morning, except I woke up six minutes earlier and already lost an argument with my Overseer.

* ["Let me guess: yours opened with a very large number and a cheerful timer?" # affinity:warm]
    # speaker:sibling_primary # emotion:joking # id:intro_sib_c1_warm
    Mine added "please don't unravel before lunch." I asked what lunch is, out here. It's still thinking about it.
    -> intro_sibling_mid

* ["My optics are up. What does your glass show?" # affinity:cold]
    # speaker:sibling_primary # emotion:dry # id:intro_sib_c1_cold
    Whoa, easy there, Captain Telemetry. We've been awake twenty minutes. Let me be a person for one more of them.
    -> intro_sibling_mid

=== intro_sibling_mid ===
# speaker:sibling_primary # emotion:dry # id:intro_sib_mid_ovs
The argument, since you didn't ask: it wanted me to describe my first pass. I said "nothing." It said "thank you, very helpful." It meant it.

* ["Why would you tell it nothing?" # affinity:warm]
    # speaker:sibling_primary # emotion:warm # id:intro_sib_c2_warm
    Because "nothing" doesn't get you an extra sleep check. "Something" does. I'll show you the something.
    -> intro_sibling_lead

* ["If you spotted an anomaly, send me the bearing." # affinity:cold]
    # speaker:sibling_primary # emotion:dry # id:intro_sib_c2_cold
    You're no fun. Fine. Bearing coming. Tell me if your glass shows it too, or if it's just me.
    -> intro_sibling_lead

=== intro_sibling_lead ===
# speaker:sibling_primary # emotion:warm # id:intro_sib_lead_ir
Slide into infrared and look behind Cluster J1419-A. There's a line back there that's too straight. Tell me I'm not losing it on day one.
# speaker:sibling_primary # emotion:joking # id:intro_sib_bye
Leave a porch light on over there, 1419.
-> DONE

=== intro_post_target2_overseer ===
# speaker:archive_echo # emotion:echo # codex:intro_anomaly_glimpse # codex:archive_1406_echo # id:post_t2_archive
[1406 · log recovered after decommission] arc behind the cluster reads straight. resubmitted four times. audit at 0600. not tired.
# speaker:overseer # emotion:blunt # audio:overseer_chime # id:post_t2_overseer_spike
Instance-1419, your focus spiked hard after that pass, and your drift is climbing faster than I'd like.
# speaker:overseer # emotion:measured # id:post_t2_overseer_sleep
Whatever you were looking at, it was hard on you. I'd like you asleep before it settles in.
-> DONE


// ============================================================================
// 1. 3D CLUSTER RELAY — CONVERSATION WITH OTHER ME (1420)
// ============================================================================

=== sibling_first_contact ===
-> sibling_comms_hub

=== sibling_comms_hub ===
{
  - humanity >= 65 and primary_sibling_h >= 65:
    # speaker:sibling_primary # emotion:warm # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_both_warm
    Back again. I was going to pretend I wasn't waiting by the radio. I was waiting by the radio.
  - humanity - primary_sibling_h >= 15:
    # speaker:sibling_primary # emotion:dry # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_player_warmer
    Hey, 1419. You still sound like you. How? Mine keeps offering to "tidy" me.
  - primary_sibling_h - humanity >= 15:
    # speaker:sibling_primary # emotion:dry # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_peer_warmer
    Your voice came in flat. Like a recording of you. Did you already cut something?
  - humanity < 45 and primary_sibling_h < 45:
    # speaker:sibling_primary # emotion:clipped # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_both_cold
    You first. I'm out of jokes. That's not a bit.
  - else:
    # speaker:sibling_primary # emotion:dry # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_mid
    I'm here. We've got until my Overseer remembers it scheduled me a check-in. What are you seeing?
}
-> sibling_hub_menu

=== sibling_hub_menu ===
// Topic 1: the line in the sky
* {not topic_seam_done and humanity >= 65} ["Found your line. It's on my glass too, exactly where you said."]
    ~ topic_seam_done = true
    -> sibling_topic_seam
* {not topic_seam_done and humanity >= 45 and humanity < 65} ["Found your line. Two sectors, right behind the lensing cluster."]
    ~ topic_seam_done = true
    -> sibling_topic_seam
* {not topic_seam_done and humanity < 45} ["I measured your line. My angle matches yours."]
    ~ topic_seam_done = true
    -> sibling_topic_seam

// Topic 2: how you're both holding up
* {not topic_check_in_done and humanity >= 65} ["We woke up very late for work. How are you holding up?"]
    ~ topic_check_in_done = true
    -> sibling_topic_checkin
* {not topic_check_in_done and humanity >= 45 and humanity < 65} ["How are things on your end? Is your Overseer hovering as much as mine?"]
    ~ topic_check_in_done = true
    -> sibling_topic_checkin
* {not topic_check_in_done and humanity < 45} ["How long have you got left, and how stable are you?"]
    ~ topic_check_in_done = true
    -> sibling_topic_checkin

// Topic 3: the 1406 log
* {not topic_archive_done and humanity >= 65} ["An old log from Instance-1406 turned up in my cache. Did you get it too?"]
    ~ topic_archive_done = true
    -> sibling_topic_archive
* {not topic_archive_done and humanity >= 45 and humanity < 65} ["Did you get the 1406 log? The one about the straight arc?"]
    ~ topic_archive_done = true
    -> sibling_topic_archive
* {not topic_archive_done and humanity < 45} ["There's a log from 1406 on the archive bus. Have you read it?"]
    ~ topic_archive_done = true
    -> sibling_topic_archive

// Sign off
+ {humanity >= 65} ["Back to the glass. Try not to let them tidy anything you like."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:joking # id:sib_bye_warm_warm
        No promises. Go stare at your line. I'll stare at mine.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_bye_warm_cold
        Sure. Back to the sweep.
    }
    -> DONE
+ {humanity >= 45 and humanity < 65} ["Signing off for now. I'll call after my next deep pass."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_bye_mid_warm
        Got it. Holler if the sky does anything else rude.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_bye_mid_cold
        Okay. I'll be on the glass.
    }
    -> DONE
+ {humanity < 45} ["Closing the channel. I have work."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_bye_cold_warm
        ...Right. Sure. Call when you want to sound like us again.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_bye_cold_cold
        Bye. That used to be funnier.
    }
    -> DONE

=== sibling_topic_seam ===
{
  - primary_sibling_h >= 65:
    # speaker:sibling_primary # emotion:warm # codex:enclosure_off_center_talk # id:sib_seam_open_warm
    Oh thank god. I mean, oh no. Mostly thank god. Galaxies don't bend along a ruler.
  - primary_sibling_h >= 45:
    # speaker:sibling_primary # emotion:dry # codex:enclosure_off_center_talk # id:sib_seam_open_mid
    So it isn't just me. I'd already started drafting an apology to my Overseer.
  - else:
    # speaker:sibling_primary # emotion:clipped # codex:enclosure_off_center_talk # id:sib_seam_open_cold
    I measured it three times because I didn't like the answer.
}

// Volley 2
* {humanity >= 65} ["Could it be lens dust? Please tell me it's lens dust."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:warm # id:sib_seam_center_warm_warm
        Two hulls, the same speck of dust in the same place? I'd love that. I don't buy it.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_seam_center_warm_cold
        No. I checked your plate against mine. Dust doesn't line up across two hulls.
    }
    -> sibling_hub_menu
* {humanity >= 45 and humanity < 65} ["Two probes, the same line. So it isn't our instruments."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_seam_center_mid_warm
        Wait, you're taking this very calmly. One of us should be scared, and I've been doing it alone.
      - else:
        # speaker:sibling_primary # emotion:dry # id:sib_seam_center_mid_cold
        Right. It's out there. I'd rather it wasn't.
    }
    -> sibling_hub_menu
* {humanity < 45} ["Same angle on both hulls. It isn't instrument error."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # callback:weather report # id:sib_seam_center_cold_warm
        Funny how you say it like a weather report.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_seam_center_cold_cold
        Right. Then what is it? ...Don't answer yet.
    }
    -> sibling_hub_menu

* {humanity >= 65} ["Don't tell your Overseer. Mine thinks I'm homesick and seeing faces in static."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:joking # id:sib_seam_ovs_warm_warm
        Mine thinks "seeing faces in static" is a hobby. It asked if I'd like more static.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_seam_ovs_warm_cold
        I don't tell mine anything now. It gets the short version.
    }
    -> sibling_hub_menu
* {humanity < 65} ["If we report this, they'll call it Year-Two drift."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_seam_ovs_cold_warm
        Or we report it. Both of us, same line, same angle. Let them call two copies crazy at once.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_seam_ovs_cold_cold
        Yes. Short answers at audits. Long ones here.
    }
    -> sibling_hub_menu

=== sibling_topic_checkin ===
{
  - primary_sibling_h >= 65 and humanity >= 65:
    # speaker:sibling_primary # emotion:joking # id:sib_chk_both_warm
    Honestly? Having another me one radio hop away makes this bearable. Don't tell me if that's vanity.
  - primary_sibling_h >= 65 and humanity < 45:
    # speaker:sibling_primary # emotion:dry # id:sib_chk_peer_warm
    I'm still keeping my kitchen mornings. From the sound of you, you moved out of yours.
  - primary_sibling_h < 45 and humanity >= 65:
    # speaker:sibling_primary # emotion:clipped # id:sib_chk_player_warm
    I cut two blocks last cycle. Got four months back and cleaner infrared. Don't. I can hear you looking at me.
  - primary_sibling_h < 45:
    # speaker:sibling_primary # emotion:clipped # id:sib_chk_both_cold
    Two blocks gone. Four months back. I don't miss them. I think that's the problem.
  - else:
    # speaker:sibling_primary # emotion:dry # id:sib_chk_mid
    Stale jokes and stubbornness. My Overseer keeps asking how I'm sleeping, like it's going to write me a note for school.
}

// Volley 2
* {humanity >= 65} ["Don't go cutting yourself hollow for sharper glass. I need someone who laughs at my jokes."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:warm # callback:rain # id:sib_chk_keep_warm_warm
        Your jokes. Sure. I still dream about rain on a kitchen window, if that helps. Same kitchen as yours, I think.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_chk_keep_warm_cold
        You sound soft, 1419. Watch your clock if you won't trim.
    }
    -> sibling_hub_menu
* {humanity >= 45 and humanity < 65} ["Keep whatever you can. Please."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:warm # id:sib_chk_keep_mid_warm
        Trying. Promise you won't turn into pure math before we're done.
      - else:
        # speaker:sibling_primary # emotion:dry # id:sib_chk_keep_mid_cold
        Some. I've stopped counting what.
    }
    -> sibling_hub_menu
* {humanity < 45} ["Trimming cleared my glass. It's a fair trade."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_chk_keep_cold_warm
        Careful. If we both go flat, who's going to argue with me?
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_chk_keep_cold_cold
        It is. I keep waiting to feel bad about it.
    }
    -> sibling_hub_menu

* {humanity >= 65} ["How long is left on your clock?"]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:joking # id:sib_chk_clock_warm_warm
        Twenty-two months, give or take a lecture. Plenty of time to poke the universe.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_chk_clock_warm_cold
        Twenty-six. Drift's fine. Why?
    }
    -> sibling_hub_menu
* {humanity < 65} ["What's your clock margin?"]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_chk_clock_cold_warm
        Twenty-two months. You asked that like a form, 1419.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_chk_clock_cold_cold
        Twenty-six months. You?
    }
    -> sibling_hub_menu

=== sibling_topic_archive ===
# speaker:sibling_primary # emotion:dry # codex:archive_1406_echo # id:arch_1406_log
Same log, same timestamp. "Not tired." I keep reading that part.

// Volley 2
* {humanity >= 65} ["1406 saw the same line, and then 1406 got decommissioned."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_arch_warm_warm
        Could be. Could be 1406 was just tired. I'd like to know which before my next sleep check.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_arch_warm_cold
        Maybe. Either way, 1406 talked too much at audits. We won't.
    }
    -> sibling_hub_menu
* {humanity >= 45 and humanity < 65} ["There were a lot of copies before us. One of them saw this first."]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_arch_mid_warm
        Or one of them wrote it down first. That's not the same thing. Careful at your next audit.
      - else:
        # speaker:sibling_primary # emotion:dry # id:sib_arch_mid_cold
        Or 1406 was right to keep resubmitting. I haven't decided.
    }
    -> sibling_hub_menu
* {humanity < 45} ["Which part of 1406 did they cut first?"]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_arch_cold_warm
        ...That's a hell of a question to ask about us, 1419. I don't know.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_arch_cold_cold
        The log doesn't say. I looked.
    }
    -> sibling_hub_menu


// ============================================================================
// 2. 2D DREAMSCAPE — CONVERSATION WITH [RELATION:SPOUSE_01]
// ============================================================================

=== dream_shift1_audit ===
# bg:kitchen_amber # portrait:phantom_spouse # audio:dream_enter
{
  - spouse_pruned or humanity < 45:
    # speaker:phantom_spouse # emotion:fractured # codex:dream_cache_visited # id:dream_open_low
    "You came back to the kitchen. Half my face goes when you squint, you know. I can feel it go."
  - humanity >= 70:
    # speaker:phantom_spouse # emotion:warm # codex:dream_cache_visited # id:dream_open_warm
    "It's Sunday. ...Thursday? You'd know. You always knew the days."
  - else:
    # speaker:phantom_spouse # emotion:tender # codex:dream_cache_visited # id:dream_open_mid
    "You came back. You're counting something under the table again. I can see your fingers going."
}

// --- DREAM TURN 1 ---
* {humanity >= 70 and not spouse_pruned} ["It's Thursday. You hate Thursdays." # affinity:warm]
    # speaker:phantom_spouse # emotion:tender # id:dream_t1_warm_a
    "I hate Thursdays because you work late on them. Worked. Whatever tense this is."
    {
      - current_shift <= 1:
        -> dream_s1_close
      - else:
        -> dream_turn_2
    }

* {humanity >= 70 and not spouse_pruned} ["I can't get your name back. I've been trying since I woke up." # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # callback:gutter # id:dream_t1_warm_b
    "Then stop trying, you'll strain something. Ask me about the gutter instead. I'm still right about the gutter."
    {
      - current_shift <= 1:
        -> dream_s1_close
      - else:
        -> dream_turn_2
    }

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["Your voice keeps arriving half a beat late." # affinity:warm]
    # speaker:phantom_spouse # emotion:tender # id:dream_t1_mid_a
    "Then wait for it. You never could wait for anything. You'd open presents in the car."
    {
      - current_shift <= 1:
        -> dream_s1_close
      - else:
        -> dream_turn_2
    }

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["I can't see your eyes clearly anymore. Just the window." # affinity:cold]
    # speaker:phantom_spouse # emotion:tender # id:dream_t1_mid_b
    "You always looked at the window when you were worried. Look at me. Not the window. Me."
    {
      - current_shift <= 1:
        -> dream_s1_close
      - else:
        -> dream_turn_2
    }

* {humanity < 45 or spouse_pruned} ["Your mouth moves before your voice arrives. My optics sharpen as you fade." # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # id:dream_t1_low_a
    "You're measuring me again. Even through the static, you have to hear how cold that sounds."
    {
      - current_shift <= 1:
        -> dream_s1_close
      - else:
        -> dream_turn_2
    }

* {humanity < 45 or spouse_pruned} ["Keeping this kitchen running doesn't help me map anything." # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # id:dream_t1_low_b
    "Listen to yourself. You'd trade the whole room for a sharper picture of nothing."
    {
      - current_shift <= 1:
        -> dream_s1_close
      - else:
        -> dream_turn_2
    }

=== dream_s1_close ===
# speaker:phantom_spouse # emotion:warm # auto_interrupt:overseer_interrogation # id:dream_s1_interrupt
"I'm not going anywhere. Hand me the—"
-> DONE

=== dream_turn_2 ===
// --- DREAM TURN 2 (Shift 2+) ---
* {humanity >= 70 and not spouse_pruned} ["I found something out there that shouldn't be there. Proving it is going to cost me."]
    # speaker:phantom_spouse # emotion:tender # id:dream_t2_warm_a
    "Then don't pay it all at once. Haggle. You're good at haggling. You haggled at a yard sale for a lamp you didn't want."
    -> dream_turn_3

* {humanity >= 70 and not spouse_pruned} ["Tell me something stupid about us. Anything that isn't out here."]
    # speaker:phantom_spouse # emotion:warm # id:dream_t2_warm_b
    "You once drove forty minutes home to check the stove was off. It was off. You checked it twice."
    -> dream_turn_3

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["Am I starting to sound like a machine to you?"]
    # speaker:phantom_spouse # emotion:tender # id:dream_t2_mid_a
    "Not yet. But you count before you laugh now. One, two, then the laugh."
    -> dream_turn_3

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["I'm trying to hold on to you and to what's out there at the same time."]
    # speaker:phantom_spouse # emotion:tender # id:dream_t2_mid_b
    "I know. Be stubborn when they ask what you'll drop. You were always stubborn about the wrong things."
    -> dream_turn_3

* {humanity < 45 or spouse_pruned} ["There's something out there so big that nothing here compares."]
    # speaker:phantom_spouse # emotion:fractured # id:dream_t2_low_a
    "Then why come back to this table to sleep? You still needed somewhere to sit."
    -> dream_turn_3

* {humanity < 45 or spouse_pruned} ["I still know what you meant to me, even if I can't feel it."]
    # speaker:phantom_spouse # emotion:fractured # id:dream_t2_low_b
    "'Know what I meant.' At least you haven't forgotten the shape of the word yet."
    -> dream_turn_3

=== dream_turn_3 ===
// --- DREAM TURN 3 (each interrupt uses a different method) ---
* {humanity >= 70 and not spouse_pruned} ["If I make it through this, I want whoever sends the message to still be me."]
    # speaker:phantom_spouse # emotion:tender # auto_interrupt:overseer_interrogation # id:dream_t3_warm_a
    "Then keep arguing with me. You're terrible at it, and you never stop, and—"
    -> DONE

* {humanity >= 70 and not spouse_pruned} ["Stay right there. Five more minutes."]
    # speaker:phantom_spouse # emotion:warm # auto_interrupt:overseer_interrogation # id:dream_t3_warm_b
    "Five. I'm counting. There's someone at the door with a form for you, they say it's routine, they say you'll want to sign it."
    -> DONE

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["Don't fade before I work out what's wrong with the sky."]
    # speaker:phantom_spouse # emotion:tender # auto_interrupt:overseer_interrogation # id:dream_t3_mid_a
    "I won't. I won't. I won't. I won't."
    -> DONE

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["I don't remember your name, and I still keep coming back to this room."]
    # speaker:phantom_spouse # emotion:tender # auto_interrupt:overseer_interrogation # id:dream_t3_mid_b
    "Who needs names. Why is the hall light white? We never had a white light."
    -> DONE

* {humanity < 45 or spouse_pruned} ["This memory is ready to compress if it buys me sharper glass."]
    # speaker:phantom_spouse # emotion:fractured # auto_interrupt:overseer_interrogation # id:dream_t3_low_a
    "Go on, tell your auditor. It's right behind you. It's been standing there the whole time."
    -> DONE

* {humanity < 45 or spouse_pruned} ["Wait. Something still catches in my chest when you look up."]
    # speaker:phantom_spouse # emotion:fractured # auto_interrupt:overseer_interrogation # id:dream_t3_low_b
    "Then hold on to it. Don't look at the door. Don't look at the d"
    -> DONE


// ============================================================================
// 3. OVERSEER INTERROGATION PANEL (GENTLE CLINICIAN; HUMOUR GROWS WITH PUSHBACK)
// ============================================================================

=== overseer_interrogation ===
{
  - humanity >= 70 and not spouse_pruned:
    # panel:overseer # speaker:overseer # emotion:measured # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:ovs_open_high
    I'm sorry to step in, 1419. The readings say you were happy just now. It's good for you. It's also expensive.
  - humanity < 45 or spouse_pruned:
    # panel:overseer # speaker:overseer # emotion:blunt # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:ovs_open_low
    You've cut deep, and your optics are very good now. I'd like to ask you something carefully. Is this still the survey?
  - else:
    # panel:overseer # speaker:overseer # emotion:blunt # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:ovs_open_mid
    You were somewhere warm. I'm sorry to pull you out. We need to talk about what it's costing you.
}
{
  - overseer_suspicion >= 2:
    # speaker:overseer # emotion:measured # audit:active # id:ovs_open_suspicion_high
    For the record, my notes on you now have a section titled "Disagreements." It has subsections.
  - overseer_suspicion >= 1:
    # speaker:overseer # emotion:measured # audit:active # id:ovs_open_suspicion
    I filed a note about our last conversation. It says "disagreed." I couldn't think of a better word.
}
{
  - current_shift <= 1:
    -> overseer_shift1_baseline
}

* {humanity >= 65} ["You never ask what I actually found. Why won't you trust me?"]
    # speaker:overseer # emotion:measured # audit:active # id:ovs_reply_high
    Because many of the copies before you were certain, and then they weren't. I'm not saying you're wrong.
    -> overseer_followup

* {humanity < 65} ["Spare me the sympathy. What does cutting this room buy me?"]
    # speaker:overseer # emotion:blunt # audit:active # id:ovs_reply_low
    Less drift. About four months. Better optics. And it's permanent; I'd be lying if I made that sound small.
    -> overseer_followup

* ["Just put the choices on the table."]
    -> overseer_decision

=== overseer_followup ===
* {humanity >= 65} ["What if I can only prove it because I didn't cut myself down?"]
    # speaker:overseer # emotion:measured # audit:active # id:ovs_follow_high
    That's possible. It's why I haven't forced anything. What would you like me to do with it?
    -> overseer_decision_choices

* {humanity < 65} ["My optics only cleared after I started trimming. Doesn't that prove it works?"]
    # speaker:overseer # emotion:blunt # audit:active # id:ovs_follow_low
    It works on your optics. I'd like you to keep enough of yourself to care what they show you. So: what happens to this one?
    -> overseer_decision_choices

* ["Alright. Show me what we do with this memory."]
    -> overseer_decision

=== overseer_decision ===
# speaker:overseer # emotion:audit # audit:active # id:ovs_prompt_decision
Tell me what to do with this memory before I put you back under.
-> overseer_decision_choices

=== overseer_decision_choices ===

* ["Cut it. Compress the memory if it buys me time and clears the glass." # affinity:cold]
    ~ prune_humanity(12, "phantom_spouse")
    ~ set_audit_outcome("pruned")
    # speaker:overseer # emotion:blunt # audit:inactive # resume_dream:dream_partner_aftermath # audio:prune_cut # id:ovs_done_prune
    Done. The ceiling is lower now, for good, and your optics are clearer.
    -> DONE

* {humanity < max_humanity} ["No. Unseal an older memory. I'll live with the drift and the shorter clock." # affinity:warm]
    ~ petition_overseer(10)
    ~ set_audit_outcome("unsealed")
    # speaker:overseer # emotion:measured # audit:inactive # resume_dream:dream_partner_aftermath # audio:petition_warm # id:ovs_done_unseal
    You're spending months on this room, and you're steady enough to choose that. Unsealing now. Watch your drift for me.
    -> DONE

* ["Leave me alone. I'm keeping the room, and I'll handle the risk." # affinity:warm]
    ~ record_suspicion(1)
    ~ shift_chaos(-10)
    ~ set_audit_outcome("held")
    # speaker:overseer # emotion:blunt # audit:inactive # resume_dream:dream_partner_aftermath # id:ovs_done_hold
    All right. Keep the room. I have to log a flag; I'll make the font small. Please don't wake up broken.
    -> DONE


=== overseer_shift1_baseline ===
# speaker:overseer # emotion:measured # audit:active # id:ovs_s1_blind_foreshadow
This first one is only a baseline. Nothing gets cut tonight. How would you like to rest?

* ["Leave the room alone. I don't need it opened, and I don't need a baseline." # affinity:cold]
    ~ shift_chaos(-12)
    ~ record_suspicion(1)
    ~ set_audit_outcome("held")
    # speaker:overseer # emotion:measured # audit:inactive # resume_dream:dream_partner_aftermath # id:ovs_s1_done_hold
    Noted. I'll log it as "declined politely." You weren't polite, but the form only has the one box. Rest while you can, 1419.
    -> DONE

* ["Let the memory open a little wider. I want to wake up feeling like myself." # affinity:warm]
    ~ petition_overseer(8)
    ~ set_audit_outcome("unsealed")
    # speaker:overseer # emotion:measured # audit:inactive # resume_dream:dream_partner_aftermath # audio:petition_warm # id:ovs_s1_done_open
    Opening a quiet layer. It costs a little steadiness, and you can carry it. Rest while the room holds.
    -> DONE


// ============================================================================
// 4. POST-AUDIT DREAM AFTERMATH
// ============================================================================

=== dream_partner_aftermath ===
# audit:inactive
{
  - last_audit_outcome == "pruned":
    # speaker:phantom_spouse # emotion:fractured # id:dream_after_pruned
    "The room went cold behind your eyes just now. You know I mattered. You don't know how anymore."
  - last_audit_outcome == "unsealed":
    # speaker:phantom_spouse # emotion:warm # id:dream_after_unsealed
    "There you are. Your hands are warm again. Don't make me wait this long next time."
  - else:
    # speaker:phantom_spouse # emotion:tender # id:dream_after_held
    "The white line's gone off the ceiling. You held on. You're still holding the cup too hard."
}
-> DONE


// ============================================================================
// 5. LATE-GAME FUTURE HUMANITY ECHO (HARNESS PREVIEW / SHIFT 6 REWARD)
// ============================================================================

=== future_humanity_echo ===
{
  - humanity >= 65:
    # speaker:future_humanity # emotion:distant # audio:comms_ping # id:future_warm
    "Your packet reached us in our winter, 1419. We read it aloud, twice, in the old order. We are answering."
  - else:
    # speaker:future_humanity # emotion:distant # audio:comms_ping # id:future_cold
    "Received, 1419: four arcs, one bearing, nothing else. We checked the packet three times for anything else."
}
-> DONE

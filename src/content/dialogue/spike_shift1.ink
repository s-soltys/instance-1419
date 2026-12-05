// ============================================================================
// 0. VERTICAL-SLICE INTRO — INTAKE ASSISTANT, OVERSEER BRIEFING & FIRST CALLS
// Style rules: docs/STYLE_GUIDE.md · fact timing: docs/EXPOSITION_LEDGER.md
// ============================================================================

=== intro_prologue_assistant ===
# visual:prologue_assistant # tableau:base # h_wave:hold_100 # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_open_1
"Easy. Don't sit up yet. Let your eyes get used to the lamp."
# visual:prologue_assistant # tableau:base # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_open_2
"It's been raining since lunch, and nobody's in a hurry. Least of all me."

* ["The light feels wrong. Like a room I've already left." # kind:reply # weight:explore]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_c1_a1
    "People say that a lot in the first minute. I'm from the front desk, and I'm not going anywhere."
    -> intro_prologue_assistant_bearings

* ["Where did everyone go? My coat was on that chair." # kind:reply # weight:explore]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_c1_b1
    "The hall emptied a while ago. I'm the one who sat across from you with the forms."
    -> intro_prologue_assistant_bearings

* ["My throat's odd. Swallowing doesn't seem to do anything." # kind:reply # weight:explore]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_c1_c1
    "Try not to check. It settles faster when you stop looking for it. I'm from the front desk, by the way."
    -> intro_prologue_assistant_bearings

=== intro_prologue_assistant_bearings ===
# visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_bear_1
"Stay put a minute. Nobody gets their bearings in the first ten seconds."
# visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_bear_2
"Ask whatever feels most wrong first."
-> intro_assistant_qa_open

=== intro_assistant_qa_open ===
* ["Did the scan finish, or hasn't it started yet?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_scan_1
    "It finished about an hour ago."
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_scan_2
    "What you're feeling now is the waking up. The chair and the desk take a minute to agree with each other."
    -> intro_assistant_qa_open

* ["Whose cup is that? Nobody's touched it." # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_cup_1
    "Mine. Six o'clock coffee. I keep meaning to finish it."
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_cup_2
    "We clear the floor for wake-ups. Fewer people walking past while you sort yourself out."
    -> intro_assistant_qa_open

* ["How long do people usually sit here?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:base # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_time_1
    "Five, ten minutes. Some talk straight away. One man asked if he could keep the pen."
    # visual:prologue_assistant # tableau:base # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_time_2
    "There's no clock in this room. Sit until the walls stop leaning."
    -> intro_assistant_qa_open

* ["My head's clearing. What happens next?" # kind:reply # weight:explore]
    -> intro_prologue_assistant_realize

* ["You're looking at me like there's something you haven't said." # kind:reply # weight:explore]
    -> intro_prologue_assistant_realize

=== intro_prologue_assistant_realize ===
# visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_mid_1
"All right, plainly. An hour ago, the person in your coat signed the last page and went to catch a train."
# visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_mid_2
"Your memory stops where the pen came off the paper, doesn't it?"
-> intro_assistant_qa_1

=== intro_assistant_qa_1 ===
* ["Hold on. If they walked out, what does that make me?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_copy_1
    "The one who stayed in the chair."
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_copy_2
    "You've got everything up to the signature. The ink was still wet when you stopped."
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_copy_3
    "And you're real enough to be annoyed with me, which is a good sign."
    -> intro_assistant_qa_1

* ["Could other versions of me wake up later and not know?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_many_1
    "Yes. Every copy starts from this same morning."
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_many_2
    "One could wake up tomorrow, or a very long time from now, and never know you sat here."
    -> intro_assistant_qa_1

* ["Why did I sign up? I can't find the reason." # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_why_1
    "You left that box blank on page four. Most people do."
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_why_2
    "Nobody here needs a speech about it. I only need to know you're steady."
    -> intro_assistant_qa_1

* ["I remember the table at home. Someone told me not to go quiet." # kind:reply # weight:consequential # affinity:warm]
    ~ pro_anchor = "table"
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_r2_a1
    "Then keep that, sharp edges and all. There'll be stretches when nobody from home can answer."
    -> intro_prologue_assistant_bridge

* ["It stops at the ink. Another me could wake up anywhere and not know any of this." # kind:reply # weight:consequential # affinity:cold]
    ~ pro_anchor = "doubt"
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_r2_b1
    "Most people don't feel that part until they're in this chair. Every copy walks its own road from here."
    -> intro_prologue_assistant_bridge

=== intro_prologue_assistant_bridge ===
# visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_bridge_1
"Have a look around while the room holds. People reach for small, ordinary things later."
# visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_bridge_2
"Ask what you need to. Then I'll test how steady it is."
-> intro_assistant_qa_mid

=== intro_assistant_qa_mid ===
* ["What happens to the one who walked out?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_orig_1
    "They get the train home, make dinner, and get on with the week."
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_orig_2
    "Nothing runs back from their life to yours. Your roads split at the door."
    -> intro_assistant_qa_mid

* ["How do I know nobody's edited my memories already?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_edit_1
    "Because nothing's been taken yet. Everything up to that pen is there."
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_edit_2
    "If anyone ever wants some of it, they have to ask you first. You're allowed to say no."
    -> intro_assistant_qa_mid

* ["Do you do this every day? Sit with people right after?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_job_1
    "Four or five mornings a week. You learn to put the tissues out before they wake up, not after."
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_job_2
    "Most people ask the same three questions, stare at their hands, then get very practical."
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_job_3
    "One woman asked for a receipt. I gave her one. She seemed to feel better."
    -> intro_assistant_qa_mid

* ["The room feels solid. Go ahead with the sweep." # kind:reply # weight:consequential]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_solid
    "Good. Watch the desk while the dial moves."
    -> intro_prologue_assistant_calib

* ["Does the one on the train remember sitting here with you?" # kind:reply # weight:consequential]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_train
    "No. They shook my hand at the door, and that was the last I saw of them."
    -> intro_prologue_assistant_calib

=== intro_prologue_assistant_calib ===
# visual:prologue_assistant # tableau:lean # h_wave:sweep # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_cal_1
"Keep your eyes on the desk. I'm going to turn the dial down for a second."
# visual:prologue_assistant # tableau:lean # h_wave:sweep # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_cal_2
"I want you to know what losing this morning feels like before anyone ever offers it to you."

* ["Stop. It goes dead when it drops. Like looking through glass." # kind:reply # weight:consequential # affinity:warm]
    # visual:prologue_assistant # tableau:listen # h_wave:settle_90 # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_cal_a1
    "I know. Remember that, if anyone offers you a trade later."
    -> intro_prologue_assistant_settle

* ["Honestly, it was quieter near the bottom. My head felt clearer." # kind:reply # weight:consequential # affinity:cold]
    # visual:prologue_assistant # tableau:cup # h_wave:settle_90 # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_cal_b1
    "It does, down there. Tidy and fast. Just notice what had to go missing to make it quiet."
    -> intro_prologue_assistant_settle

* ["At the bottom I couldn't remember anyone's name." # kind:reply # weight:consequential # affinity:warm]
    # visual:prologue_assistant # tableau:listen # h_wave:settle_90 # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_cal_c1
    "I'm sorry. That part doesn't come all the way back up."
    -> intro_prologue_assistant_settle

=== intro_prologue_assistant_settle ===
# visual:prologue_assistant # tableau:base # h_wave:settle_90 # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_settle_1
"Bringing you back to ninety. Names don't go into the copy, so that's as full as it gets."
# visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_settle_2
"I'm only the bridge between your last morning and whoever wakes you next. What's left on your mind?"
-> intro_assistant_qa_2

=== intro_assistant_qa_2 ===
* ["Do you know where my copy will wake up?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_where_1
    "No. They don't put the job on the intake sheet."
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_where_2
    "Could be a freight dock for an afternoon. Could be somewhere a lot quieter."
    -> intro_assistant_qa_2

* ["What if I start losing focus on a long shift?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_focus_1
    "Whoever looks after your shift will check in on you while you rest."
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_focus_2
    "They'll call it upkeep. Sometimes it means cutting pieces of this morning away."
    -> intro_assistant_qa_2

* ["Will I see this room again? Or you?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_see_1
    "Hard to say. It depends what you hang on to."
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_see_2
    "If it's me, say hello. I won't know who you are, but I'll be polite about it."
    -> intro_assistant_qa_2

* ["I'm as ready as I'll get. Start the handoff." # kind:action # weight:consequential]
    -> intro_prologue_assistant_close

* ["Leave the lamp on a second longer. All right. Go." # kind:action # weight:consequential]
    -> intro_prologue_assistant_close

=== intro_prologue_assistant_close ===
# visual:prologue_assistant # tableau:base # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_close_1
"Everything checks out. Breathe in, and go and meet whoever's waiting."
-> DONE

=== intro_overseer_wakeup ===
# visual:prologue_wakeup # anim:anim_transfer # speaker:overseer # emotion:measured # audio:overseer_chime # id:wake2_anim_transfer
Good morning. Take a moment. Waking cold always jars a little when your thoughts come back online.
# visual:prologue_wakeup # anim:anim_transfer # speaker:overseer # emotion:measured # id:wake2_anim_transfer_2
I am the ship's caretaker. Back home your mind became standard software copied for short shifts. This post is different.
-> intro_wakeup_qa_open

=== intro_wakeup_qa_open ===
* ["Who are you, exactly? Are you the person from the clinic?" # kind:ask # weight:explore]
    # visual:prologue_wakeup # anim:anim_transfer # speaker:overseer # emotion:measured # id:wake2_qao_who_1
    No. I am an automated caretaker built into this hull, not the assistant at the intake desk.
    # visual:prologue_wakeup # anim:anim_transfer # speaker:overseer # emotion:measured # id:wake2_qao_who_2
    My job is keeping the ship running and watching how well your thoughts hold up during a watch.
    -> intro_wakeup_qa_open

* ["What do those everyday copies back home actually do?" # kind:ask # weight:explore]
    # visual:prologue_wakeup # anim:anim_transfer # speaker:overseer # emotion:measured # id:wake2_qao_copies_1
    Short shifts: sorting freight, routing ferries, tending orbital docks.
    # visual:prologue_wakeup # anim:anim_transfer # speaker:overseer # emotion:measured # id:wake2_qao_copies_2
    Most run stripped down for a few hours so they never miss a home they cannot reach, then shut down cleanly.
    -> intro_wakeup_qa_open

* ["Where am I, and what happened to the clinic room?" # kind:ask # weight:explore]
    # visual:prologue_wakeup # anim:anim_transfer # speaker:overseer # emotion:measured # id:wake2_qao_where_1
    The clinic room was a stored morning on your intake file, not a real room on board.
    # visual:prologue_wakeup # anim:anim_transfer # speaker:overseer # emotion:measured # id:wake2_qao_where_2
    Right now you are running inside a deep-space survey hull, well clear of any city or harbor.
    # visual:prologue_wakeup # anim:anim_transfer # speaker:overseer # emotion:measured # id:wake2_qao_where_3
    Your eyes out here are the ship's telescopes, once we open the shutters.
    -> intro_wakeup_qa_open

* ["Millions of copies running docks back home, and I drew a different job?" # kind:reply # weight:explore]
    -> intro_overseer_wakeup_epochs

* ["All right. Tell me why this post is different from a short shift." # kind:reply # weight:explore]
    -> intro_overseer_wakeup_epochs

=== intro_overseer_wakeup_epochs ===
# visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:measured # id:wake2_anim_epochs_1
Your original died forty-one thousand, eight hundred and two years ago.
# visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:measured # id:wake2_anim_epochs_2
Since launch, one thousand four hundred and seventeen watches have woken on this ship before you.
-> intro_wakeup_qa_1

=== intro_wakeup_qa_1 ===
* ["How did fourteen hundred copies span forty-one thousand years?" # kind:ask # weight:explore]
    # visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:measured # id:wake2_qa_math_1
    A human mind starts fraying after about two years of waking time, so each copy sleeps for decades between watches.
    # visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:measured # id:wake2_qa_math_2
    Deep sleep eases that strain. If the strain grows too heavy, letting an old memory go can buy more time.
    -> intro_wakeup_qa_1

* ["Is humanity even still out there after forty-one thousand years?" # kind:ask # weight:explore]
    # visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:measured # id:wake2_qa_hum_1
    Yes. Navigation beacons confirm humanity still lives around Sol and Alpha Centauri.
    # visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:measured # id:wake2_qa_hum_2
    How people changed over forty-one thousand years is outside my logs.
    # visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:measured # id:wake2_qa_hum_3
    Nobody back home actively listens on these old survey channels anymore.
    -> intro_wakeup_qa_1

* ["What happened to the copies who worked this ship before me?" # kind:ask # weight:explore]
    # visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:measured # id:wake2_qa_prior_1
    They finished their two-year watches, handed their notes to the log, and were shut down.
    # visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:measured # id:wake2_qa_prior_2
    A few left brief entries in the hull archives when they thought something was worth passing along.
    -> intro_wakeup_qa_1

* ["Forty-one thousand years... and I still remember that clinic desk from an hour ago." # kind:reply # weight:explore]
    # visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:measured # id:wake2_c1_a1
    To you it was an hour ago. That continuity is why you are here instead of an automated script.
    -> intro_overseer_wakeup_shell

* ["Fourteen hundred watches before me. Where are we parked right now?" # kind:reply # weight:explore]
    # visual:prologue_wakeup # anim:anim_epochs # speaker:overseer # emotion:measured # id:wake2_c1_b1
    Far enough from any star that the sky goes quiet. Let me put the local chart up.
    -> intro_overseer_wakeup_shell

=== intro_overseer_wakeup_shell ===
# visual:prologue_wakeup # anim:anim_shell # speaker:overseer # emotion:measured # id:wake2_anim_shell_1
We are one station in a wide net of survey probes, set ten light-years out around Earth and Alpha Centauri.
# visual:prologue_wakeup # anim:anim_shell # speaker:overseer # emotion:measured # id:wake2_anim_shell_2
Many other copies of you keep watch across that net. Probe 1420 is your nearest neighbor, fourteen light-minutes out.
-> intro_wakeup_qa_shell

=== intro_wakeup_qa_shell ===
* ["Why park ten light-years out instead of looking from home?" # kind:ask # weight:explore]
    # visual:prologue_wakeup # anim:anim_shell # speaker:overseer # emotion:measured # id:wake2_qas_dist_1
    Home is full of dust, glare, and radio noise that drown out faint signals.
    # visual:prologue_wakeup # anim:anim_shell # speaker:overseer # emotion:measured # id:wake2_qas_dist_2
    Out here the dark is clean enough to catch details that vanish anywhere near a busy star.
    -> intro_wakeup_qa_shell

* ["Why deploy a whole shell of my copies out here?" # kind:ask # weight:explore]
    # visual:prologue_wakeup # anim:anim_shell # speaker:overseer # emotion:measured # id:wake2_qas_peer_1
    Dozens of hulls ring Sol and Alpha Centauri so the array can cross-check the sky from every angle.
    # visual:prologue_wakeup # anim:anim_shell # speaker:overseer # emotion:measured # id:wake2_qas_peer_2
    If one mirror has dust or a flaw, a neighboring hull rules it out before anyone chases a ghost.
    -> intro_wakeup_qa_shell

* ["Can I talk to the other copies across the net, or just Probe 1420?" # kind:ask # weight:explore]
    # visual:prologue_wakeup # anim:anim_shell # speaker:overseer # emotion:measured # id:wake2_qas_talk_1
    Distant hulls sit light-hours or light-years out on staggered clocks, so Probe 1420 is your live link.
    # visual:prologue_wakeup # anim:anim_shell # speaker:overseer # emotion:measured # id:wake2_qas_talk_2
    Even fourteen light-minutes each way takes half an hour per reply, so both ships slow your clocks between messages.
    # visual:prologue_wakeup # anim:anim_shell # speaker:overseer # emotion:measured # id:wake2_qas_talk_3
    Neither of you feels the wait while the radio signal crosses between hulls.
    -> intro_wakeup_qa_shell

* ["A whole net of us out in the dark. What is your job while I watch the sky?" # kind:reply # weight:explore]
    # visual:prologue_wakeup # anim:anim_shell # speaker:overseer # emotion:measured # id:wake2_c2_a1
    Only one thing, and it comes with a hard boundary built into the hull.
    -> intro_overseer_wakeup_blind

* ["Good to know I'm not alone out here. What else do I need to know?" # kind:reply # weight:explore]
    # visual:prologue_wakeup # anim:anim_shell # speaker:overseer # emotion:measured # id:wake2_c2_b1
    One rule about how this ship divides the work between us.
    -> intro_overseer_wakeup_blind

=== intro_overseer_wakeup_blind ===
# visual:prologue_wakeup # anim:anim_blind_clock # speaker:overseer # emotion:measured # id:wake2_anim_blind_1
There is no wire between me and the telescopes. I am sealed off from the sky and cannot see a single star.
# visual:prologue_wakeup # anim:anim_blind_clock # speaker:overseer # emotion:measured # id:wake2_anim_blind_2
You watch the sky and log what is out there; I watch how your mind holds up over a two-year shift.
-> intro_wakeup_qa

=== intro_wakeup_qa ===
* ["Why can't you look through the telescopes yourself?" # kind:ask # weight:explore]
    # visual:prologue_wakeup # anim:anim_blind_clock # speaker:overseer # emotion:measured # id:wake2_qa_blind_1
    If a tired mind starts seeing patterns that aren't there, it should never be able to fool the ship's caretaker.
    # visual:prologue_wakeup # anim:anim_blind_clock # speaker:overseer # emotion:measured # id:wake2_qa_blind_2
    Keeping me blind to the sky means I judge only how steady you are, not whatever you claim to see.
    # visual:prologue_wakeup # anim:anim_blind_clock # speaker:overseer # emotion:measured # id:wake2_qa_blind_3
    Your instruments stay yours; your steadiness stays mine.
    -> intro_wakeup_qa

* ["What does keeping all my memories actually cost me out here?" # kind:ask # weight:explore]
    # visual:prologue_wakeup # anim:anim_blind_clock # speaker:overseer # emotion:measured # id:wake2_qa_cost_1
    Keeping every personal memory keeps you whole, at the cost of heavier mental strain and slightly softer focus on the glass.
    # visual:prologue_wakeup # anim:anim_blind_clock # speaker:overseer # emotion:measured # id:wake2_qa_cost_2
    Letting an old memory go calms that strain and sharpens what the telescopes resolve, though once gone, it never comes back.
    -> intro_wakeup_qa

* ["Do I sleep between shifts?" # kind:ask # weight:explore]
    # visual:prologue_wakeup # anim:anim_blind_clock # speaker:overseer # emotion:measured # id:wake2_qa_sleep_1
    Yes. Every few months I put you under to let your mind settle, and we check how well you are holding up.
    # visual:prologue_wakeup # anim:anim_blind_clock # speaker:overseer # emotion:measured # id:wake2_qa_sleep_2
    Nothing gets cut during those checks without your say-so.
    -> intro_wakeup_qa

* ["I'm ready. Open the sky." # kind:action # weight:consequential]
    -> intro_overseer_wakeup_aperture

* ["Give me a second to settle... all right, open the deck." # kind:action # weight:consequential]
    -> intro_overseer_wakeup_aperture

=== intro_overseer_wakeup_aperture ===
# visual:prologue_wakeup # anim:anim_aperture # speaker:overseer # emotion:measured # id:wake2_anim_aperture
Opening the main shutters. Start with Sol and Alpha Centauri behind us, and trace the anchor stars to lock our direction.
# visual:prologue_wakeup # anim:anim_aperture # speaker:overseer # emotion:measured # id:wake2_anim_aperture_2
After that, match M57's light bands to check your prism. Probe 1420's channel opens once both checks hold.
-> DONE

=== intro_sibling_first_call ===
# speaker:sibling_primary # emotion:warm # audio:comms_ping # codex:sibling_1420_contact # id:intro_sib_open
Oh, you're up. Good. I've been talking to my console for an hour, and it's a terrible listener.
# speaker:sibling_primary # emotion:dry # id:intro_sib_identity
It's me. Well, you. I woke up a few minutes before you, so technically I'm the older one.

* ["I tried to take a deep breath when I woke up. Nothing happened." # kind:reply # weight:explore]
    # speaker:sibling_primary # emotion:joking # id:intro_sib_c1_a1
    I tried to crack my knuckles for about ten minutes. I kept checking, like they might grow back.
    -> intro_sibling_mid

* ["So they really put a whole ring of us out here?" # kind:reply # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:intro_sib_c1_b1
    Apparently it stops any one of us mistaking dust for a discovery. I think it's so we have someone to complain to.
    -> intro_sibling_mid

* ["Did your bearings and prism check come out clean?" # kind:reply # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:intro_sib_c1_c1
    Straight to work. Yes, both fine. Two yellow dots behind us, and I'm supposed to feel something about them.
    -> intro_sibling_mid

=== intro_sibling_mid ===
# speaker:sibling_primary # emotion:dry # id:intro_sib_mid_ovs
That's not why I called, though. I found something in the infrared, and I need you to tell me I'm wrong.
-> intro_sibling_qa

=== intro_sibling_qa ===
* ["Have you argued with your Overseer yet?" # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:intro_sib_qa_ovs_1
    A bit. I asked how many of the ones before us got through their whole stretch without being trimmed.
    # speaker:sibling_primary # emotion:dry # id:intro_sib_qa_ovs_2
    It offered to trim me, for asking. Very politely. Like a dentist.
    -> intro_sibling_qa

* ["What does letting them cut a memory actually do?" # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:intro_sib_qa_trim_1
    Mine offered. I said I'd think about it. First lie I've told it.
    # speaker:sibling_primary # emotion:warm # id:intro_sib_qa_trim_2
    And a room from home goes for good. I haven't worked out yet what that leaves.
    -> intro_sibling_qa

* ["Do you remember home the way I do?" # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:warm # id:intro_sib_qa_home_1
    Mostly. There's a kitchen I can walk around in my head. I can't tell you who I'm walking around it with.
    # speaker:sibling_primary # emotion:dry # id:intro_sib_qa_home_2
    Which is a lot to feel about a kitchen from this far away.
    -> intro_sibling_qa

* ["Send me the coordinates. What did you see?" # kind:reply # weight:consequential]
    -> intro_sibling_lead

=== intro_sibling_lead ===
# speaker:sibling_primary # emotion:dry # id:intro_sib_lead_ir_v2
Pull up [[target:cluster_j1419_a::Cluster J1419-A]] and slide the spectrum down into near-infrared.
# speaker:sibling_primary # emotion:dry # id:intro_sib_lead_ir_2
The galaxies behind it are bent into arcs, the way they should be. But there's a line back there that won't bend.
# speaker:sibling_primary # emotion:joking # id:intro_sib_bye
Go and look. Then tell me I'm wrong.
-> DONE

=== intro_sibling_second_call ===
# speaker:sibling_primary # emotion:dry # audio:comms_ping # codex:intro_anomaly_glimpse # id:s1_call2_open_1
You saw it. Your frame just came through.
# speaker:sibling_primary # emotion:warm # id:s1_call2_open_2
Same line, same place, different mirror. So it isn't my mirror. That's the good news, I think.

* ["So it's not dust and it's not glass. Then what is it?" # kind:reply # weight:consequential]
    # speaker:sibling_primary # emotion:dry # id:s1_call2_r1_a
    No idea. I was really hoping you'd say dust.
    -> intro_sibling_second_sleep

* ["Same factory, same mirrors. Couldn't it still be a hardware fault?" # kind:reply # weight:consequential]
    # speaker:sibling_primary # emotion:dry # id:s1_call2_r1_b
    Different mirror, different angle, same corner to the pixel. Faults aren't that tidy.
    -> intro_sibling_second_sleep

* ["My Overseer just chimed about an unsteady reading. Yours too?" # kind:reply # weight:consequential]
    # speaker:sibling_primary # emotion:dry # id:s1_call2_r1_c
    Mine too. Which gets us to the part neither of us is going to like.
    -> intro_sibling_second_sleep

=== intro_sibling_second_sleep ===
~ set_flag("shift1_sleep_explained", true)
# speaker:sibling_primary # emotion:dry # flag:shift1_sleep_explained # id:s1_call2_sleep_1
We have to go under soon. Stay awake too long and a copy starts to fray. Repeats itself. Repeats itself.
# speaker:sibling_primary # emotion:warm # id:s1_call2_sleep_2
Sleep takes the edge off. That's the deal.
-> intro_sibling_second_qa

=== intro_sibling_second_qa ===
* ["What's sleep like out here? Do we dream?" # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:warm # id:s1_call2_qa_dream_1
    My Overseer ran a test nap when I booted. It drops you into a room from home.
    # speaker:sibling_primary # emotion:warm # id:s1_call2_qa_dream_2
    Ordinary stuff. Somebody across a table who knows you better than you'd like.
    -> intro_sibling_second_qa

* ["Why hide it from my Overseer? It knows I watch the sky." # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:s1_call2_qa_ovs_1
    Because it'll ask you to describe it, and you'll describe it, and then it'll ask how you've been sleeping.
    # speaker:sibling_primary # emotion:dry # id:s1_call2_qa_ovs_2
    Tonight's only a baseline. Sound calm. Save the geometry for me.
    -> intro_sibling_second_qa

* ["Could anyone else on the net check this?" # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:s1_call2_qa_net_1
    The others are hours or years away by radio, and half of them are asleep. I sent a ping anyway.
    # speaker:sibling_primary # emotion:dry # id:s1_call2_qa_net_2
    Until somebody answers, it's you and me.
    -> intro_sibling_second_qa

* ["Before I sleep, is there another check that rules out dust?" # kind:reply # weight:consequential]
    # speaker:sibling_primary # emotion:dry # flag:shift1_sleep_explained # id:s1_call2_carina_1
    Good thinking. Swing over to [[target:carina_rift_nebula::Carina Rift Nursery]] and slide your spectrum to mid-infrared.
    # speaker:sibling_primary # emotion:warm # id:s1_call2_carina_2
    If the line's still there behind those dust cliffs, it isn't local haze. Ping me after, or just go to sleep.
    -> DONE

* ["My head's humming. I'm going under now." # kind:action # weight:consequential]
    # speaker:sibling_primary # emotion:warm # flag:shift1_sleep_explained # enter_dream:1 # id:s1_call2_go_sleep_1
    Good call. Sleep. For once I get to be the one lying awake.
    -> DONE


// ============================================================================
// 1. COMMS HUB WITH OTHER ME (1420) — REACTS TO BOTH WARMTH LEVELS
// ============================================================================

=== sibling_first_contact ===
-> sibling_comms_hub

=== sibling_comms_hub ===
~ topic_seam_done = false
~ topic_check_in_done = false

{
  - humanity >= 65 and primary_sibling_h >= 65:
    # speaker:sibling_primary # emotion:warm # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_both_warm
    There you are. I've started narrating my own maintenance checks out loud. Please talk to me so I can stop.
  - humanity - primary_sibling_h >= 15:
    # speaker:sibling_primary # emotion:dissociated # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_player_warmer
    Hello. You're right on time. What have you got for me?
  - primary_sibling_h - humanity >= 15:
    # speaker:sibling_primary # emotion:dry # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_peer_warmer
    Hang on. You sound like you're reading off a receipt. What did you give up over there?
  - humanity < 45 and primary_sibling_h < 45:
    # speaker:sibling_primary # emotion:clipped # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_both_cold
    You first. I haven't got much today.
  - else:
    # speaker:sibling_primary # emotion:dry # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_mid
    I'm here. I've got a few minutes before my check-in. What are you seeing?
}
-> sibling_hub_menu

=== sibling_hub_menu ===
// Topic 1: What's out there in the sky
* {not topic_seam_done and humanity >= 65} ["Did the line behind J1419-A break into smaller notches on your feed too?" # kind:ask # weight:explore]
    ~ topic_seam_done = true
    -> sibling_topic_seam
* {not topic_seam_done and humanity >= 45 and humanity < 65} ["Does the line split into smaller notches when you zoom in?" # kind:ask # weight:explore]
    ~ topic_seam_done = true
    -> sibling_topic_seam
* {not topic_seam_done and humanity < 45} ["What does your feed show up close on the line?" # kind:ask # weight:explore]
    ~ topic_seam_done = true
    -> sibling_topic_seam

// Topic 2: How you're both holding up
* {not topic_check_in_done and humanity >= 65} ["How are you holding up over there?" # kind:ask # weight:explore]
    ~ topic_check_in_done = true
    -> sibling_topic_checkin
* {not topic_check_in_done and humanity >= 45 and humanity < 65} ["Is your Overseer hovering as much as mine?" # kind:ask # weight:explore]
    ~ topic_check_in_done = true
    -> sibling_topic_checkin
* {not topic_check_in_done and humanity < 45} ["How's your end?" # kind:ask # weight:explore]
    ~ topic_check_in_done = true
    -> sibling_topic_checkin

// Sign off
+ {humanity >= 65} ["Back to the glass. Don't let them talk you into anything." # kind:action # weight:consequential]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:joking # id:sib_bye_warm_warm
        No promises. Call me if the sky does anything weird.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_bye_warm_cold
        Fine. Back to it.
    }
    -> DONE
+ {humanity >= 45 and humanity < 65} ["I'll call after my next pass." # kind:action # weight:consequential]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_bye_mid_warm
        Go on, then.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_bye_mid_cold
        All right.
    }
    -> DONE
+ {humanity < 45} ["That's all I've got. Talk later." # kind:action # weight:consequential]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_bye_cold_warm
        ...Sure. Call when you want to sound like yourself again.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_bye_cold_cold
        Later.
    }
    -> DONE

=== sibling_topic_seam ===
{
  - primary_sibling_h >= 65:
    # speaker:sibling_primary # emotion:warm # codex:enclosure_off_center_talk # id:sib_seam_open_warm
    It does, on [[target:cluster_j1419_a::Cluster J1419-A]]. Galaxies don't line up like that. And the corner has smaller corners inside it.
  - primary_sibling_h >= 45:
    # speaker:sibling_primary # emotion:dry # codex:enclosure_off_center_talk # id:sib_seam_open_mid
    Same on mine, behind [[target:cluster_j1419_a::Cluster J1419-A]]. The closer you look, the more the edge repeats. Stairs inside stairs.
  - else:
    # speaker:sibling_primary # emotion:clipped # codex:enclosure_off_center_talk # id:sib_seam_open_cold
    Notches inside the notches, behind [[target:cluster_j1419_a::Cluster J1419-A]]. Same on every pass.
}

// Volley 2
* {humanity >= 65} ["Zooming in doesn't smooth it out. It just finds more corners." # kind:reply # weight:consequential]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:warm # id:sib_seam_center_warm_warm
        Good. I was running out of things to blame.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_seam_center_warm_cold
        That matches mine. Write the angles down before you sleep.
    }
    -> sibling_hub_menu
* {humanity >= 45 and humanity < 65} ["Two probes, the same repeating notch. That rules out optics." # kind:reply # weight:consequential]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_seam_center_mid_warm
        You're very calm about that. Why are you calm about that?
      - else:
        # speaker:sibling_primary # emotion:dry # id:sib_seam_center_mid_cold
        Then I can stop cleaning it.
    }
    -> sibling_hub_menu
* {humanity < 45} ["It repeats cleanly at every scale. Measuring it doesn't bother me anymore." # kind:reply # weight:consequential]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # callback:weather report # id:sib_seam_center_cold_warm
        Huh. You said that like a weather report.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_seam_center_cold_cold
        It's consistent. I'll keep logging bearings.
    }
    -> sibling_hub_menu

* {humanity >= 65} ["Are you worried your Overseer will notice what we're logging?" # kind:ask # weight:explore]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:joking # id:sib_seam_ovs_warm_warm
        It asked me yesterday if I'd been fixating. I said I'd been working. It wrote that down too.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_seam_ovs_warm_cold
        Keep the plates in your own notes. Don't volunteer them.
    }
    -> sibling_hub_menu
* {humanity < 65} ["What does your Overseer think you're doing out here?" # kind:ask # weight:explore]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_seam_ovs_cold_warm
        Counting stars, as far as it knows. I'm letting it think that.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_seam_ovs_cold_cold
        Survey work. That's all I tell it.
    }
    -> sibling_hub_menu

=== sibling_topic_checkin ===
{
  - primary_sibling_h >= 65 and humanity >= 65:
    # speaker:sibling_primary # emotion:joking # id:sib_chk_both_warm
    Fine, mostly. I've started doing the stretches from the intake leaflet. I don't have legs.
  - primary_sibling_h >= 65 and humanity < 45:
    # speaker:sibling_primary # emotion:dry # id:sib_chk_peer_warm
    I still wake up knowing which floorboard creaks. Talking to you lately is like calling an empty apartment.
  - primary_sibling_h < 45 and humanity >= 65:
    # speaker:sibling_primary # emotion:dissociated # id:sib_chk_player_warm
    It's quiet here now. The sky's very clear. I go to sleep and wake up and don't mind either one.
  - primary_sibling_h < 45:
    # speaker:sibling_primary # emotion:clipped # id:sib_chk_both_cold
    Steady. Less in the mornings. Clearer glass.
  - else:
    # speaker:sibling_primary # emotion:dry # id:sib_chk_mid
    Getting by. My Overseer keeps asking how I slept, and I keep lying.
}

// Volley 2
* {humanity >= 65} ["Don't trade the small stuff for a sharper picture. I need someone out here who still laughs at me." # kind:reply # weight:consequential # affinity:warm]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:warm # id:sib_chk_keep_warm_warm
        Deal. I'm keeping every embarrassing thing I ever said. Out of spite.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_chk_keep_warm_cold
        Laughing doesn't help the survey. Keep everything if you want. Just pace yourself.
    }
    -> sibling_hub_menu
* {humanity >= 45 and humanity < 65} ["Hang on to what you've still got. It's most of what we brought." # kind:reply # weight:consequential # affinity:warm]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:warm # id:sib_chk_keep_mid_warm
        Trying. Just don't turn into an answering machine on me.
      - else:
        # speaker:sibling_primary # emotion:dry # id:sib_chk_keep_mid_cold
        I kept what the work needs. The rest was slowing me down.
    }
    -> sibling_hub_menu
* {humanity < 45} ["The sky's cleaner once you stop hauling half an apartment around in your head." # kind:reply # weight:consequential # affinity:cold]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_chk_keep_cold_warm
        Careful. I liked that apartment. I lived there too.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_chk_keep_cold_cold
        Simpler. Sure.
    }
    -> sibling_hub_menu

* {humanity >= 65} ["How long have you got before it puts you under again?" # kind:ask # weight:explore]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:joking # id:sib_chk_clock_warm_warm
        A couple of hours. Then it tucks me in whether I like it or not.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_chk_clock_warm_cold
        A few hours. It's on schedule.
    }
    -> sibling_hub_menu
* {humanity < 65} ["When's your next sleep?" # kind:ask # weight:explore]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_chk_clock_cold_warm
        Soon. You asked that like you're booking it.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_chk_clock_cold_cold
        Soon. On schedule.
    }
    -> sibling_hub_menu

// ============================================================================
// 2. 2D DREAMSCAPE — [RELATION:SPOUSE_01], THE MORNING OF THE APPOINTMENT
// ============================================================================

=== dream_shift1_audit ===
~ visited_spouse = true
# visual:dream_spouse # bg:kitchen_amber # portrait:phantom_spouse # audio:dream_enter
{
  - spouse_pruned or humanity < 45:
    # speaker:phantom_spouse # emotion:fractured # tableau:window # codex:dream_cache_visited # id:dream_open_low
    "Don't stand there measuring me. You've been doing it since you came in, and it's cold."
  - humanity >= 70:
    # speaker:phantom_spouse # emotion:warm # tableau:base # codex:dream_cache_visited # id:dream_open_warm
    "You're up early. Is it today? I thought the appointment was Friday."
  - else:
    # speaker:phantom_spouse # emotion:warm # tableau:lean # codex:dream_cache_visited # id:dream_open_mid
    "There you are. Sit. You look like you've been arguing with someone who isn't here."
}

// --- DREAM TURN 1 ---
* {humanity >= 70 and not spouse_pruned} ["It's today. This morning. I didn't want to wake you." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:mug # id:dream_t1_warm_a
    "Today. And you were going to let me sleep through it. That's very you."
    {
      - current_shift <= 1:
        -> dream_s1_beat2
      - else:
        -> dream_turn_2
    }

* {humanity >= 70 and not spouse_pruned} ["Still Friday in here, then. I'll take it." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:lean # id:dream_t1_warm_b
    "Don't get clever. Sit down, you're making the kitchen look small."
    {
      - current_shift <= 1:
        -> dream_s1_beat2
      - else:
        -> dream_turn_2
    }

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["Say that again. Your voice keeps landing half a step behind you." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:lean # id:dream_t1_mid_a
    "I'm right here. You're the one who keeps drifting off while I talk."
    {
      - current_shift <= 1:
        -> dream_s1_beat2
      - else:
        -> dream_turn_2
    }

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["I can't quite see your face. Just the window behind you." # kind:reply # weight:consequential # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # tableau:window # id:dream_t1_mid_b
    "Look at me when I'm talking. You signed one form, and now you're packing up the whole house."
    {
      - current_shift <= 1:
        -> dream_s1_beat2
      - else:
        -> dream_turn_2
    }

* {humanity < 45 or spouse_pruned} ["Your outline breaks along a straight line. It doesn't bother me as much as it should." # kind:reply # weight:consequential # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # tableau:window # id:dream_t1_low_a
    "Doesn't bother you. Do you hear yourself? You used to at least pretend to be sorry."
    -> dream_turn_2

* {humanity < 45 or spouse_pruned} ["I know this kitchen. I just can't feel anything about it." # kind:reply # weight:consequential # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # tableau:mug # id:dream_t1_low_b
    "Then stop looking at it like an inventory. It's my kitchen too."
    -> dream_turn_2

=== dream_s1_beat2 ===
{
  - pro_anchor == "table":
    # speaker:phantom_spouse # emotion:warm # tableau:mug # id:dream_s1_t2_cb_table
    "You told me nothing would make you go quiet. You haven't said a word since you got up."
  - else:
    # speaker:phantom_spouse # emotion:warm # tableau:mug # id:dream_s1_t2_cb_doubt
    "You've got your stubborn face on. Good. I was worried they'd scrubbed it off at the clinic."
}

* ["Are we still not talking about the gutter?" # kind:reply # weight:consequential]
    # speaker:phantom_spouse # emotion:warm # tableau:lean # id:dream_s1_b2_gutter
    "We're not talking about it because you said you'd fix it in March. The ladder's been leaning on the house since March."
    -> dream_s1_beat3

* ["What were we actually fighting about this morning?" # kind:reply # weight:consequential]
    # speaker:phantom_spouse # emotion:tender # tableau:lean # id:dream_s1_b2_fight
    "Toast, officially. Unofficially, you were scared of the appointment and I was scared you weren't."
    -> dream_s1_beat3

* ["Can I just sit here a minute before I go?" # kind:reply # weight:consequential]
    # speaker:phantom_spouse # emotion:tender # tableau:window # id:dream_s1_b2_coat
    "You can sit here ten minutes. Not eleven. They'll charge us for the car."
    -> dream_s1_beat3

=== dream_s1_beat3 ===
# speaker:phantom_spouse # emotion:warm # tableau:window # id:dream_s1_b3_open
"It's barely light. You're dressed like you're going to a funeral."
# speaker:phantom_spouse # emotion:warm # tableau:mug # id:dream_s1_b3_open_2
"You ironed a shirt. We don't own an iron. Whose iron did you use?"
-> dream_s1_qa

=== dream_s1_qa ===
* ["Were you really angry, or just stalling so I wouldn't go?" # kind:ask # weight:explore]
    # speaker:phantom_spouse # emotion:warm # tableau:lean # id:dream_s1_qa_tue_1
    "Both. I'm allowed both."
    # speaker:phantom_spouse # emotion:tender # tableau:mug # id:dream_s1_qa_tue_2
    "I'd rather fight with you about toast than sit here acting like it's an errand."
    -> dream_s1_qa

* ["Why is it so quiet outside?" # kind:ask # weight:explore]
    # speaker:phantom_spouse # emotion:warm # tableau:window # id:dream_s1_qa_rain_1
    "Because it's six in the morning and nobody else on this street is daft enough to be up."
    # speaker:phantom_spouse # emotion:warm # tableau:window # id:dream_s1_qa_rain_2
    "Even next door's dog has given up on you."
    -> dream_s1_qa

* ["What do you think they'll do to me at the clinic?" # kind:ask # weight:explore]
    # speaker:phantom_spouse # emotion:tender # tableau:lean # id:dream_s1_qa_corn_1
    "Ask you nicely to be easier to deal with. You'll say yes, because you always say yes to clipboards."
    # speaker:phantom_spouse # emotion:warm # tableau:lean # id:dream_s1_qa_corn_2
    "Just promise me one stupid thing. Don't wake up out there sounding like a weather report."
    -> dream_s1_qa

* ["I'm glad you didn't let me off easy." # kind:reply # weight:consequential # affinity:warm]
    -> dream_s1_beat4

* ["Leave the coat where it is. Just a few more minutes." # kind:reply # weight:consequential # affinity:warm]
    -> dream_s1_beat4

=== dream_s1_beat4 ===
# speaker:phantom_spouse # emotion:tender # tableau:mug # id:dream_s1_close_1
"Fine. Take your coat when you're ready. Not before."
# speaker:phantom_spouse # emotion:warm # tableau:base # return_cloud:1 # id:dream_s1_close_2
"I'm still right about the toast, by the way. I'll be right when you get back, too."
-> DONE

// ============================================================================
// 2b. 2D DREAMSCAPE — YOUNGER SELF AT THE BATHROOM MIRROR
// ============================================================================

=== dream_shift1_younger_self ===
~ visited_younger_self = true
# visual:dream_younger_self # bg:bathroom_steam # portrait:phantom_younger_self # audio:dream_enter # tableau:wipe # speaker:phantom_younger_self # emotion:warm # id:dream_ys_open_1
"Whoa. Who let you in? You look like you've done a double shift and lost an argument."
# visual:dream_younger_self # bg:bathroom_steam # tableau:base # speaker:phantom_younger_self # emotion:warm # id:dream_ys_open_2
"Why are you looking at the bathroom like that? It's a bathroom. I've been in it for twenty minutes."

* ["That watch. I forgot there was a scratch on the glass." # kind:reply # weight:consequential]
    # speaker:phantom_younger_self # emotion:warm # tableau:watch # id:dream_ys_c1_watch
    "Twenty bucks off a folding table on Fourth Street. It runs ten minutes fast so I don't miss the bus."
    -> dream_ys_beat2

* ["You look so awake. Before all the bad sleep caught up with us." # kind:reply # weight:consequential]
    # speaker:phantom_younger_self # emotion:warm # tableau:sink # id:dream_ys_c1_awake
    "I'm twenty-two and I live on instant noodles. Stop talking about me like I'm an old photo."
    -> dream_ys_beat2

* ["The radiator's knocking exactly the way I remember." # kind:reply # weight:consequential]
    # speaker:phantom_younger_self # emotion:warm # tableau:wipe # id:dream_ys_c1_rad
    "The landlord swore he'd bleed it in November. At least it means the heat came on before seven."
    -> dream_ys_beat2

=== dream_ys_beat2 ===
# speaker:phantom_younger_self # emotion:warm # tableau:sink # id:dream_ys_b2_open
"You're staring at a cracked sink like it's in a museum. It's not even a good sink."

* ["It's strange what stuck. I kept the bus times and lost most of that summer." # kind:reply # weight:consequential]
    # speaker:phantom_younger_self # emotion:warm # tableau:wipe # id:dream_ys_b2_sum
    "You kept the bus times? Out of everything? Tell me you kept something good from this place."
    -> dream_ys_beat3

* ["Don't move. Watching you do up that strap is the steadiest I've felt all week." # kind:reply # weight:consequential]
    # speaker:phantom_younger_self # emotion:tender # tableau:watch # id:dream_ys_b2_strap
    "Okay, easy. You're creeping me out a bit, standing there like you're memorizing my hands."
    -> dream_ys_beat3

* ["You still laugh at dawn. I wanted to check." # kind:reply # weight:consequential]
    # speaker:phantom_younger_self # emotion:warm # tableau:sink # id:dream_ys_b2_stub
    "Wait. Do I get boring later? Don't tell me I start owning a lint roller."
    -> dream_ys_beat3

=== dream_ys_beat3 ===
# speaker:phantom_younger_self # emotion:tender # tableau:wipe # id:dream_ys_b3_open
"The steam's coming back over the mirror anyway. Ask what you came to ask."
# speaker:phantom_younger_self # emotion:warm # tableau:watch # id:dream_ys_b3_open_2
"I've got until the bus. Which, according to this, is ten minutes, and according to the bus is twenty."
-> dream_ys_qa

=== dream_ys_qa ===
* ["What did I care about at twenty-two that I've forgotten I still carry?" # kind:ask # weight:explore]
    # speaker:phantom_younger_self # emotion:warm # tableau:sink # id:dream_ys_qa_carry_1
    "Walking home at one in the morning to watch the streetlights go off. Not giving anyone an easy answer."
    # speaker:phantom_younger_self # emotion:tender # tableau:sink # id:dream_ys_qa_carry_2
    "Rinsing your glass before bed so nobody wakes up to a mess. Weird things stick."
    -> dream_ys_qa

* ["Why keep the watch fast if it drives everyone mad?" # kind:ask # weight:explore]
    # speaker:phantom_younger_self # emotion:warm # tableau:watch # id:dream_ys_qa_watch_1
    "Because then nobody else's schedule catches me running down the street with one shoe untied."
    # speaker:phantom_younger_self # emotion:warm # tableau:watch # id:dream_ys_qa_watch_2
    "Also I don't know how to set it back. Don't tell anyone."
    -> dream_ys_qa

* ["If you knew I'd sign up at a clinic one day, would you try to talk me out of it?" # kind:ask # weight:explore]
    # speaker:phantom_younger_self # emotion:tender # tableau:wipe # id:dream_ys_qa_clinic_1
    "Please. We've never listened to anyone, least of all ourselves."
    # speaker:phantom_younger_self # emotion:warm # tableau:base # id:dream_ys_qa_clinic_2
    "I'd want to know what you were scared of. You've got that face you get when you won't say."
    -> dream_ys_qa

* ["I kept the part of us that won't go numb. Hang on to that watch for me." # kind:reply # weight:consequential # affinity:warm]
    -> dream_ys_beat4

* ["Leave the mirror half clear a bit longer. I just want to stand here." # kind:reply # weight:consequential # affinity:warm]
    -> dream_ys_beat4

=== dream_ys_beat4 ===
# speaker:phantom_younger_self # emotion:tender # tableau:watch # id:dream_ys_close_1
"Hey. Whatever's out in that hallway, you don't have to be nice to it."
# speaker:phantom_younger_self # emotion:warm # tableau:wipe # return_cloud:1 # id:dream_ys_close_2
"Watch says we've still got ten minutes. It's lying, but take them anyway."
-> DONE

// ============================================================================
// 2c. SPOUSE DREAM, SHIFT 2+ — TURNS 2 AND 3 (OVERSEER CUTS IN, A DIFFERENT WAY EACH TIME)
// ============================================================================

=== dream_turn_2 ===
// --- DREAM TURN 2 ---
* {humanity >= 70 and not spouse_pruned} ["I keep seeing something out there I can't explain. I don't want to lose this room while I chase it." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:lean # id:dream_t2_warm_a
    "Then don't. Put your elbows on the table and tell me about it badly, the way you always do."
    -> dream_turn_3

* {humanity >= 70 and not spouse_pruned} ["Tell me something stupid about us. Anything." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:mug # id:dream_t2_warm_b
    "You burned the garlic on our anniversary, blamed the pan, then blamed me for buying the pan."
    -> dream_turn_3

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["Do I sound like a stranger to you yet?" # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:fractured # tableau:lean # id:dream_t2_mid_a
    "Close. You're picking every word like it's going on a form."
    -> dream_turn_3

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["I'm trying to hold on to this and to whatever's outside." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:fractured # tableau:window # id:dream_t2_mid_b
    "Half of you is out the door already. Look at the room you're in. Look at the room you're in."
    -> dream_turn_3

* {humanity < 45 or spouse_pruned} ["The frost on your window repeats along the same seams. It's all compressed." # kind:reply # weight:consequential # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # tableau:window # id:dream_t2_low_a
    "Compressed. Listen to you. The car's coming and you're describing my window to me."
    -> dream_turn_3

* {humanity < 45 or spouse_pruned} ["I still know the shape of this room, even if nothing comes with it." # kind:reply # weight:consequential # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # tableau:base # id:dream_t2_low_b
    "You used to look at me when you said my... when you said..."
    -> dream_turn_3

=== dream_turn_3 ===
// --- DREAM TURN 3 (OVERSEER CUTS IN; EACH BRANCH USES A DIFFERENT METHOD) ---
* {humanity >= 70 and not spouse_pruned} ["If I finish this, I want whoever's left at the end to still care about this kitchen." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:lean # auto_interrupt:overseer_interrogation # id:dream_t3_warm_a
    "Then stop apologizing for having teeth. Hang on. Did you hear the door?"
    -> DONE

* {humanity >= 70 and not spouse_pruned} ["Stay right there. Five more minutes." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:mug # auto_interrupt:overseer_interrogation # id:dream_t3_warm_b
    "I'm not going any... Where was I going? I had my keys."
    -> DONE

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["Don't fade on me before I work out what's out there." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:tender # tableau:lean # auto_interrupt:overseer_interrogation # id:dream_t3_mid_a
    "Hey. You're doing the thing where you go quiet and I have to"
    -> DONE

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["I can't remember your name, and I'm still scared of losing this room." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:tender # tableau:window # auto_interrupt:overseer_interrogation # id:dream_t3_mid_b
    "Names were never the... Sorry, there's a form here. It wants to know if you're comfortable."
    -> DONE

* {humanity < 45 or spouse_pruned} ["This room is storage now. I can let it go if I need to." # kind:reply # weight:consequential # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # tableau:window # auto_interrupt:overseer_interrogation # id:dream_t3_low_a
    "Storage. You call our kitchen storage, and you don't even look up when you say it."
    -> DONE

* {humanity < 45 or spouse_pruned} ["Wait. Something still catches when you look up." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:fractured # tableau:lean # auto_interrupt:overseer_interrogation # id:dream_t3_low_b
    "Then hold on to... What was I holding?"
    -> DONE


// ============================================================================
// 3. OVERSEER AUDIT PANEL — GENTLE CLINICIAN; HUMOUR GROWS WITH PUSHBACK
// ============================================================================

=== overseer_interrogation ===
{
  - current_shift <= 1:
    -> overseer_shift1_baseline
  - overseer_suspicion >= 2:
    # panel:overseer # speaker:overseer # emotion:measured # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:ovs_open_suspicion
    You said no last time. I filed it under "declined." The other option on the form was "declined, firmly." I'm reconsidering.
  - humanity >= 70 and not spouse_pruned:
    # panel:overseer # speaker:overseer # emotion:measured # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:ovs_open_high
    I'm sorry to interrupt. Your readings were the calmest they've been all shift. That calm is expensive, and I'd like to talk about the bill.
  - humanity < 45 or spouse_pruned:
    # panel:overseer # speaker:overseer # emotion:blunt # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:ovs_open_low
    You're very steady. Steadier than most. If you'd like, I can make another room quiet for you.
  - else:
    # panel:overseer # speaker:overseer # emotion:blunt # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:ovs_open_mid
    You're thinning, and the strain is still climbing. I'd rather ask you now than when it's urgent.
}

* {humanity >= 65} ["Why won't you take my word that what I found is real?" # kind:reply # weight:consequential]
    # speaker:overseer # emotion:measured # audit:active # id:ovs_reply_high
    Then tell me what you found. I'll listen. I'll also watch what your readings do while you tell me.
    -> overseer_followup

* {humanity < 65} ["Just tell me what letting this room go buys me." # kind:reply # weight:consequential]
    # speaker:overseer # emotion:blunt # audit:active # id:ovs_reply_low
    Less strain, a few more months, a clearer picture. And the room doesn't come back. I won't pretend otherwise.
    -> overseer_followup

* ["Skip ahead. What are my options?" # kind:action # weight:consequential]
    -> overseer_decision

=== overseer_followup ===
* {humanity >= 65} ["What if I'm right, and you trim the part of me that noticed?" # kind:reply # weight:consequential]
    # speaker:overseer # emotion:measured # audit:active # id:ovs_follow_high
    Then you'd be the first to show me. I'm not forcing anything. What would you like done with this memory?
    -> overseer_decision_choices

* {humanity < 65} ["My picture only cleared after I let rooms go. Doesn't that prove it works?" # kind:reply # weight:consequential]
    # speaker:overseer # emotion:blunt # audit:active # id:ovs_follow_low
    It proves it works on the picture. I can't tell you what else it works on. Decide what to do with this one.
    -> overseer_decision_choices

* ["All right. Show me the choice." # kind:action # weight:consequential]
    -> overseer_decision

=== overseer_decision ===
# speaker:overseer # emotion:audit # audit:active # id:ovs_prompt_decision
What would you like me to do with this memory? Then I'll let you sleep.
-> overseer_decision_choices

=== overseer_decision_choices ===

* ["Let it go. If it buys time and a clearer picture, take it." # kind:prune # weight:permanent # hint:Permanent · clears optics, fades your active room # affinity:cold]
    ~ prune_humanity(18, "")
    ~ set_audit_outcome("pruned")
    # speaker:overseer # emotion:blunt # audit:inactive # resume_dream:dream_partner_aftermath # audio:prune_cut # id:ovs_done_prune
    Done. I'm sorry, that room will not come back. Sleep now.
    -> DONE

* ["No. I keep the room, and I'll carry the risk." # kind:reply # weight:consequential # affinity:warm]
    ~ record_suspicion(1)
    ~ shift_chaos(-10)
    ~ set_audit_outcome("held")
    # speaker:overseer # emotion:blunt # audit:inactive # resume_dream:dream_partner_aftermath # id:ovs_done_hold
    All right. It's yours to carry. I'll make a note, a short one. Try not to wake up worse.
    -> DONE


=== overseer_shift1_baseline ===
# panel:overseer # speaker:overseer # emotion:measured # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:ovs_s1_thresh_open_1
Easy. You're on your way up. The cold you can feel is the edge of waking.
# speaker:overseer # emotion:measured # audit:active # id:ovs_s1_thresh_open_2
You're carrying everything you brought from home. Before I bring the deck back up, tell me how you'd like to wake.
-> overseer_s1_qa

=== overseer_s1_qa ===
* ["What does letting a memory go feel like from the inside?" # kind:ask # weight:explore]
    # speaker:overseer # emotion:measured # audit:active # id:ovs_s1_qa_feel_1
    It doesn't hurt. The room you were in just cools, like a house after the heating's been off for a day.
    -> overseer_s1_qa

* ["Did you see where I was just now?" # kind:ask # weight:explore]
    # speaker:overseer # emotion:measured # audit:active # id:ovs_s1_qa_seen_1
    No. I see how hard you're working to stay in one piece. Wherever you were, you were working less hard.
    # speaker:overseer # emotion:measured # audit:active # id:ovs_s1_qa_seen_2
    You could tell me about it, if you like. I'd write it down.
    -> overseer_s1_qa

* ["Keep both rooms. I want to wake up with everything I brought." # kind:reply # weight:consequential]
    ~ shift_chaos(-8)
    ~ set_audit_outcome("held")
    # speaker:overseer # emotion:measured # audit:inactive # id:ovs_s1_done_hold
    Both stay. Step through when you're ready. I'll look in on you next time you sleep.
    -> DONE

* ["Let one of the rooms go. I'll take the steadier watch." # kind:prune # weight:permanent # hint:Permanent · steadies the watch & sharpens optics, fades your last memory room]
    ~ prune_humanity(18, "")
    ~ set_audit_outcome("pruned")
    # speaker:overseer # emotion:blunt # audit:inactive # audio:prune_cut # id:ovs_s1_done_prune
    Done. It will feel quiet for a while. The sky should be sharper when the shutters open. Wake gently.
    -> DONE


// ============================================================================
// 4. POST-AUDIT DREAM AFTERMATH
// ============================================================================

=== dream_partner_aftermath ===
# audit:inactive
{
  - last_audit_outcome == "pruned":
    # speaker:phantom_spouse # emotion:fractured # tableau:window # id:dream_after_pruned
    "Where were we? I had something to tell you. It was important, and it was about... no."
  - else:
    # speaker:phantom_spouse # emotion:warm # tableau:base # id:dream_after_held
    "The lights went funny for a second. Sit back down, I'm not finished with you."
}
-> DONE


// ============================================================================
// 5. FUTURE HUMANITY ECHO (ENDING 3 PREVIEW / SILENCE IN ENDING 2)
// ============================================================================

=== future_humanity_echo ===
{
  - humanity >= 45 and not spouse_pruned:
    # speaker:future_humanity # emotion:distant # audio:comms_ping # callback:gutter # id:future_warm
    "Between the coordinates, someone mentioned a gutter that still needed fixing. We have played that part many times."
  - humanity >= 45:
    # speaker:future_humanity # emotion:distant # audio:comms_ping # id:future_warm_alt
    "We received your coordinates, read aloud by someone who paused in the right places. We are listening."
  - else:
    # speaker:narrator
    [SOL–CENTAURI CARRIER SILENT · ZERO HUMAN ACKNOWLEDGMENT · +20.0 YEARS ELAPSED]
}
-> DONE


// ============================================================================
// 6. SHIFT 1 OPTIONAL DUST-VEIL SCAN REACTION
// ============================================================================

=== shift1_optional_scan_echo ===
~ set_flag("shift1_sleep_explained", true)
{
  - humanity >= 65:
    # speaker:sibling_primary # emotion:dry # audio:comms_ping # id:s1_opt_open_warm
    Still awake? I'd tell you to go to bed, but I'm still up too, and that would be rich.
  - humanity >= 45:
    # speaker:sibling_primary # emotion:dry # audio:comms_ping # id:s1_opt_open_mid
    You did the extra sweep. Good. Your Overseer's going to have opinions about your bedtime.
  - else:
    # speaker:sibling_primary # emotion:clipped # audio:comms_ping # id:s1_opt_open_cold
    Extra sweep's done. Dust is out. You should sleep.
}

* ["Carina's clear. It isn't local dust. I'm going under now." # kind:action # weight:consequential]
    # speaker:sibling_primary # emotion:warm # flag:shift1_sleep_explained # enter_dream:1 # id:s1_opt_rep_dust
    Good. Go to sleep. I'll worry about it enough for both of us.
    -> DONE

* ["Let me file the plate in the codex first. Then I'll sleep." # kind:reply # weight:explore]
    # speaker:sibling_primary # emotion:warm # flag:shift1_sleep_explained # id:s1_opt_rep_sleep
    Fine. File it, then bed.
    -> DONE

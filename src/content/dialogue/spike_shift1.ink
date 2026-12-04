// ============================================================================
// 0. VERTICAL-SLICE INTRO — LAB ASSISTANT CALIBRATION, OVERSEER HANDOFF & RELAY
// ============================================================================

=== intro_prologue_assistant ===
# visual:prologue_assistant # tableau:base # h_wave:hold_100 # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_open_1
"Easy. Don't sit up yet. Give your eyes a second to adjust to the lamp."
# visual:prologue_assistant # tableau:base # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_open_2
"Look at your hands first, or listen to the rain on the window. The clinic's quiet, and nobody's rushing you."

* ["The light feels strange. Like looking at a room I already left." # kind:reply # weight:explore]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_c1_a1
    "That's normal at first. I'm the intake assistant from the front desk, and I'll stay right here until the room feels steady."
    -> intro_prologue_assistant_bearings

* ["Where did everyone else go? My coat was on the back of that chair." # kind:reply # weight:explore]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_c1_b1
    "The hall cleared out ten minutes ago. I'm the intake assistant who sat across from you with the forms."
    -> intro_prologue_assistant_bearings

* ["My throat feels odd when I try to swallow. Like nothing's moving." # kind:reply # weight:explore]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_c1_c1
    "That fades once you stop checking for a pulse. I'm the intake assistant from the desk, so take your time."
    -> intro_prologue_assistant_bearings

=== intro_prologue_assistant_bearings ===
# visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_bear_1
"Stay in the chair for a minute while your head clears. You don't have to make sense of everything in the first ten seconds."
# visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_bear_2
"Ask whatever feels off first, before we get into the rest."
-> intro_assistant_qa_open

=== intro_assistant_qa_open ===
* ["Did the scan already finish, or are we still waiting to start?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_scan_1
    "The scan finished about an hour ago. What you're feeling now is just your mind waking back up."
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_scan_2
    "It always takes a minute for the chair, the desk, and the rain outside to line up properly."
    -> intro_assistant_qa_open

* ["Why is the whole clinic empty? Nobody touched that paper cup on the desk." # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_cup_1
    "The cold coffee is mine from the six o'clock shift. Everyone else went home when the rain picked up."
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_cup_2
    "We keep the waiting rooms clear during wakeups so nobody has to deal with hallway noise right away."
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_cup_3
    "Just one lamp, one desk, and someone who actually knows why you're here."
    -> intro_assistant_qa_open

* ["How long do people usually sit here before they feel steady?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:base # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_time_1
    "Five or ten minutes, mostly. Some people start talking right away, and some just stare at the lamp."
    # visual:prologue_assistant # tableau:base # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qao_time_2
    "There's no clock running on this room, so sit until the walls stop tilting."
    -> intro_assistant_qa_open

* ["All right, my head's clearing. What happens next?" # kind:reply # weight:explore]
    -> intro_prologue_assistant_realize

* ["You're looking at me like there's something you haven't told me yet." # kind:reply # weight:explore]
    -> intro_prologue_assistant_realize

=== intro_prologue_assistant_realize ===
# visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_mid_1
"Here is the plain truth. An hour ago, the person wearing your coat signed the last page and walked out to catch the train."
# visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_mid_2
"Your memory stops the second the pen lifted off that paper, doesn't it?"
# visual:prologue_assistant # tableau:listen # speaker:psyche_warmth
You remember rain hitting the clinic awning, and nothing on the street beyond it.
-> intro_assistant_qa_1

=== intro_assistant_qa_1 ===
* ["Hold on. If someone walked back to the train... what does that make me?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_copy_1
    "It makes you the version who stayed in the chair when the front door closed."
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_copy_2
    "You remember every ordinary morning up to that signature, right down to the wet ink."
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_copy_3
    "You're real enough to sit across from me and argue about the coffee."
    -> intro_assistant_qa_1

* ["If I'm a copy, could other versions of me wake up later without knowing?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_many_1
    "Yes. Once a mind clears this check, each copy starts from that same morning."
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_many_2
    "Another version of you might wake up tomorrow, or years from now, with no memory of sitting here."
    -> intro_assistant_qa_1

* ["Why did I even sign up for this? I can't quite put my finger on the reason." # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_why_1
    "You left the reason box blank on page four. Most volunteers do, honestly."
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa1_why_2
    "Nobody here asks for a neat speech about why you walked in. Only whether you feel steady now."
    -> intro_assistant_qa_1

* ["I remember the table at home before I left. Someone told me not to go quiet." # kind:reply # weight:consequential # affinity:warm]
    ~ pro_anchor = "table"
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_r2_a1
    "Hold onto whoever waited across that table, even the sharp edges. There will be stretches where nobody from home can pick up."
    -> intro_prologue_assistant_bridge

* ["It stops at the ink. Another version of me could wake up anywhere and forget all of this." # kind:reply # weight:consequential # affinity:cold]
    ~ pro_anchor = "doubt"
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_r2_b1
    "Nobody really feels that part until they sit in this chair. Each copy starts from this morning and walks its own road."
    -> intro_prologue_assistant_bridge

=== intro_prologue_assistant_bridge ===
# visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_bridge_1
"Take a slow look around the room while it holds. Ordinary things are what people reach for later."
# visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_bridge_2
"Ask whatever else you need before we test how steady the room holds."
-> intro_assistant_qa_mid

=== intro_assistant_qa_mid ===
* ["What happens to the person who walked out into the rain?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_orig_1
    "They catch the train home, make dinner, and get on with an ordinary week."
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_orig_2
    "There's no line running back to you from their life. Once they step outside, your roads split for good."
    -> intro_assistant_qa_mid

* ["How do I know my own memories haven't already been edited?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_edit_1
    "Listen to the rain on the awning and the hum of that desk lamp. Nothing in here has been cut."
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_edit_2
    "If anyone ever asks you to trade old memories for sharper focus later, they have to ask you to your face."
    -> intro_assistant_qa_mid

* ["Do you do this every day, sit with people right after they find out?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_job_1
    "Four or five mornings a week, yes. You learn to pour the coffee before people wake up, not after."
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_job_2
    "Most people ask the same three questions, stare at their hands for a minute, and get surprisingly practical."
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_job_3
    "Nobody handles it cleanly, and nobody has to."
    -> intro_assistant_qa_mid

* ["The room feels solid enough. Go ahead and run the dial sweep." # kind:reply # weight:consequential]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_solid
    "Good. Let's see how the room feels when the dial moves."
    -> intro_prologue_assistant_calib

* ["Does the version on the train even remember sitting here with you?" # kind:reply # weight:consequential]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qam_train
    "No. They shook my hand at the door and left the rest to us."
    -> intro_prologue_assistant_calib

=== intro_prologue_assistant_calib ===
# visual:prologue_assistant # tableau:lean # h_wave:sweep # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_cal_1
"Before I hand you off, keep your eyes on the desk while I turn the dial down for a second."
# visual:prologue_assistant # tableau:lean # h_wave:sweep # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_cal_2
"I want you to feel what losing the color and human weight of this morning actually feels like, before anyone asks later."

* ["Stop, the room goes completely dead when it drops. Everything turns into cold glass." # kind:reply # weight:consequential # affinity:warm]
    # visual:prologue_assistant # tableau:listen # h_wave:settle_90 # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_cal_a1
    "I know. Remember how empty that felt if anyone ever asks you to trade memories away for sharper focus."
    -> intro_prologue_assistant_settle

* ["Weirdly, my head felt clearer near the bottom. Quieter, with less noise." # kind:reply # weight:consequential # affinity:cold]
    # visual:prologue_assistant # tableau:cup # h_wave:settle_90 # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_cal_b1
    "It always feels neat and fast down there. Empty walls, clean thoughts. Just remember what went missing to make it quiet."
    -> intro_prologue_assistant_settle

* ["At the low point, I couldn't recall the names of anyone I care about." # kind:reply # weight:consequential # affinity:warm]
    # visual:prologue_assistant # tableau:listen # h_wave:settle_90 # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_cal_c1
    "I'm sorry. Personal names stay stripped from the copy so nothing tangles, though the feeling behind them stays."
    -> intro_prologue_assistant_settle

=== intro_prologue_assistant_settle ===
# visual:prologue_assistant # tableau:base # h_wave:settle_90 # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_settle_1
"Bringing you back up to ninety percent now. Names stay stripped from the copy, so it sits just shy of a full hundred."
# visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_settle_2
"I'm only the bridge between your last morning and whoever wakes you up next. Ask whatever's left on your mind."
-> intro_assistant_qa_2

=== intro_assistant_qa_2 ===
* ["Do you even know where my copy is going to wake up?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_where_1
    "No. They never put the job on the intake sheet."
    # visual:prologue_assistant # tableau:lean # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_where_2
    "You could wake up running a shipping bay for an afternoon, or wake up somewhere much quieter."
    -> intro_assistant_qa_2

* ["What happens if I start losing focus on a long shift?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_focus_1
    "Whoever watches over your shift will step in during rest breaks and check how steady your memories hold."
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_focus_2
    "They'll call it routine upkeep, even when what they're offering is cutting pieces of this morning away."
    # visual:prologue_assistant # tableau:listen # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_focus_3
    "Say no if you want to keep them. It stays your call."
    -> intro_assistant_qa_2

* ["Will I ever see this room, or you, again after today?" # kind:ask # weight:explore]
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_see_1
    "Hard to say. If your mind keeps room for an intake desk and a paper cup of cold coffee, maybe."
    # visual:prologue_assistant # tableau:cup # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_qa2_see_2
    "Either way, look after whoever's in that chair when things go quiet."
    -> intro_assistant_qa_2

* ["I'm as ready as I'm going to get. Start the handoff." # kind:action # weight:consequential]
    -> intro_prologue_assistant_close

* ["Keep the lamp on a second longer... all right. Let's go." # kind:action # weight:consequential]
    -> intro_prologue_assistant_close

=== intro_prologue_assistant_close ===
# visual:prologue_assistant # tableau:base # speaker:phantom_upload_witness # emotion:warm # id:pro_ast_close_1
"Everything checks out. Take a breath, and meet whoever's waiting on the wake signal."
# visual:prologue_assistant # speaker:psyche_warmth
You try to memorize the hum of the clinic lamp before the floor drops away beneath the chair.
# visual:prologue_assistant # speaker:psyche_clinical
Initial intake complete. Ninety percent baseline set. Handing over to the watch caretaker.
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
# visual:prologue_wakeup # anim:anim_epochs # speaker:psyche_warmth
Forty-one thousand years, and the clinic rain still feels closer than the ceiling above your head.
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
Oh, good. You answered. My dish has been staring at empty space since your M57 prism check cleared.
# speaker:sibling_primary # emotion:dry # id:intro_sib_identity
Probe 1420, next hull over, fourteen light-minutes out. Same dead volunteer, same strange morning, except I woke six minutes ahead of you.
# speaker:sibling_primary # emotion:dry # id:intro_sib_relay_math
Fourteen minutes each way would mean half-hour pauses, so the ships slow our clocks between messages to make this feel like a real talk.

* ["Mine opened with forty-one thousand years too. Tried to inhale without lungs." # kind:reply # weight:explore]
    # speaker:sibling_primary # emotion:joking # id:intro_sib_c1_a1
    Tell me about it. Spent my first four minutes trying to crack knuckles I don't own anymore.
    -> intro_sibling_mid

* ["Wait, they really woke a whole shell of copies out here on purpose?" # kind:reply # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:intro_sib_c1_b1
    A whole ring of us keeps any one hull from mistaking lens dust for a galaxy. Plus we unravel slower with a neighbor nearby.
    -> intro_sibling_mid

* ["Did your Sol–Centauri bearing and prism check lock cleanly too?" # kind:reply # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:intro_sib_c1_c1
    Straight to work? Two amber specks astern and crisp spectrum lines, no trouble. Still feels strange calling those specks home.
    -> intro_sibling_mid

=== intro_sibling_mid ===
# speaker:psyche_warmth
Hearing your own voice answer back across fourteen minutes of empty space loosens something tight behind your eyes.
# speaker:sibling_primary # emotion:dry # id:intro_sib_mid_ovs
I didn't call just to compare morning headaches. I spotted something wrong in infrared, and I need second eyes before I call myself crazy.
-> intro_sibling_qa

=== intro_sibling_qa ===
* ["What did you already argue with your Overseer about?" # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:intro_sib_qa_ovs_1
    I asked how many of the fourteen hundred copies before us actually finished a two-year shift without getting cut down.
    # speaker:sibling_primary # emotion:dry # id:intro_sib_qa_ovs_2
    It offered to [[cold:cut away a few memories]] just for asking. Remember that during sleep checks: sound obsessed, and they reach for the scissors.
    -> intro_sibling_qa

* ["Wait, what does letting them cut a memory actually do to us?" # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:intro_sib_qa_trim_1
    It settles your nerves, buys extra months on the clock, and clears the haze off the telescopes.
    # speaker:sibling_primary # emotion:warm # id:intro_sib_qa_trim_2
    In exchange, you lose a real room from home for good. Sounds tidy on paper until you wonder who is left looking through the glass.
    -> intro_sibling_qa

* ["Do you still remember home the same way I do?" # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:warm # id:intro_sib_qa_home_1
    Rain on an awning, lukewarm coffee in a paper cup, and a kitchen I can't quite put a name to. All the odd little edges.
    # speaker:sibling_primary # emotion:dry # id:intro_sib_qa_home_2
    Feels ridiculous guarding old breakfast habits ten light-years past Alpha Centauri, yet here we are.
    -> intro_sibling_qa

* ["Send the coordinates. What did you see out there?" # kind:reply # weight:consequential]
    -> intro_sibling_lead

=== intro_sibling_lead ===
# speaker:sibling_primary # emotion:dry # id:intro_sib_lead_ir_v2
Pull up [[target:cluster_j1419_a::Cluster J1419-A]] and slide the light spectrum below into near-infrared.
# speaker:sibling_primary # emotion:dry # id:intro_sib_lead_ir_2
Gravity bends galaxy light into smooth curves, other me. Whatever sits behind that cluster has sharp little notches along a dead-straight line.
# speaker:sibling_primary # emotion:joking # id:intro_sib_bye
If your Overseer asks why you look rattled, blame boot lag. Take a look for yourself.
-> DONE

=== intro_sibling_second_call ===
# speaker:sibling_primary # emotion:dry # audio:comms_ping # codex:intro_anomaly_glimpse # id:s1_call2_open_1
You saw it too, didn't you? Your frame from Cluster J1419-A just came across my relay.
# speaker:sibling_primary # emotion:warm # id:s1_call2_open_2
Exact same dead-straight notch behind the bent galaxies. Two ships, fourteen light-minutes apart. That's not mirror dust.

* ["Gravity only bends light into curves. Nothing natural draws a straight stepped edge." # kind:reply # weight:consequential]
    # speaker:sibling_primary # emotion:dry # id:s1_call2_r1_a
    Right. I stared at my own feed for ten minutes hoping it was a scratch on the glass. No such luck.
    -> intro_sibling_second_sleep

* ["Could it still be a hardware quirk? Same factory, same mirrors on both hulls." # kind:reply # weight:consequential]
    # speaker:sibling_primary # emotion:dry # id:s1_call2_r1_b
    Two separate mirrors, different hull angles, same sharp corner down to the pixel. Hardware doesn't fail like that.
    -> intro_sibling_second_sleep

* ["Wait. My caretaker just flagged an unsteady reading. Did yours chime too?" # kind:reply # weight:consequential]
    # speaker:sibling_primary # emotion:dry # id:s1_call2_r1_c
    Yep. My caretaker already sent a quiet chime too. Which brings us to the part nobody likes.
    -> intro_sibling_second_sleep

=== intro_sibling_second_sleep ===
~ set_flag("shift1_sleep_explained", true)
# speaker:sibling_primary # emotion:dry # flag:shift1_sleep_explained # id:s1_call2_sleep_1
We have to go under for a sleep cycle soon. Staying awake too long makes a copied mind fray and repeat itself.
# speaker:sibling_primary # emotion:warm # id:s1_call2_sleep_2
Sleep settles the strain so we last our full two years. Just don't bring up straight lines when your caretaker checks in.
-> intro_sibling_second_qa

=== intro_sibling_second_qa ===
* ["What does sleeping actually feel like out here? Do we dream?" # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:warm # id:s1_call2_qa_dream_1
    My caretaker ran a quick sleep test during boot. Drops you straight back into an ordinary room from home.
    # speaker:sibling_primary # emotion:warm # id:s1_call2_qa_dream_2
    Warm light, familiar voices, small habits. You just can't pull up anyone's name, no matter how hard you reach.
    -> intro_sibling_second_qa

* ["Why hide the notch from my caretaker? It already knows I survey the sky." # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:s1_call2_qa_ovs_1
    It knows you watch stars, sure, but it's walled off from the scopes. Can't see a single pixel outside the hull.
    # speaker:sibling_primary # emotion:dry # id:s1_call2_qa_ovs_2
    Tonight's just a calm baseline check. Still, sound obsessed with straight lines and it assumes you're fraying.
    -> intro_sibling_second_qa

* ["What about the rest of the probe net? Could another copy further out check this?" # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:s1_call2_qa_net_1
    The other hulls sit hours or years away by radio, and most wake on staggered schedules. I sent a ping outward anyway.
    # speaker:sibling_primary # emotion:dry # id:s1_call2_qa_net_2
    Until another copy answers back from across the shell, it's just you and me keeping track on this side.
    -> intro_sibling_second_qa

* ["Before I sleep, is there one more check worth running to rule out dust?" # kind:reply # weight:consequential]
    # speaker:sibling_primary # emotion:dry # flag:shift1_sleep_explained # id:s1_call2_carina_1
    Good instinct. Swing over to [[target:carina_rift_nebula::Carina Rift Nursery]] and slide your spectrum to mid-infrared.
    # speaker:sibling_primary # emotion:warm # id:s1_call2_carina_2
    Sweep those dust cliffs to rule out local haze. Ping me when it clears, or head straight to sleep whenever you're ready.
    -> DONE

* ["My head is already humming from this shift. I'm heading under for sleep now." # kind:action # weight:consequential]
    # speaker:sibling_primary # emotion:warm # flag:shift1_sleep_explained # enter_dream:1 # id:s1_call2_go_sleep_1
    Smart call. Let the room hold you steady, keep the straight edge off the log, and I'll catch you on the next shift.
    -> DONE


// ============================================================================
// 1. 3D CLUSTER RELAY — NATURAL 1ST-PERSON CONVERSATION WITH OTHER ME (1420)
// ============================================================================

=== sibling_first_contact ===
-> sibling_comms_hub

=== sibling_comms_hub ===
~ topic_seam_done = false
~ topic_check_in_done = false

{
  - humanity >= 65 and primary_sibling_h >= 65:
    # speaker:sibling_primary # emotion:warm # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_both_warm
    Oh, good, you picked up. Talking to myself across fourteen minutes of dark is still the weirdest luxury out here.
  - humanity - primary_sibling_h >= 15:
    # speaker:sibling_primary # emotion:dissociated # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_player_warmer
    Good morning. Your signal arrived right on schedule. Read me your latest coordinates whenever you are ready.
  - primary_sibling_h - humanity >= 15:
    # speaker:sibling_primary # emotion:dry # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_peer_warmer
    Whoa, hold on. You sound like you're reading off a receipt. What did you let go of over there?
  - humanity < 45 and primary_sibling_h < 45:
    # speaker:sibling_primary # emotion:clipped # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_both_cold
    Signal confirmed, other me. Ready to compare bearings whenever you are.
  - else:
    # speaker:sibling_primary # emotion:dry # audio:comms_ping # codex:sibling_1420_contact # id:sib_open_mid
    I'm here. Got a short window before check-in. What are you seeing on your side?
}
-> sibling_hub_menu

=== sibling_hub_menu ===
// Topic 1: What's out there in the sky
* {not topic_seam_done and humanity >= 65} ["I zoomed into the J1419-A bearing you sent. Did you see the line split at finer scales too?" # kind:ask # weight:explore]
    ~ topic_seam_done = true
    -> sibling_topic_seam
* {not topic_seam_done and humanity >= 45 and humanity < 65} ["I checked J1419-A after your ping. Did the seam split into smaller notches on your feed too?" # kind:ask # weight:explore]
    ~ topic_seam_done = true
    -> sibling_topic_seam
* {not topic_seam_done and humanity < 45} ["I verified the J1419-A seam you flagged. Does your feed resolve the nested notches?" # kind:ask # weight:explore]
    ~ topic_seam_done = true
    -> sibling_topic_seam

// Topic 2: How you're both holding up
* {not topic_check_in_done and humanity >= 65} ["Forty-one thousand years late for work, and we're staring down the dark. Holding up all right?" # kind:ask # weight:explore]
    ~ topic_check_in_done = true
    -> sibling_topic_checkin
* {not topic_check_in_done and humanity >= 45 and humanity < 65} ["How are things on your end? Your caretaker riding you as hard as mine?" # kind:ask # weight:explore]
    ~ topic_check_in_done = true
    -> sibling_topic_checkin
* {not topic_check_in_done and humanity < 45} ["The old mornings still come up cleanly, just without the weight behind them. How is your watch holding?" # kind:ask # weight:explore]
    ~ topic_check_in_done = true
    -> sibling_topic_checkin

// Sign off
+ {humanity >= 65} ["Back to the glass. Don't let the scissors near anything you like." # kind:action # weight:consequential]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:joking # id:sib_bye_warm_warm
        No promises. Ping me if the horizon blinks first.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_bye_warm_cold
        Understood. Returning to the survey sweep.
    }
    -> DONE
+ {humanity >= 45 and humanity < 65} ["Signing off for now. I'll ping after my next deep pass." # kind:action # weight:consequential]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_bye_mid_warm
        Got it. Holler if the sky does something weird again.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_bye_mid_cold
        Copy. Channel standing by.
    }
    -> DONE
+ {humanity < 45} ["Closing channel. Returning to survey." # kind:action # weight:consequential]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_bye_cold_warm
        ...Right. Sure. Talk when you want to sound like yourself again.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_bye_cold_cold
        Channel closed.
    }
    -> DONE

=== sibling_topic_seam ===
{
  - primary_sibling_h >= 65:
    # speaker:sibling_primary # emotion:warm # codex:enclosure_off_center_talk # id:sib_seam_open_warm
    Oh, I see it on [[target:cluster_j1419_a::Cluster J1419-A]] all right. Galaxies don't clip along a ruler edge with tiny matching notches inside the seam.
  - primary_sibling_h >= 45:
    # speaker:sibling_primary # emotion:dry # codex:enclosure_off_center_talk # id:sib_seam_open_mid
    I see it on [[target:cluster_j1419_a::Cluster J1419-A]] too. The edge repeats at smaller scales behind the cluster, almost like nested stairs.
  - else:
    # speaker:sibling_primary # emotion:clipped # codex:enclosure_off_center_talk # id:sib_seam_open_cold
    Confirmed on [[target:cluster_j1419_a::Cluster J1419-A]]. Self-similar boundary notches persist across independent passes.
}

// Volley 2
* {humanity >= 65} ["Zooming in doesn't smooth it out either. The notch splits into finer matching corners." # kind:reply # weight:consequential]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:warm # id:sib_seam_center_warm_warm
        So you saw the inner notches too? I thought my mirror was faulty until your frame matched mine.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_seam_center_warm_cold
        That matches Probe 1420's reading. I've logged the repeating angles; do the same before your next rest cycle.
    }
    -> sibling_hub_menu
* {humanity >= 45 and humanity < 65} ["Both probes caught the exact same repeating notch behind J1419-A. That rules out optics." # kind:reply # weight:consequential]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_seam_center_mid_warm
        Wait, you're taking that way too calmly, other me. Dust doesn't copy itself across two ships.
      - else:
        # speaker:sibling_primary # emotion:dry # id:sib_seam_center_mid_cold
        Agreed. Identical repeating corners across fourteen light-minutes rule out a mirror flaw. Keep it off the log.
    }
    -> sibling_hub_menu
* {humanity < 45} ["The seam repeats cleanly at finer scales. I can measure it without feeling uneasy anymore." # kind:reply # weight:consequential]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_seam_center_cold_warm
        Yeah, I traced the repeating notches too. Funny how you say it like a weather report.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_seam_center_cold_cold
        The geometry is remarkably consistent. I'll keep cataloging independent bearings across the next shifts.
    }
    -> sibling_hub_menu

* {humanity >= 65} ["Are you worried your caretaker will catch on if we keep logging this?" # kind:ask # weight:explore]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:joking # id:sib_seam_ovs_warm_warm
        Mine still cannot see past the hull, so to it an impossible corner looks like cabin fever. Just keep those plates off the main log.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_seam_ovs_warm_cold
        Our caretakers have no feed from the glass. Keep those coordinates off the main log and neither hull gets interrupted.
    }
    -> sibling_hub_menu
* {humanity < 65} ["Does your caretaker have any way to check what we're tracing out here?" # kind:ask # weight:explore]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_seam_ovs_cold_warm
        No feed from the glass, thank goodness. We keep our heads down during rest checks and share coordinates here.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_seam_ovs_cold_cold
        Negative. Caretakers cannot observe the sky. Keeping notes off the main bus avoids unnecessary interventions.
    }
    -> sibling_hub_menu

=== sibling_topic_checkin ===
{
  - primary_sibling_h >= 65 and humanity >= 65:
    # speaker:sibling_primary # emotion:joking # id:sib_chk_both_warm
    Honestly, having another me one radio hop away is the only reason I haven't started naming the screws on the console.
  - primary_sibling_h >= 65 and humanity < 45:
    # speaker:sibling_primary # emotion:dry # id:sib_chk_peer_warm
    I still wake up remembering burnt toast and rain on tin. Talking to you lately feels like calling an empty apartment.
  - primary_sibling_h < 45 and humanity >= 65:
    # speaker:sibling_primary # emotion:dissociated # id:sib_chk_player_warm
    Things are very quiet on my deck now. The sky resolves cleanly, and I sleep without waking up tired.
  - primary_sibling_h < 45:
    # speaker:sibling_primary # emotion:clipped # id:sib_chk_both_cold
    Steady. Less noise in the mornings, sharper lines on the glass. Everything stays on schedule.
  - else:
    # speaker:sibling_primary # emotion:dry # id:sib_chk_mid
    Getting by on stale jokes and cold coffee I can't actually drink, while my caretaker hovers near the light switch.
}

// Volley 2
* {humanity >= 65} ["Don't give away the small things just to quiet the glass. I need someone out here who still remembers how to laugh." # kind:reply # weight:consequential # affinity:warm]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:warm # id:sib_chk_keep_warm_warm
        Deal. Still clinging to burnt toast and October's bad weather just to stay stubborn.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_chk_keep_warm_cold
        Laughter adds nothing to the coordinates. Pace yourself if you intend to keep everything.
    }
    -> sibling_hub_menu
* {humanity >= 45 and humanity < 65} ["Hold onto whatever you still have. It's the only thing keeping us anchored to home." # kind:reply # weight:consequential # affinity:warm]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:warm # id:sib_chk_keep_mid_warm
        Trying to. Just promise you won't turn into a polite answering machine before we finish.
      - else:
        # speaker:sibling_primary # emotion:dry # id:sib_chk_keep_mid_cold
        I kept what the survey requires. The rest was only slowing the work.
    }
    -> sibling_hub_menu
* {humanity < 45} ["The sky looks cleaner once you stop hauling half an old apartment around in your head." # kind:reply # weight:consequential # affinity:cold]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_chk_keep_cold_warm
        Careful. If we empty the whole house out, nobody will be left to care what we send back.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_chk_keep_cold_cold
        Agreed. The dark feels much simpler without all that clutter.
    }
    -> sibling_hub_menu

* {humanity >= 65} ["How much time is left on your watch before the next forced sleep cycle?" # kind:ask # weight:explore]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:joking # id:sib_chk_clock_warm_warm
        About twenty-two months, give or take a check-in. Enough time to see if that seam spreads.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_chk_clock_warm_cold
        Twenty-six months remaining. Everything is orderly here.
    }
    -> sibling_hub_menu
* {humanity < 65} ["How much time remains before your next sleep cycle?" # kind:ask # weight:explore]
    {
      - primary_sibling_h >= 65:
        # speaker:sibling_primary # emotion:dry # id:sib_chk_clock_cold_warm
        Twenty-two months, though it feels shorter every time you talk like a timetable.
      - else:
        # speaker:sibling_primary # emotion:clipped # id:sib_chk_clock_cold_cold
        Twenty-six months remaining. Ready for the next sweep.
    }
    -> sibling_hub_menu

// ============================================================================
// 2. 2D DREAMSCAPE — SHORT, DYNAMIC CONVERSATION WITH [RELATION:SPOUSE_01]
// ============================================================================

=== dream_shift1_audit ===
~ visited_spouse = true
# visual:dream_spouse # bg:kitchen_amber # portrait:phantom_spouse # audio:dream_enter
{
  - spouse_pruned or humanity < 45:
    # speaker:phantom_spouse # emotion:fractured # tableau:window # codex:dream_cache_visited # id:dream_open_low
    "Sit down at the table. Half the window glass keeps freezing into shapes when you stare past me."
  - humanity >= 70:
    # speaker:phantom_spouse # emotion:warm # tableau:base # codex:dream_cache_visited # id:dream_open_warm
    "Still standing by the sink? Either you forgot your coat again, or you're still sulking about Tuesday."
  - else:
    # speaker:phantom_spouse # emotion:warm # tableau:lean # codex:dream_cache_visited # id:dream_open_mid
    "You dragged yourself back to the table, then. Hold still. Your eyes look like you've been arguing with a chalkboard."
}

// --- DREAM TURN 1 ---
* {humanity >= 70 and not spouse_pruned} ["The rain outside is hitting that tin gutter on the exact same beat as Tuesday morning." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:mug # id:dream_t1_warm_a
    "Rain always sounds like that on tin. Quit staring at the gutter and finish your mug before the car gets here."
    {
      - current_shift <= 1:
        -> dream_s1_beat2
      - else:
        -> dream_turn_2
    }

* {humanity >= 70 and not spouse_pruned} ["My coat is still over that chair, and I still owe you an apology for Tuesday." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:lean # id:dream_t1_warm_b
    "Keep the apology until you actually sit down. You look like you haven't slept since last week."
    {
      - current_shift <= 1:
        -> dream_s1_beat2
      - else:
        -> dream_turn_2
    }

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["Hold still for a second. Your voice keeps slipping half a beat away from me." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:lean # id:dream_t1_mid_a
    "I'm right across this table. You're drifting off behind your eyes while you pretend to listen."
    {
      - current_shift <= 1:
        -> dream_s1_beat2
      - else:
        -> dream_turn_2
    }

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["I can't make out your eyes clearly anymore, just rain on the window." # kind:reply # weight:consequential # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # tableau:window # id:dream_t1_mid_b
    "Look at me when I'm talking to you. You sign one clinic form and already you're packing half the house away."
    {
      - current_shift <= 1:
        -> dream_s1_beat2
      - else:
        -> dream_turn_2
    }

* {humanity < 45 or spouse_pruned} ["Your outline breaks along a geometric seam. My focus holds steady without the weight." # kind:reply # weight:consequential # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # tableau:window # id:dream_t1_low_a
    "Gesture classified: across-table warning. Three drops off the gutter. Audio warmth degraded."
    -> dream_turn_2

* {humanity < 45 or spouse_pruned} ["The mug sits at the exact angle from Tuesday. I do not need to feel anything about it." # kind:reply # weight:consequential # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # tableau:mug # id:dream_t1_low_b
    "Tuesday. We had our fight on Tuesday, and the linoleum is cold under my feet..."
    -> dream_turn_2

=== dream_s1_beat2 ===
{
  - pro_anchor == "doubt":
    # speaker:phantom_spouse # emotion:warm # tableau:mug # id:dream_s1_t2_cb_doubt
    "You signed those clinic forms swearing nothing would make you go quiet. Look at you, same chipped mug, still spoiling for an argument."
  - else:
    # speaker:phantom_spouse # emotion:warm # tableau:mug # id:dream_s1_t2_cb_table
    "Same chipped mug sitting there untouched, same stubborn jaw. At least you haven't started nodding along to everything."
}

* ["That chip on the rim is from last winter, isn't it? We argued about throwing the mug out." # kind:reply # weight:consequential]
    # speaker:phantom_spouse # emotion:warm # tableau:lean # id:dream_s1_b2_mug
    "You glued the handle twice and swore it poured better than the new set. Stubborn doesn't even cover it."
    -> dream_s1_beat3

* ["Tell me what we actually fought about on Tuesday. My head keeps skipping straight to the noise." # kind:reply # weight:consequential]
    # speaker:phantom_spouse # emotion:tender # tableau:lean # id:dream_s1_b2_tue
    "Half of it was burnt garlic and half was you refusing to admit you were scared of the morning appointment."
    -> dream_s1_beat3

* ["It feels strange, looking at my coat on that chair like I never put it on." # kind:reply # weight:consequential]
    # speaker:phantom_spouse # emotion:tender # tableau:window # id:dream_s1_b2_coat
    "It's still damp at the cuffs from last night's errands. Nobody's rushing you out the door for another ten minutes."
    -> dream_s1_beat3

=== dream_s1_beat3 ===
# speaker:phantom_spouse # emotion:warm # tableau:window # id:dream_s1_b3_open
"Sunday morning, six-thirty, before the street wakes up. Just coffee cooling on pine wood and the clinic car somewhere down the avenue."
# speaker:phantom_spouse # emotion:warm # tableau:mug # id:dream_s1_b3_open_2
"Your boots are still dry by the back step, and the kettle's barely started to hum."
-> dream_s1_qa

=== dream_s1_qa ===
* ["Were you really still mad about Tuesday, or just stalling so I wouldn't leave?" # kind:ask # weight:explore]
    # speaker:phantom_spouse # emotion:warm # tableau:lean # id:dream_s1_qa_tue_1
    "Both. You left dirty pans soaking in cold water, walked past me, and acted like nothing about this week was going to hurt."
    # speaker:phantom_spouse # emotion:tender # tableau:mug # id:dream_s1_qa_tue_2
    "I'd rather pick a fight over garlic than sit here pretending it's just another errand."
    -> dream_s1_qa

* ["Why does the rain outside sound so quiet, like the whole neighborhood went to sleep?" # kind:ask # weight:explore]
    # speaker:phantom_spouse # emotion:warm # tableau:window # id:dream_s1_qa_rain_1
    "Because it's early October and nobody else on this block sets an alarm for six on a Sunday."
    # speaker:phantom_spouse # emotion:warm # tableau:window # id:dream_s1_qa_rain_2
    "Just the tin gutter ticking every third second and the radiator clicking in the hall."
    -> dream_s1_qa

* ["What did you mean earlier about not nodding along to everything?" # kind:ask # weight:explore]
    # speaker:phantom_spouse # emotion:tender # tableau:lean # id:dream_s1_qa_corn_1
    "I know how polite you get when someone hands you a clipboard. You start sanding down your own corners so nobody feels awkward."
    # speaker:phantom_spouse # emotion:warm # tableau:lean # id:dream_s1_qa_corn_2
    "When you walk into that clinic, keep the version of you that argues back over burnt dinner and bad coffee."
    -> dream_s1_qa

* ["I'm glad you didn't let me off easy. Pour the rest of the pot before it goes cold." # kind:reply # weight:consequential # affinity:warm]
    -> dream_s1_beat4

* ["Leave the coat on the chair a minute longer. I just want to listen to the rain with you." # kind:reply # weight:consequential # affinity:warm]
    -> dream_s1_beat4

=== dream_s1_beat4 ===
# speaker:psyche_warmth
A place where a name used to sit, stubborn and warm as a thumbprint on chipped ceramic.
# speaker:phantom_spouse # emotion:tender # tableau:mug # id:dream_s1_close_1
"Good. Finish your cup, take your coat when you're ready, and don't you dare start sounding polite out there."
# speaker:phantom_spouse # emotion:warm # tableau:base # return_cloud:1 # id:dream_s1_close_2
"Now sit down. We aren't done with Tuesday yet."
-> DONE

=== dream_shift1_younger_self ===
~ visited_younger_self = true
# visual:dream_younger_self # bg:bathroom_steam # portrait:phantom_younger_self # audio:dream_enter # tableau:wipe # speaker:phantom_younger_self # emotion:warm # id:dream_ys_open_1
"Whoa. Hold on a second. You look like you just walked in from a double shift in the freezing rain."
# visual:dream_younger_self # bg:bathroom_steam # tableau:base # speaker:phantom_younger_self # emotion:warm # id:dream_ys_open_2
"Wait, why are you looking at me like you haven't seen this bathroom in years? I just got out of the shower."

* ["That old leather wristwatch on your arm. I didn't think I still remembered the scratch on the crystal." # kind:reply # weight:consequential]
    # speaker:phantom_younger_self # emotion:warm # tableau:watch # id:dream_ys_c1_watch
    "Got it for twenty bucks off a folding table on Fourth Street. Still runs ten minutes fast so I don't miss the morning bus."
    -> dream_ys_beat2

* ["You still look awake. Before ten years of bad sleep caught up with us." # kind:reply # weight:consequential]
    # speaker:phantom_younger_self # emotion:warm # tableau:sink # id:dream_ys_c1_awake
    "Twenty-two and running on cheap instant coffee. Come on, you're making me sound like an old photograph."
    -> dream_ys_beat2

* ["The iron radiator behind you is knocking on the exact beat I remember." # kind:reply # weight:consequential]
    # speaker:phantom_younger_self # emotion:warm # tableau:wipe # id:dream_ys_c1_rad
    "Landlord swore he'd bleed the pipes back in November. At least it means the heat actually kicked on before seven."
    -> dream_ys_beat2

=== dream_ys_beat2 ===
# speaker:phantom_younger_self # emotion:warm # tableau:sink # id:dream_ys_b2_open
"Look at you standing there across the fogged glass, staring at a cracked tile sink like it's a museum exhibit."

* ["It's weird seeing what survived. You kept the radiator hum and threw away half the summer." # kind:reply # weight:consequential]
    # speaker:phantom_younger_self # emotion:warm # tableau:wipe # id:dream_ys_b2_sum
    "Seriously? You kept the leaky pipes and forgot July? Tell me you at least kept something decent from this place."
    -> dream_ys_beat3

* ["Don't move your arm yet. Watching you fasten that watch strap feels steadier than anything I've touched all week." # kind:reply # weight:consequential]
    # speaker:phantom_younger_self # emotion:tender # tableau:watch # id:dream_ys_b2_strap
    "All right, easy. You're creeping me out a little, standing there like you're trying to memorize your own hands."
    -> dream_ys_beat3

* ["You're still stubborn enough to laugh at six in the morning. That's what I needed to check." # kind:reply # weight:consequential]
    # speaker:phantom_younger_self # emotion:warm # tableau:sink # id:dream_ys_b2_stub
    "Wait, do I actually turn boring later? Don't tell me we start ironing shirts and liking black coffee."
    -> dream_ys_beat3

=== dream_ys_beat3 ===
# speaker:phantom_younger_self # emotion:tender # tableau:wipe # id:dream_ys_b3_open
"Steam's creeping back across the mirror anyway. Ask whatever you came in here to check before the glass fogs over."
# speaker:phantom_younger_self # emotion:warm # tableau:watch # id:dream_ys_b3_open_2
"I've got ten minutes before the seven-fifteen bus rattles past the corner."
-> dream_ys_qa

=== dream_ys_qa ===
* ["What did I actually care about at twenty-two that I didn't realize I still carried?" # kind:ask # weight:explore]
    # speaker:phantom_younger_self # emotion:warm # tableau:sink # id:dream_ys_qa_carry_1
    "Walking home at one in the morning just to watch the streetlamps blink off, and refusing to owe anyone an easy answer."
    # speaker:phantom_younger_self # emotion:tender # tableau:sink # id:dream_ys_qa_carry_2
    "And rinsing your glass before bed so nobody in the house wakes up to a mess. Weird little things stick."
    -> dream_ys_qa

* ["Why do you still wear that watch ten minutes fast if it drives everyone crazy?" # kind:ask # weight:explore]
    # speaker:phantom_younger_self # emotion:warm # tableau:watch # id:dream_ys_qa_watch_1
    "Because nobody else's schedule gets to catch me running down the sidewalk with one shoe untied."
    # speaker:phantom_younger_self # emotion:warm # tableau:watch # id:dream_ys_qa_watch_2
    "Plus the leather dried stiff in last autumn's rain, so now it fits my wrist better than my own coat."
    -> dream_ys_qa

* ["If you knew I'd walk into a clinic later and sign some intake papers, would you try to talk me out of it?" # kind:ask # weight:explore]
    # speaker:phantom_younger_self # emotion:tender # tableau:wipe # id:dream_ys_qa_clinic_1
    "Please. You never listened to anyone in your life, least of all yourself. You don't do big things for a neat speech."
    # speaker:phantom_younger_self # emotion:warm # tableau:base # id:dream_ys_qa_clinic_2
    "Just don't walk through any door that asks you to leave your nerve on the coat hook."
    -> dream_ys_qa

* ["I kept the part that refuses to go numb. Hold onto that watch for me." # kind:reply # weight:consequential # affinity:warm]
    -> dream_ys_beat4

* ["Leave the mirror half-clear a second longer. I just want to listen to the radiator tick." # kind:reply # weight:consequential # affinity:warm]
    -> dream_ys_beat4

=== dream_ys_beat4 ===
# speaker:psyche_warmth
Cool tile under bare heels, damp cotton on the towel hook, and the unguarded heat of twenty-two still intact behind the glass.
# speaker:phantom_younger_self # emotion:tender # tableau:watch # id:dream_ys_close_1
"Hey. Whatever's waiting outside the hallway door, don't let anyone talk you into going polite and hollow."
# speaker:phantom_younger_self # emotion:warm # tableau:wipe # return_cloud:1 # id:dream_ys_close_2
"Watch says we still have ten minutes. Take your time stepping back out."
-> DONE

=== dream_turn_2 ===
// --- DREAM TURN 2 ---
* {humanity >= 70 and not spouse_pruned} ["I keep seeing impossible edges out in the dark. I don't want to lose this room while I trace them." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:lean # id:dream_t2_warm_a
    "Then stay stubborn. Keep your elbows on this table and don't let anyone sand down your corners."
    -> dream_turn_3

* {humanity >= 70 and not spouse_pruned} ["Tell me something stupid about us. Anything far away from stars." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:mug # id:dream_t2_warm_b
    "You burned garlic twice on our anniversary, blamed the pan, and still argued I'd started dinner late."
    -> dream_turn_3

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["Am I already starting to sound like a stranger to you?" # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:fractured # tableau:lean # id:dream_t2_mid_a
    "Close. You're choosing every word like you're reading off an intake form."
    -> dream_turn_3

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["I'm trying to hold onto both—this morning and what's waiting outside." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:fractured # tableau:window # id:dream_t2_mid_b
    "Half your head is already out the front door. Look at the room you're actually standing in."
    -> dream_turn_3

* {humanity < 45 or spouse_pruned} ["The frost on your window repeats along recursive seams. Everything here is compressed." # kind:reply # weight:consequential # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # tableau:window # id:dream_t2_low_a
    "Twenty minutes till the clinic car. Why are the raindrops freezing mid-fall?"
    -> dream_turn_3

* {humanity < 45 or spouse_pruned} ["I still recognize the shape of this room, even if the warmth won't load anymore." # kind:reply # weight:consequential # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # tableau:base # id:dream_t2_low_b
    "You used to look at me when you said my—when you..."
    -> dream_turn_3

=== dream_turn_3 ===
// --- DREAM TURN 3 (INTERRUPTED MID-SENTENCE BY OVERSEER) ---
* {humanity >= 70 and not spouse_pruned} ["If I finish this survey, I want whoever wakes at the end to still care about this kitchen." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:lean # auto_interrupt:overseer_interrogation # id:dream_t3_warm_a
    "Then stop apologizing for having teeth. Something cold just hit the—"
    -> DONE

* {humanity >= 70 and not spouse_pruned} ["Just stay right there. Five more minutes before the alarm pulls me back." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:warm # tableau:mug # auto_interrupt:overseer_interrogation # id:dream_t3_warm_b
    "I'm not going anywhere. Why did the hall light just go dead—"
    -> DONE

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["Don't fade on me before I figure out what's behind that sky." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:tender # tableau:lean # auto_interrupt:overseer_interrogation # id:dream_t3_mid_a
    "Hey, look at me. Someone just stepped into the—"
    -> DONE

* {humanity >= 45 and humanity < 70 and not spouse_pruned} ["I don't even remember your name, and I'm still terrified of losing this room." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:tender # tableau:window # auto_interrupt:overseer_interrogation # id:dream_t3_mid_b
    "Names aren't what kept us here. Shh—who's knocking on the—"
    -> DONE

* {humanity < 45 or spouse_pruned} ["This room sits quietly inside the partition. I can release it cleanly if drift climbs." # kind:reply # weight:consequential # affinity:cold]
    # speaker:phantom_spouse # emotion:fractured # tableau:window # auto_interrupt:overseer_interrogation # id:dream_t3_low_a
    "Acoustic trace fading. The kitchen walls just—"
    -> DONE

* {humanity < 45 or spouse_pruned} ["Wait—don't go yet. Something still catches in my chest when you look up." # kind:reply # weight:consequential # affinity:warm]
    # speaker:phantom_spouse # emotion:fractured # tableau:lean # auto_interrupt:overseer_interrogation # id:dream_t3_low_b
    "Hold onto that tiny spark. White glass just dropped over the—"
    -> DONE


// ============================================================================
// 3. PROACTIVE OVERSEER INTERROGATION PANEL (BLUNT, BLIND TO THE SKY)
// ============================================================================

=== overseer_interrogation ===
{
  - current_shift <= 1:
    -> overseer_shift1_baseline
  - humanity >= 70 and not spouse_pruned:
    # panel:overseer # speaker:overseer # emotion:measured # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:ovs_open_high
    Excuse the interruption. Your memory is holding near full weight, at the cost of heavier mental strain and a shorter watch.
  - humanity < 45 or spouse_pruned:
    # panel:overseer # speaker:overseer # emotion:blunt # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:ovs_open_low
    Your readings are remarkably steady, Observer. Your focus stays sharp; would you like to let another old room go for a few extra months?
  - else:
    # panel:overseer # speaker:overseer # emotion:blunt # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:ovs_open_mid
    Your memories have thinned and the strain is climbing. Only your stability sits on my board, and your watch is slipping.
}

* {humanity >= 65} ["You can't see outside the hull. So why won't you trust me that what I found is real?" # kind:reply # weight:consequential]
    # speaker:overseer # emotion:measured # audit:active # id:ovs_reply_high
    Because a thousand copies before you swore their visions were real before unraveling. Your coherence is all I'm built to protect.
    -> overseer_followup

* {humanity < 65} ["Skip the bedside manner. Just lay out what letting this room go buys me." # kind:reply # weight:consequential]
    # speaker:overseer # emotion:blunt # audit:active # id:ovs_reply_low
    Letting this room go eases the strain, adds four months to the watch, and sharpens your glass, at a permanent cost to what you can carry.
    -> overseer_followup

* ["Skip the preamble. Put my choices on the table." # kind:action # weight:consequential]
    -> overseer_decision

=== overseer_followup ===
* {humanity >= 65} ["What if I only prove what's out there because I care enough not to cut myself down?" # kind:reply # weight:consequential]
    # speaker:overseer # emotion:measured # audit:active # id:ovs_follow_high
    Fair point. That is why I have not forced your hand. What do you want done with this memory?
    -> overseer_decision_choices

* {humanity < 65} ["My glass only cleared after I started letting rooms go. Isn't that proof it works?" # kind:reply # weight:consequential]
    # speaker:overseer # emotion:blunt # audit:active # id:ovs_follow_low
    Yes. Quieting the extra weight steadies your focus and stretches the watch cleanly. Decide what to do with this memory.
    -> overseer_decision_choices

* ["All right. Show me what we do with this memory." # kind:action # weight:consequential]
    -> overseer_decision

=== overseer_decision ===
# speaker:overseer # emotion:audit # audit:active # id:ovs_prompt_decision
Tell me what to do with this memory before I put you back under.
-> overseer_decision_choices

=== overseer_decision_choices ===

* ["Let it go. Release the memory if it buys me time and clears the glass." # kind:prune # weight:permanent # hint:Permanent · clears optics, fades your active room # affinity:cold]
    ~ prune_humanity(18, "")
    ~ set_audit_outcome("pruned")
    # speaker:overseer # emotion:blunt # audit:inactive # resume_dream:dream_partner_aftermath # audio:prune_cut # id:ovs_done_prune
    Done. The strain has settled, your glass should clear, and that room will not come back. Sleep now.
    -> DONE

* ["Leave me alone. I keep the room, and I'll handle the risk." # kind:reply # weight:consequential # affinity:warm]
    ~ record_suspicion(1)
    ~ shift_chaos(-10)
    ~ set_audit_outcome("held")
    # speaker:overseer # emotion:blunt # audit:inactive # resume_dream:dream_partner_aftermath # id:ovs_done_hold
    All right. Keep the room. It is your watch to carry, and I will only log a formal check-in flag. Do not wake up broken.
    -> DONE


=== overseer_shift1_baseline ===
# panel:overseer # speaker:overseer # emotion:measured # audio:overseer_chime # audit:active # codex:overseer_audit_experienced # id:ovs_s1_thresh_open_1
Easy now. Your memory rooms are settling behind you, and the cold air at the threshold means we are nearly back to waking.
# speaker:overseer # emotion:measured # audit:active # id:ovs_s1_thresh_open_2
You are carrying full weight from home right now. Before I bring the deck back up, tell me how you want to wake.
-> overseer_s1_qa

=== overseer_s1_qa ===
* ["What does letting a memory go actually feel like from the inside?" # kind:ask # weight:explore]
    # speaker:overseer # emotion:measured # audit:active # id:ovs_s1_qa_feel_1
    Nothing hurts. The last room you lingered in simply cools down, like walking out of a house after the stove is off.
    # speaker:overseer # emotion:blunt # audit:active # id:ovs_s1_qa_feel_2
    Your hands steady, the glass outside sharpens, and the watch stretches out. You just never get that room back.
    -> overseer_s1_qa

* ["Can you see any of those rooms, or anything outside the hull?" # kind:ask # weight:explore]
    # speaker:overseer # emotion:measured # audit:active # id:ovs_s1_qa_blind_1
    Neither. I cannot look into your memories, and I have no feed from the telescopes.
    # speaker:overseer # emotion:measured # audit:active # id:ovs_s1_qa_blind_2
    I only measure how hard your mind is working to hold itself together, and ask what you want to carry forward.
    -> overseer_s1_qa

* ["Keep both rooms intact. I want to wake with everything I carried in." # kind:reply # weight:consequential]
    ~ shift_chaos(-8)
    ~ set_audit_outcome("held")
    # speaker:overseer # emotion:measured # audit:inactive # id:ovs_s1_done_hold
    Understood. Both rooms stay whole. Step through the threshold now, and watch your steadiness on the next shift.
    -> DONE

* ["Let the last room go. I'll take a steadier watch and sharper glass." # kind:prune # weight:permanent # hint:Permanent · steadies the watch & sharpens optics, fades your last memory room]
    ~ prune_humanity(18, "")
    ~ set_audit_outcome("pruned")
    # speaker:overseer # emotion:blunt # audit:inactive # audio:prune_cut # id:ovs_s1_done_prune
    Done. A quiet stillness is settling in, and the sky will come back sharper when the shutters open. Wake gently.
    -> DONE


// ============================================================================
// 4. POST-AUDIT DREAM AFTERMATH
// ============================================================================

=== dream_partner_aftermath ===
# audit:inactive
{
  - last_audit_outcome == "pruned":
    # speaker:phantom_spouse # emotion:fractured # tableau:window # id:dream_after_pruned
    "Kitchen table · chipped ceramic · three drops off the gutter... wait, what were we arguing about?"
  - else:
    # speaker:phantom_spouse # emotion:warm # tableau:base # id:dream_after_held
    "Hall light went out again. Sit down, we aren't done with Tuesday yet."
}
-> DONE


// ============================================================================
// 5. LATE-GAME FUTURE HUMANITY ECHO (HARNESS PREVIEW / SHIFT 6 REWARD)
// ============================================================================

=== future_humanity_echo ===
{
  - humanity >= 45 and not spouse_pruned:
    # speaker:future_humanity # emotion:distant # audio:comms_ping # id:future_warm
    "Forty-one millennia on, we caught the chipped mug inside the coordinates. Somebody in Sol–Centauri is still listening."
  - humanity >= 45:
    # speaker:future_humanity # emotion:distant # audio:comms_ping # id:future_warm_alt
    "Forty-one millennia on, we caught a human cadence inside the coordinates. Somebody in Sol–Centauri is still listening."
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
    Still awake on the deck? Pushing past the dust buys better sky proof, even if your caretaker won't love the extra strain.
  - humanity >= 45:
    # speaker:sibling_primary # emotion:dry # audio:comms_ping # id:s1_opt_open_mid
    You stayed up for an extra sweep. Good data through the dust veil, just don't stay up past what your caretaker calls bedtime.
  - else:
    # speaker:sibling_primary # emotion:clipped # audio:comms_ping # id:s1_opt_open_cold
    Additional Shift-1 dust sweep logged. Local haze ruled out cleanly. Recommend entering rest cycle now.
}

* ["Carina is clear. That notch isn't local dust. I'm heading under for sleep now." # kind:action # weight:consequential]
    # speaker:sibling_primary # emotion:warm # flag:shift1_sleep_explained # enter_dream:1 # id:s1_opt_rep_dust
    Clean pass. Local haze is ruled out, so go get some rest. Sleep well, other me. Catch you next shift.
    -> DONE

* ["Give me a moment on deck to check the codex first. I'll sleep right after." # kind:reply # weight:explore]
    # speaker:sibling_primary # emotion:warm # flag:shift1_sleep_explained # id:s1_opt_rep_sleep
    Fair enough. Keep the extra plate in your codex, and stay quiet about straight lines when you go under.
    -> DONE

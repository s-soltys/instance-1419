// VO: pending (text-only until the Director plays Shift 2; then one voice pass)
// ============================================================================
// SHIFT 2 · FIRST LEAK · comms with Other Me (sibling_primary)
// shift2_wake: on waking into Shift 2, Other Me is mid-joke about lens dust.
// shift2_post_required: after POL-12 + EXP-13, their baseline matches yours; the dust jokes stop.
// Running gag: phantom knuckles (planted in intro_sibling_first_call).
// ============================================================================

=== shift2_wake ===
# speaker:sibling_primary # emotion:joking # audio:comms_ping # id:s2_wake_open_1
So that's my theory. The dust is us. We're shedding. Morning, by the way.
# speaker:sibling_primary # emotion:dry # id:s2_wake_open_2
Woke up and tried to crack my knuckles again. I'm starting to take it personally.

* ["How long was I out?" # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:s2_wake_c_long
    Five years, a bit over. The sky didn't move enough to notice. I looked.
    -> shift2_wake_lead

* ["Still nothing?" # kind:reply # weight:explore]
    # speaker:sibling_primary # emotion:joking # id:s2_wake_c_knuckles
    Not a crack. Five years and my body's still on strike.
    -> shift2_wake_lead

* ["What dust?" # kind:reply # weight:explore]
    # speaker:sibling_primary # emotion:joking # id:s2_wake_c_dust
    On the glass. Specks. I've decided it's our skin. Bodies we haven't got, shedding.
    -> shift2_wake_lead

=== shift2_wake_lead ===
# speaker:sibling_primary # emotion:dry # id:s2_wake_lead_1
Here's the job. Turn the polarizer on [[target:dust_polarized_veil::Horsehead B-Field Veil]] until the dust glare drops out, then sit on [[target:deep_exposure_window::HUDF Photon Window]] for a long exposure.
# speaker:sibling_primary # emotion:joking # id:s2_wake_lead_2
If the line's still there under both, I'll stop making dust jokes. Probably.
-> DONE

=== shift2_post_required ===
# speaker:sibling_primary # emotion:dry # audio:comms_ping # id:s2_post_open_1
Your exposure came through. I ran mine alongside.
# speaker:sibling_primary # emotion:dry # id:s2_post_open_2
Same line, under the dust and behind galaxies I can barely see. And mine's got a second one, further along. Same width.
# speaker:sibling_primary # emotion:warm # id:s2_post_open_3
I had a whole routine about dust. I'm retiring it.

* ["So it's really out there." # kind:reply # weight:consequential]
    # speaker:sibling_primary # emotion:dry # id:s2_post_c_notus
    Yes. I'd been really looking forward to it being dust.
    -> shift2_post_sleep

* ["Does your Overseer know?" # kind:ask # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:s2_post_c_ovs
    It knows my readings jumped. It asked how I'm sleeping. I said fine. That's two lies now.
    -> shift2_post_sleep

* ["Tell me a dust joke anyway." # kind:reply # weight:explore]
    # speaker:sibling_primary # emotion:joking # id:s2_post_c_joke
    Can't. They all end with "and then it wasn't dust."
    -> shift2_post_sleep

=== shift2_post_sleep ===
# speaker:sibling_primary # emotion:warm # id:s2_post_sleep_1
Get some sleep. I'll stay up and stare at it, for all the good that does.

* ["Anything else worth a look first?" # kind:reply # weight:explore]
    # speaker:sibling_primary # emotion:dry # id:s2_post_opt_1
    The glare around [[target:fomalhaut_glare_well::Fomalhaut Debris Well]], if you want to be thorough. Or the [[target:kepler_transit_arc::Kepler Transit Arc]].
    # speaker:sibling_primary # emotion:dry # id:s2_post_opt_2
    Nobody will mind if you skip them. Nobody's keeping score but me.
    -> DONE

* ["Fine. Lights out for me." # kind:action # weight:consequential]
    # speaker:sibling_primary # emotion:warm # enter_dream:1 # id:s2_post_go_sleep
    Night. If it moves, I'll wake you. If it waves, I'll wake you faster.
    -> DONE

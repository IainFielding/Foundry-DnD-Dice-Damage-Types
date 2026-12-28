/** What moves on the types of damage, by set. index.mjs says how they're written. */
export const DAMAGE_LOOKS = {
  /* ---- Weapons ---- */
  slashing: /* glsl */`
    // Dark red leather, and the cuts a blade leaves in it: bright as each is made, then closing up. One more opens when it hits something
    float hide = dndCloud(vec3(spot / 13.0, side.x * 9.0)).x, grain = dndNoise(vec3(spot / 2.1, 4.0)).x;
    paint = mix(#380610, #981828, hide) * mix(0.72, 1.14, grain);
    float soft = max(dndPixel / dndReach, 0.012), lit = 0.0;
    for ( int i = 0; i < 5; i++ ) {
      float n = float(i), beat = (time * 0.30) + (n * 0.25) + side.x, turn = floor(beat), t = fract(beat), life = 1.0;
      if ( i == 4 ) { turn = floor(side.z * 90.0); t = 0.09; life = smoothstep(0.02, 0.5, dndHit); }
      vec3 own = dndHash(vec3(turn, n, side.y * 50.0));
      vec2 p = dndTurn(q - ((own.xy - 0.5) * 1.1), (own.z * 1.5) - 1.5 + (mod(n + turn, 2.0) * 1.6));
      p.y += p.x * p.x * 0.13;
      // Thin at both ends, and drawn from one to the other as fast as a blade goes
      float taper = max(1.0 - (p.x * p.x / 1.9), 0.0);
      float wide = 0.085 * taper * life * (1.0 - smoothstep(0.45, 0.98, t));
      float drawn = i == 4 ? 1.0 : smoothstep(0.05, -0.05, p.x - mix(-1.6, 1.6, smoothstep(0.0, 0.07, t)));
      float cut = smoothstep(soft, -soft, abs(p.y) - wide) * drawn * step(0.004, wide);
      float lip = smoothstep(soft * 2.0, 0.0, abs(p.y - wide - 0.02)) * drawn * step(0.004, wide);
      float fresh = i == 4 ? life : smoothstep(0.42, 0.08, t);
      paint = mix(paint, mix(#24020a, #f0f8ff, fresh), cut);
      paint = mix(paint, #ff9c8c, lip * mix(0.45, 0.9, fresh));
      lit = max(lit, cut * fresh);
    }
    shine = #d8ecff * lit * 0.45;`,
  piercing: /* glsl */`
    // Rank on rank of spear points. They catch the light one after another, and here and there one's thrust right at you
    vec2 size = vec2(12.0, 21.0), p = (spot + (side.xy * 60.0)) / size;
    // Diamonds, so each row fits between the last's
    vec2 lean = vec2(p.x + p.y, p.x - p.y), cell = floor(lean), at = fract(lean) - 0.5;
    vec2 in_ = vec2(at.x + at.y, at.x - at.y);
    vec3 own = dndHash(vec3(cell, 5.0));
    float edge = 0.5 - max(abs(at.x), abs(at.y));
    // Four flat faces to each, that the light goes round
    float face = in_.x > 0.0 ? (in_.y > 0.0 ? 0.62 : 0.34) : (in_.y > 0.0 ? 1.0 : 0.52);
    float wave = pow(0.5 + (0.5 * sin((cell.x * 0.55) - (cell.y * 0.25) - (time * 1.6))), 5.0);
    float brushed = dndNoise(vec3(spot.x / 0.9, spot.y / 9.0, side.z * 9.0)).x;
    paint = mix(#0c3038, #7cb8b8, face * mix(0.72, 1.0, brushed)) * mix(0.80, 1.35, wave * face);
    paint = mix(#041418, paint, smoothstep(0.02, 0.09, edge));
    float beat = (time * 0.42) + own.x, t = fract(beat);
    float picked = step(0.80, dndHash(vec3(cell, floor(beat))).y), thrust = picked * smoothstep(0.0, 0.06, t) * smoothstep(0.55, 0.12, t);
    float far = max(abs(at.x), abs(at.y));
    paint = mix(paint, mix(#c88c20, #fff0b0, face), smoothstep(0.02, 0.09, edge) * thrust);
    // The point itself, and the ridges down from it
    float ridge = smoothstep(0.045, 0.0, min(abs(in_.x), abs(in_.y))) * smoothstep(0.5, 0.0, far);
    paint = mix(paint, #f4ffff, max(ridge * 0.45, smoothstep(0.10, 0.03, far) * mix(0.75, 1.0, thrust)));
    shine = #ffd870 * thrust * smoothstep(0.42, 0.0, far) * 0.45;`,
  bludgeoning: /* glsl */`
    // Iron that's been beaten blue. Blows ring out through the dents, and the one it takes when it lands leaves the metal hot
    vec3 which;
    vec2 at = (spot + (side.xy * 70.0)) / 17.0;
    float edge = dndTiles(at, which);
    vec3 beside;
    float slope = (dndTiles(at + vec2(0.05, 0.09), beside) - edge) * 9.0;
    float rough = dndNoise(vec3(spot / 1.7, side.x * 9.0)).x;
    // Each dent is lit from the top, so its low side shines
    float bowl = smoothstep(0.0, 0.42, edge), dent = 1.0 - smoothstep(0.10, 0.45, edge);
    paint = mix(#28386c, #6480c0, 0.5 + (0.5 * clamp(slope, -1.0, 1.0) * mix(0.35, 1.0, dent))) * mix(0.80, 1.12, which.z) * mix(0.86, 1.08, rough);
    paint = mix(paint, #b8ccf4, smoothstep(0.35, 1.0, slope) * smoothstep(0.24, 0.02, edge) * 0.6);
    float ringing = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float beat = (time * 0.36) + (float(i) * 0.5) + side.z, t = fract(beat);
      vec2 from = (dndHash(vec3(floor(beat), float(i), side.x * 50.0)).xy - 0.5) * 1.5;
      float r = length(q - from), out_ = t * 3.0;
      ringing += smoothstep(0.22, 0.0, abs(r - out_)) * smoothstep(0.75, 0.0, t);
      // The dent it leaves
      paint *= 1.0 - (0.62 * smoothstep(0.42, 0.10, r) * smoothstep(0.0, 0.03, t) * smoothstep(0.95, 0.35, t));
      paint = mix(paint, #b8ccf8, smoothstep(0.07, 0.0, abs(r - 0.42)) * smoothstep(0.0, 0.03, t) * smoothstep(0.95, 0.35, t) * 0.55);
    }
    paint = mix(paint, #d4e4ff, clamp(ringing, 0.0, 1.0) * mix(0.30, 0.75, 1.0 - bowl));
    float hot = dndHit * mix(1.0, 0.25, bowl);
    paint = mix(paint, #ff8830, hot * 0.7);
    shine = #ff6818 * hot * 0.8;`,

  /* ---- Elements ---- */
  fire: /* glsl */`
    // Flames that lick up past the number, with sparks going ahead of them
    float up = q.y, sway = (dndNoise(vec3(spot / 24.0, time * 0.5)).x - 0.5) * 12.0;
    vec3 roar = dndCloud(vec3((spot.x + sway) / 9.5, (spot.y / 19.0) - (time * 1.35), (side.x * 9.0) + (time * 0.35)));
    float heat = (roar.x * 1.30) + 0.10 - (0.30 * (up + 0.55));
    // Tongues, that thin out towards their tips
    heat += (dndNoise(vec3((spot.x + sway) / 5.0, (spot.y / 26.0) - (time * 1.8), side.y * 9.0)).y - 0.5) * 0.55 * smoothstep(-1.2, 1.0, up);
    float ember = smoothstep(0.25, 0.60, heat), flame = smoothstep(0.48, 0.80, heat), core = smoothstep(0.70, 0.98, heat);
    paint = mix(#160404, #801404, ember);
    paint = mix(paint, #dc5c00, flame);
    paint = mix(paint, #ffc820, core);
    vec3 own;
    float fly = dndSpeck(vec3(spot.x + (sin((time * 2.0) + (spot.y * 0.12)) * 3.0), spot.y - (time * 26.0), side.z * 90.0) / 14.0, own);
    float spark = smoothstep(0.11, 0.03, fly) * step(0.45, own.x);
    paint = mix(paint, #fff0a0, spark);
    // Kept low and yellow, as red light this strong would turn pink
    shine = (#ff8800 * flame * 0.05) + (#ffa810 * core * 0.16) + (#ffc050 * spark * 0.6);
    rim = #ff8410 * (0.45 + (0.25 * roar.y));
    glow = (#ff6c08 * flame * 0.32) + (#ffa030 * spark * 0.4);`,
  cold: /* glsl */`
    // Black ice, with frost that creeps in over it from the edges, needle by needle, and draws back again
    float r = length(q), a = atan(q.y, q.x);
    float deep = dndCloud((dndDeep(16.0) / 26.0) + (side * 0.4)).x;
    paint = mix(#06264c, #2c84c0, smoothstep(0.25, 0.75, deep));
    // Cracks, some way down in it
    vec3 which;
    float crack = dndTiles((spot + dndShift(9.0) + (side.xy * 80.0)) / 21.0, which);
    paint = mix(paint, #9cdcf8, smoothstep(0.035, 0.0, crack) * 0.55 * which.x);
    float needle = dndNoise(vec3(cos(a) * 11.0, sin(a) * 11.0, (r * 1.3) + (side.x * 9.0))).x;
    float barb = dndNoise(vec3((cos(a) * 19.0) + (r * 5.0), (sin(a) * 19.0) - (r * 5.0), side.y * 9.0)).x;
    float reach = 0.92 + (0.24 * sin((time * 0.55) + (side.z * 6.28)));
    float grown = r + ((needle - 0.5) * 1.25) + ((barb - 0.5) * 0.45);
    float frost = smoothstep(reach, reach + 0.10, grown), thick = smoothstep(reach + 0.10, reach + 0.75, grown);
    vec3 rime = mix(#8cd0f0, #f8feff, max(thick, smoothstep(0.35, 0.75, barb)));
    paint = mix(paint, rime, frost * mix(0.68, 1.0, thick));
    paint = mix(paint, #ffffff, smoothstep(0.07, 0.0, abs(grown - reach - 0.03)) * 0.8);
    vec3 own;
    float fleck = dndSpeck((dndSpot + (dndUp * time * 5.0)) / 12.0, own);
    float twinkle = smoothstep(0.10, 0.02, fleck) * pow(0.5 + (0.5 * sin((time * 3.0) + (own.y * 6.28))), 3.0);
    paint = mix(paint, #ffffff, twinkle);
    shine = #a0e4ff * ((twinkle * 0.6) + (frost * 0.05));`,
  lightning: /* glsl */`
    // Bolts that jump across a storm, each gone as soon as it's there. It arcs all over when it hits something
    float cloud = dndCloud(vec3(spot / 21.0, (time * 0.16) + (side.x * 9.0))).x;
    paint = mix(#040a24, #24489c, smoothstep(0.25, 0.80, cloud));
    float bolt = 0.0, halo = 0.0, flash = 0.0;
    for ( int i = 0; i < 4; i++ ) {
      float n = float(i), beat = (time * (0.75 + (n * 0.13))) + (n * 0.37) + side.y, turn = floor(beat), t = fract(beat);
      vec3 own = dndHash(vec3(turn, n, side.z * 50.0));
      float life = smoothstep(0.0, 0.03, t) * smoothstep(0.50, 0.12, t);
      if ( i == 3 ) life = max(life * 0.4, dndHit);
      if ( life < 0.01 ) continue;
      vec2 p = dndTurn(spot - ((own.xy - 0.5) * 34.0), own.z * 6.28);
      // It shifts a few times while it's there
      float jolt = floor(t * 14.0) + (own.x * 90.0);
      float bent = ((dndNoise(vec3(p.x / 13.0, jolt * 0.31, n)).x - 0.5) * 24.0) + ((dndNoise(vec3(p.x / 3.6, jolt, n + 5.0)).x - 0.5) * 8.0);
      float off = abs(p.y - bent);
      // A fork that leaves it part of the way along
      float fork = abs(p.y - bent - (max(p.x - ((own.y - 0.5) * 30.0), 0.0) * 0.75) - ((dndNoise(vec3(p.x / 4.0, jolt, n + 9.0)).x - 0.5) * 7.0));
      off = min(off, fork + 0.5 + (step(p.x, (own.y - 0.5) * 30.0) * 90.0));
      bolt = max(bolt, smoothstep(1.25, 0.35, off) * life);
      halo += exp(-off / 5.0) * life;
      flash += life * 0.25;
    }
    paint = mix(paint, #4c90ff, clamp((halo * 0.45) + (flash * cloud * 0.35), 0.0, 0.8));
    paint = mix(paint, #f4fcff, bolt);
    shine = (#70b8ff * bolt * 0.9) + (#2868ff * min(halo, 1.5) * 0.22);
    rim = #3c88ff * (0.35 + (0.65 * min(flash * 2.0, 1.0)));
    glow = (#58a8ff * bolt * 0.7) + (#2860ff * min(halo, 1.0) * 0.14);`,
  thunder: /* glsl */`
    // What sound does to sand on a drum: it runs to where the skin is still, and draws a new figure for every note. A knock scatters it
    float beat = (time * 0.42) + (side.x * 3.0), turn = floor(beat), t = fract(beat);
    vec3 was = dndHash(vec3(turn - 1.0, side.y * 50.0, 1.0)), now = dndHash(vec3(turn, side.y * 50.0, 1.0));
    float ease = smoothstep(0.0, 0.30, t), n = mix(1.0 + (2.2 * was.x), 1.0 + (2.2 * now.x), ease), m = mix(3.4 + (2.4 * was.y), 3.4 + (2.4 * now.y), ease);
    vec2 p = q * 1.75;
    float wave = (cos(n * p.x) * cos(m * p.y)) - (cos(m * p.x) * cos(n * p.y) * (now.z < 0.5 ? 1.0 : -1.0));
    float jump = max(smoothstep(0.30, 0.0, t) * smoothstep(0.0, 0.03, t), dndHit);
    float grain = dndNoise(vec3((spot * 1.35) + (floor(time * 18.0) * jump * 3.7), side.z * 9.0)).x;
    // The skin, that darkens where it's shaking
    float cloud = dndCloud(vec3(spot / 24.0, side.z * 9.0)).x;
    paint = mix(#10383c, #2c7478, cloud) * mix(1.0, 0.72, smoothstep(0.2, 1.4, abs(wave)));
    paint += #307880 * 0.35 * abs(wave) * (0.5 + (0.5 * sin(time * 40.0))) * jump;
    float wide = mix(0.15, 0.62, jump), sand = smoothstep(wide + 0.10, wide * 0.35, abs(wave) + ((grain - 0.5) * mix(0.32, 1.5, jump)));
    paint = mix(paint, mix(#c89c58, #fff0c8, grain), sand * mix(0.95, 0.70, jump));
    // And the clap itself, going out
    float clap = smoothstep(0.16, 0.0, abs(length(q) - (t * 6.0))) * smoothstep(0.35, 0.0, t);
    paint = mix(paint, #e8ffff, clap * 0.6);
    shine = #a0f0f0 * ((clap * 0.25) + (dndHit * 0.12));`,
  acid: /* glsl */`
    // Bright green acid, eating its way through a sheet of dark metal. It fizzes at the edges, and bubbles come up through it
    vec2 p = spot + (side.xy * 60.0);
    vec3 cloud = dndCloud(vec3(p / 19.0, 3.0) + vec3(0.0, time * 0.05, time * 0.07));
    float fine = dndNoise(vec3(p / 3.2, time * 0.6)).x, depth = cloud.x + ((fine - 0.5) * 0.10) - 0.44;
    float eaten = smoothstep(0.0, 0.025, depth);
    float brushed = dndNoise(vec3(p.x / 11.0, p.y * 1.3, 2.0)).x;
    paint = mix(#20241c, #5c6450, brushed);
    // Metal that's next to go has turned yellow and pitted
    paint = mix(paint, #8c8c18, smoothstep(-0.13, 0.0, depth) * mix(0.35, 0.95, fine));
    vec3 pool = mix(#d8ff20, #58a808, smoothstep(0.02, 0.22, depth));
    pool *= 0.86 + (0.28 * dndNoise(vec3(p / 7.0, time * 0.45)).y);
    paint = mix(paint, pool, eaten);
    float fizz = smoothstep(0.035, 0.0, abs(depth - 0.012)) * mix(0.5, 1.0, fine);
    paint = mix(paint, #fbffb8, fizz);
    // Bubbles, that swell and burst
    vec3 which;
    vec2 at = dndPlace(p + vec2(0.0, -time * 1.5), 13.0, which);
    float grown = fract((time * 0.45) + which.z), size = 0.62 * smoothstep(0.0, 0.85, grown) * mix(0.5, 1.0, which.x);
    float skin = smoothstep(0.16, 0.03, abs(length(at) - size)) * smoothstep(1.0, 0.92, grown) * eaten;
    float wink = smoothstep(0.17, 0.06, length(at - vec2(-size * 0.4, size * 0.4))) * smoothstep(1.0, 0.92, grown) * eaten * step(0.2, size);
    paint = mix(paint, #f4ff90, skin * 0.8);
    paint = mix(paint, #ffffff, wink);
    shine = #a0f010 * ((eaten * 0.16) + (fizz * 0.45) + (skin * 0.18));
    rim = #98e010 * 0.8;
    glow = #90f010 * ((eaten * 0.16) + (fizz * 0.35));`,
  poison: /* glsl */`
    // Violet fumes, folding over and over with something green in them. Look for long enough, and there's a skull
    vec2 p = spot + (side.xy * 60.0);
    vec3 fold = dndNoise(vec3(p / 25.0, time * 0.13)) - 0.5;
    vec2 curl = p + (dndTurn(fold.xy, 1.2) * 46.0) - vec2(0.0, time * 4.0);
    vec3 fume = dndCloud(vec3(curl / 15.0, (time * 0.12) + (side.z * 9.0)));
    float band = 0.5 + (0.5 * sin((fume.x * 17.0) + (fold.z * 9.0)));
    paint = mix(#1c0634, #8430c8, smoothstep(0.2, 0.95, band));
    paint = mix(paint, #d090ff, smoothstep(0.86, 1.0, band) * 0.6);
    float bile = smoothstep(0.52, 0.72, fume.y);
    paint = mix(paint, mix(#207030, #60d848, band), bile * 0.85);
    vec3 which;
    vec2 at = dndPlace(spot + (fold.xy * 7.0) + (side.yz * 90.0), 38.0, which);
    // It comes up out of the fumes, and goes back
    float rise = smoothstep(-0.1, 0.75, sin((time * 0.6) + (which.z * 6.28)));
    float skull = dndIcon(@death-skull, dndTurn(at, (which.x - 0.5) * 0.8) * mix(1.25, 1.0, rise)) * rise;
    paint = mix(paint, mix(#b8f890, #f0ffd8, fume.x), skull * mix(0.55, 0.95, fume.z));
    vec3 own;
    float bead = dndSpeck((dndDeep(5.0) - (dndUp * time * 6.0)) / 11.0, own);
    paint = mix(paint, #a0ff70, smoothstep(0.03, 0.0, abs(bead - 0.09 - (own.x * 0.06))) * step(0.5, own.y) * 0.8);
    shine = (#68e040 * bile * 0.08) + (#a0f870 * skull * 0.14);`,

  /* ---- Magic ---- */
  force: /* glsl */`
    // Nothing but magic, shoved hard: a shield of small panes, that lights up wherever a push goes through it
    vec2 cell;
    float edge = dndHexes((spot + (side.xy * 50.0)) / 11.5, cell);
    vec3 own = dndHash(vec3(cell, side.z * 50.0));
    float r = length(q), core = dndCore(46.0), push = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float t = fract((time * 0.33) + (float(i) * 0.5) + (side.x * 0.4));
      push += smoothstep(0.50, 0.0, abs(r - (t * 2.7) + (own.x * 0.22))) * smoothstep(1.0, 0.45, t);
    }
    push = min(push + (dndHit * 1.2), 1.6);
    float idle = 0.5 + (0.5 * sin((time * 0.9) + (own.y * 6.28)));
    paint = mix(#22063c, #7418a4, (core * 0.55) + (idle * 0.28));
    paint = mix(paint, #f070ff, min(push, 1.0) * mix(0.50, 0.85, own.z) * smoothstep(0.02, 0.16, edge));
    float line = smoothstep(0.065, 0.02, edge);
    paint = mix(paint, #ffc8ff, line * mix(0.38, 1.0, min(push, 1.0)));
    shine = #d840ff * ((push * 0.32) + (line * 0.22) + (core * 0.10));
    rim = #e060ff * (0.6 + (0.4 * min(push, 1.0)));
    glow = #c838ff * ((push * 0.32) + (line * 0.10));`,
  necrotic: /* glsl */`
    // Skin that's withered black, and what's left of the life in it going out by the cracks. Dead hands come up for the rest
    vec2 p = spot + (side.xy * 70.0);
    vec2 crept = p + ((dndNoise(vec3(p / 8.0, 2.0)).xy - 0.5) * 8.0);
    vec3 which, small;
    float crack = dndTiles(crept / 21.0, which), fine = dndTiles(crept / 8.0, small);
    float hide = dndCloud(vec3(p / 7.0, side.z * 9.0)).x;
    paint = mix(#060807, #2c3430, hide) * mix(0.72, 1.12, smoothstep(0.0, 0.2, fine));
    // It ebbs along them, and never gets as far as it did
    float life = smoothstep(0.42, 0.75, dndNoise(vec3(p / 17.0, time * 0.38)).x);
    float vein = smoothstep(0.050, 0.008, crack), stain = exp(-crack * 13.0);
    paint = mix(paint, #020302, smoothstep(0.075, 0.03, crack) * 0.9);
    paint = mix(paint, mix(#28483c, #a0f0b8, life), vein);
    paint += #1c5c40 * stain * life * 0.55;
    vec3 whose;
    vec2 at = dndPlace(spot + (side.yz * 90.0), 40.0, whose);
    float t = fract((time * 0.17) + whose.y), out_ = smoothstep(0.0, 0.35, t) * smoothstep(1.0, 0.72, t);
    at = dndTurn(at, (whose.x - 0.5) * 1.6) + vec2(sin((time * 2.1) + (whose.z * 6.28)) * 0.04, 0.35 * (1.0 - out_));
    float hand = dndIcon(whose.z < 0.5 ? @skeletal-hand : @shadow-grasp, at) * out_;
    paint = mix(paint, mix(#6c8878, #c8e0cc, hide), hand * 0.85);
    shine = #48e098 * ((vein * life * 0.45) + (stain * life * 0.07) + (hand * 0.03));`,
  radiant: /* glsl */`
    // The sun coming up behind each number, too bright to look at for long, and gold dust hanging in the light
    float r = length(q), a = atan(q.y, q.x);
    float broad = 0.5 + (0.5 * sin((a * 9.0) + (time * 0.32) + (side.x * 6.28)));
    float thin = 0.5 + (0.5 * sin((a * 23.0) - (time * 0.47) + (side.y * 6.28)));
    float breath = 0.5 + (0.5 * sin((time * 1.1) + (side.z * 6.28)));
    float ray = smoothstep(0.35, 0.85, (broad * 0.68) + (thin * 0.32)) * smoothstep(0.42, 0.78, r);
    float pearl = dndCloud(vec3(spot / 22.0, time * 0.10)).x;
    paint = mix(#e89c20, #ffdc78, smoothstep(0.25, 0.75, pearl));
    paint = mix(paint, #fffaea, max(ray * 0.88, smoothstep(0.98, 0.30, r)));
    // Haloes, one inside the other
    float ring = smoothstep(0.045, 0.012, abs(r - 0.84 - (0.02 * breath))), outer = smoothstep(0.030, 0.008, abs(r - 1.10 + (0.02 * breath)));
    paint = mix(paint, #b86808, max(ring, outer * 0.8));
    vec3 own;
    float mote = dndSpeck((dndSpot - (dndUp * time * 4.0)) / 12.0, own);
    float dust = smoothstep(0.10, 0.03, mote) * step(0.4, own.x) * (0.5 + (0.5 * sin((time * 2.6) + (own.y * 6.28))));
    paint = mix(paint, #ffffff, dust);
    shine = #ffc040 * ((ray * mix(0.05, 0.13, breath)) + (dust * 0.4));
    rim = #ffc850 * mix(0.8, 1.1, breath);
    glow = #ffb838 * ((ray * 0.22) + (dust * 0.4));`,
  psychic: /* glsl */`
    // A thought that isn't yours. Pink rings close in and bend out of shape, and every so often it all snaps to somewhere else
    float beat = (time * 0.38) + side.x, t = fract(beat);
    vec3 own = dndHash(vec3(floor(beat), side.y * 50.0, 7.0));
    float snap = smoothstep(0.10, 0.0, t) + smoothstep(0.96, 1.0, t);
    vec2 bent = (dndNoise(vec3((q * 1.5) + (own.xy * 9.0), time * 0.30)).xy - 0.5) * mix(0.95, 1.9, snap);
    vec2 p = q + bent;
    // It tears sideways as it goes
    p.x += (step(0.5, dndHash(vec3(floor(q.y * 7.0), floor(time * 9.0), 3.0)).x) - 0.5) * 0.35 * snap;
    float r = length(p), a = atan(p.y, p.x), arms = own.z < 0.5 ? 1.0 : -2.0;
    float wave = sin((r * 15.0) + (a * arms) + (time * 3.2)), line = smoothstep(-0.15, 0.55, wave);
    float mist = dndCloud(vec3(spot / 18.0, time * 0.2)).x;
    paint = mix(#3c0438, #c01078, mist);
    paint = mix(paint, mix(#ff3ca0, #ffb0e0, smoothstep(0.55, 1.0, wave)), line * 0.85);
    // A second wave, out of step with it, in the colour you see when you shut your eyes
    float ghost = smoothstep(0.72, 0.98, sin((length(p + (bent * 0.6)) * 15.0) - (a * arms) + (time * 2.1)));
    paint = mix(paint, #58f0ff, ghost * 0.70);
    paint = mix(paint, #ffb0e0, snap * 0.12);
    shine = (#ff2c98 * line * 0.24) + (#38e0ff * ghost * 0.22);
    rim = #ff48b0 * mix(0.7, 1.1, line);
    glow = (#ff2c98 * line * 0.22) + (#38d8ff * ghost * 0.15);`
};

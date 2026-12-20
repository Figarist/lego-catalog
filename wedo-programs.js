// Sample LEGO WeDo 2.0 / Scratch 3.0 programs (580 models: 100% of Smarthub-equipped catalog — all 25 motorized categories complete; 2 non-Smarthub models excluded).
// Written in native Scratch 3.0 WeDo 2.0 syntax (Scratch Hue 0-100, [motor v], [< v], no :: wedo overrides).
// wedo-blocks.js renders localized SVGs (uk/en/ru/pl/ko) and generates direct pyScratch + .sb3 links.
const WEDO_PROGRAMS = {
  // ===== HOLIDAY (13) =====
  "vizok-santy": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (60)
forever
  turn [motor v] on for (1.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.5) seconds
  set [motor v] direction to [this way v]
end`
  },
  "lyzhnyk-santa": {
    code: `when green flag clicked
set [motor v] power to (70)
forever
  turn [motor v] on for (1) seconds
  set light color to (66)
  wait (0.3) seconds
  set light color to (0)
end`
  },
  "litaiuchyi-santa": {
    code: `when green flag clicked
set [motor v] power to (55)
turn [motor v] on
forever
  set light color to (0)
  wait (0.5) seconds
  set light color to (33)
  wait (0.5) seconds
end`
  },
  "novorichna-yalynka": {
    code: `when green flag clicked
set [motor v] power to (45)
turn [motor v] on
forever
  repeat (6)
    set light color to (66)
    wait (0.4) seconds
    set light color to (33)
    wait (0.4) seconds
    set light color to (0)
    wait (0.4) seconds
  end
  play note (60) for (0.4) beats
  play note (64) for (0.4) beats
  play note (67) for (0.6) beats
end`
  },
  "novorichnyi-ekspres": {
    code: `when green flag clicked
set [motor v] power to (75)
set light color to (33)
turn [motor v] on

when distance [< v] (20)
turn [motor v] off
set light color to (0)
play note (72) for (0.5) beats
wait (2) seconds
set light color to (33)
turn [motor v] on`
  },
  "novorichnyi-parovoz": {
    code: `when green flag clicked
set [motor v] power to (65)
turn [motor v] on
forever
  set light color to (0)
  wait (0.6) seconds
  set light color to (18)
  wait (0.6) seconds
end`
  },
  "olen-rudolf": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (50)
forever
  if <(distance) < (25)> then
    turn [motor v] on for (2) seconds
    play note (67) for (0.3) beats
  end
end`
  },
  "olen-sven": {
    code: `when green flag clicked
set [motor v] power to (60)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  wait (0.3) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.2) seconds
end`
  },
  "santa-klaus": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (45)
forever
  turn [motor v] on for (1) seconds
  play note (60) for (0.3) beats
  play note (67) for (0.5) beats
  wait (0.5) seconds
end`
  },
  "fabryka-santy": {
    code: `when green flag clicked
set [motor v] power to (50)
turn [motor v] on
forever
  if <(distance) < (15)> then
    turn [motor v] off
    set light color to (33)
    wait (1) seconds
    set light color to (66)
    turn [motor v] on
  end
end`
  },
  "olen-rudolf-2": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (55)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "novorichna-yalynka-2": {
    code: `when green flag clicked
set [motor v] power to (45)
turn [motor v] on
forever
  set light color to (33)
  wait (0.5) seconds
  set light color to (0)
  wait (0.5) seconds
end`
  },
  "novorichna-yalynka-3": {
    code: `when green flag clicked
set [motor v] power to (45)
forever
  turn [motor v] on for (2) seconds
  set light color to (66)
  wait (0.4) seconds
  set light color to (18)
end`
  },

  // ===== ROBOTS (30) =====
  "at-at": {
    code: `when green flag clicked
set [motor v] power to (60)
set light color to (66)
forever
  turn [motor v] on for (2) seconds
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (0)
    wait (1) seconds
    set light color to (66)
  end
end`
  },
  "at-st-na-shyrokykh-lapakh": {
    code: `when green flag clicked
set [motor v] power to (65)
set [motor v] direction to [this way v]
turn [motor v] on
forever
  if <(distance) < (18)> then
    set light color to (0)
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.5) seconds
    set [motor v] direction to [this way v]
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "r2d2-z-kupolom": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (50)
forever
  turn [motor v] on for (1) seconds
  play note (76) for (0.2) beats
  play note (80) for (0.2) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
  set [motor v] direction to [this way v]
end`
  },
  "anihiliator": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (100)
forever
  if <(distance) < (25)> then
    turn [motor v] on for (2) seconds
  else
    turn [motor v] off
  end
end`
  },
  "bozhevilnyi-smitnyk": {
    code: `when green flag clicked
set [motor v] power to (70)
forever
  if <(distance) < (15)> then
    set light color to (33)
    turn [motor v] on for (0.8) seconds
    wait (2) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.8) seconds
    set [motor v] direction to [this way v]
  end
end`
  },
  "droideka": {
    code: `when green flag clicked
set [motor v] power to (85)
set light color to (0)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "zalizna-liudyna": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (55)
forever
  if <(distance) < (20)> then
    set light color to (0)
    turn [motor v] on for (1) seconds
  else
    set light color to (66)
  end
end`
  },
  "poverny": {
    code: `when green flag clicked
set [motor v] power to (50)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1) seconds
  wait (0.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
  wait (0.5) seconds
end`
  },
  "robot-atlas": {
    code: `when green flag clicked
set [motor v] power to (60)
set light color to (66)
turn [motor v] on

when distance [< v] (20)
turn [motor v] off
set light color to (0)`
  },
  "robot-spot": {
    code: `when green flag clicked
set [motor v] power to (70)
forever
  turn [motor v] on for (2) seconds
  wait (0.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
  set [motor v] direction to [this way v]
end`
  },
  "robot-na-vizku": {
    code: `when green flag clicked
set [motor v] power to (75)
turn [motor v] on

when distance [< v] (15)
turn [motor v] off
play note (55) for (0.4) beats`
  },
  "robot-hitaryst": {
    code: `when green flag clicked
set [motor v] power to (45)
turn [motor v] on
forever
  play note (60) for (0.3) beats
  play note (64) for (0.3) beats
  play note (67) for (0.3) beats
  play note (64) for (0.3) beats
end`
  },
  "tankbot": {
    code: `when green flag clicked
set [motor v] power to (80)
set light color to (33)
set [motor v] direction to [this way v]
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (0)
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.5) seconds
    set [motor v] direction to [this way v]
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "krokuiuchyi-robot-z-antenamy": {
    code: `when green flag clicked
set [motor v] power to (65)
turn [motor v] on for (4) seconds
set light color to (18)
turn [motor v] off`
  },
  "robo-ruka-z-shesterniamy": {
    code: `when tilted [up v]
set [motor v] direction to [this way v]
set [motor v] power to (45)
turn [motor v] on for (0.6) seconds

when tilted [down v]
set [motor v] direction to [that way v]
set [motor v] power to (45)
turn [motor v] on for (0.6) seconds`
  },
  "kvadratnyi-krokuiuchyi-robot": {
    code: `when green flag clicked
set [motor v] power to (60)
forever
  turn [motor v] on for (2) seconds
  wait (0.4) seconds
end`
  },
  "plaska-robo-ruka": {
    code: `when green flag clicked
set [motor v] power to (45)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.8) seconds
  wait (0.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.8) seconds
end`
  },
  "robo-ruka-z-knopkoiu": {
    code: `when green flag clicked
set [motor v] power to (50)
forever
  if <(distance) < (12)> then
    turn [motor v] on for (0.7) seconds
    set [motor v] direction to [that way v]
    wait (1) seconds
    turn [motor v] on for (0.7) seconds
    set [motor v] direction to [this way v]
  end
end`
  },
  "krokuiuchyi-robot-iz-synimy-nohamy": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (65)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "krokuiuchyi-robot-z-velykymy-stupniamy": {
    code: `when green flag clicked
set [motor v] power to (55)
forever
  turn [motor v] on for (2) seconds
  if <(distance) < (20)> then
    turn [motor v] off
    wait (1.5) seconds
  end
end`
  },
  "krokuiuchyi-robot-z-pomaranchevymy-rukamy": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (60)
turn [motor v] on for (4) seconds`
  },
  "android-na-kolesakh": {
    code: `when green flag clicked
set [motor v] power to (70)
turn [motor v] on

when distance [< v] (20)
turn [motor v] off
set light color to (0)`
  },
  "khudyi-krokuiuchyi-robot": {
    code: `when green flag clicked
set [motor v] power to (55)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "yaitsebot-na-rami": {
    code: `when green flag clicked
set [motor v] power to (45)
turn [motor v] on for (5) seconds
turn [motor v] off`
  },
  "velyka-robo-ruka": {
    code: `when tilted [left v]
set [motor v] direction to [this way v]
set [motor v] power to (50)
turn [motor v] on for (0.8) seconds

when tilted [right v]
set [motor v] direction to [that way v]
set [motor v] power to (50)
turn [motor v] on for (0.8) seconds`
  },
  "manipuliator-sortuvalnyk": {
    code: `when green flag clicked
set [motor v] power to (45)
forever
  if <(distance) < (10)> then
    set light color to (33)
    turn [motor v] on for (1) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (1) seconds
    set [motor v] direction to [this way v]
  end
end`
  },
  "plaskyi-robot-sumoist": {
    code: `when green flag clicked
set [motor v] power to (100)
set light color to (0)
forever
  if <(distance) < (30)> then
    turn [motor v] on for (1.5) seconds
  else
    turn [motor v] off
  end
end`
  },
  "vysokyi-krokuiuchyi-robot": {
    code: `when green flag clicked
set [motor v] power to (60)
turn [motor v] on for (4) seconds
turn [motor v] off`
  },
  "krokuiuchyi-robot-z-vukhamy": {
    code: `when green flag clicked
set [motor v] power to (60)
set light color to (18)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "valli-na-kolesakh": {
    code: `when green flag clicked
set [motor v] power to (65)
set [motor v] direction to [this way v]
turn [motor v] on
forever
  if <(distance) < (18)> then
    turn [motor v] off
    play note (69) for (0.2) beats
    play note (72) for (0.3) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (1) seconds
    set [motor v] direction to [this way v]
    turn [motor v] on
  end
end`
  },

  // ===== DINOSAURS (24/24) =====
  "ankilozavr": {
    code: `when green flag clicked
set [motor v] power to (65)
forever
  if <(distance) < (25)> then
    set light color to (0)
    turn [motor v] on for (1.5) seconds
  else
    set light color to (33)
    turn [motor v] off
  end
end`
  },
  "artroplevra": {
    code: `when green flag clicked
set [motor v] power to (70)
set light color to (33)
turn [motor v] on for (4) seconds
turn [motor v] off`
  },
  "hodzilla": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (75)
forever
  turn [motor v] on for (1.5) seconds
  play note (48) for (0.5) beats
  wait (0.4) seconds
end`
  },
  "holova-dynozavra": {
    code: `when green flag clicked
set [motor v] power to (50)
forever
  if <(distance) < (15)> then
    set light color to (0)
    turn [motor v] on for (0.6) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.6) seconds
    set [motor v] direction to [this way v]
  end
end`
  },
  "dynozavr": {
    code: `when green flag clicked
set [motor v] power to (60)
turn [motor v] on for (3) seconds
play note (50) for (0.4) beats
turn [motor v] off`
  },
  "dimetrodon": {
    code: `when green flag clicked
set [motor v] power to (65)
set light color to (33)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "zauropod-z-dovhoiu-shyieiu": {
    code: `when green flag clicked
set [motor v] power to (45)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1) seconds
  wait (0.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
end`
  },
  "mehanevra": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (85)
forever
  turn [motor v] on for (1.2) seconds
  set light color to (33)
  wait (0.3) seconds
  set light color to (50)
end`
  },
  "miolaniia": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (45)
turn [motor v] on
forever
  if <(distance) < (18)> then
    turn [motor v] off
    set light color to (10)
    wait (2) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "nevidomyi-dynozavr": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (55)
turn [motor v] on
forever
  if <(distance) < (22)> then
    set light color to (0)
    play note (48) for (0.3) beats
    play note (43) for (0.4) beats
    set [motor v] power to (85)
    wait (1.5) seconds
    set [motor v] power to (55)
    set light color to (33)
  end
end`
  },
  "parazaurolof": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (55)
forever
  turn [motor v] on for (2) seconds
  turn [motor v] off
  set light color to (33)
  play note (55) for (0.3) beats
  play note (62) for (0.5) beats
  play note (58) for (0.4) beats
  wait (0.5) seconds
  set light color to (18)
end`
  },
  "pleziozavr": {
    code: `when green flag clicked
set [motor v] power to (55)
forever
  set light color to (50)
  turn [motor v] on for (1.8) seconds
  set light color to (66)
  wait (0.4) seconds
end`
  },
  "pteranodon": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (65)
turn [motor v] on

when tilted [down v]
set light color to (18)
set [motor v] power to (95)
wait (1.5) seconds
set [motor v] power to (65)
set light color to (50)`
  },
  "pterodaktyl-na-pidstavtsi": {
    code: `when green flag clicked
set light color to (66)
forever
  set [motor v] power to (55)
  turn [motor v] on for (2) seconds
  set light color to (50)
  set [motor v] power to (80)
  turn [motor v] on for (1.5) seconds
  set light color to (66)
end`
  },
  "stehozavr": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (50)
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (0)
    set [motor v] power to (85)
    repeat (2)
      set [motor v] direction to [this way v]
      turn [motor v] on for (0.5) seconds
      set [motor v] direction to [that way v]
      turn [motor v] on for (0.5) seconds
    end
    set [motor v] direction to [this way v]
    set [motor v] power to (50)
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "tekhnozavr": {
    code: `when green flag clicked
set light color to (50)
play note (64) for (0.2) beats
play note (67) for (0.2) beats
play note (72) for (0.3) beats
set [motor v] power to (65)
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (80)
    set [motor v] power to (95)
    wait (1.2) seconds
    set [motor v] power to (65)
    set light color to (50)
  end
end`
  },
  "tyranozavr-z-blakytnoiu-holovoiu": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (60)
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (0)
    play note (45) for (0.3) beats
    play note (41) for (0.5) beats
    set [motor v] power to (90)
    turn [motor v] on for (1.2) seconds
    set [motor v] power to (60)
    set light color to (66)
    turn [motor v] on
  end
end`
  },
  "trytseratops": {
    code: `when green flag clicked
set light color to (33)
forever
  if <(distance) < (25)> then
    set light color to (0)
    set [motor v] direction to [this way v]
    set [motor v] power to (90)
    turn [motor v] on for (2) seconds
    wait (0.4) seconds
    set light color to (18)
    set [motor v] direction to [that way v]
    set [motor v] power to (50)
    turn [motor v] on for (1.5) seconds
    set light color to (33)
  end
end`
  },
  "krokuiuchyi-tyranozavr": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (70)
forever
  turn [motor v] on for (1.5) seconds
  play note (43) for (0.3) beats
  wait (0.3) seconds
end`
  },
  "krokuiuchyi-zauropod": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (45)
forever
  turn [motor v] on for (3) seconds
  turn [motor v] off
  wait (1) seconds
end`
  },
  "drakon-na-rami": {
    code: `when green flag clicked
set [motor v] power to (65)
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (0)
    play note (46) for (0.4) beats
    set [motor v] power to (95)
    wait (1.5) seconds
    set [motor v] power to (65)
  else
    set light color to (10)
    wait (0.3) seconds
    set light color to (18)
    wait (0.3) seconds
  end
end`
  },
  "krokuiuchyi-drakon": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (65)
turn [motor v] on

when distance [< v] (20)
set light color to (0)
play note (48) for (0.3) beats
play note (44) for (0.4) beats
set [motor v] power to (90)
wait (1.5) seconds
set [motor v] power to (65)
set light color to (10)`
  },
  "pterodaktyl-z-motorom-zverkhu": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (18)
    set [motor v] power to (85)
    wait (1.5) seconds
    set [motor v] power to (60)
    set light color to (50)
  end
end`
  },

  // ===== OFFICIAL LEGO WEDO 2.0 MODELS (39/39) =====
  "mailo-naukovyi-vsiudykhid": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
set [motor v] direction to [this way v]
turn [motor v] on for (2.5) seconds
set [motor v] power to (85)
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "mailo-z-datchykom-peremishchennia-speredu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
turn [motor v] on

when distance [< v] (20)
turn [motor v] off
set light color to (0)
play note (72) for (0.4) beats`
  },
  "mailo-z-datchykom-peremishchennia-znyzu": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (55)
turn [motor v] on
wait until <(distance) < (15)>
turn [motor v] off
set light color to (18)
play note (64) for (0.3) beats
play note (72) for (0.4) beats`
  },
  "mailo-z-datchykom-nakhylu": {
    code: `when tilted [up v]
set light color to (33)
set [motor v] direction to [this way v]
set [motor v] power to (65)
turn [motor v] on

when tilted [down v]
set light color to (0)
turn [motor v] off`
  },
  "mailo-spilna-robota": {
    code: `when green flag clicked
set light color to (18)
play note (60) for (0.3) beats
wait (0.5) seconds
set light color to (33)
set [motor v] power to (75)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "puholovok": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (55)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.7) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.7) seconds
end`
  },
  "ravlyk-likhtaryk": {
    code: `when green flag clicked
forever
  set light color to (18)
  wait (0.8) seconds
  set light color to (33)
  wait (0.8) seconds
  set light color to (50)
  wait (0.8) seconds
  set light color to (80)
  wait (0.8) seconds
end`
  },
  "ventyliator-na-khrestovyni": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (50)
turn [motor v] on for (2) seconds
set [motor v] power to (75)
turn [motor v] on for (2) seconds
set [motor v] power to (100)
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "suputnyk": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (45)
forever
  turn [motor v] on for (3) seconds
  set [motor v] direction to [reverse v]
  wait (0.5) seconds
end`
  },
  "robot-shpyhun": {
    code: `when green flag clicked
set light color to (33)
forever
  if <(distance) < (25)> then
    set light color to (0)
    play note (79) for (0.2) beats
    play note (72) for (0.2) beats
    wait (0.3) seconds
  else
    set light color to (33)
  end
end`
  },
  "robot-shcho-tiahne": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (60)
turn [motor v] on for (1.5) seconds
set [motor v] power to (85)
turn [motor v] on for (1.5) seconds
set [motor v] power to (100)
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "honochnyi-avtomobil-z-bilym-kuzovom": {
    code: `when green flag clicked
set light color to (0)
wait (0.6) seconds
set light color to (18)
wait (0.6) seconds
set light color to (33)
set [motor v] power to (95)
turn [motor v] on
wait until <(distance) < (18)>
turn [motor v] off
set light color to (66)`
  },
  "zemletrus": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (50)
turn [motor v] on for (2) seconds
set light color to (10)
set [motor v] power to (75)
turn [motor v] on for (2) seconds
set light color to (0)
set [motor v] power to (100)
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "kvitka-ta-bdzhola": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (50)
turn [motor v] on
forever
  if <(distance) < (15)> then
    turn [motor v] off
    set light color to (33)
    play note (67) for (0.3) beats
    wait (2) seconds
    set light color to (18)
    turn [motor v] on
  end
end`
  },
  "shliuz": {
    code: `when tilted [up v]
set light color to (50)
set [motor v] direction to [this way v]
set [motor v] power to (55)
turn [motor v] on for (1.2) seconds

when tilted [down v]
set light color to (0)
set [motor v] direction to [that way v]
set [motor v] power to (55)
turn [motor v] on for (1.2) seconds`
  },
  "vertolit-z-bilymy-lopatiamy": {
    code: `when tilted [up v]
set light color to (33)
set [motor v] direction to [this way v]
set [motor v] power to (85)
turn [motor v] on for (2.5) seconds

when tilted [down v]
set light color to (18)
set [motor v] direction to [that way v]
set [motor v] power to (55)
turn [motor v] on for (1.5) seconds`
  },
  "samoskyd-z-vantazhem": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (65)
set [motor v] direction to [this way v]
turn [motor v] on for (1.5) seconds
wait (1) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "misiatsekhid": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (65)
set [motor v] direction to [this way v]
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (0)
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set [motor v] direction to [this way v]
    set light color to (50)
    turn [motor v] on
  end
end`
  },
  "robo-ruka-z-oblychchiam": {
    code: `when tilted [left v]
set light color to (66)
set [motor v] direction to [this way v]
set [motor v] power to (50)
turn [motor v] on for (0.8) seconds

when tilted [right v]
set light color to (80)
set [motor v] direction to [that way v]
set [motor v] power to (50)
turn [motor v] on for (0.8) seconds`
  },
  "syhnalizatsiia": {
    code: `when green flag clicked
set light color to (33)

when distance [< v] (25)
repeat (5)
  set light color to (0)
  play note (84) for (0.2) beats
  set light color to (66)
  play note (72) for (0.2) beats
end
set light color to (33)`
  },
  "konveier": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (55)
turn [motor v] on
forever
  if <(distance) < (12)> then
    turn [motor v] off
    set light color to (18)
    play note (64) for (0.3) beats
    wait (1.5) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "lift-na-trosi": {
    code: `when tilted [up v]
set light color to (33)
set [motor v] direction to [this way v]
set [motor v] power to (60)
turn [motor v] on for (1.5) seconds

when tilted [down v]
set light color to (10)
set [motor v] direction to [that way v]
set [motor v] power to (50)
turn [motor v] on for (1.5) seconds`
  },
  "dzhoistyk": {
    code: `when tilted [up v]
set light color to (33)
set [motor v] direction to [this way v]
set [motor v] power to (75)
turn [motor v] on

when tilted [down v]
set light color to (10)
set [motor v] direction to [that way v]
set [motor v] power to (75)
turn [motor v] on

when tilted [left v]
set light color to (0)
turn [motor v] off`
  },
  "vazhil": {
    code: `when green flag clicked
set [motor v] power to (55)
repeat (4)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.8) seconds
  wait (0.4) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.8) seconds
  wait (0.4) seconds
end`
  },
  "vyhyn": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (50)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
end`
  },
  "zakhoplennia": {
    code: `when green flag clicked
set [motor v] power to (55)
forever
  if <(distance) < (14)> then
    set light color to (0)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.7) seconds
    wait (1.5) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.7) seconds
    set light color to (33)
  end
end`
  },
  "kolyvannia": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (55)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.6) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.6) seconds
end`
  },
  "kotushka": {
    code: `when green flag clicked
set [motor v] power to (60)
set [motor v] direction to [this way v]
turn [motor v] on for (2.5) seconds
wait (0.8) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "nakhyl": {
    code: `when tilted [any v]
set light color to (18)
set [motor v] power to (60)
turn [motor v] on for (1) seconds
set light color to (33)`
  },
  "obertannia-dryl": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (90)
set [motor v] direction to [this way v]
turn [motor v] on for (2) seconds
wait (0.5) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "povorot-mashyna": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (70)
set [motor v] direction to [this way v]
turn [motor v] on for (2) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "poshtovkh": {
    code: `when green flag clicked
set [motor v] power to (75)
forever
  if <(distance) < (16)> then
    set light color to (0)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.8) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.8) seconds
    set light color to (33)
  end
end`
  },
  "rukh": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
turn [motor v] on for (2) seconds
wait (0.6) seconds
set [motor v] direction to [reverse v]
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "tral": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (55)
turn [motor v] on for (4) seconds
set [motor v] direction to [reverse v]
turn [motor v] on for (4) seconds
turn [motor v] off`
  },
  "khodba": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
forever
  turn [motor v] on for (2) seconds
  wait (0.4) seconds
end`
  },
  "yizda": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (75)
turn [motor v] on
wait until <(distance) < (20)>
turn [motor v] off
set light color to (0)`
  },
  "kodi": {
    code: `when green flag clicked
set light color to (50)
play note (60) for (0.2) beats
play note (64) for (0.2) beats
play note (67) for (0.3) beats
set [motor v] power to (55)
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "kody-z-datchykom-nakhylu": {
    code: `when tilted [left v]
set light color to (80)
set [motor v] direction to [this way v]
set [motor v] power to (60)
turn [motor v] on for (1) seconds

when tilted [right v]
set light color to (50)
set [motor v] direction to [that way v]
set [motor v] power to (60)
turn [motor v] on for (1) seconds`
  },
  "kody-z-datchykom-rukhu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (60)
forever
  if <(distance) < (22)> then
    set light color to (18)
    play note (72) for (0.2) beats
    turn [motor v] on for (1.2) seconds
    set light color to (33)
  end
end`
  },

  // ===== ANIMALS (64/64) =====
  "krokodyl-z-biloiu-pashcheiu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
forever
  if <(distance) < (15)> then
    set light color to (0)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.5) seconds
    play note (48) for (0.3) beats
    wait (0.6) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.5) seconds
    set light color to (33)
  end
end`
  },
  "zhaba-z-velykymy-lapamy": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (80)
forever
  turn [motor v] on for (0.7) seconds
  play note (62) for (0.2) beats
  wait (0.8) seconds
end`
  },
  "kenhuru": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (85)
repeat (5)
  turn [motor v] on for (0.6) seconds
  wait (0.5) seconds
end
turn [motor v] off`
  },
  "krab": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (65)
set [motor v] direction to [this way v]
turn [motor v] on
forever
  if <(distance) < (18)> then
    set [motor v] direction to [reverse v]
    wait (1) seconds
  end
end`
  },
  "akula": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (55)
turn [motor v] on
forever
  if <(distance) < (25)> then
    set light color to (0)
    set [motor v] power to (95)
    wait (1.2) seconds
    set [motor v] power to (55)
    set light color to (66)
  end
end`
  },
  "slon-z-velykymy-vukhamy": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (55)
forever
  turn [motor v] on for (2) seconds
  play note (55) for (0.4) beats
  play note (62) for (0.5) beats
  wait (0.6) seconds
end`
  },
  "zmiia-z-dovhym-khvostom": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (80)
forever
  if <(distance) < (20)> then
    set light color to (0)
    turn [motor v] on for (0.8) seconds
    set [motor v] direction to [reverse v]
    turn [motor v] on for (0.8) seconds
    set [motor v] direction to [reverse v]
    set light color to (33)
  end
end`
  },
  "khameleon": {
    code: `when green flag clicked
set [motor v] power to (45)
turn [motor v] on
forever
  set light color to (33)
  wait (1) seconds
  set light color to (18)
  wait (1) seconds
  set light color to (80)
  wait (1) seconds
  set light color to (50)
  wait (1) seconds
end`
  },
  "kit-shcho-makhaie-lapoiu": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (50)
forever
  if <(distance) < (20)> then
    repeat (3)
      set [motor v] direction to [this way v]
      turn [motor v] on for (0.4) seconds
      set [motor v] direction to [that way v]
      turn [motor v] on for (0.4) seconds
    end
  end
end`
  },
  "sobaka-shcho-krokuie": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (18)
    play note (67) for (0.2) beats
    play note (67) for (0.2) beats
    wait (1.5) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "horyla-z-dovhymy-rukamy": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (75)
forever
  turn [motor v] on for (2.5) seconds
  wait (0.5) seconds
  play note (45) for (0.4) beats
end`
  },
  "cherepakha-na-kolesakh": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (45)
set [motor v] direction to [this way v]
turn [motor v] on
forever
  if <(distance) < (15)> then
    turn [motor v] off
    set light color to (10)
    wait (2) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "kazhan": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (75)
forever
  turn [motor v] on for (1.2) seconds
  wait (0.4) seconds
end`
  },
  "lev": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (65)
forever
  if <(distance) < (22)> then
    set light color to (0)
    play note (48) for (0.4) beats
    play note (43) for (0.5) beats
    turn [motor v] on for (1.5) seconds
    set light color to (18)
  end
end`
  },
  "zaiets-shcho-strybaie": {
    code: `when green flag clicked
set light color to (92)
set [motor v] power to (80)
forever
  repeat (2)
    turn [motor v] on for (0.5) seconds
    wait (0.2) seconds
  end
  wait (1) seconds
end`
  },
  "mavpa-na-liani": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (60)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.4) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.4) seconds
end`
  },
  "drakon-z-naiznykom": {
    code: `when green flag clicked
set [motor v] power to (70)
turn [motor v] on
forever
  set light color to (0)
  wait (0.3) seconds
  set light color to (10)
  wait (0.3) seconds
end`
  },
  "morska-cherepakha": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (50)
forever
  turn [motor v] on for (1.5) seconds
  wait (0.6) seconds
end`
  },
  "vedmid": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (60)
forever
  turn [motor v] on for (2) seconds
  play note (45) for (0.4) beats
  wait (0.6) seconds
end`
  },
  "hekkon": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (70)
turn [motor v] on
forever
  if <(distance) < (18)> then
    set light color to (18)
    set [motor v] power to (95)
    wait (1.2) seconds
    set [motor v] power to (70)
    set light color to (33)
  end
end`
  },
  "horyla-na-kolesakh": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (75)
set [motor v] direction to [this way v]
turn [motor v] on for (3) seconds
play note (48) for (0.3) beats
wait (0.5) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "dvoholovyi-drakon": {
    code: `when green flag clicked
set [motor v] power to (70)
forever
  set light color to (0)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  play note (46) for (0.3) beats
  set light color to (10)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.2) seconds
  play note (50) for (0.3) beats
end`
  },
  "drakon-na-pidstavtsi": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (65)
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (10)
    set [motor v] power to (95)
    play note (48) for (0.4) beats
    wait (1.5) seconds
    set [motor v] power to (65)
    set light color to (0)
  end
end`
  },
  "drakosha": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (55)
forever
  turn [motor v] on for (1.5) seconds
  set light color to (18)
  play note (67) for (0.2) beats
  play note (72) for (0.25) beats
  wait (0.5) seconds
  set light color to (33)
end`
  },
  "zhabenia": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (80)
forever
  turn [motor v] on for (0.6) seconds
  play note (64) for (0.15) beats
  wait (0.7) seconds
end`
  },
  "zhaby": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (85)
repeat (4)
  turn [motor v] on for (0.7) seconds
  play note (62) for (0.2) beats
  play note (67) for (0.2) beats
  wait (0.5) seconds
end
turn [motor v] off`
  },
  "zhyraf": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (45)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  wait (0.8) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.2) seconds
  wait (0.8) seconds
end`
  },
  "zaiets-z-pomaranchevymy-vukhamy": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (75)
forever
  repeat (2)
    turn [motor v] on for (0.5) seconds
    wait (0.25) seconds
  end
  play note (74) for (0.2) beats
  wait (0.8) seconds
end`
  },
  "zaiets-iz-molotkom": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (80)
forever
  if <(distance) < (18)> then
    set light color to (0)
    repeat (3)
      turn [motor v] on for (0.4) seconds
      play note (55) for (0.15) beats
      wait (0.2) seconds
    end
    set light color to (18)
  end
end`
  },
  "koniachka-z-vizkom": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (60)
set [motor v] direction to [this way v]
turn [motor v] on
wait until <(distance) < (18)>
turn [motor v] off
set light color to (33)
play note (67) for (0.25) beats
wait (1.5) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "kinh-konh": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (85)
forever
  turn [motor v] on for (2) seconds
  play note (43) for (0.3) beats
  play note (41) for (0.4) beats
  wait (0.4) seconds
end`
  },
  "kin-na-platformi": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (65)
forever
  set [motor v] power to (55)
  turn [motor v] on for (2) seconds
  set [motor v] power to (85)
  turn [motor v] on for (1.5) seconds
end`
  },
  "kit-ta-mysha": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (70)
forever
  if <(distance) < (20)> then
    set light color to (0)
    set [motor v] power to (95)
    turn [motor v] on for (1.5) seconds
    play note (79) for (0.2) beats
    set [motor v] power to (70)
    set light color to (18)
  else
    turn [motor v] on for (0.6) seconds
  end
end`
  },
  "kit-ta-myshka": {
    code: `when green flag clicked
set light color to (92)
set [motor v] power to (65)
repeat (4)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1) seconds
  play note (81) for (0.15) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
end
turn [motor v] off`
  },
  "lysytsia": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (70)
turn [motor v] on
forever
  if <(distance) < (22)> then
    turn [motor v] off
    set light color to (18)
    wait (0.8) seconds
    set [motor v] power to (95)
    turn [motor v] on for (1.4) seconds
    set [motor v] power to (70)
    set light color to (10)
    turn [motor v] on
  end
end`
  },
  "velyka-mavpa": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (70)
forever
  turn [motor v] on for (2.2) seconds
  play note (52) for (0.25) beats
  wait (0.5) seconds
end`
  },
  "nosorih": {
    code: `when green flag clicked
set light color to (33)
forever
  if <(distance) < (25)> then
    set light color to (0)
    play note (44) for (0.4) beats
    set [motor v] direction to [this way v]
    set [motor v] power to (95)
    turn [motor v] on for (2.2) seconds
    set light color to (18)
    set [motor v] direction to [that way v]
    set [motor v] power to (55)
    turn [motor v] on for (1.5) seconds
    set light color to (33)
  end
end`
  },
  "paskhalnyi-zaiets": {
    code: `when green flag clicked
set light color to (92)
set [motor v] power to (65)
repeat (3)
  turn [motor v] on for (0.8) seconds
  set light color to (18)
  play note (72) for (0.2) beats
  play note (76) for (0.2) beats
  wait (0.4) seconds
  set light color to (92)
end
turn [motor v] off`
  },
  "sobaka-na-kolesakh": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (70)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (33)
    repeat (2)
      play note (64) for (0.15) beats
      wait (0.15) seconds
    end
    wait (1.2) seconds
    set light color to (18)
    turn [motor v] on
  end
end`
  },
  "sfinks": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (40)
forever
  if <(distance) < (20)> then
    set light color to (80)
    play note (57) for (0.3) beats
    play note (60) for (0.4) beats
    set [motor v] direction to [this way v]
    turn [motor v] on for (1.2) seconds
    wait (1) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set light color to (18)
  end
end`
  },
  "tyhr": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (55)
turn [motor v] on
forever
  if <(distance) < (22)> then
    set light color to (0)
    play note (46) for (0.35) beats
    set [motor v] power to (95)
    wait (1.5) seconds
    set [motor v] power to (55)
    set light color to (10)
  end
end`
  },
  "tom-i-dzheri": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (80)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.4) seconds
  set light color to (18)
  play note (79) for (0.15) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.4) seconds
  set light color to (66)
end`
  },
  "fenek": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (75)
forever
  if <(distance) < (22)> then
    set light color to (10)
    play note (76) for (0.2) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set light color to (18)
  end
end`
  },
  "dovhyi-ilystyi-strybun": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
forever
  turn [motor v] on for (1.6) seconds
  set light color to (33)
  wait (0.5) seconds
  set light color to (50)
end`
  },
  "zaiets-i-morkva": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (70)
set [motor v] direction to [this way v]
turn [motor v] on
wait until <(distance) < (15)>
turn [motor v] off
set light color to (33)
play note (72) for (0.2) beats
play note (76) for (0.3) beats`
  },
  "byk-z-motorom": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (90)
forever
  if <(distance) < (22)> then
    play note (45) for (0.3) beats
    turn [motor v] on for (2) seconds
    wait (0.8) seconds
  end
end`
  },
  "zmiia-z-kolorovoiu-holovoiu": {
    code: `when green flag clicked
set [motor v] power to (55)
forever
  set light color to (33)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.9) seconds
  set light color to (18)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.9) seconds
end`
  },
  "velykyi-ravlyk": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (35)
turn [motor v] on
forever
  if <(distance) < (15)> then
    turn [motor v] off
    set light color to (80)
    wait (2.5) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "zhaba-robot": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (85)
forever
  if <(distance) < (20)> then
    set light color to (33)
    turn [motor v] on for (0.7) seconds
    play note (67) for (0.2) beats
    wait (0.5) seconds
    set light color to (50)
  end
end`
  },
  "ilystyi-strybun-z-velykymy-kolesamy": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (70)
forever
  turn [motor v] on for (1.2) seconds
  wait (0.4) seconds
end`
  },
  "slon-z-pomaranchevoiu-holovoiu": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (50)
forever
  turn [motor v] on for (2.5) seconds
  turn [motor v] off
  play note (55) for (0.2) beats
  play note (62) for (0.4) beats
  wait (0.8) seconds
end`
  },
  "byk-z-ochyma": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (60)
turn [motor v] on
forever
  if <(distance) < (22)> then
    set light color to (0)
    set [motor v] power to (100)
    play note (48) for (0.3) beats
    wait (1.5) seconds
    set [motor v] power to (60)
    set light color to (18)
  end
end`
  },
  "slon-z-blakytnym-khobotom": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (45)
forever
  if <(distance) < (18)> then
    set light color to (66)
    set [motor v] direction to [this way v]
    turn [motor v] on for (1.2) seconds
    play note (64) for (0.3) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set light color to (50)
  end
end`
  },
  "fenek-z-pomaranchevoiu-mordoiu": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (75)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (18)
    play note (78) for (0.15) beats
    wait (0.8) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (1) seconds
    set [motor v] direction to [this way v]
    set light color to (10)
    turn [motor v] on
  end
end`
  },
  "ravlyk-na-kolesakh": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (35)
turn [motor v] on for (5) seconds
set light color to (50)
turn [motor v] off`
  },
  "byk-na-kolesakh": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (85)
set [motor v] direction to [this way v]
turn [motor v] on for (2.5) seconds
wait (0.5) seconds
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "kit-na-dovhomu-velosypedi": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (70)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (92)
    play note (74) for (0.2) beats
    wait (1.5) seconds
    set light color to (18)
    turn [motor v] on
  end
end`
  },
  "malenkyi-krokodyl": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (60)
forever
  if <(distance) < (15)> then
    set light color to (0)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.5) seconds
    play note (48) for (0.25) beats
    wait (0.6) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.5) seconds
    set light color to (33)
  end
end`
  },
  "sobaka-z-motorom-zverkhu": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (65)
forever
  turn [motor v] on for (2) seconds
  play note (67) for (0.15) beats
  play note (67) for (0.15) beats
  wait (0.6) seconds
end`
  },
  "ravlyk-zi-spiralnoiu-mushleiu": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (30)
forever
  turn [motor v] on for (2.5) seconds
  set light color to (50)
  wait (1) seconds
  set light color to (80)
end`
  },
  "zhaba-na-platformi": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (75)
forever
  turn [motor v] on for (0.8) seconds
  play note (65) for (0.2) beats
  wait (0.8) seconds
end`
  },
  "kyt": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (45)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.6) seconds
  set light color to (50)
  play note (48) for (0.5) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.6) seconds
  set light color to (66)
end`
  },
  "malenka-horyla": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (65)
forever
  turn [motor v] on for (1.8) seconds
  play note (50) for (0.25) beats
  wait (0.5) seconds
end`
  },
  "dovhyi-krokodyl": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (55)
turn [motor v] on
forever
  if <(distance) < (18)> then
    set light color to (0)
    play note (45) for (0.3) beats
    set [motor v] power to (90)
    wait (1) seconds
    set [motor v] power to (55)
    set light color to (33)
  end
end`
  },
  "krokodyl-z-pomaranchevymy-lapamy": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (60)
forever
  turn [motor v] on for (2) seconds
  set light color to (33)
  wait (0.5) seconds
  set light color to (10)
end`
  },
  "kin-na-kolesakh": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (75)
set [motor v] direction to [this way v]
turn [motor v] on for (3) seconds
play note (69) for (0.2) beats
play note (72) for (0.3) beats
turn [motor v] off`
  },

  // ===== CARS & MOTORCYCLES (54/54) =====
  "formula-1": {
    code: `when green flag clicked
set light color to (0)
play note (60) for (0.2) beats
wait (0.7) seconds
set light color to (18)
play note (60) for (0.2) beats
wait (0.7) seconds
set light color to (33)
play note (72) for (0.4) beats
set [motor v] power to (100)
turn [motor v] on for (3.5) seconds
turn [motor v] off`
  },
  "drahster": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (60)
turn [motor v] on for (0.8) seconds
set [motor v] power to (85)
turn [motor v] on for (0.8) seconds
set light color to (0)
set [motor v] power to (100)
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "monstrtrak": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (90)
turn [motor v] on

when tilted [up v]
set light color to (0)
turn [motor v] off`
  },
  "evakuator": {
    code: `when green flag clicked
set [motor v] power to (65)
turn [motor v] on
repeat (6)
  set light color to (10)
  wait (0.3) seconds
  set light color to (18)
  wait (0.3) seconds
end
turn [motor v] off`
  },
  "avtomobil-tesla": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (75)
turn [motor v] on
forever
  if <(distance) < (22)> then
    turn [motor v] off
    set light color to (0)
    wait (1.5) seconds
    set light color to (50)
    turn [motor v] on
  end
end`
  },
  "mashynka-z-dvoma-shvydkostiamy": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (50)
turn [motor v] on for (2) seconds
set light color to (10)
set [motor v] power to (95)
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "bahhi-z-tramplinom": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (95)
turn [motor v] on for (2.5) seconds
set light color to (0)
turn [motor v] off`
  },
  "mototsykl-choper": {
    code: `when green flag clicked
set light color to (0)
play note (48) for (0.2) beats
play note (52) for (0.3) beats
set [motor v] power to (80)
turn [motor v] on for (3.5) seconds
turn [motor v] off`
  },
  "superkar": {
    code: `when green flag clicked
set light color to (66)
wait until <(distance) < (15)>
set light color to (0)
set [motor v] power to (100)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "vantazhivka-pikap": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (70)
set [motor v] direction to [this way v]
turn [motor v] on for (2.5) seconds
wait (0.5) seconds
set light color to (18)
set [motor v] direction to [that way v]
play note (76) for (0.2) beats
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "limuzyn": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (55)
turn [motor v] on
wait until <(distance) < (18)>
turn [motor v] off
set light color to (18)`
  },
  "khot-rid": {
    code: `when green flag clicked
set light color to (0)
repeat (2)
  play note (50) for (0.2) beats
  wait (0.2) seconds
end
set [motor v] power to (95)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "trytsykl": {
    code: `when tilted [up v]
set light color to (33)
set [motor v] direction to [this way v]
set [motor v] power to (70)
turn [motor v] on

when tilted [down v]
set light color to (10)
set [motor v] direction to [that way v]
set [motor v] power to (60)
turn [motor v] on

when tilted [right v]
set light color to (0)
turn [motor v] off`
  },
  "betmobil-z-krylamy": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (60)
turn [motor v] on
forever
  if <(distance) < (25)> then
    set light color to (0)
    set [motor v] power to (100)
    wait (1.5) seconds
    set [motor v] power to (60)
    set light color to (66)
  end
end`
  },
  "khammer-z-velykymy-kolesamy": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (85)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (2.5) seconds
  wait (0.4) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.5) seconds
end`
  },
  "avto-shou": {
    code: `when green flag clicked
set [motor v] power to (35)
turn [motor v] on
forever
  set light color to (66)
  wait (0.8) seconds
  set light color to (80)
  wait (0.8) seconds
  set light color to (50)
  wait (0.8) seconds
end`
  },
  "avtomobil-z-fihurkoiu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (0)
    play note (64) for (0.2) beats
    wait (1.5) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "avtomobil-helik": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (80)
turn [motor v] on

when tilted [up v]
set light color to (10)
set [motor v] power to (100)

when distance [< v] (18)
turn [motor v] off
set light color to (0)`
  },
  "bahhi-z-ochyma": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (85)
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (0)
    set [motor v] direction to [that way v]
    turn [motor v] on for (1) seconds
    set [motor v] direction to [this way v]
    set light color to (18)
    turn [motor v] on
  end
end`
  },
  "vysokyi-betmobil": {
    code: `when green flag clicked
set light color to (80)
play note (48) for (0.3) beats
play note (45) for (0.4) beats
set [motor v] power to (75)
turn [motor v] on
forever
  if <(distance) < (22)> then
    set light color to (0)
    set [motor v] power to (100)
    wait (1.5) seconds
    set [motor v] power to (75)
    set light color to (80)
  end
end`
  },
  "zakrytyi-dzhyp": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (75)
set [motor v] direction to [this way v]
turn [motor v] on for (3) seconds
wait (0.5) seconds
set light color to (18)
set [motor v] direction to [that way v]
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "kabriolet": {
    code: `when green flag clicked
set light color to (92)
set [motor v] power to (70)
turn [motor v] on for (4) seconds
set light color to (18)
play note (72) for (0.2) beats
turn [motor v] off`
  },
  "mashynka": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
turn [motor v] on for (3) seconds
set light color to (0)
turn [motor v] off`
  },
  "motoroler-z-kubykiv": {
    code: `when green flag clicked
set light color to (50)
play note (67) for (0.2) beats
set [motor v] power to (60)
turn [motor v] on for (2.5) seconds
wait (0.5) seconds
set light color to (33)
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "mototsyklist": {
    code: `when green flag clicked
set light color to (0)
play note (52) for (0.2) beats
play note (57) for (0.3) beats
set [motor v] power to (85)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "pozashliakhovyk-z-zhovtym-dakhom": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (80)
turn [motor v] on
forever
  if <tilted [up v]?> then
    set light color to (10)
    set [motor v] power to (100)
    wait (1.5) seconds
    set [motor v] power to (80)
    set light color to (18)
  end
end`
  },
  "retromobil": {
    code: `when green flag clicked
set light color to (18)
repeat (2)
  play note (64) for (0.15) beats
  wait (0.15) seconds
end
set [motor v] power to (55)
turn [motor v] on for (3.5) seconds
turn [motor v] off`
  },
  "rover-z-antenamy": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
turn [motor v] on
forever
  if <(distance) < (18)> then
    turn [motor v] off
    set light color to (18)
    play note (74) for (0.2) beats
    play note (79) for (0.2) beats
    wait (1) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (1) seconds
    set [motor v] direction to [this way v]
    set light color to (50)
    turn [motor v] on
  end
end`
  },
  "khammer-z-tureliu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (80)
turn [motor v] on
forever
  if <(distance) < (22)> then
    turn [motor v] off
    set light color to (0)
    repeat (2)
      play note (72) for (0.15) beats
      wait (0.15) seconds
    end
    wait (0.8) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "choper": {
    code: `when green flag clicked
set light color to (10)
play note (48) for (0.25) beats
play note (50) for (0.25) beats
set [motor v] power to (80)
turn [motor v] on for (3.5) seconds
turn [motor v] off`
  },
  "honochnyi-avtomobil-z-ochyma": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (65)
turn [motor v] on for (1) seconds
set light color to (33)
set [motor v] power to (95)
turn [motor v] on for (2.5) seconds
set light color to (0)
turn [motor v] off`
  },
  "honochnyi-avtomobil-z-vidkrytoiu-kabinoiu": {
    code: `when green flag clicked
set light color to (0)
play note (60) for (0.2) beats
wait (0.6) seconds
set light color to (33)
play note (72) for (0.3) beats
set [motor v] power to (100)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "pozashliakhovyk-z-bahazhnykom": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (75)
set [motor v] direction to [this way v]
turn [motor v] on
wait until <(distance) < (18)>
turn [motor v] off
set light color to (18)
wait (1.5) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "mototsykl-z-blakytnymy-kolesamy": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (85)
turn [motor v] on for (3) seconds
set light color to (66)
turn [motor v] off`
  },
  "nyzkyi-mototsykl": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (90)

when tilted [up v]
set light color to (18)
set [motor v] power to (100)
turn [motor v] on for (2) seconds

when tilted [down v]
set light color to (0)
turn [motor v] off`
  },
  "dzhyp-na-velykykh-kolesakh": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (90)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (0)
    wait (1.5) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "betmobil-z-antenamy": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (80)
turn [motor v] on

when [space v] key pressed
set light color to (0)
set [motor v] power to (100)
play note (50) for (0.3) beats
wait (1.5) seconds
set [motor v] power to (80)
set light color to (66)`
  },
  "honochnyi-avtomobil-z-vysokym-antykrylom": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (60)
turn [motor v] on for (0.8) seconds
set light color to (18)
set [motor v] power to (85)
turn [motor v] on for (1) seconds
set light color to (33)
set [motor v] power to (100)
turn [motor v] on for (2.2) seconds
turn [motor v] off`
  },
  "honochnyi-avtomobil-iz-zelenym-antykrylom": {
    code: `when green flag clicked
set light color to (33)
wait until <(distance) < (15)>
play note (72) for (0.3) beats
set [motor v] power to (100)
turn [motor v] on for (3) seconds
set light color to (18)
turn [motor v] off`
  },
  "pozashliakhovyk-z-ochyma": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (75)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (10)
    play note (62) for (0.2) beats
    wait (1) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set [motor v] direction to [this way v]
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "honochnyi-avtomobil-na-starti": {
    code: `when green flag clicked
set light color to (0)
wait until <(distance) < (15)>
set light color to (18)
play note (60) for (0.2) beats
wait (0.8) seconds
set light color to (33)
play note (72) for (0.4) beats
set [motor v] power to (100)
turn [motor v] on for (3.5) seconds
turn [motor v] off`
  },
  "dovhyi-avtomobil": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (60)
set [motor v] direction to [this way v]
turn [motor v] on for (3) seconds
wait (0.8) seconds
set light color to (18)
set [motor v] direction to [that way v]
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "nyzkyi-betmobil": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (90)
turn [motor v] on for (2.5) seconds
set light color to (0)
play note (46) for (0.3) beats
turn [motor v] off`
  },
  "shestykolisnyi-bahhi": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (85)
forever
  turn [motor v] on for (2) seconds
  set light color to (18)
  wait (0.3) seconds
  set light color to (10)
end`
  },
  "betmobil-z-reshitkoiu": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (75)
turn [motor v] on
forever
  if <(distance) < (22)> then
    set light color to (0)
    set [motor v] power to (100)
    play note (52) for (0.25) beats
    wait (1.5) seconds
    set [motor v] power to (75)
    set light color to (66)
  end
end`
  },
  "vidkrytyi-pozashliakhovyk": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (80)
turn [motor v] on

when tilted [up v]
set light color to (18)
set [motor v] power to (100)

when tilted [right v]
set light color to (0)
turn [motor v] off`
  },
  "bahhi-monstr": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (95)
turn [motor v] on for (2.5) seconds
wait (0.4) seconds
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "rukh-po-linii-mashynka": {
    code: `when green flag clicked
set [motor v] power to (55)
forever
  if <(distance) < (15)> then
    set light color to (33)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.4) seconds
  else
    set light color to (18)
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.4) seconds
  end
end`
  },
  "motoroler-z-motorom": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (65)
turn [motor v] on
wait until <(distance) < (18)>
turn [motor v] off
set light color to (0)
play note (69) for (0.2) beats`
  },
  "avtomobil-iz-zelenym-kapotom": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (70)
turn [motor v] on for (3) seconds
wait (0.5) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "betmobil-na-velykykh-kolesakh": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (90)
turn [motor v] on

when distance [< v] (20)
set light color to (0)
turn [motor v] off
play note (48) for (0.3) beats
wait (1) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (1.2) seconds
turn [motor v] off`
  },
  "honochnyi-avtomobil-drahster": {
    code: `when green flag clicked
set light color to (18)
play note (60) for (0.2) beats
wait (0.5) seconds
set light color to (0)
play note (72) for (0.3) beats
set [motor v] power to (70)
turn [motor v] on for (0.6) seconds
set [motor v] power to (100)
turn [motor v] on for (2.4) seconds
turn [motor v] off`
  },
  "mototsykl-z-ochyma": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (80)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (0)
    play note (72) for (0.2) beats
    wait (1.5) seconds
    set light color to (18)
    turn [motor v] on
  end
end`
  },

  // ===== DRAWING MODELS (7/7) =====
  "maliuvalna-akula": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
repeat (6)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.8) seconds
end
turn [motor v] off`
  },
  "maliuvannia-mala-mashyna": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (45)
set [motor v] direction to [this way v]
turn [motor v] on for (6) seconds
wait (0.5) seconds
set light color to (50)
set [motor v] direction to [that way v]
turn [motor v] on for (4) seconds
turn [motor v] off`
  },
  "vivtsia-shcho-maliuie": {
    code: `when green flag clicked
set light color to (92)
set [motor v] power to (55)
repeat (5)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.8) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.5) seconds
end
play note (72) for (0.3) beats
turn [motor v] off`
  },
  "spirohraf-na-plyti": {
    code: `when green flag clicked
set [motor v] power to (40)
turn [motor v] on
repeat (4)
  set light color to (66)
  wait (1.5) seconds
  set light color to (80)
  wait (1.5) seconds
  set light color to (92)
  wait (1.5) seconds
end
turn [motor v] off
play note (76) for (0.4) beats`
  },
  "yaitsebot-z-kolesamy": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (35)
repeat (8)
  turn [motor v] on for (0.6) seconds
  wait (0.3) seconds
end
turn [motor v] off
play note (67) for (0.3) beats`
  },
  "maliuvannia-velyka-mashyna": {
    code: `when green flag clicked
set light color to (50)
set [motor v] direction to [this way v]
set [motor v] power to (45)
turn [motor v] on for (5) seconds
wait (0.5) seconds
set light color to (80)
set [motor v] direction to [that way v]
set [motor v] power to (65)
turn [motor v] on for (5) seconds
turn [motor v] off`
  },
  "vertykalnyi-spirohraf": {
    code: `when green flag clicked
set light color to (66)
set [motor v] direction to [this way v]
set [motor v] power to (45)
turn [motor v] on for (10) seconds
wait (0.5) seconds
set light color to (92)
set [motor v] direction to [that way v]
set [motor v] power to (35)
turn [motor v] on for (5) seconds
turn [motor v] off`
  },

  // ===== COMPETITION MODELS (12/12) =====
  "bokser": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (95)
forever
  if <(distance) < (20)> then
    set light color to (0)
    play note (64) for (0.2) beats
    repeat (3)
      set [motor v] direction to [this way v]
      turn [motor v] on for (0.3) seconds
      set [motor v] direction to [that way v]
      turn [motor v] on for (0.3) seconds
    end
    set light color to (18)
  end
end`
  },
  "voin-sumo": {
    code: `when green flag clicked
set light color to (18)
play note (60) for (0.2) beats
wait (1) seconds
set light color to (10)
play note (60) for (0.2) beats
wait (1) seconds
set light color to (0)
play note (72) for (0.4) beats
set [motor v] power to (60)
turn [motor v] on
forever
  if <(distance) < (25)> then
    set [motor v] power to (100)
    wait (1.5) seconds
    set [motor v] power to (60)
  end
end`
  },
  "hladiator": {
    code: `when green flag clicked
set light color to (10)
wait (2) seconds
set [motor v] power to (85)
turn [motor v] on
forever
  if <(distance) < (22)> then
    set light color to (0)
    set [motor v] power to (100)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.8) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.5) seconds
    set [motor v] direction to [this way v]
    set [motor v] power to (85)
    set light color to (10)
    turn [motor v] on
  end
end`
  },
  "dvomotorna-platforma": {
    code: `when green flag clicked
set light color to (33)
set [motor A v] power to (75)
set [motor B v] power to (75)
set [motor A v] direction to [this way v]
set [motor B v] direction to [that way v]
turn [motor A v] on
turn [motor B v] on
forever
  if <(distance) < (20)> then
    set light color to (0)
    turn [motor A v] off
    turn [motor B v] off
    wait (0.3) seconds
    set [motor A v] direction to [this way v]
    set [motor B v] direction to [this way v]
    turn [motor A v] on
    turn [motor B v] on
    wait (0.8) seconds
    set [motor B v] direction to [that way v]
    set light color to (33)
  end
end`
  },
  "dvomotornyi-robot": {
    code: `when green flag clicked
set light color to (33)
set [motor A v] power to (75)
set [motor B v] power to (75)
set [motor A v] direction to [this way v]
set [motor B v] direction to [that way v]
turn [motor A v] on
turn [motor B v] on

when [left arrow v] key pressed
set light color to (50)
set [motor A v] direction to [that way v]
set [motor B v] direction to [that way v]
turn [motor A v] on
turn [motor B v] on

when [right arrow v] key pressed
set light color to (18)
set [motor A v] direction to [this way v]
set [motor B v] direction to [this way v]
turn [motor A v] on
turn [motor B v] on

when [space v] key pressed
set light color to (0)
turn [motor A v] off
turn [motor B v] off`
  },
  "zyhzah": {
    code: `when green flag clicked
set [motor v] power to (75)
forever
  set light color to (50)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  set light color to (18)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.2) seconds
end`
  },
  "zymovyi-doslidnyk": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (65)
set [motor v] direction to [this way v]
turn [motor v] on
forever
  if <(distance) < (18)> then
    turn [motor v] off
    set light color to (33)
    play note (72) for (0.3) beats
    wait (1.5) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (1) seconds
    set [motor v] direction to [this way v]
    set light color to (50)
    turn [motor v] on
  end
end`
  },
  "povoroty-ta-liniia": {
    code: `when green flag clicked
set [motor v] power to (55)
forever
  if <(distance) < (15)> then
    set light color to (33)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.5) seconds
  else
    set light color to (18)
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.5) seconds
  end
end`
  },
  "robot-shcho-povertaie": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (70)
set [motor v] direction to [this way v]
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (10)
    set [motor v] direction to [that way v]
    set [motor v] power to (65)
    turn [motor v] on for (1.1) seconds
    set [motor v] direction to [this way v]
    set [motor v] power to (70)
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "robot-laborant": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (55)
set [motor v] direction to [this way v]
turn [motor v] on
wait until <(distance) < (15)>
turn [motor v] off
set light color to (33)
play note (67) for (0.2) beats
play note (72) for (0.4) beats
wait (2) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "robot-sumoist-z-rukamy": {
    code: `when green flag clicked
set light color to (18)
wait (2) seconds
set [motor v] power to (60)
turn [motor v] on
forever
  if <(distance) < (22)> then
    set light color to (0)
    set [motor v] power to (100)
    turn [motor v] on for (2) seconds
    set [motor v] power to (60)
    set light color to (18)
    turn [motor v] on
  end
end`
  },
  "rukh-po-linii-robot-z-koshykom": {
    code: `when green flag clicked
set [motor v] power to (50)
forever
  if <(distance) < (15)> then
    set light color to (33)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.4) seconds
  else
    set light color to (50)
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.4) seconds
  end
end`
  },

  // ===== STAR WARS (4/4) =====
  "x-wing-z-oporoiu": {
    code: `when green flag clicked
set light color to (66)
play note (60) for (0.2) beats
play note (67) for (0.4) beats
set [motor v] power to (55)
set [motor v] direction to [this way v]
turn [motor v] on for (1.2) seconds

when tilted [down v]
set light color to (18)
set [motor v] direction to [that way v]
turn [motor v] on for (1.2) seconds
set light color to (33)`
  },
  "x-wing-z-kabinoiu": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (60)

when tilted [up v]
set light color to (0)
set [motor v] direction to [this way v]
turn [motor v] on for (1.2) seconds
play note (79) for (0.2) beats

when tilted [down v]
set light color to (66)
set [motor v] direction to [that way v]
turn [motor v] on for (1.2) seconds`
  },
  "vysokyi-at-st": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (55)
turn [motor v] on
forever
  if <(distance) < (22)> then
    turn [motor v] off
    set light color to (0)
    play note (76) for (0.2) beats
    play note (64) for (0.2) beats
    wait (0.8) seconds
    set light color to (66)
    turn [motor v] on
  end
end`
  },
  "r2d2-na-kolesakh": {
    code: `when green flag clicked
set light color to (66)
play note (74) for (0.15) beats
play note (81) for (0.15) beats
play note (77) for (0.2) beats
set [motor v] power to (65)
set [motor v] direction to [this way v]
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (50)
    play note (79) for (0.15) beats
    play note (84) for (0.2) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.9) seconds
    set [motor v] direction to [this way v]
    set light color to (66)
    turn [motor v] on
  end
end`
  },

  // ===== SPECIAL EQUIPMENT (39/39) =====
  "avtovyshka": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (45)
set [motor v] direction to [this way v]
turn [motor v] on for (2.5) seconds
set light color to (33)
wait (2) seconds
set light color to (10)
play note (72) for (0.2) beats
set [motor v] direction to [that way v]
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "bashtovyi-kran-z-vantazhem": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (45)

when tilted [up v]
set light color to (33)
set [motor v] direction to [this way v]
turn [motor v] on for (1.5) seconds

when tilted [down v]
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (1.5) seconds`
  },
  "vantazhna-platforma": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (55)
set [motor v] direction to [this way v]
turn [motor v] on
wait until <(distance) < (18)>
turn [motor v] off
set light color to (33)
wait (2) seconds
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "ekskavator": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (60)
repeat (3)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.5) seconds
  wait (0.5) seconds
  set light color to (10)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.5) seconds
  wait (0.5) seconds
  set light color to (18)
end
turn [motor v] off`
  },
  "zbyralna-mashyna-zi-shchitkoiu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (75)
turn [motor v] on
forever
  if <(distance) < (18)> then
    turn [motor v] off
    set light color to (18)
    play note (67) for (0.2) beats
    wait (1.5) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "kovzanka": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (65)
repeat (3)
  set [motor v] direction to [this way v]
  turn [motor v] on for (2.5) seconds
  wait (0.4) seconds
  set light color to (10)
  play note (74) for (0.2) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (2.5) seconds
  wait (0.4) seconds
  set light color to (18)
end
turn [motor v] off`
  },
  "kombain-z-bunkerom": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (70)
turn [motor v] on
forever
  if <(distance) < (15)> then
    turn [motor v] off
    set light color to (18)
    play note (69) for (0.3) beats
    wait (2) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "konteinernyi-navantazhuvach": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (55)
set [motor v] direction to [this way v]
turn [motor v] on
wait until <(distance) < (15)>
turn [motor v] off
set light color to (33)
play note (72) for (0.2) beats
wait (1.5) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "kultyvator": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (70)
forever
  turn [motor v] on for (2.5) seconds
  set light color to (18)
  wait (0.5) seconds
  set light color to (33)
end`
  },
  "navantazhuvach": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (60)
forever
  if <(distance) < (18)> then
    set light color to (10)
    set [motor v] direction to [this way v]
    turn [motor v] on for (1.2) seconds
    wait (1) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set light color to (18)
  end
end`
  },
  "navantazhuvach-vylkovyi-z-vysokoiu-shchohloiu": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (45)
set [motor v] direction to [this way v]
turn [motor v] on for (2.5) seconds
set light color to (33)
wait (1.5) seconds
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "pozhezhna-mashyna-z-drabynoiu": {
    code: `when green flag clicked
set [motor v] power to (55)
repeat (4)
  set light color to (0)
  play note (72) for (0.25) beats
  set light color to (66)
  play note (67) for (0.25) beats
end
set [motor v] direction to [this way v]
turn [motor v] on for (2) seconds
wait (2) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "portovyi-kran": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (45)
repeat (2)
  set [motor v] direction to [this way v]
  turn [motor v] on for (2) seconds
  set light color to (33)
  play note (67) for (0.2) beats
  wait (1.2) seconds
  set light color to (18)
  set [motor v] direction to [that way v]
  turn [motor v] on for (2) seconds
  wait (1) seconds
end
turn [motor v] off`
  },
  "pidiomnyi-kran-na-oporakh": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (40)
set [motor v] direction to [this way v]
turn [motor v] on for (2.2) seconds
set light color to (33)
wait (1.5) seconds
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (2.2) seconds
turn [motor v] off`
  },
  "nyzkyi-pidiomnyk": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (40)
forever
  if <(distance) < (15)> then
    set light color to (33)
    set [motor v] direction to [this way v]
    turn [motor v] on for (1.2) seconds
    wait (1.5) seconds
    set light color to (10)
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set light color to (18)
  end
end`
  },
  "rozpushuvannia": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
repeat (4)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.5) seconds
end
turn [motor v] off`
  },
  "dovhyi-snihokhid": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (80)
turn [motor v] on
forever
  if <(distance) < (22)> then
    set light color to (0)
    turn [motor v] off
    wait (1) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set [motor v] direction to [this way v]
    set light color to (50)
    turn [motor v] on
  end
end`
  },
  "traktor-z-krytym-prychepom": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (70)
set [motor v] direction to [this way v]
turn [motor v] on for (3.5) seconds
wait (1) seconds
set light color to (18)
play note (72) for (0.2) beats
set [motor v] direction to [that way v]
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "navantazhuvach-vylkovyi-zi-striloiu": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (50)

when tilted [up v]
set light color to (33)
set [motor v] direction to [this way v]
turn [motor v] on for (1.2) seconds

when tilted [down v]
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (1.2) seconds`
  },
  "traktor-z-vidkrytym-prychepom": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (75)
set [motor v] direction to [this way v]
turn [motor v] on
wait until <(distance) < (18)>
turn [motor v] off
set light color to (18)
wait (2) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "bashtovyi-kran-z-dovhoiu-striloiu": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (35)
set [motor v] direction to [this way v]
turn [motor v] on for (2.5) seconds
wait (1) seconds
set light color to (33)
set [motor v] direction to [that way v]
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "pidiomnyi-kran-na-velykii-mashyni": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (50)
set [motor v] direction to [this way v]
turn [motor v] on for (2) seconds
play note (64) for (0.2) beats
wait (1.5) seconds
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "samoskyd-z-velykym-kuzovom": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (60)
set [motor v] direction to [this way v]
turn [motor v] on for (1.5) seconds
set light color to (0)
repeat (2)
  play note (76) for (0.2) beats
  wait (0.2) seconds
end
wait (1) seconds
set light color to (33)
set [motor v] direction to [that way v]
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "zbyralna-mashyna-z-konteinerom": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
turn [motor v] on
repeat (5)
  set light color to (18)
  wait (0.5) seconds
  set light color to (33)
  wait (0.5) seconds
end
turn [motor v] off`
  },
  "traktor-zi-shtanhoiu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (2.5) seconds
  wait (0.4) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (2.5) seconds
  wait (0.4) seconds
end`
  },
  "kombain-z-ochyma": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (0)
    play note (60) for (0.3) beats
    wait (1.5) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "vantazhivka-z-kranom": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (55)
set [motor v] direction to [this way v]
turn [motor v] on for (2) seconds
wait (1.2) seconds
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "malenkyi-kombain": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (60)
turn [motor v] on for (4) seconds
set light color to (18)
play note (67) for (0.3) beats
turn [motor v] off`
  },
  "traktor-z-velykymy-kolesamy": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (85)
set [motor v] direction to [this way v]
turn [motor v] on

when tilted [up v]
set light color to (10)
set [motor v] power to (100)

when tilted [down v]
set light color to (33)
set [motor v] power to (70)`
  },
  "vysokyi-pidiomnyi-kran-z-hakom": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (40)
set [motor v] direction to [this way v]
turn [motor v] on for (3) seconds
set light color to (33)
play note (72) for (0.2) beats
wait (1.5) seconds
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "vantazhivka-z-platformoiu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (70)
set [motor v] direction to [this way v]
turn [motor v] on for (3) seconds
wait (1) seconds
set light color to (18)
play note (74) for (0.2) beats
set [motor v] direction to [that way v]
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "traktor-z-kabinoiu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (75)
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (0)
    turn [motor v] off
    play note (60) for (0.3) beats
    wait (2) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "traktor-z-kovshem": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (60)
repeat (2)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  set light color to (33)
  wait (1) seconds
  set light color to (10)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.2) seconds
  wait (0.8) seconds
end
turn [motor v] off`
  },
  "pozhezhna-mashyna-z-myhalkamy": {
    code: `when green flag clicked
set [motor v] power to (85)
turn [motor v] on
forever
  set light color to (0)
  play note (74) for (0.25) beats
  set light color to (66)
  play note (69) for (0.25) beats
end

when distance [< v] (20)
stop [other scripts in sprite v]
turn [motor v] off
set light color to (0)`
  },
  "navantazhuvach-vylkovyi-z-vantazhem": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (50)
set [motor v] direction to [this way v]
turn [motor v] on for (1.8) seconds
set light color to (33)
wait (1.5) seconds
set light color to (10)
play note (76) for (0.2) beats
set [motor v] direction to [that way v]
turn [motor v] on for (1.8) seconds
turn [motor v] off`
  },
  "navantazhuvach-vylkovyi-z-antenoiu": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (55)

when [up arrow v] key pressed
set light color to (33)
set [motor v] direction to [this way v]
turn [motor v] on for (1) seconds

when [down arrow v] key pressed
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (1) seconds

when [space v] key pressed
set light color to (0)
turn [motor v] off`
  },
  "pidiomnyi-kran-na-malenkii-mashyni": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (45)
set [motor v] direction to [this way v]
turn [motor v] on for (1.5) seconds
wait (1) seconds
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "velykyi-kombain": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (75)
turn [motor v] on
forever
  set light color to (18)
  wait (0.6) seconds
  set light color to (33)
  wait (0.6) seconds
end

when distance [< v] (22)
stop [other scripts in sprite v]
turn [motor v] off
set light color to (0)
play note (64) for (0.4) beats`
  },
  "bashtovyi-kran-iz-zakhvatom": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (45)
forever
  if <(distance) < (15)> then
    set light color to (33)
    set [motor v] direction to [this way v]
    turn [motor v] on for (1.5) seconds
    wait (1.5) seconds
    set light color to (10)
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.5) seconds
    set light color to (18)
  end
end`
  },

  // ===== SPACE (38/38) =====
  "x-wing-na-pidstavtsi": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (55)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  wait (0.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.2) seconds
  wait (0.5) seconds
end`
  },
  "vantazhnyi-kosmichnyi-korabel": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
set [motor v] direction to [this way v]
turn [motor v] on for (2.5) seconds
set light color to (33)
play note (67) for (0.2) beats
wait (1.5) seconds
set light color to (18)
set [motor v] direction to [that way v]
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "dzhoistyk-upravlinnia": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (75)

when tilted [up v]
set light color to (33)
set [motor v] direction to [this way v]
set [motor v] power to (80)
turn [motor v] on

when tilted [down v]
set light color to (10)
set [motor v] direction to [that way v]
set [motor v] power to (70)
turn [motor v] on

when tilted [left v]
set light color to (0)
turn [motor v] off`
  },
  "doslidnytskyi-suputnyk": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (35)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (18)
    play note (76) for (0.2) beats
    play note (81) for (0.3) beats
    wait (1.5) seconds
    set light color to (50)
    turn [motor v] on
  end
end`
  },
  "kosmichnyi-lift": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (45)
set [motor v] direction to [this way v]
turn [motor v] on for (3.5) seconds
set light color to (33)
play note (72) for (0.3) beats
wait (2) seconds
set light color to (18)
set [motor v] direction to [that way v]
turn [motor v] on for (3.5) seconds
turn [motor v] off`
  },
  "kosmodrom": {
    code: `when green flag clicked
set light color to (18)
repeat (3)
  play note (60) for (0.2) beats
  wait (0.8) seconds
end
set light color to (0)
play note (72) for (0.5) beats
set [motor v] power to (95)
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "kosmonavt": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (45)
forever
  turn [motor v] on for (1.5) seconds
  wait (0.6) seconds
  set light color to (50)
  turn [motor v] on for (1.5) seconds
  set light color to (66)
end`
  },
  "kosmichnyi-bii": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (75)
turn [motor v] on
forever
  if <(distance) < (22)> then
    set light color to (0)
    repeat (2)
      play note (79) for (0.15) beats
      play note (67) for (0.15) beats
    end
    set [motor v] power to (100)
    wait (1) seconds
    set [motor v] power to (75)
    set light color to (66)
  end
end`
  },
  "kosmichni-perehony": {
    code: `when green flag clicked
set light color to (18)
play note (64) for (0.2) beats
wait (0.7) seconds
set light color to (33)
play note (76) for (0.3) beats
set [motor v] power to (70)
turn [motor v] on for (1) seconds
set light color to (50)
set [motor v] power to (100)
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "lokator": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (35)
turn [motor v] on
forever
  if <(distance) < (25)> then
    turn [motor v] off
    set light color to (0)
    repeat (3)
      play note (80) for (0.15) beats
      wait (0.15) seconds
    end
    wait (1) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "lunatyk": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (50)
forever
  turn [motor v] on for (2) seconds
  set light color to (66)
  wait (0.8) seconds
  set light color to (80)
end`
  },
  "marsokhid-z-manipuliatorom": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (55)
set [motor v] direction to [this way v]
turn [motor v] on
wait until <(distance) < (15)>
turn [motor v] off
set light color to (33)
play note (69) for (0.3) beats
wait (1.5) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "model-soniachnoi-systemy-z-motorom": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (30)
turn [motor v] on
forever
  set light color to (18)
  wait (2) seconds
  set light color to (10)
  wait (2) seconds
end`
  },
  "mizhzorianyi-korabel": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (60)
turn [motor v] on

when tilted [up v]
set light color to (50)
set [motor v] power to (100)
play note (72) for (0.3) beats

when tilted [down v]
set light color to (66)
set [motor v] power to (45)`
  },
  "planetokhid-z-antenoiu": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (18)
    play note (74) for (0.2) beats
    play note (78) for (0.2) beats
    wait (1.2) seconds
    set light color to (50)
    turn [motor v] on
  end
end`
  },
  "poshukovyi-vsiudykhid": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
set [motor v] direction to [this way v]
turn [motor v] on
forever
  if <(distance) < (18)> then
    turn [motor v] off
    set light color to (0)
    play note (72) for (0.3) beats
    wait (1.5) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set [motor v] direction to [this way v]
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "prybulets": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (60)
forever
  if <(distance) < (22)> then
    set light color to (80)
    play note (84) for (0.15) beats
    play note (79) for (0.15) beats
    play note (86) for (0.2) beats
    turn [motor v] on for (1.5) seconds
    set light color to (33)
  end
end`
  },
  "puskova-ustanovka": {
    code: `when green flag clicked
set light color to (18)
wait until <(distance) < (15)>
set light color to (10)
play note (60) for (0.2) beats
wait (0.8) seconds
set light color to (0)
play note (72) for (0.4) beats
set [motor v] power to (100)
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "pidvishenyi-kosmichnyi-korabel": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (2) seconds
  set light color to (66)
  wait (0.4) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (2) seconds
  set light color to (50)
end`
  },
  "radar-z-panelliu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (35)
turn [motor v] on

when distance [< v] (22)
turn [motor v] off
set light color to (0)
play note (78) for (0.25) beats
wait (1.5) seconds
set light color to (33)
turn [motor v] on`
  },
  "robot-prybultsiv": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (65)
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (92)
    play note (82) for (0.15) beats
    play note (75) for (0.2) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (1) seconds
    set [motor v] direction to [this way v]
    set light color to (80)
    turn [motor v] on
  end
end`
  },
  "robot-zakhysnyk": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (70)
forever
  if <(distance) < (22)> then
    set light color to (0)
    play note (55) for (0.25) beats
    set [motor v] power to (95)
    turn [motor v] on for (1.5) seconds
    set [motor v] power to (70)
    set light color to (66)
  end
end`
  },
  "robot-okhoronets": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (55)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    repeat (3)
      set light color to (0)
      play note (72) for (0.2) beats
      set light color to (18)
      wait (0.2) seconds
    end
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "robot-shukach": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
set [motor v] direction to [this way v]
turn [motor v] on
wait until <(distance) < (15)>
turn [motor v] off
set light color to (33)
play note (67) for (0.2) beats
play note (72) for (0.3) beats
play note (76) for (0.4) beats`
  },
  "suputnyky": {
    code: `when green flag clicked
set [motor v] power to (35)
turn [motor v] on
forever
  set light color to (66)
  wait (1) seconds
  set light color to (50)
  wait (1) seconds
end`
  },
  "teleskop-khabbl": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (30)
repeat (4)
  turn [motor v] on for (1.2) seconds
  turn [motor v] off
  set light color to (50)
  play note (79) for (0.15) beats
  wait (1.5) seconds
  set light color to (66)
end`
  },
  "turnir-robotiv": {
    code: `when green flag clicked
set light color to (18)
wait (2) seconds
set light color to (0)
set [motor v] power to (85)
turn [motor v] on
forever
  if <(distance) < (22)> then
    set [motor v] power to (100)
    wait (1.5) seconds
    set [motor v] power to (85)
  end
end`
  },
  "khakerskyi-prylad": {
    code: `when green flag clicked
set [motor v] power to (50)
turn [motor v] on
repeat (6)
  set light color to (33)
  play note (76) for (0.1) beats
  wait (0.2) seconds
  set light color to (50)
  play note (81) for (0.1) beats
  wait (0.2) seconds
end
set light color to (33)
turn [motor v] off`
  },
  "kharvester": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (70)
forever
  turn [motor v] on for (2.5) seconds
  turn [motor v] off
  set light color to (18)
  play note (64) for (0.2) beats
  wait (1) seconds
  set light color to (10)
end`
  },
  "inoplanetianyn": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (55)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1) seconds
  play note (83) for (0.2) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
  play note (77) for (0.2) beats
end`
  },
  "planetokhid-iz-soniachnymy-paneliamy": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (55)
forever
  turn [motor v] on for (3) seconds
  turn [motor v] off
  set light color to (33)
  wait (2) seconds
  set light color to (18)
end`
  },
  "planetokhid-z-radarom": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
turn [motor v] on
forever
  if <(distance) < (22)> then
    turn [motor v] off
    set light color to (0)
    play note (76) for (0.2) beats
    wait (1.2) seconds
    set light color to (50)
    turn [motor v] on
  end
end`
  },
  "radar-z-tarilkoiu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (35)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (18)
    play note (80) for (0.2) beats
    wait (1.5) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "model-soniachnoi-systemy-iz-sontsem": {
    code: `when green flag clicked
set [motor v] power to (30)
turn [motor v] on
forever
  set light color to (18)
  wait (1.5) seconds
  set light color to (10)
  wait (1.5) seconds
  set light color to (0)
  wait (1.5) seconds
end`
  },
  "marsokhid-z-kameroiu": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (55)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (50)
    play note (84) for (0.15) beats
    wait (1.5) seconds
    set light color to (10)
    turn [motor v] on
  end
end`
  },
  "rover-z-kameroiu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (60)
repeat (3)
  turn [motor v] on for (2) seconds
  turn [motor v] off
  set light color to (50)
  play note (82) for (0.15) beats
  wait (1.2) seconds
  set light color to (33)
end`
  },

  // ===== AIRCRAFT & HELICOPTERS (35/35) =====
  "aeroplan-na-pidstavtsi": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (45)
turn [motor v] on for (1.5) seconds
set [motor v] power to (80)
turn [motor v] on for (3) seconds
set [motor v] power to (45)
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "biplan": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (60)
turn [motor v] on

when tilted [up v]
set light color to (33)
set [motor v] power to (90)

when tilted [down v]
set light color to (18)
set [motor v] power to (50)`
  },
  "vertolit-ka-32": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (40)
turn [motor v] on for (1.5) seconds
set light color to (33)
set [motor v] power to (85)
turn [motor v] on for (4) seconds
set light color to (18)
set [motor v] power to (45)
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "vynyshchuvach": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (70)
turn [motor v] on
forever
  if <tilted [up v]?> then
    set light color to (0)
    set [motor v] power to (100)
    play note (76) for (0.2) beats
    wait (1.5) seconds
    set [motor v] power to (70)
    set light color to (66)
  end
end`
  },
  "hidroplan-z-dovhymy-krylamy": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (50)
turn [motor v] on for (2) seconds
set light color to (66)
set [motor v] power to (85)
turn [motor v] on for (3.5) seconds
set light color to (50)
turn [motor v] off`
  },
  "dvokhvyntovyi-vertolit": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (50)
turn [motor v] on for (1.5) seconds
set [motor v] power to (90)
turn [motor v] on
wait until <(distance) < (18)>
set light color to (18)
set [motor v] power to (45)
wait (1.5) seconds
turn [motor v] off`
  },
  "kvadrokopter": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (75)
turn [motor v] on

when tilted [up v]
set light color to (33)
set [motor v] power to (100)

when tilted [down v]
set light color to (18)
set [motor v] power to (45)

when tilted [left v]
set light color to (0)
turn [motor v] off`
  },
  "malenkyi-konvertoplan": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (55)
turn [motor v] on for (2) seconds
set light color to (33)
set [motor v] power to (90)
turn [motor v] on for (2.5) seconds
set light color to (18)
turn [motor v] off`
  },
  "litak-na-virazhakh": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (75)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (2) seconds
  set light color to (18)
  set [motor v] direction to [that way v]
  turn [motor v] on for (2) seconds
  set light color to (0)
end`
  },
  "litak-z-dovhym-krylom": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (60)
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (18)
    set [motor v] power to (90)
    wait (1.5) seconds
    set [motor v] power to (60)
    set light color to (66)
  end
end`
  },
  "velykyi-vertolit": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (35)
turn [motor v] on for (1.2) seconds
set [motor v] power to (65)
turn [motor v] on for (1.5) seconds
set light color to (33)
set [motor v] power to (95)
turn [motor v] on for (3.5) seconds
set [motor v] power to (40)
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "konvertoplan-z-dovhymy-hvyntamy": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (50)
turn [motor v] on for (2) seconds
play note (67) for (0.2) beats
set light color to (50)
set [motor v] power to (85)
turn [motor v] on for (3) seconds
set light color to (66)
turn [motor v] off`
  },
  "vertolit-na-kolesakh": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
set [motor v] direction to [this way v]
turn [motor v] on for (2.5) seconds
set light color to (18)
wait (0.8) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "vertolit-z-vantazhem-na-trosi": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (45)
set [motor v] direction to [this way v]
turn [motor v] on for (2.5) seconds
set light color to (33)
play note (72) for (0.2) beats
wait (1.5) seconds
set light color to (10)
set [motor v] direction to [that way v]
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "aeroplan-z-antenoiu": {
    code: `when green flag clicked
set light color to (50)
play note (76) for (0.15) beats
play note (80) for (0.15) beats
set [motor v] power to (75)
turn [motor v] on for (3.5) seconds
turn [motor v] off`
  },
  "plaskyi-vertolit": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (70)
forever
  turn [motor v] on for (2.5) seconds
  set light color to (50)
  wait (0.5) seconds
  set light color to (33)
end`
  },
  "hidroplan-na-poplavkakh": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (65)
turn [motor v] on

when distance [< v] (20)
set light color to (33)
set [motor v] power to (40)
wait (1.5) seconds
turn [motor v] off`
  },
  "litak-biplan-na-poplavkakh": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (55)
turn [motor v] on for (1.8) seconds
set light color to (18)
set [motor v] power to (85)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "litak-iz-shasi": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
set [motor v] direction to [this way v]
turn [motor v] on for (2.5) seconds
set light color to (50)
set [motor v] power to (95)
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "litak-na-pidstavtsi": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (65)
forever
  if <tilted [up v]?> then
    set light color to (33)
    set [motor v] power to (95)
    turn [motor v] on for (1.5) seconds
  else
    set light color to (66)
    set [motor v] power to (55)
    turn [motor v] on for (1) seconds
  end
end`
  },
  "boiovyi-vertolit": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (85)
turn [motor v] on
forever
  if <(distance) < (22)> then
    set light color to (0)
    repeat (2)
      play note (74) for (0.15) beats
      wait (0.15) seconds
    end
    set light color to (33)
  end
end`
  },
  "litak-na-stovpi": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
forever
  turn [motor v] on for (3) seconds
  set light color to (18)
  wait (0.6) seconds
  set light color to (50)
end`
  },
  "aeroplan-na-shchohli": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (55)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (2.2) seconds
  wait (0.4) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (2.2) seconds
  wait (0.4) seconds
end`
  },
  "litak-shcho-zlitaie": {
    code: `when green flag clicked
set light color to (18)
play note (60) for (0.2) beats
set [motor v] power to (45)
turn [motor v] on for (1.2) seconds
set light color to (33)
set [motor v] power to (75)
turn [motor v] on for (1.2) seconds
set light color to (50)
set [motor v] power to (100)
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "vertolit-z-raketamy": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (80)
turn [motor v] on

when [space v] key pressed
set light color to (0)
play note (79) for (0.15) beats
play note (64) for (0.2) beats
wait (0.5) seconds
set light color to (33)`
  },
  "litak-vynyshchuvach": {
    code: `when green flag clicked
set light color to (66)
play note (64) for (0.2) beats
set [motor v] power to (100)
turn [motor v] on for (3) seconds
set light color to (0)
turn [motor v] off`
  },
  "transportnyi-vertolit": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (55)
turn [motor v] on for (2) seconds
set light color to (33)
set [motor v] power to (80)
turn [motor v] on for (3.5) seconds
set light color to (10)
play note (69) for (0.25) beats
turn [motor v] off`
  },
  "vertolit-z-zhovtoiu-kabinoiu": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (75)
turn [motor v] on
forever
  if <(distance) < (18)> then
    set light color to (10)
    set [motor v] power to (45)
    wait (2) seconds
    set [motor v] power to (75)
    set light color to (18)
  end
end`
  },
  "vertolit-z-ochyma": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (70)
turn [motor v] on
forever
  if <(distance) < (20)> then
    set light color to (18)
    play note (72) for (0.2) beats
    set [motor v] power to (95)
    wait (1.2) seconds
    set [motor v] power to (70)
    set light color to (50)
  end
end`
  },
  "vertolit-z-krylamy": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (60)
turn [motor v] on for (1.5) seconds
set light color to (50)
set [motor v] power to (95)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "vertolit-na-pidstavtsi": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
forever
  turn [motor v] on for (2.5) seconds
  set light color to (18)
  wait (0.5) seconds
  set light color to (33)
end`
  },
  "malenkyi-vertolit": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (75)
turn [motor v] on for (3.5) seconds
set light color to (33)
turn [motor v] off`
  },
  "malenkyi-litak-na-stiitsi": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (60)
forever
  turn [motor v] on for (2) seconds
  wait (0.5) seconds
end`
  },
  "multiashnyi-vertolit": {
    code: `when green flag clicked
set light color to (92)
set [motor v] power to (65)
repeat (3)
  turn [motor v] on for (1.2) seconds
  play note (72) for (0.15) beats
  play note (76) for (0.2) beats
  wait (0.4) seconds
end
turn [motor v] off`
  },
  "vertolit-z-dovhym-hvyntom": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (40)
turn [motor v] on for (1.5) seconds
set [motor v] power to (75)
turn [motor v] on for (3.5) seconds
set [motor v] power to (35)
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },

  // ===== PEOPLE (31/31) =====
  "bii-iz-vedmedem": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (75)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.8) seconds
  play note (46) for (0.2) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.8) seconds
  wait (0.3) seconds
end`
  },
  "valentynka": {
    code: `when green flag clicked
set [motor v] power to (40)
turn [motor v] on
forever
  set light color to (92)
  play note (64) for (0.25) beats
  wait (0.4) seconds
  set light color to (0)
  play note (67) for (0.25) beats
  wait (0.4) seconds
end`
  },
  "velosypedyst-na-trykolisnomu": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
turn [motor v] on
forever
  if <(distance) < (18)> then
    turn [motor v] off
    set light color to (18)
    play note (76) for (0.15) beats
    play note (76) for (0.15) beats
    wait (1.5) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "velosypedysty": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (55)
turn [motor v] on for (2) seconds
set light color to (33)
set [motor v] power to (85)
turn [motor v] on for (3) seconds
turn [motor v] off`
  },
  "holfist": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (85)
forever
  if <(distance) < (15)> then
    set light color to (18)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.4) seconds
    play note (72) for (0.15) beats
    wait (0.6) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.4) seconds
    set light color to (33)
  end
end`
  },
  "huliver": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (50)
forever
  turn [motor v] on for (2.5) seconds
  play note (48) for (0.3) beats
  wait (0.6) seconds
end`
  },
  "dyryhent": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (50)
repeat (4)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.6) seconds
  play note (60) for (0.2) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.6) seconds
  play note (64) for (0.2) beats
end
play note (67) for (0.4) beats
turn [motor v] off`
  },
  "karlson": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (45)
turn [motor v] on for (1) seconds
set light color to (10)
set [motor v] power to (85)
turn [motor v] on for (3.5) seconds
play note (72) for (0.2) beats
turn [motor v] off`
  },
  "kovali": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (70)
forever
  turn [motor v] on for (0.6) seconds
  set light color to (0)
  play note (52) for (0.15) beats
  wait (0.4) seconds
  set light color to (10)
end`
  },
  "krokuiucha-liudyna": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (55)
forever
  turn [motor v] on for (2) seconds
  wait (0.5) seconds
end`
  },
  "kukhar": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (50)
repeat (5)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.8) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.8) seconds
end
set light color to (33)
play note (76) for (0.3) beats
turn [motor v] off`
  },
  "lyzhnyk-na-pidstavtsi": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (65)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
end`
  },
  "lytsar-na-koni": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (75)
set [motor v] direction to [this way v]
turn [motor v] on
wait until <(distance) < (20)>
turn [motor v] off
set light color to (0)
play note (60) for (0.2) beats
play note (67) for (0.4) beats`
  },
  "lytsarskyi-turnir": {
    code: `when green flag clicked
set light color to (18)
play note (60) for (0.2) beats
play note (67) for (0.3) beats
set light color to (0)
set [motor v] power to (90)
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "liudyna-z-vozom": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (55)
set [motor v] direction to [this way v]
turn [motor v] on for (3.5) seconds
wait (1) seconds
set light color to (18)
set [motor v] direction to [that way v]
turn [motor v] on for (2) seconds
turn [motor v] off`
  },
  "mandrivnyky": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (60)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (18)
    wait (1.5) seconds
    set light color to (33)
    turn [motor v] on
  end
end`
  },
  "muzykant": {
    code: `when green flag clicked
set [motor v] power to (55)
turn [motor v] on
repeat (2)
  set light color to (66)
  play note (60) for (0.25) beats
  set light color to (80)
  play note (64) for (0.25) beats
  set light color to (92)
  play note (67) for (0.25) beats
  set light color to (18)
  play note (72) for (0.4) beats
end
turn [motor v] off`
  },
  "pidtiahuvannia": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (55)
repeat (5)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1) seconds
  set light color to (33)
  wait (0.3) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
  set light color to (50)
end
play note (72) for (0.3) beats
turn [motor v] off`
  },
  "rybalka": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (45)
forever
  if <(distance) < (15)> then
    set light color to (33)
    play note (74) for (0.2) beats
    set [motor v] direction to [this way v]
    turn [motor v] on for (1.8) seconds
    wait (1.5) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.8) seconds
    set light color to (50)
  end
end`
  },
  "rodeo": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (75)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.7) seconds
  set [motor v] power to (95)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.6) seconds
  set [motor v] power to (75)
end`
  },
  "tantsiuryst-na-platformi": {
    code: `when green flag clicked
set [motor v] power to (60)
turn [motor v] on
forever
  set light color to (92)
  play note (67) for (0.2) beats
  wait (0.3) seconds
  set light color to (66)
  play note (71) for (0.2) beats
  wait (0.3) seconds
end`
  },
  "tantsi": {
    code: `when green flag clicked
set [motor v] power to (65)
forever
  set light color to (80)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  play note (64) for (0.2) beats
  set light color to (92)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.2) seconds
  play note (69) for (0.2) beats
end`
  },
  "turyst": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (55)
repeat (3)
  turn [motor v] on for (2.2) seconds
  turn [motor v] off
  set light color to (18)
  wait (1) seconds
  set light color to (33)
end`
  },
  "khudozhnyk": {
    code: `when green flag clicked
set [motor v] power to (45)
repeat (6)
  set light color to (92)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.7) seconds
  set light color to (50)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.7) seconds
end
turn [motor v] off`
  },
  "tsyrkach": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (65)
forever
  turn [motor v] on for (1.5) seconds
  set light color to (92)
  play note (72) for (0.2) beats
  play note (76) for (0.2) beats
  wait (0.4) seconds
  set light color to (18)
end`
  },
  "shakhtar": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (65)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.6) seconds
  play note (50) for (0.15) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.6) seconds
  wait (0.3) seconds
end`
  },
  "shtanhist": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (55)
repeat (3)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.4) seconds
  set light color to (33)
  play note (67) for (0.25) beats
  wait (1) seconds
  set light color to (10)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.4) seconds
  wait (0.6) seconds
end
turn [motor v] off`
  },
  "indianets": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (60)
forever
  turn [motor v] on for (1.4) seconds
  play note (55) for (0.2) beats
  play note (52) for (0.25) beats
  wait (0.4) seconds
end`
  },
  "tantsiuryst-na-pidstavtsi": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (55)
forever
  turn [motor v] on for (2) seconds
  set light color to (50)
  wait (0.3) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (2) seconds
  set [motor v] direction to [this way v]
  set light color to (80)
end`
  },
  "shaleni-fanaty-z-praportsiamy": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (80)
forever
  if <(distance) < (25)> then
    set light color to (0)
    repeat (4)
      set [motor v] direction to [this way v]
      turn [motor v] on for (0.3) seconds
      set [motor v] direction to [that way v]
      turn [motor v] on for (0.3) seconds
    end
    play note (72) for (0.2) beats
    play note (76) for (0.3) beats
    set light color to (18)
  end
end`
  },
  "vysokyi-tantsiuryst": {
    code: `when green flag clicked
set light color to (92)
set [motor v] power to (50)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.5) seconds
  set light color to (18)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.5) seconds
  set light color to (92)
end`
  },

  // ===== SPORTS (14/14) =====
  "basket-bot": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (90)
forever
  if <(distance) < (15)> then
    set light color to (33)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.4) seconds
    play note (76) for (0.25) beats
    wait (0.8) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.4) seconds
    set light color to (10)
  end
end`
  },
  "velotrenazher": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (45)
turn [motor v] on for (2) seconds
set light color to (18)
set [motor v] power to (75)
turn [motor v] on for (2.5) seconds
set light color to (0)
set [motor v] power to (95)
turn [motor v] on for (2) seconds
play note (72) for (0.3) beats
turn [motor v] off`
  },
  "vorotar-z-miachem": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (85)
forever
  if <(distance) < (20)> then
    set light color to (0)
    play note (74) for (0.2) beats
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.6) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.6) seconds
    set light color to (33)
  end
end`
  },
  "himnast": {
    code: `when green flag clicked
set light color to (66)
set [motor v] power to (60)
repeat (3)
  turn [motor v] on for (1.5) seconds
  set light color to (92)
  wait (0.4) seconds
  set light color to (66)
end
play note (72) for (0.3) beats
turn [motor v] off`
  },
  "kit-na-vysokomu-velosypedi": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (55)
turn [motor v] on
forever
  if <(distance) < (20)> then
    turn [motor v] off
    set light color to (0)
    play note (79) for (0.2) beats
    wait (1.5) seconds
    set light color to (18)
    turn [motor v] on
  end
end`
  },
  "snoubordyst": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (70)
forever
  if <tilted [left v]?> then
    set light color to (66)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.8) seconds
  else
    set light color to (50)
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.8) seconds
  end
end`
  },
  "fitnes-kit": {
    code: `when green flag clicked
set light color to (92)
set [motor v] power to (60)
repeat (6)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.7) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.7) seconds
end
play note (76) for (0.25) beats
turn [motor v] off`
  },
  "velosypedyst-na-trenazheri": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (50)
turn [motor v] on for (2.5) seconds
set light color to (10)
set [motor v] power to (90)
turn [motor v] on for (2.5) seconds
set light color to (33)
turn [motor v] off`
  },
  "lyzhnyk-z-palytsiamy": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (65)
forever
  turn [motor v] on for (1.2) seconds
  wait (0.3) seconds
end`
  },
  "vorotar-na-reitsi": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (80)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.9) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.9) seconds
end`
  },
  "lyzhnyk-u-prysidi": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
turn [motor v] on for (1.5) seconds
set light color to (66)
set [motor v] power to (95)
turn [motor v] on for (2.5) seconds
turn [motor v] off`
  },
  "vorotar-i-napadnyk": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (85)
forever
  if <(distance) < (18)> then
    set light color to (0)
    play note (72) for (0.2) beats
    turn [motor v] on for (0.5) seconds
    wait (0.8) seconds
    set light color to (33)
  end
end`
  },
  "vorotar-na-platformi": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (80)

when [left arrow v] key pressed
set light color to (50)
set [motor v] direction to [this way v]
turn [motor v] on for (0.5) seconds

when [right arrow v] key pressed
set light color to (18)
set [motor v] direction to [that way v]
turn [motor v] on for (0.5) seconds`
  },
  "lyzhnyk-na-kolesakh": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (75)
set [motor v] direction to [this way v]
turn [motor v] on for (3) seconds
set light color to (33)
play note (72) for (0.2) beats
turn [motor v] off`
  },

  // ===== INSECTS (+22 -> 23/23) =====
  "bohomol-na-kolesakh": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (50)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (4)> then
    set light color to (0)
    set [motor v] power to (95)
    play note (76) for (0.15) beats
    turn [motor v] on for (0.6) seconds
    turn [motor v] off
    wait (0.5) seconds
    set [motor v] power to (50)
    set light color to (33)
  end
end`
  },
  "husenytsia-na-kolesakh": {
    code: `when green flag clicked
set light color to (28)
set [motor v] power to (40)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.8) seconds
  wait (0.3) seconds
  if <(distance) < (5)> then
    set light color to (12)
    set [motor v] direction to [that way v]
    turn [motor v] on for (1) seconds
    set light color to (28)
  end
end`
  },
  "zhuk": {
    code: `when green flag clicked
set light color to (16)
set [motor v] power to (55)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (4)> then
    turn [motor v] off
    set light color to (0)
    play note (55) for (0.2) beats
    set [motor v] direction to [reverse v]
    turn [motor v] on for (1.2) seconds
    set light color to (16)
  end
end`
  },
  "zemlemirka": {
    code: `when green flag clicked
set [motor v] power to (45)
forever
  set light color to (35)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.7) seconds
  wait (0.25) seconds
  set light color to (22)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.35) seconds
  wait (0.25) seconds
end`
  },
  "komar": {
    code: `when green flag clicked
set light color to (60)
forever
  set [motor v] power to (95)
  turn [motor v] on for (0.4) seconds
  play note (92) for (0.15) beats
  if <(distance) < (6)> then
    set light color to (0)
    set [motor v] direction to [reverse v]
    turn [motor v] on for (0.8) seconds
    set light color to (60)
  end
  wait (0.2) seconds
end`
  },
  "konyk": {
    code: `when green flag clicked
set light color to (33)
forever
  set [motor v] power to (35)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.4) seconds
  wait (0.5) seconds
  set light color to (18)
  set [motor v] power to (100)
  play note (84) for (0.1) beats
  turn [motor v] on for (0.5) seconds
  turn [motor v] off
  set light color to (33)
  wait (1) seconds
end`
  },
  "murakha": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (60)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (20)
    play note (64) for (0.15) beats
    wait (0.6) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set light color to (10)
  end
end`
  },
  "pavuk-na-pavutyntsi": {
    code: `when green flag clicked
set light color to (80)
set [motor v] power to (40)
set [motor v] direction to [this way v]
turn [motor v] on for (1.5) seconds
turn [motor v] off
forever
  wait until <(distance) < (5)>
  set light color to (0)
  play note (69) for (0.15) beats
  set [motor v] power to (90)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.2) seconds
  wait (1) seconds
  set light color to (80)
  set [motor v] power to (40)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.5) seconds
  turn [motor v] off
end`
  },
  "skorpion-na-kolesakh": {
    code: `when green flag clicked
set light color to (14)
set [motor v] power to (65)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (0)
    play note (52) for (0.25) beats
    set [motor v] power to (100)
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.7) seconds
    set [motor v] direction to [this way v]
    set [motor v] power to (65)
    set light color to (14)
  end
end`
  },
  "tsvirkun": {
    code: `when green flag clicked
set light color to (30)
forever
  if <(distance) < (4)> then
    turn [motor v] off
    set light color to (55)
    wait (1.5) seconds
  else
    set light color to (30)
    set [motor v] power to (70)
    repeat (3)
      turn [motor v] on for (0.2) seconds
      play note (88) for (0.1) beats
      wait (0.15) seconds
    end
    wait (0.6) seconds
  end
end`
  },
  "cherviak": {
    code: `when green flag clicked
set light color to (24)
set [motor v] power to (30)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.9) seconds
  wait (0.4) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.4) seconds
  wait (0.4) seconds
end`
  },
  "dovha-husenytsia": {
    code: `when green flag clicked
set light color to (36)
forever
  if <tilted [any v]?> then
    turn [motor v] off
    set light color to (0)
    play note (60) for (0.2) beats
    wait (1) seconds
  else
    set light color to (36)
    set [motor v] power to (35)
    turn [motor v] on for (0.7) seconds
    set [motor v] power to (65)
    turn [motor v] on for (0.7) seconds
    wait (0.2) seconds
  end
end`
  },
  "mukha-na-stryzhni": {
    code: `when green flag clicked
set light color to (58)
set [motor v] direction to [this way v]
forever
  set [motor v] power to (85)
  turn [motor v] on for (1) seconds
  play note (86) for (0.12) beats
  set [motor v] power to (55)
  turn [motor v] on for (0.6) seconds
end

when [space v] key pressed
stop [other scripts in sprite v]
set [motor v] direction to [reverse v]
set light color to (90)
set [motor v] power to (100)
turn [motor v] on for (1.2) seconds
turn [motor v] off`
  },
  "bohomol-z-kleshniamy": {
    code: `when green flag clicked
set light color to (33)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (0)
  set [motor v] power to (100)
  set [motor v] direction to [this way v]
  play note (74) for (0.15) beats
  turn [motor v] on for (0.45) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.45) seconds
  turn [motor v] off
  set light color to (33)
  wait (0.8) seconds
end`
  },
  "plaskyi-skorpion": {
    code: `when green flag clicked
set light color to (12)
set [motor v] power to (55)
forever
  if <tilted [up v]?> then
    set light color to (0)
    set [motor v] power to (100)
    set [motor v] direction to [that way v]
    play note (48) for (0.25) beats
    turn [motor v] on for (0.6) seconds
    turn [motor v] off
    wait (0.7) seconds
    set [motor v] power to (55)
    set light color to (12)
  else
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.8) seconds
    wait (0.2) seconds
  end
end`
  },
  "pavuk-na-vazheli": {
    code: `when green flag clicked
set light color to (75)
set [motor v] power to (50)
forever
  if <(distance) < (5)> then
    set light color to (0)
    set [motor v] power to (95)
    play note (62) for (0.15) beats
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.5) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.5) seconds
    set light color to (75)
  else
    set [motor v] power to (40)
    turn [motor v] on for (0.4) seconds
    wait (0.4) seconds
  end
end`
  },
  "pavuk-z-dovhymy-lapamy": {
    code: `when green flag clicked
set light color to (82)
set [motor v] power to (60)
set [motor v] direction to [this way v]
forever
  turn [motor v] on for (1) seconds
  wait (0.2) seconds
  if <(distance) < (5)> then
    set light color to (0)
    set [motor v] direction to [reverse v]
    play note (57) for (0.2) beats
    turn [motor v] on for (1.3) seconds
    set light color to (82)
  end
end`
  },
  "skorpion-z-ochyma": {
    code: `when green flag clicked
set light color to (18)
turn [motor v] off
forever
  wait until <(distance) < (6)>
  repeat (2)
    set light color to (0)
    wait (0.15) seconds
    set light color to (12)
    wait (0.15) seconds
  end
  set [motor v] power to (90)
  set [motor v] direction to [this way v]
  play note (54) for (0.2) beats
  turn [motor v] on for (0.6) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.6) seconds
  turn [motor v] off
  set light color to (18)
end`
  },
  "babka-z-motorom": {
    code: `when green flag clicked
set light color to (52)
forever
  set [motor v] power to (95)
  turn [motor v] on for (1.2) seconds
  set light color to (62)
  set [motor v] power to (45)
  turn [motor v] on for (0.8) seconds
  set light color to (52)
  wait (0.3) seconds
end`
  },
  "velykyi-pavuk": {
    code: `when green flag clicked
set light color to (85)
set [motor v] power to (70)
set [motor v] direction to [this way v]
turn [motor v] on for (2) seconds
turn [motor v] off

when [up arrow v] key pressed
stop [other scripts in sprite v]
set light color to (33)
set [motor v] power to (80)
set [motor v] direction to [this way v]
turn [motor v] on

when [down arrow v] key pressed
stop [other scripts in sprite v]
set light color to (12)
set [motor v] power to (80)
set [motor v] direction to [that way v]
turn [motor v] on

when [space v] key pressed
stop [other scripts in sprite v]
turn [motor v] off
set light color to (0)`
  },
  "pavuk-iz-shesterniamy": {
    code: `when green flag clicked
set light color to (68)
set [motor v] direction to [this way v]
forever
  set [motor v] power to (45)
  turn [motor v] on for (1) seconds
  set [motor v] power to (85)
  turn [motor v] on for (0.8) seconds
  if <(distance) < (4)> then
    set light color to (0)
    set [motor v] direction to [reverse v]
    turn [motor v] on for (1.2) seconds
    set light color to (68)
  end
end`
  },
  "babka-z-propelerom": {
    code: `when green flag clicked
set light color to (55)
set [motor v] direction to [this way v]
set [motor v] power to (35)
turn [motor v] on for (0.8) seconds
set [motor v] power to (75)
turn [motor v] on for (0.8) seconds
forever
  set [motor v] power to (100)
  turn [motor v] on
  if <tilted [left v]?> then
    set light color to (42)
    set [motor v] direction to [this way v]
  end
  if <tilted [right v]?> then
    set light color to (66)
    set [motor v] direction to [that way v]
  end
end`
  },

  // ===== BIRDS (+18 -> 18/18) =====
  "kakadu": {
    code: `when green flag clicked
set light color to (18)
forever
  if <(distance) < (5)> then
    set light color to (90)
    set [motor v] power to (75)
    repeat (3)
      set [motor v] direction to [this way v]
      turn [motor v] on for (0.3) seconds
      play note (81) for (0.15) beats
      set [motor v] direction to [that way v]
      turn [motor v] on for (0.3) seconds
    end
    set light color to (18)
  else
    turn [motor v] off
    wait (0.2) seconds
  end
end`
  },
  "kachka-shcho-povertaietsia-kachka": {
    code: `when green flag clicked
set light color to (17)
set [motor v] power to (55)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.1) seconds
  play note (64) for (0.2) beats
  wait (0.25) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.1) seconds
  play note (60) for (0.2) beats
  wait (0.25) seconds
end`
  },
  "papuha-na-zherdyntsi": {
    code: `when green flag clicked
set light color to (33)
turn [motor v] off
forever
  wait until <(distance) < (6)>
  set light color to (0)
  set [motor v] power to (50)
  turn [motor v] on for (0.5) seconds
  play note (76) for (0.2) beats
  play note (79) for (0.2) beats
  play note (84) for (0.3) beats
  set [motor v] direction to [reverse v]
  turn [motor v] on for (0.5) seconds
  turn [motor v] off
  set light color to (33)
  wait (1) seconds
end`
  },
  "pelikan-shcho-letyt": {
    code: `when green flag clicked
set light color to (54)
set [motor v] direction to [this way v]
forever
  set [motor v] power to (60)
  turn [motor v] on for (1.6) seconds
  set light color to (60)
  turn [motor v] off
  wait (0.7) seconds
  set light color to (54)
end`
  },
  "ptakh-na-nizhkakh": {
    code: `when green flag clicked
set light color to (15)
set [motor v] power to (50)
set [motor v] direction to [this way v]
forever
  turn [motor v] on for (1.2) seconds
  turn [motor v] off
  set light color to (25)
  play note (79) for (0.12) beats
  wait (0.5) seconds
  set light color to (15)
end`
  },
  "ptakh-makhaie-krylamy": {
    code: `when green flag clicked
set light color to (48)
set [motor v] direction to [this way v]
set [motor v] power to (90)
turn [motor v] on for (1) seconds
forever
  set [motor v] power to (60)
  turn [motor v] on for (1.5) seconds
  set [motor v] power to (35)
  turn [motor v] on for (0.8) seconds
end

when [space v] key pressed
stop [other scripts in sprite v]
set light color to (15)
set [motor v] power to (100)
play note (83) for (0.2) beats
turn [motor v] on for (1.5) seconds
turn [motor v] off`
  },
  "ptakhy": {
    code: `when green flag clicked
set [motor v] power to (65)
forever
  set light color to (45)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  play note (77) for (0.15) beats
  set light color to (18)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.2) seconds
  play note (81) for (0.15) beats
end`
  },
  "ptashenia-v-yaitsi": {
    code: `when green flag clicked
set light color to (16)
turn [motor v] off
forever
  wait until <tilted [any v]?>
  set light color to (20)
  set [motor v] power to (45)
  repeat (2)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.25) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.25) seconds
  end
  set [motor v] power to (80)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.7) seconds
  play note (84) for (0.2) beats
  play note (88) for (0.25) beats
  turn [motor v] off
  wait (1.5) seconds
  set light color to (16)
end`
  },
  "ptasheniata": {
    code: `when green flag clicked
set light color to (18)
turn [motor v] off
forever
  wait until <(distance) < (5)>
  set light color to (28)
  set [motor v] power to (60)
  repeat (4)
    turn [motor v] on for (0.25) seconds
    play note (86) for (0.1) beats
    wait (0.15) seconds
  end
  turn [motor v] off
  set light color to (18)
  wait (0.8) seconds
end`
  },
  "pinhvin": {
    code: `when green flag clicked
set light color to (58)
set [motor v] power to (45)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.55) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.55) seconds
end`
  },
  "straus": {
    code: `when green flag clicked
set light color to (12)
set [motor v] power to (90)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (4)> then
    turn [motor v] off
    set light color to (0)
    play note (55) for (0.2) beats
    set [motor v] power to (65)
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.9) seconds
    turn [motor v] off
    wait (0.8) seconds
    set [motor v] direction to [this way v]
    set [motor v] power to (90)
    set light color to (12)
  end
end`
  },
  "tantsiuiuchi-ptakhy": {
    code: `when green flag clicked
set [motor v] power to (60)
forever
  set light color to (90)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.8) seconds
  play note (72) for (0.15) beats
  play note (76) for (0.15) beats
  set light color to (50)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.8) seconds
  play note (79) for (0.2) beats
  set light color to (18)
  wait (0.2) seconds
end`
  },
  "pelikan-z-dovhym-dzobom": {
    code: `when green flag clicked
set light color to (56)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (16)
  set [motor v] power to (70)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.55) seconds
  play note (65) for (0.2) beats
  wait (0.4) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.55) seconds
  turn [motor v] off
  set light color to (56)
  wait (0.8) seconds
end`
  },
  "kachka-z-velykym-okom": {
    code: `when green flag clicked
set light color to (17)
forever
  if <(distance) < (5)> then
    set light color to (33)
    set [motor v] power to (70)
    play note (67) for (0.15) beats
    turn [motor v] on for (1) seconds
    set light color to (17)
  else
    set [motor v] power to (35)
    turn [motor v] on for (0.5) seconds
    wait (0.4) seconds
  end
end`
  },
  "sova-z-krylamy": {
    code: `when green flag clicked
set light color to (72)
forever
  if <(distance) < (6)> then
    set light color to (82)
    play note (55) for (0.3) beats
    play note (50) for (0.4) beats
    set [motor v] power to (45)
    turn [motor v] on for (1.4) seconds
    turn [motor v] off
    wait (0.8) seconds
    set light color to (72)
  else
    wait (0.2) seconds
  end
end`
  },
  "papuha-na-katapulti": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (40)
set [motor v] direction to [this way v]
turn [motor v] on for (0.4) seconds
turn [motor v] off

when [space v] key pressed
set light color to (0)
set [motor v] power to (100)
set [motor v] direction to [that way v]
play note (79) for (0.15) beats
turn [motor v] on for (0.5) seconds
turn [motor v] off
set light color to (18)
play note (84) for (0.25) beats`
  },
  "ptakh-z-velykymy-ochyma": {
    code: `when green flag clicked
set light color to (46)
turn [motor v] off
forever
  wait until <(distance) < (6)>
  set light color to (20)
  set [motor v] power to (55)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.5) seconds
  play note (82) for (0.18) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.5) seconds
  turn [motor v] off
  set light color to (46)
  wait (0.6) seconds
end`
  },
  "kachka-na-vizku": {
    code: `when green flag clicked
set light color to (16)
set [motor v] power to (60)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (0)
    play note (62) for (0.2) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (1) seconds
    set [motor v] direction to [this way v]
    set light color to (16)
  end
end`
  },

  // ===== SHIPS (+17 -> 17/17) =====
  "batyskaf-na-trosi": {
    code: `when green flag clicked
set light color to (55)
set [motor v] power to (40)
set [motor v] direction to [this way v]
turn [motor v] on for (2.2) seconds
turn [motor v] off
set light color to (68)
play note (52) for (0.3) beats
wait (1.5) seconds
set [motor v] direction to [that way v]
turn [motor v] on for (2.2) seconds
turn [motor v] off
set light color to (33)
play note (72) for (0.2) beats`
  },
  "vitrylnyk": {
    code: `when green flag clicked
set light color to (52)
forever
  set [motor v] power to (45)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.4) seconds
  wait (0.4) seconds
  set [motor v] power to (35)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.4) seconds
  wait (0.4) seconds
end`
  },
  "hondola": {
    code: `when green flag clicked
set light color to (60)
set [motor v] power to (40)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.1) seconds
  play note (64) for (0.25) beats
  wait (0.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.1) seconds
  play note (67) for (0.25) beats
  wait (0.5) seconds
end`
  },
  "katamaran-doslidnyk": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (60)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (6)> then
    turn [motor v] off
    set light color to (18)
    play note (74) for (0.2) beats
    wait (0.3) seconds
    play note (79) for (0.2) beats
    wait (0.8) seconds
    set light color to (50)
  end
end`
  },
  "kater-z-kabinoiu": {
    code: `when green flag clicked
set light color to (56)
set [motor v] direction to [this way v]
set [motor v] power to (40)
turn [motor v] on for (0.8) seconds
set [motor v] power to (85)
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (0)
    play note (58) for (0.25) beats
    set [motor v] power to (55)
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set [motor v] direction to [this way v]
    set [motor v] power to (85)
    set light color to (56)
  end
end`
  },
  "korabel-iz-shchohlamy": {
    code: `when green flag clicked
set light color to (62)
set [motor v] power to (50)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.3) seconds
  if <(distance) < (5)> then
    set light color to (15)
    play note (48) for (0.45) beats
    set light color to (62)
  end
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.3) seconds
end`
  },
  "korabel-u-shtorm": {
    code: `when green flag clicked
forever
  if <tilted [any v]?> then
    set light color to (0)
    set [motor v] power to (95)
    play note (43) for (0.25) beats
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.5) seconds
    set light color to (60)
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.5) seconds
  else
    set light color to (66)
    set [motor v] power to (50)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.8) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.8) seconds
  end
end`
  },
  "korablyk-na-khvyliakh": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (42)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.9) seconds
  set light color to (58)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.9) seconds
  set light color to (50)
end`
  },
  "piratskyi-korabel-zi-shchohloiu": {
    code: `when green flag clicked
set light color to (8)
set [motor v] power to (60)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (0)
    play note (40) for (0.35) beats
    wait (0.3) seconds
    set [motor v] direction to [reverse v]
    turn [motor v] on for (1.4) seconds
    set light color to (8)
  end
end`
  },
  "choven": {
    code: `when green flag clicked
set light color to (54)
set [motor v] power to (45)
set [motor v] direction to [this way v]
forever
  turn [motor v] on for (0.7) seconds
  turn [motor v] off
  wait (0.55) seconds
end`
  },
  "yakhta-z-chervonym-vitrylom": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (60)
forever
  if <tilted [left v]?> then
    set [motor v] direction to [this way v]
    turn [motor v] on
  else
    if <tilted [right v]?> then
      set [motor v] direction to [that way v]
      turn [motor v] on
    else
      set [motor v] power to (45)
      turn [motor v] on for (1) seconds
      wait (0.3) seconds
      set [motor v] power to (60)
    end
  end
end`
  },
  "kater-na-kolesakh": {
    code: `when green flag clicked
set light color to (55)
set [motor v] power to (80)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (0)
    play note (62) for (0.2) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.1) seconds
    set [motor v] direction to [this way v]
    set light color to (55)
  end
end`
  },
  "korabel-iz-praportsem": {
    code: `when green flag clicked
set light color to (64)
set [motor v] power to (55)
set [motor v] direction to [this way v]
forever
  turn [motor v] on for (1.5) seconds
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (18)
    play note (55) for (0.25) beats
    play note (55) for (0.35) beats
    wait (0.8) seconds
    set light color to (64)
  end
end`
  },
  "korabel-z-hvyntom": {
    code: `when green flag clicked
set light color to (52)
set [motor v] direction to [this way v]
set [motor v] power to (50)
turn [motor v] on for (1.5) seconds
turn [motor v] off

when [up arrow v] key pressed
stop [other scripts in sprite v]
set light color to (33)
set [motor v] power to (85)
set [motor v] direction to [this way v]
turn [motor v] on

when [down arrow v] key pressed
stop [other scripts in sprite v]
set light color to (15)
set [motor v] power to (65)
set [motor v] direction to [that way v]
turn [motor v] on

when [space v] key pressed
stop [other scripts in sprite v]
turn [motor v] off
set light color to (0)`
  },
  "yakhta-iz-zelenym-vitrylom": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (52)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.8) seconds
  wait (0.35) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.8) seconds
  wait (0.35) seconds
end`
  },
  "piratskyi-korabel-na-khvyliakh": {
    code: `when green flag clicked
set [motor v] power to (68)
forever
  set light color to (0)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.9) seconds
  play note (45) for (0.25) beats
  set light color to (12)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.9) seconds
  play note (48) for (0.25) beats
end`
  },
  "batyskaf-z-ochyma": {
    code: `when green flag clicked
set light color to (62)
set [motor v] power to (45)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (18)
    play note (76) for (0.2) beats
    wait (0.7) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set [motor v] direction to [this way v]
    set light color to (62)
  end
end`
  },

  // ===== TRANSPORT (+16 -> 16/16) =====
  "avtobus-z-pasazhyrom": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (60)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (33)
    play note (72) for (0.2) beats
    play note (76) for (0.25) beats
    wait (2) seconds
    set light color to (18)
  end
end`
  },
  "veselyi-avtopoizd": {
    code: `when green flag clicked
set [motor v] power to (55)
set [motor v] direction to [this way v]
forever
  set light color to (90)
  turn [motor v] on for (1) seconds
  play note (72) for (0.15) beats
  set light color to (33)
  turn [motor v] on for (1) seconds
  play note (76) for (0.15) beats
  set light color to (18)
  turn [motor v] on for (1) seconds
  play note (79) for (0.2) beats
end`
  },
  "lokomotyv": {
    code: `when green flag clicked
set light color to (0)
set [motor v] direction to [this way v]
set [motor v] power to (40)
turn [motor v] on for (1) seconds
set [motor v] power to (75)
forever
  turn [motor v] on
  if <(distance) < (4)> then
    turn [motor v] off
    set light color to (15)
    play note (69) for (0.3) beats
    play note (64) for (0.4) beats
    wait (1.5) seconds
    set light color to (0)
  end
end`
  },
  "dovhyi-monorels": {
    code: `when green flag clicked
set light color to (54)
set [motor v] power to (65)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (3) seconds
  turn [motor v] off
  set light color to (33)
  play note (74) for (0.2) beats
  wait (1.2) seconds
  set light color to (54)
  set [motor v] direction to [that way v]
  turn [motor v] on for (3) seconds
  turn [motor v] off
  set light color to (33)
  play note (79) for (0.2) beats
  wait (1.2) seconds
  set light color to (54)
end`
  },
  "korotkyi-troleibus": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (55)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (15)
    play note (67) for (0.2) beats
    wait (1.5) seconds
    set light color to (50)
  end
end`
  },
  "dovhyi-shvydkisnyi-poizd": {
    code: `when green flag clicked
set light color to (58)
set [motor v] direction to [this way v]
set [motor v] power to (40)
turn [motor v] on for (0.7) seconds
set [motor v] power to (70)
turn [motor v] on for (0.7) seconds
set [motor v] power to (100)
forever
  turn [motor v] on
  if <(distance) < (6)> then
    set light color to (0)
    set [motor v] power to (40)
    turn [motor v] on for (0.5) seconds
    turn [motor v] off
    play note (60) for (0.3) beats
    wait (1.5) seconds
    set [motor v] power to (100)
    set light color to (58)
  end
end`
  },
  "monorels-z-vahonom": {
    code: `when green flag clicked
set light color to (48)
set [motor v] power to (60)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (4)> then
    turn [motor v] off
    set light color to (18)
    play note (76) for (0.2) beats
    wait (1.5) seconds
    set [motor v] direction to [reverse v]
    set light color to (48)
    turn [motor v] on for (0.8) seconds
  end
end`
  },
  "velykyi-shvydkisnyi-poizd": {
    code: `when green flag clicked
set light color to (56)
set [motor v] power to (85)
set [motor v] direction to [this way v]
turn [motor v] on for (2.5) seconds
turn [motor v] off

when [right arrow v] key pressed
stop [other scripts in sprite v]
set light color to (33)
set [motor v] power to (100)
set [motor v] direction to [this way v]
turn [motor v] on

when [left arrow v] key pressed
stop [other scripts in sprite v]
set light color to (18)
set [motor v] power to (75)
set [motor v] direction to [that way v]
turn [motor v] on

when [space v] key pressed
stop [other scripts in sprite v]
turn [motor v] off
set light color to (0)`
  },
  "tiahach-iz-prychepom": {
    code: `when green flag clicked
set light color to (12)
set [motor v] power to (65)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (0)
    repeat (2)
      play note (78) for (0.15) beats
      wait (0.15) seconds
    end
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.2) seconds
    set [motor v] direction to [this way v]
    set light color to (12)
  end
end`
  },
  "tiahach-z-ochyma": {
    code: `when green flag clicked
set light color to (16)
set [motor v] power to (60)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (6)> then
    turn [motor v] off
    set light color to (10)
    play note (46) for (0.35) beats
    wait (0.8) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.9) seconds
    set [motor v] direction to [this way v]
    set light color to (16)
  end
end`
  },
  "malenkyi-avtobus": {
    code: `when green flag clicked
set light color to (20)
set [motor v] power to (50)
set [motor v] direction to [this way v]
forever
  turn [motor v] on for (1.6) seconds
  turn [motor v] off
  set light color to (33)
  play note (71) for (0.18) beats
  wait (1) seconds
  set light color to (20)
end`
  },
  "kanatna-doroha-z-vezheiu": {
    code: `when green flag clicked
set light color to (50)
set [motor v] power to (45)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (2.5) seconds
  turn [motor v] off
  set light color to (18)
  play note (79) for (0.2) beats
  wait (1.5) seconds
  set light color to (50)
  set [motor v] direction to [that way v]
  turn [motor v] on for (2.5) seconds
  turn [motor v] off
  set light color to (33)
  play note (72) for (0.2) beats
  wait (1.5) seconds
  set light color to (50)
end`
  },
  "dovhyi-troleibus": {
    code: `when green flag clicked
set light color to (52)
set [motor v] direction to [this way v]
set [motor v] power to (35)
turn [motor v] on for (0.7) seconds
set [motor v] power to (60)
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    repeat (2)
      set light color to (12)
      wait (0.25) seconds
      set light color to (0)
      wait (0.25) seconds
    end
    wait (0.8) seconds
    set light color to (52)
  end
end`
  },
  "velykyi-avtobus": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (6)> then
    set [motor v] power to (35)
    turn [motor v] on for (0.5) seconds
    turn [motor v] off
    set light color to (18)
    play note (69) for (0.2) beats
    play note (74) for (0.2) beats
    wait (1.5) seconds
    set [motor v] power to (65)
    set light color to (33)
  end
end`
  },
  "dovhyi-tiahach": {
    code: `when green flag clicked
set light color to (14)
set [motor v] direction to [this way v]
forever
  if <tilted [up v]?> then
    set light color to (0)
    set [motor v] power to (95)
    turn [motor v] on
  else
    set light color to (14)
    set [motor v] power to (60)
    turn [motor v] on
  end
  wait (0.15) seconds
end`
  },
  "snihokhid-z-pomaranchevymy-lyzhamy": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (85)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (4)> then
    turn [motor v] off
    set light color to (58)
    play note (60) for (0.2) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (1) seconds
    set [motor v] direction to [this way v]
    set light color to (10)
  end
end`
  },

  // ===== MILITARY (+5 -> 5/5) =====
  "harmata": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (40)
set [motor v] direction to [this way v]
turn [motor v] on for (0.5) seconds
turn [motor v] off

when [space v] key pressed
set light color to (0)
set [motor v] power to (100)
set [motor v] direction to [that way v]
play note (36) for (0.35) beats
turn [motor v] on for (0.45) seconds
turn [motor v] off
set light color to (14)`
  },
  "katiusha": {
    code: `when green flag clicked
set light color to (33)
turn [motor v] off

when [space v] key pressed
set [motor v] power to (90)
set [motor v] direction to [this way v]
repeat (4)
  set light color to (0)
  play note (42) for (0.15) beats
  turn [motor v] on for (0.25) seconds
  set light color to (12)
  wait (0.2) seconds
end
turn [motor v] off
set light color to (33)`
  },
  "pomaranchevyi-litak": {
    code: `when green flag clicked
set light color to (10)
set [motor v] direction to [this way v]
set [motor v] power to (40)
turn [motor v] on for (0.7) seconds
set [motor v] power to (90)
forever
  turn [motor v] on
  if <tilted [left v]?> then
    set light color to (18)
    set [motor v] direction to [this way v]
  end
  if <tilted [right v]?> then
    set light color to (0)
    set [motor v] direction to [that way v]
  end
end`
  },
  "vysokyi-tank": {
    code: `when green flag clicked
set light color to (30)
set [motor v] power to (60)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (0)
    play note (38) for (0.3) beats
    set [motor v] power to (85)
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.5) seconds
    turn [motor v] off
    wait (0.7) seconds
    set [motor v] direction to [this way v]
    set [motor v] power to (60)
    set light color to (30)
  end
end`
  },
  "nyzkyi-tank": {
    code: `when green flag clicked
set light color to (32)
set [motor v] power to (55)
set [motor v] direction to [this way v]
turn [motor v] on for (1.8) seconds
turn [motor v] off

when [up arrow v] key pressed
stop [other scripts in sprite v]
set light color to (32)
set [motor v] power to (75)
set [motor v] direction to [this way v]
turn [motor v] on

when [down arrow v] key pressed
stop [other scripts in sprite v]
set light color to (12)
set [motor v] power to (60)
set [motor v] direction to [that way v]
turn [motor v] on

when [space v] key pressed
stop [other scripts in sprite v]
turn [motor v] off
set light color to (0)
play note (40) for (0.25) beats`
  },

  // ===== WALKING (+4 -> 5/5) =====
  "bolotokhid": {
    code: `when green flag clicked
set light color to (28)
set [motor v] power to (85)
set [motor v] direction to [this way v]
forever
  turn [motor v] on for (1.2) seconds
  if <(distance) < (4)> then
    turn [motor v] off
    set light color to (10)
    play note (50) for (0.25) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (1.3) seconds
    set [motor v] direction to [this way v]
    set light color to (28)
  end
end`
  },
  "krokuiucha-istota": {
    code: `when green flag clicked
set light color to (76)
set [motor v] power to (55)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.1) seconds
  turn [motor v] off
  play note (74) for (0.15) beats
  wait (0.45) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.5) seconds
  turn [motor v] off
  wait (0.35) seconds
end`
  },
  "krokuiuchyi-robot-z-ochyma-na-steblynakh": {
    code: `when green flag clicked
set light color to (52)
set [motor v] power to (58)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (82)
    play note (70) for (0.15) beats
    play note (65) for (0.15) beats
    set [motor v] direction to [reverse v]
    turn [motor v] on for (1.2) seconds
    set light color to (52)
  end
end`
  },
  "kit-shcho-hraietsia": {
    code: `when green flag clicked
set light color to (16)
turn [motor v] off
forever
  wait until <(distance) < (5)>
  set light color to (90)
  set [motor v] power to (75)
  repeat (2)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.4) seconds
    play note (80) for (0.15) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.4) seconds
  end
  turn [motor v] off
  set light color to (16)
  wait (0.8) seconds
end`
  },

  // ===== MINI-MODELS (+17 -> 18/18) =====
  "malenka-babka": {
    code: `when green flag clicked
set light color to (54)
forever
  set [motor v] power to (90)
  turn [motor v] on for (0.9) seconds
  turn [motor v] off
  set light color to (46)
  wait (0.45) seconds
  set light color to (54)
end`
  },
  "byk-z-kubykiv": {
    code: `when green flag clicked
set light color to (10)
set [motor v] power to (55)
forever
  if <(distance) < (5)> then
    set light color to (0)
    set [motor v] power to (95)
    play note (46) for (0.25) beats
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.8) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.6) seconds
    turn [motor v] off
    set light color to (10)
    wait (0.7) seconds
  else
    wait (0.2) seconds
  end
end`
  },
  "buldoh": {
    code: `when green flag clicked
set light color to (14)
set [motor v] power to (50)
set [motor v] direction to [this way v]
forever
  turn [motor v] on for (1) seconds
  turn [motor v] off
  play note (52) for (0.15) beats
  play note (48) for (0.15) beats
  wait (0.5) seconds
end`
  },
  "vosmynih": {
    code: `when green flag clicked
set light color to (82)
set [motor v] power to (48)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.1) seconds
  set light color to (66)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.1) seconds
  set light color to (82)
end`
  },
  "plaska-zhaba": {
    code: `when green flag clicked
set light color to (33)
forever
  set [motor v] power to (85)
  set [motor v] direction to [this way v]
  play note (57) for (0.15) beats
  turn [motor v] on for (0.45) seconds
  turn [motor v] off
  wait (0.75) seconds
end`
  },
  "kachka-z-kubykiv": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (45)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.65) seconds
  play note (65) for (0.15) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.65) seconds
  wait (0.3) seconds
end`
  },
  "koniachka": {
    code: `when green flag clicked
set light color to (12)
set [motor v] power to (70)
set [motor v] direction to [this way v]
forever
  repeat (3)
    turn [motor v] on for (0.35) seconds
    wait (0.15) seconds
  end
  play note (74) for (0.2) beats
  wait (0.4) seconds
end`
  },
  "krokodyl-z-kubykiv": {
    code: `when green flag clicked
set light color to (33)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (0)
  set [motor v] power to (90)
  set [motor v] direction to [this way v]
  play note (44) for (0.2) beats
  turn [motor v] on for (0.4) seconds
  wait (0.3) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.4) seconds
  turn [motor v] off
  set light color to (33)
  wait (0.7) seconds
end`
  },
  "metelyk": {
    code: `when green flag clicked
set [motor v] power to (55)
forever
  set light color to (90)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.8) seconds
  set light color to (18)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.8) seconds
  set light color to (50)
  wait (0.2) seconds
end`
  },
  "mukha-z-kubykiv": {
    code: `when green flag clicked
set light color to (60)
forever
  set [motor v] power to (95)
  turn [motor v] on for (0.5) seconds
  play note (90) for (0.12) beats
  turn [motor v] off
  wait (0.3) seconds
end`
  },
  "panda": {
    code: `when green flag clicked
set light color to (35)
set [motor v] power to (38)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.9) seconds
  turn [motor v] off
  wait (0.6) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.9) seconds
  turn [motor v] off
  wait (0.6) seconds
end`
  },
  "ravlyk-z-kubykiv": {
    code: `when green flag clicked
set light color to (26)
set [motor v] power to (25)
set [motor v] direction to [this way v]
forever
  turn [motor v] on for (1.2) seconds
  turn [motor v] off
  wait (0.6) seconds
  if <(distance) < (4)> then
    set light color to (0)
    wait (1.5) seconds
    set light color to (26)
  end
end`
  },
  "rybka": {
    code: `when green flag clicked
set light color to (52)
set [motor v] power to (50)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.45) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.45) seconds
  set light color to (62)
  wait (0.15) seconds
  set light color to (52)
end`
  },
  "sova-z-kubykiv": {
    code: `when green flag clicked
set light color to (74)
forever
  if <(distance) < (5)> then
    set light color to (18)
    play note (57) for (0.25) beats
    play note (52) for (0.35) beats
    set [motor v] power to (45)
    turn [motor v] on for (0.8) seconds
    turn [motor v] off
    set light color to (74)
    wait (0.8) seconds
  else
    wait (0.2) seconds
  end
end`
  },
  "traktor-z-kubykiv": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (65)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (4)> then
    turn [motor v] off
    set light color to (14)
    play note (50) for (0.2) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (1) seconds
    set [motor v] direction to [this way v]
    set light color to (33)
  end
end`
  },
  "tukan": {
    code: `when green flag clicked
set light color to (12)
forever
  set [motor v] power to (55)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.45) seconds
  play note (77) for (0.15) beats
  play note (81) for (0.15) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.45) seconds
  turn [motor v] off
  wait (0.7) seconds
end`
  },
  "cherepakha-z-kubykiv": {
    code: `when green flag clicked
set light color to (30)
set [motor v] power to (30)
set [motor v] direction to [this way v]
forever
  turn [motor v] on for (1.4) seconds
  turn [motor v] off
  wait (0.5) seconds
end`
  },

  // ===== PLANTS (+3 -> 3/3) =====
  "veneryna-mukholivka": {
    code: `when green flag clicked
set light color to (33)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (0)
  set [motor v] power to (95)
  set [motor v] direction to [this way v]
  play note (60) for (0.15) beats
  turn [motor v] on for (0.45) seconds
  turn [motor v] off
  wait (2) seconds
  set light color to (33)
  set [motor v] power to (40)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.6) seconds
  turn [motor v] off
  wait (0.5) seconds
end`
  },
  "kvitka": {
    code: `when green flag clicked
set light color to (90)
forever
  set [motor v] power to (35)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  turn [motor v] off
  set light color to (18)
  play note (76) for (0.2) beats
  wait (1.5) seconds
  set light color to (90)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.2) seconds
  turn [motor v] off
  wait (1) seconds
end`
  },
  "savana": {
    code: `when green flag clicked
set light color to (16)
set [motor v] power to (45)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.5) seconds
  set light color to (28)
  wait (0.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.5) seconds
  set light color to (16)
  wait (0.5) seconds
end`
  },

  // ===== MECHANISMS PART 1 (+20 -> 27/83) =====
  "avtomatychni-vorota-z-mashynkoiu": {
    code: `when green flag clicked
set light color to (0)
turn [motor v] off
forever
  wait until <(distance) < (5)>
  set light color to (33)
  play note (72) for (0.2) beats
  set [motor v] power to (55)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  turn [motor v] off
  wait (2.5) seconds
  set light color to (15)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.2) seconds
  turn [motor v] off
  set light color to (0)
  wait (0.5) seconds
end`
  },
  "anhel": {
    code: `when green flag clicked
set light color to (55)
set [motor v] power to (35)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1) seconds
  play note (79) for (0.25) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
  play note (84) for (0.25) beats
end`
  },
  "android-z-ekranom": {
    code: `when green flag clicked
set light color to (33)
forever
  if <(distance) < (6)> then
    set light color to (50)
    play note (72) for (0.15) beats
    play note (76) for (0.15) beats
    set [motor v] power to (55)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.7) seconds
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.7) seconds
    turn [motor v] off
    set light color to (33)
    wait (0.8) seconds
  else
    wait (0.2) seconds
  end
end`
  },
  "plaskyi-bankomat": {
    code: `when green flag clicked
set light color to (52)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (33)
  play note (74) for (0.15) beats
  play note (79) for (0.2) beats
  set [motor v] power to (50)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.8) seconds
  turn [motor v] off
  wait (1.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.8) seconds
  turn [motor v] off
  set light color to (52)
  wait (0.8) seconds
end`
  },
  "benzopyla": {
    code: `when green flag clicked
set light color to (12)
turn [motor v] off

when [space v] key pressed
set light color to (0)
set [motor v] power to (100)
set [motor v] direction to [this way v]
play note (42) for (0.2) beats
turn [motor v] on for (2) seconds
turn [motor v] off
set light color to (12)`
  },
  "bormashyna": {
    code: `when green flag clicked
set light color to (58)
turn [motor v] off
forever
  if <tilted [any v]?> then
    set light color to (0)
    set [motor v] power to (95)
    turn [motor v] on
    play note (88) for (0.15) beats
  else
    turn [motor v] off
    set light color to (58)
    wait (0.15) seconds
  end
end`
  },
  "bilka": {
    code: `when green flag clicked
set light color to (10)
forever
  set [motor v] power to (75)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.5) seconds
  turn [motor v] off
  play note (82) for (0.12) beats
  wait (0.35) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.5) seconds
  turn [motor v] off
  wait (0.35) seconds
end`
  },
  "vazhilnyi-mekhanizm": {
    code: `when green flag clicked
set light color to (64)
set [motor v] power to (50)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1) seconds
  wait (0.4) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
  wait (0.4) seconds
end`
  },
  "velosyped-3-kh-kolisnyi": {
    code: `when green flag clicked
set light color to (0)
set [motor v] power to (65)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (18)
    play note (84) for (0.15) beats
    play note (84) for (0.15) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (1) seconds
    set [motor v] direction to [this way v]
    set light color to (0)
  end
end`
  },
  "veselyi-robot": {
    code: `when green flag clicked
set [motor v] power to (65)
forever
  set light color to (33)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.8) seconds
  play note (72) for (0.15) beats
  set light color to (90)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.8) seconds
  play note (79) for (0.2) beats
end`
  },
  "vudka-z-kotushkoiu": {
    code: `when green flag clicked
set light color to (54)
turn [motor v] off
forever
  wait until <tilted [up v]?>
  set light color to (33)
  play note (76) for (0.2) beats
  set [motor v] power to (80)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.6) seconds
  turn [motor v] off
  set light color to (54)
  wait (1) seconds
end`
  },
  "vitroelektrostantsiia": {
    code: `when green flag clicked
set light color to (33)
set [motor v] direction to [this way v]
forever
  set [motor v] power to (35)
  turn [motor v] on for (2) seconds
  set light color to (52)
  set [motor v] power to (70)
  turn [motor v] on for (2.5) seconds
  set light color to (33)
end`
  },
  "hitara": {
    code: `when green flag clicked
set light color to (80)
turn [motor v] off
forever
  if <(distance) < (3)> then
    set light color to (0)
    play note (64) for (0.25) beats
  else
    if <(distance) < (6)> then
      set light color to (18)
      play note (67) for (0.25) beats
    else
      set light color to (80)
      wait (0.15) seconds
    end
  end
end`
  },
  "dzyha": {
    code: `when green flag clicked
set light color to (90)
set [motor v] direction to [this way v]
set [motor v] power to (40)
turn [motor v] on for (0.5) seconds
set [motor v] power to (100)
turn [motor v] on for (2.5) seconds
turn [motor v] off
set light color to (33)
play note (84) for (0.25) beats`
  },
  "zavarnyk-chaiu": {
    code: `when green flag clicked
set light color to (14)
set [motor v] power to (40)
repeat (4)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.7) seconds
  wait (0.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.7) seconds
  wait (0.5) seconds
end
turn [motor v] off
set light color to (33)
play note (76) for (0.25) beats
play note (79) for (0.3) beats`
  },
  "zaliznychnyi-navantazhuvach": {
    code: `when green flag clicked
set light color to (16)
turn [motor v] off
forever
  wait until <(distance) < (5)>
  set light color to (0)
  play note (62) for (0.2) beats
  set [motor v] power to (60)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.1) seconds
  turn [motor v] off
  wait (1) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.1) seconds
  turn [motor v] off
  set light color to (16)
  wait (0.8) seconds
end`
  },
  "kanatna-doroha-zi-stantsiieiu": {
    code: `when green flag clicked
set light color to (54)
set [motor v] power to (48)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (4)> then
    turn [motor v] off
    set light color to (33)
    play note (74) for (0.2) beats
    wait (1.8) seconds
    set [motor v] direction to [reverse v]
    set light color to (54)
    turn [motor v] on for (0.9) seconds
  end
end`
  },
  "karusel-z-kabinkamy": {
    code: `when green flag clicked
set light color to (90)
set [motor v] direction to [this way v]
set [motor v] power to (30)
turn [motor v] on for (1) seconds
set [motor v] power to (55)
turn [motor v] on for (4) seconds
set [motor v] power to (30)
turn [motor v] on for (1) seconds
turn [motor v] off
set light color to (33)
play note (72) for (0.2) beats
play note (76) for (0.2) beats
play note (79) for (0.3) beats`
  },
  "karusel-viterets": {
    code: `when green flag clicked
set light color to (50)
set [motor v] direction to [this way v]
forever
  set [motor v] power to (40)
  turn [motor v] on for (1.5) seconds
  set light color to (90)
  set [motor v] power to (85)
  turn [motor v] on for (2.5) seconds
  set light color to (18)
  set [motor v] power to (40)
  turn [motor v] on for (1.5) seconds
  set light color to (50)
end`
  },
  "plaska-kasa": {
    code: `when green flag clicked
set light color to (33)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (18)
  play note (84) for (0.15) beats
  set [motor v] power to (60)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.6) seconds
  turn [motor v] off
  wait (1.2) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.6) seconds
  turn [motor v] off
  set light color to (33)
  wait (0.5) seconds
end`
  },

  // ===== MECHANISMS PART 2 (+36 -> 63/83) =====
  "katapulta-na-reitsi": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (45)
set [motor v] direction to [this way v]
turn [motor v] on for (0.8) seconds
turn [motor v] off

when [space v] key pressed
set light color to (0)
set [motor v] power to (100)
set [motor v] direction to [that way v]
play note (64) for (0.15) beats
turn [motor v] on for (0.6) seconds
turn [motor v] off
set light color to (33)`
  },
  "katapulta-dlia-ptakhiv": {
    code: `when green flag clicked
set light color to (33)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (0)
  set [motor v] power to (100)
  set [motor v] direction to [this way v]
  play note (81) for (0.15) beats
  play note (86) for (0.2) beats
  turn [motor v] on for (0.45) seconds
  turn [motor v] off
  wait (1) seconds
  set [motor v] power to (35)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.5) seconds
  turn [motor v] off
  set light color to (33)
end`
  },
  "korobka-peredach": {
    code: `when green flag clicked
set [motor v] direction to [this way v]
forever
  set light color to (33)
  set [motor v] power to (30)
  turn [motor v] on for (1.8) seconds
  set light color to (18)
  set [motor v] power to (60)
  turn [motor v] on for (1.8) seconds
  set light color to (0)
  set [motor v] power to (100)
  turn [motor v] on for (1.8) seconds
end`
  },
  "kpp": {
    code: `when green flag clicked
set light color to (0)
turn [motor v] off
forever
  wait until <(distance) < (5)>
  repeat (2)
    set light color to (15)
    play note (69) for (0.15) beats
    wait (0.2) seconds
    set light color to (0)
    wait (0.2) seconds
  end
  set light color to (33)
  set [motor v] power to (50)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1) seconds
  turn [motor v] off
  wait (2.2) seconds
  set light color to (15)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
  turn [motor v] off
  set light color to (0)
end`
  },
  "kriper": {
    code: `when green flag clicked
set light color to (33)
set [motor v] power to (55)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    repeat (3)
      set light color to (0)
      play note (90) for (0.1) beats
      wait (0.15) seconds
      set light color to (33)
      wait (0.15) seconds
    end
    set light color to (0)
    play note (36) for (0.4) beats
    set [motor v] power to (95)
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.7) seconds
    turn [motor v] off
    wait (1) seconds
    set [motor v] direction to [this way v]
    set [motor v] power to (55)
    set light color to (33)
  end
end`
  },
  "manipuliator-iz-zakhvatom": {
    code: `when green flag clicked
set light color to (54)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (18)
  set [motor v] power to (55)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.7) seconds
  turn [motor v] off
  play note (72) for (0.2) beats
  wait (1.5) seconds
  set light color to (33)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.7) seconds
  turn [motor v] off
  set light color to (54)
  wait (0.8) seconds
end`
  },
  "marna-mashynka": {
    code: `when green flag clicked
set light color to (60)
turn [motor v] off
forever
  wait until <tilted [any v]?>
  set light color to (0)
  set [motor v] power to (85)
  set [motor v] direction to [this way v]
  play note (62) for (0.15) beats
  turn [motor v] on for (0.45) seconds
  wait (0.2) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.45) seconds
  turn [motor v] off
  set light color to (60)
  wait (0.8) seconds
end`
  },
  "mlyn": {
    code: `when green flag clicked
set light color to (35)
set [motor v] direction to [this way v]
forever
  if <(distance) < (6)> then
    set light color to (52)
    set [motor v] power to (80)
    turn [motor v] on
  else
    set light color to (35)
    set [motor v] power to (35)
    turn [motor v] on
  end
  wait (0.2) seconds
end`
  },
  "mikser": {
    code: `when green flag clicked
set light color to (50)
set [motor v] direction to [this way v]
set [motor v] power to (40)
turn [motor v] on for (1.5) seconds
set light color to (18)
set [motor v] power to (70)
turn [motor v] on for (2) seconds
set light color to (0)
set [motor v] power to (100)
turn [motor v] on for (2) seconds
turn [motor v] off
set light color to (33)
play note (79) for (0.25) beats`
  },
  "malenkyi-naftovyi-nasos": {
    code: `when green flag clicked
set light color to (14)
set [motor v] power to (42)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.9) seconds
  wait (0.2) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.9) seconds
  wait (0.2) seconds
end`
  },
  "penalti": {
    code: `when green flag clicked
set light color to (33)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (0)
  set [motor v] power to (100)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.4) seconds
  play note (76) for (0.15) beats
  play note (84) for (0.3) beats
  set [motor v] power to (40)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.5) seconds
  turn [motor v] off
  set light color to (33)
  wait (1) seconds
end`
  },
  "potentsiometr": {
    code: `when green flag clicked
set [motor v] direction to [this way v]
forever
  if <tilted [left v]?> then
    set light color to (33)
    set [motor v] power to (30)
    turn [motor v] on
  else
    if <tilted [right v]?> then
      set light color to (0)
      set [motor v] power to (95)
      turn [motor v] on
    else
      set light color to (18)
      set [motor v] power to (60)
      turn [motor v] on
    end
  end
  wait (0.15) seconds
end`
  },
  "pres": {
    code: `when green flag clicked
set light color to (15)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (0)
  set [motor v] power to (75)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.8) seconds
  turn [motor v] off
  play note (48) for (0.25) beats
  wait (0.7) seconds
  set light color to (33)
  set [motor v] power to (55)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.8) seconds
  turn [motor v] off
  set light color to (15)
  wait (0.8) seconds
end`
  },
  "prynter": {
    code: `when green flag clicked
set light color to (55)
set [motor v] power to (45)
repeat (4)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.7) seconds
  play note (78) for (0.1) beats
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.7) seconds
  play note (74) for (0.1) beats
end
turn [motor v] off
set light color to (33)
play note (84) for (0.25) beats`
  },
  "puhalo": {
    code: `when green flag clicked
set light color to (16)
turn [motor v] off
forever
  wait until <(distance) < (6)>
  set light color to (0)
  set [motor v] power to (90)
  repeat (3)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.35) seconds
    play note (60) for (0.15) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.35) seconds
  end
  turn [motor v] off
  set light color to (16)
  wait (0.8) seconds
end`
  },
  "radio": {
    code: `when green flag clicked
set light color to (58)
forever
  if <tilted [left v]?> then
    set light color to (33)
    set [motor v] power to (35)
    turn [motor v] on for (0.4) seconds
    play note (64) for (0.25) beats
    play note (67) for (0.25) beats
  else
    if <tilted [right v]?> then
      set light color to (90)
      set [motor v] power to (35)
      turn [motor v] on for (0.4) seconds
      play note (72) for (0.25) beats
      play note (76) for (0.25) beats
    else
      turn [motor v] off
      wait (0.2) seconds
    end
  end
end`
  },
  "sverdlylnyi-verstat": {
    code: `when green flag clicked
set light color to (50)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (0)
  set [motor v] power to (95)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.6) seconds
  turn [motor v] off
  set light color to (33)
  play note (76) for (0.2) beats
  wait (1.2) seconds
  set light color to (50)
end`
  },
  "svitlofor-ta-shlahbaum": {
    code: `when green flag clicked
set light color to (0)
turn [motor v] off
forever
  wait until <(distance) < (5)>
  set light color to (16)
  play note (67) for (0.2) beats
  wait (0.7) seconds
  set light color to (33)
  set [motor v] power to (55)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1) seconds
  turn [motor v] off
  wait (2.5) seconds
  set light color to (16)
  wait (0.6) seconds
  set light color to (0)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1) seconds
  turn [motor v] off
end`
  },
  "seif": {
    code: `when green flag clicked
set light color to (0)
turn [motor v] off

when [space v] key pressed
set light color to (18)
play note (72) for (0.15) beats
play note (76) for (0.15) beats
play note (79) for (0.25) beats
set light color to (33)
set [motor v] power to (45)
set [motor v] direction to [this way v]
turn [motor v] on for (1) seconds
turn [motor v] off
wait (3) seconds
set light color to (0)
set [motor v] direction to [that way v]
turn [motor v] on for (1) seconds
turn [motor v] off`
  },
  "sortuvalnyk-detalei": {
    code: `when green flag clicked
set light color to (52)
set [motor v] power to (55)
forever
  if <(distance) < (4)> then
    set light color to (33)
    play note (74) for (0.15) beats
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.9) seconds
    turn [motor v] off
    wait (0.6) seconds
    set light color to (52)
  else
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.5) seconds
    wait (0.3) seconds
  end
end`
  },
  "spinner": {
    code: `when green flag clicked
set [motor v] direction to [this way v]
set [motor v] power to (100)
turn [motor v] on
forever
  set light color to (0)
  wait (0.25) seconds
  set light color to (18)
  wait (0.25) seconds
  set light color to (33)
  wait (0.25) seconds
  set light color to (55)
  wait (0.25) seconds
  set light color to (85)
  wait (0.25) seconds
end`
  },
  "striliaiucha-harmata": {
    code: `when green flag clicked
set light color to (33)
turn [motor v] off

when [space v] key pressed
set light color to (0)
set [motor v] power to (100)
set [motor v] direction to [this way v]
play note (38) for (0.3) beats
turn [motor v] on for (0.55) seconds
turn [motor v] off
wait (0.3) seconds
set light color to (33)`
  },
  "striliaiuchyi-puskach": {
    code: `when green flag clicked
set light color to (15)
set [motor v] direction to [this way v]
set [motor v] power to (60)
turn [motor v] on for (0.6) seconds
turn [motor v] off

when [space v] key pressed
set light color to (0)
set [motor v] power to (100)
play note (84) for (0.15) beats
turn [motor v] on for (1) seconds
turn [motor v] off
set light color to (33)`
  },
  "stiv": {
    code: `when green flag clicked
set light color to (52)
set [motor v] power to (65)
forever
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (33)
    play note (72) for (0.2) beats
    wait (0.8) seconds
    set light color to (52)
  else
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.45) seconds
    play note (55) for (0.1) beats
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.45) seconds
    wait (0.2) seconds
  end
end`
  },
  "telehraf": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (75)
set [motor v] direction to [this way v]
repeat (3)
  set light color to (0)
  turn [motor v] on for (0.15) seconds
  play note (79) for (0.15) beats
  set light color to (18)
  wait (0.15) seconds
end
repeat (3)
  set light color to (0)
  turn [motor v] on for (0.45) seconds
  play note (79) for (0.4) beats
  set light color to (18)
  wait (0.2) seconds
end
turn [motor v] off`
  },
  "terezy": {
    code: `when green flag clicked
set [motor v] power to (35)
forever
  if <tilted [left v]?> then
    set light color to (12)
    set [motor v] direction to [this way v]
    turn [motor v] on for (0.3) seconds
  else
    if <tilted [right v]?> then
      set light color to (12)
      set [motor v] direction to [that way v]
      turn [motor v] on for (0.3) seconds
    else
      turn [motor v] off
      set light color to (33)
      wait (0.2) seconds
    end
  end
end`
  },
  "tokarnyi-verstat": {
    code: `when green flag clicked
set light color to (50)
set [motor v] direction to [this way v]
forever
  if <(distance) < (4)> then
    turn [motor v] off
    set light color to (0)
    play note (60) for (0.25) beats
    wait (1) seconds
  else
    set light color to (50)
    set [motor v] power to (75)
    turn [motor v] on
    wait (0.15) seconds
  end
end`
  },
  "turbo-ventyliator": {
    code: `when green flag clicked
set light color to (54)
set [motor v] direction to [this way v]
set [motor v] power to (40)
turn [motor v] on for (1.2) seconds
set light color to (33)
set [motor v] power to (70)
turn [motor v] on for (1.5) seconds
set light color to (0)
set [motor v] power to (100)
turn [motor v] on

when [space v] key pressed
stop [other scripts in sprite v]
turn [motor v] off
set light color to (54)`
  },
  "funikuler": {
    code: `when green flag clicked
set light color to (56)
set [motor v] power to (50)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (2.8) seconds
  turn [motor v] off
  set light color to (18)
  play note (76) for (0.25) beats
  wait (1.5) seconds
  set light color to (56)
  set [motor v] direction to [that way v]
  turn [motor v] on for (2.8) seconds
  turn [motor v] off
  set light color to (33)
  play note (72) for (0.25) beats
  wait (1.5) seconds
end`
  },
  "shaleni-fanaty-na-trybuni": {
    code: `when green flag clicked
set [motor v] power to (85)
forever
  set light color to (0)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.45) seconds
  play note (72) for (0.12) beats
  set light color to (18)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.45) seconds
  play note (79) for (0.15) beats
  set light color to (50)
  wait (0.2) seconds
end`
  },
  "shveina-mashyna": {
    code: `when green flag clicked
set light color to (90)
set [motor v] direction to [this way v]
forever
  set [motor v] power to (75)
  repeat (5)
    turn [motor v] on for (0.25) seconds
    wait (0.15) seconds
  end
  turn [motor v] off
  set light color to (33)
  play note (82) for (0.15) beats
  wait (0.8) seconds
  set light color to (90)
end`
  },
  "yashchyk-z-vazhelem": {
    code: `when green flag clicked
set light color to (14)
turn [motor v] off
forever
  wait until <tilted [up v]?>
  set light color to (90)
  set [motor v] power to (60)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.8) seconds
  turn [motor v] off
  play note (76) for (0.2) beats
  play note (81) for (0.25) beats
  wait (1.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.8) seconds
  turn [motor v] off
  set light color to (14)
end`
  },
  "ihrovyi-pistolet": {
    code: `when green flag clicked
set light color to (54)
turn [motor v] off

when [space v] key pressed
set [motor v] power to (95)
set [motor v] direction to [this way v]
repeat (3)
  set light color to (0)
  play note (88) for (0.1) beats
  turn [motor v] on for (0.2) seconds
  set light color to (54)
  wait (0.15) seconds
end
turn [motor v] off`
  },
  "avtomatychni-vorota-shlahbaum": {
    code: `when green flag clicked
set light color to (0)
turn [motor v] off
forever
  wait until <(distance) < (6)>
  set light color to (33)
  set [motor v] power to (50)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.1) seconds
  turn [motor v] off
  wait (2.5) seconds
  repeat (2)
    set light color to (16)
    play note (70) for (0.15) beats
    wait (0.25) seconds
    set light color to (0)
    wait (0.25) seconds
  end
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.1) seconds
  turn [motor v] off
end`
  },
  "vudka-z-mahnitom": {
    code: `when green flag clicked
set light color to (52)
set [motor v] power to (45)
set [motor v] direction to [this way v]
turn [motor v] on for (1.4) seconds
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (33)
  play note (74) for (0.15) beats
  play note (79) for (0.2) beats
  set [motor v] power to (65)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.4) seconds
  turn [motor v] off
  wait (1.5) seconds
  set light color to (52)
  set [motor v] power to (45)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.4) seconds
  turn [motor v] off
end`
  },
  "vysokyi-pidiomnyk": {
    code: `when green flag clicked
set light color to (18)
turn [motor v] off

when [up arrow v] key pressed
stop [other scripts in sprite v]
set light color to (33)
set [motor v] power to (50)
set [motor v] direction to [this way v]
turn [motor v] on for (2) seconds
turn [motor v] off
play note (79) for (0.2) beats

when [down arrow v] key pressed
stop [other scripts in sprite v]
set light color to (15)
set [motor v] power to (45)
set [motor v] direction to [that way v]
turn [motor v] on for (2) seconds
turn [motor v] off
play note (67) for (0.2) beats

when [space v] key pressed
stop [other scripts in sprite v]
turn [motor v] off
set light color to (0)`
  },

  // ===== MECHANISMS PART 3 (+20 -> 83/83 COMPLETE) =====
  "katapulta-z-dovhym-vazhelem": {
    code: `when green flag clicked
set light color to (18)
set [motor v] power to (35)
set [motor v] direction to [this way v]
turn [motor v] on for (0.7) seconds
turn [motor v] off

when [space v] key pressed
set light color to (0)
set [motor v] power to (100)
set [motor v] direction to [that way v]
play note (60) for (0.2) beats
turn [motor v] on for (0.65) seconds
turn [motor v] off
set light color to (33)`
  },
  "lift-lebidka": {
    code: `when green flag clicked
set light color to (54)
set [motor v] power to (48)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (2.4) seconds
  turn [motor v] off
  set light color to (33)
  play note (76) for (0.2) beats
  wait (1.5) seconds
  set light color to (54)
  set [motor v] direction to [that way v]
  turn [motor v] on for (2.4) seconds
  turn [motor v] off
  set light color to (18)
  play note (69) for (0.2) beats
  wait (1.5) seconds
end`
  },
  "pokhyla-karusel": {
    code: `when green flag clicked
set [motor v] direction to [this way v]
forever
  set light color to (90)
  set [motor v] power to (35)
  turn [motor v] on for (1.6) seconds
  set light color to (50)
  set [motor v] power to (75)
  turn [motor v] on for (2.4) seconds
  set light color to (18)
  set [motor v] power to (45)
  turn [motor v] on for (1.2) seconds
end`
  },
  "ventyliator-kolona": {
    code: `when green flag clicked
set light color to (52)
set [motor v] direction to [this way v]
forever
  if <(distance) < (5)> then
    set light color to (18)
    set [motor v] power to (30)
    turn [motor v] on
    wait (0.5) seconds
  else
    set light color to (52)
    set [motor v] power to (75)
    turn [motor v] on
    wait (0.2) seconds
  end
end`
  },
  "lift-u-shakhti": {
    code: `when green flag clicked
set light color to (55)
turn [motor v] off

when [up arrow v] key pressed
stop [other scripts in sprite v]
set light color to (33)
set [motor v] power to (45)
set [motor v] direction to [this way v]
turn [motor v] on for (1.8) seconds
turn [motor v] off
play note (81) for (0.2) beats

when [down arrow v] key pressed
stop [other scripts in sprite v]
set light color to (16)
set [motor v] power to (40)
set [motor v] direction to [that way v]
turn [motor v] on for (1.8) seconds
turn [motor v] off
play note (64) for (0.2) beats

when [space v] key pressed
stop [other scripts in sprite v]
turn [motor v] off
set light color to (0)`
  },
  "kasa-z-datchykom": {
    code: `when green flag clicked
set light color to (33)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (18)
  play note (84) for (0.12) beats
  play note (88) for (0.15) beats
  set [motor v] power to (55)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.7) seconds
  turn [motor v] off
  wait (1.5) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.7) seconds
  turn [motor v] off
  set light color to (33)
  wait (0.5) seconds
end`
  },
  "nyzkyi-ventyliator": {
    code: `when green flag clicked
set light color to (56)
set [motor v] direction to [this way v]
forever
  set [motor v] power to (50)
  turn [motor v] on for (2.5) seconds
  set light color to (46)
  set [motor v] power to (85)
  turn [motor v] on for (2.5) seconds
  set light color to (56)
end`
  },
  "yashchyk-z-kryshkoiu": {
    code: `when green flag clicked
set light color to (70)
turn [motor v] off
forever
  wait until <(distance) < (5)>
  set light color to (18)
  set [motor v] power to (45)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.9) seconds
  turn [motor v] off
  play note (74) for (0.2) beats
  wait (2) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.9) seconds
  turn [motor v] off
  set light color to (70)
  wait (0.6) seconds
end`
  },
  "povorot-mekhanizm": {
    code: `when green flag clicked
set light color to (62)
set [motor v] power to (40)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.6) seconds
  turn [motor v] off
  wait (0.8) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.6) seconds
  turn [motor v] off
  wait (0.8) seconds
end`
  },
  "velykyi-naftovyi-nasos": {
    code: `when green flag clicked
set light color to (12)
set [motor v] power to (55)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.2) seconds
  wait (0.3) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.2) seconds
  wait (0.3) seconds
end`
  },
  "katapulta-z-datchykom": {
    code: `when green flag clicked
set light color to (33)
turn [motor v] off
forever
  wait until <(distance) < (3)>
  set light color to (18)
  play note (67) for (0.15) beats
  wait (0.4) seconds
  set light color to (0)
  set [motor v] power to (100)
  set [motor v] direction to [this way v]
  play note (79) for (0.2) beats
  turn [motor v] on for (0.45) seconds
  turn [motor v] off
  wait (1) seconds
  set [motor v] power to (35)
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.55) seconds
  turn [motor v] off
  set light color to (33)
end`
  },
  "karusel-hoidalka": {
    code: `when green flag clicked
set [motor v] power to (58)
forever
  set light color to (88)
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.4) seconds
  play note (72) for (0.15) beats
  set light color to (48)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.4) seconds
  play note (76) for (0.15) beats
end`
  },
  "ventyliator-na-stiitsi": {
    code: `when green flag clicked
set [motor v] direction to [this way v]
forever
  if <tilted [up v]?> then
    set light color to (0)
    set [motor v] power to (95)
    turn [motor v] on
  else
    set light color to (54)
    set [motor v] power to (50)
    turn [motor v] on
  end
  wait (0.2) seconds
end`
  },
  "karusel-z-vezheiu": {
    code: `when green flag clicked
set light color to (90)
set [motor v] direction to [this way v]
set [motor v] power to (30)
turn [motor v] on for (1.2) seconds
set light color to (52)
set [motor v] power to (65)
turn [motor v] on for (2.2) seconds
set light color to (0)
set [motor v] power to (90)
turn [motor v] on for (2.2) seconds
set light color to (33)
set [motor v] power to (35)
turn [motor v] on for (1.2) seconds
turn [motor v] off
play note (79) for (0.25) beats`
  },
  "lift-iz-kvitkoiu": {
    code: `when green flag clicked
set light color to (90)
set [motor v] power to (38)
forever
  set [motor v] direction to [this way v]
  turn [motor v] on for (1.6) seconds
  turn [motor v] off
  set light color to (18)
  play note (76) for (0.2) beats
  play note (81) for (0.25) beats
  wait (1.8) seconds
  set light color to (90)
  set [motor v] direction to [that way v]
  turn [motor v] on for (1.6) seconds
  turn [motor v] off
  wait (1) seconds
end`
  },
  "katapulta-na-kolesakh": {
    code: `when green flag clicked
set light color to (14)
set [motor v] power to (60)
set [motor v] direction to [this way v]
forever
  turn [motor v] on
  if <(distance) < (5)> then
    turn [motor v] off
    set light color to (0)
    play note (44) for (0.25) beats
    set [motor v] power to (95)
    set [motor v] direction to [that way v]
    turn [motor v] on for (0.6) seconds
    turn [motor v] off
    wait (1.2) seconds
    set [motor v] direction to [this way v]
    set [motor v] power to (60)
    set light color to (14)
  end
end`
  },
  "malenkyi-ventyliator": {
    code: `when green flag clicked
set light color to (50)
set [motor v] direction to [this way v]
forever
  if <(distance) < (5)> then
    set light color to (33)
    set [motor v] power to (85)
    turn [motor v] on
  else
    set light color to (50)
    set [motor v] power to (45)
    turn [motor v] on
  end
  wait (0.2) seconds
end`
  },
  "velyka-karusel": {
    code: `when green flag clicked
set light color to (90)
set [motor v] direction to [this way v]
set [motor v] power to (35)
turn [motor v] on for (1.2) seconds
set [motor v] power to (70)
turn [motor v] on
play note (72) for (0.2) beats
play note (76) for (0.2) beats
play note (79) for (0.2) beats
play note (84) for (0.3) beats
wait (3) seconds
set light color to (33)
set [motor v] power to (30)
turn [motor v] on for (1.2) seconds
turn [motor v] off`
  },
  "katapulta-z-vezheiu": {
    code: `when green flag clicked
set light color to (16)
set [motor v] power to (40)
set [motor v] direction to [this way v]
turn [motor v] on for (0.6) seconds
turn [motor v] off

when [space v] key pressed
set light color to (0)
set [motor v] power to (100)
set [motor v] direction to [that way v]
play note (40) for (0.3) beats
turn [motor v] on for (0.6) seconds
turn [motor v] off
set light color to (33)`
  },
  "vysokyi-bankomat": {
    code: `when green flag clicked
set light color to (54)
turn [motor v] off
forever
  wait until <(distance) < (4)>
  set light color to (18)
  play note (72) for (0.12) beats
  play note (76) for (0.12) beats
  play note (79) for (0.18) beats
  set light color to (33)
  set [motor v] power to (55)
  set [motor v] direction to [this way v]
  turn [motor v] on for (0.9) seconds
  turn [motor v] off
  wait (1.8) seconds
  set [motor v] direction to [that way v]
  turn [motor v] on for (0.9) seconds
  turn [motor v] off
  set light color to (54)
  wait (0.7) seconds
end`
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { WEDO_PROGRAMS };
}

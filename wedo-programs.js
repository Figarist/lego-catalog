// Sample LEGO WeDo 2.0 / Scratch 3.0 programs (top 50 models: Holiday, Robots, Dinosaurs).
// Written in canonical English scratchblocks syntax; wedo-blocks.js translates blocks into uk/en/ru/pl/ko.
const WEDO_PROGRAMS = {
  "vizok-santy": {
    code: `when green flag clicked
set light color to (0) :: wedo
set motor power to (60) :: wedo
forever
  turn motor on for (1.5) seconds :: wedo
  set motor direction to [that way v] :: wedo
  turn motor on for (1.5) seconds :: wedo
  set motor direction to [this way v] :: wedo
end`
  },
  "lyzhnyk-santa": {
    code: `when green flag clicked
set motor power to (70) :: wedo
forever
  turn motor on for (1) seconds :: wedo
  set light color to (3) :: wedo
  wait (0.3) seconds
  set light color to (9) :: wedo
end`
  },
  "litaiuchyi-santa": {
    code: `when green flag clicked
set motor power to (55) :: wedo
turn motor on :: wedo
forever
  set light color to (9) :: wedo
  wait (0.5) seconds
  set light color to (5) :: wedo
  wait (0.5) seconds
end`
  },
  "novorichna-yalynka": {
    code: `when green flag clicked
set motor power to (35) :: wedo
turn motor on :: wedo
forever
  repeat (6)
    set light color to (3) :: wedo
    wait (0.4) seconds
    set light color to (5) :: wedo
    wait (0.4) seconds
    set light color to (9) :: wedo
    wait (0.4) seconds
  end
  play note (60) for (0.4) beats
  play note (64) for (0.4) beats
  play note (67) for (0.6) beats
end`
  },
  "novorichnyi-ekspres": {
    code: `when green flag clicked
set motor power to (75) :: wedo
set light color to (5) :: wedo
turn motor on :: wedo

when distance < (20) :: wedo
turn motor off :: wedo
set light color to (9) :: wedo
play note (72) for (0.5) beats
wait (2) seconds
set light color to (5) :: wedo
turn motor on :: wedo`
  },
  "novorichnyi-parovoz": {
    code: `when green flag clicked
set motor power to (65) :: wedo
turn motor on :: wedo
forever
  set light color to (9) :: wedo
  wait (0.6) seconds
  set light color to (7) :: wedo
  wait (0.6) seconds
end`
  },
  "olen-rudolf": {
    code: `when green flag clicked
set light color to (9) :: wedo
set motor power to (50) :: wedo
forever
  if <(distance :: wedo) < (25)> then
    turn motor on for (2) seconds :: wedo
    play note (67) for (0.3) beats
  end
end`
  },
  "olen-sven": {
    code: `when green flag clicked
set motor power to (60) :: wedo
forever
  set motor direction to [this way v] :: wedo
  turn motor on for (1.2) seconds :: wedo
  wait (0.3) seconds
  set motor direction to [that way v] :: wedo
  turn motor on for (1.2) seconds :: wedo
end`
  },
  "santa-klaus": {
    code: `when green flag clicked
set light color to (9) :: wedo
set motor power to (45) :: wedo
forever
  turn motor on for (1) seconds :: wedo
  play note (60) for (0.3) beats
  play note (67) for (0.5) beats
  wait (0.5) seconds
end`
  },
  "fabryka-santy": {
    code: `when green flag clicked
set motor power to (50) :: wedo
turn motor on :: wedo
forever
  if <(distance :: wedo) < (15)> then
    turn motor off :: wedo
    set light color to (5) :: wedo
    wait (1) seconds
    set light color to (3) :: wedo
    turn motor on :: wedo
  end
end`
  },
  "olen-rudolf-2": {
    code: `when green flag clicked
set light color to (9) :: wedo
set motor power to (55) :: wedo
turn motor on for (3) seconds :: wedo
turn motor off :: wedo`
  },
  "novorichna-yalynka-2": {
    code: `when green flag clicked
set motor power to (30) :: wedo
turn motor on :: wedo
forever
  set light color to (5) :: wedo
  wait (0.5) seconds
  set light color to (9) :: wedo
  wait (0.5) seconds
end`
  },
  "novorichna-yalynka-3": {
    code: `when green flag clicked
set motor power to (40) :: wedo
forever
  turn motor on for (2) seconds :: wedo
  set light color to (3) :: wedo
  wait (0.4) seconds
  set light color to (7) :: wedo
end`
  },
  "at-at": {
    code: `when green flag clicked
set motor power to (60) :: wedo
set light color to (3) :: wedo
forever
  turn motor on for (2) seconds :: wedo
  if <(distance :: wedo) < (20)> then
    turn motor off :: wedo
    set light color to (9) :: wedo
    wait (1) seconds
    set light color to (3) :: wedo
  end
end`
  },
  "at-st-na-shyrokykh-lapakh": {
    code: `when green flag clicked
set motor power to (65) :: wedo
turn motor on :: wedo
forever
  if <(distance :: wedo) < (18)> then
    set motor direction to [that way v] :: wedo
    turn motor on for (1.5) seconds :: wedo
    set motor direction to [this way v] :: wedo
  end
end`
  },
  "r2d2-z-kupolom": {
    code: `when green flag clicked
set light color to (3) :: wedo
set motor power to (50) :: wedo
forever
  turn motor on for (1) seconds :: wedo
  play note (76) for (0.2) beats
  play note (80) for (0.2) beats
  set motor direction to [that way v] :: wedo
  turn motor on for (1) seconds :: wedo
  set motor direction to [this way v] :: wedo
end`
  },
  "anihiliator": {
    code: `when green flag clicked
set light color to (9) :: wedo
set motor power to (100) :: wedo
forever
  if <(distance :: wedo) < (25)> then
    turn motor on for (2) seconds :: wedo
  else
    turn motor off :: wedo
  end
end`
  },
  "bozhevilnyi-smitnyk": {
    code: `when green flag clicked
set motor power to (70) :: wedo
forever
  if <(distance :: wedo) < (15)> then
    set light color to (5) :: wedo
    turn motor on for (0.8) seconds :: wedo
    wait (2) seconds
    set motor direction to [that way v] :: wedo
    turn motor on for (0.8) seconds :: wedo
    set motor direction to [this way v] :: wedo
  end
end`
  },
  "droideka": {
    code: `when green flag clicked
set motor power to (85) :: wedo
set light color to (9) :: wedo
turn motor on for (3) seconds :: wedo
turn motor off :: wedo`
  },
  "zalizna-liudyna": {
    code: `when green flag clicked
set light color to (3) :: wedo
set motor power to (55) :: wedo
forever
  if <(distance :: wedo) < (20)> then
    set light color to (9) :: wedo
    turn motor on for (1) seconds :: wedo
  else
    set light color to (3) :: wedo
  end
end`
  },
  "poverny": {
    code: `when green flag clicked
set motor power to (50) :: wedo
forever
  set motor direction to [this way v] :: wedo
  turn motor on for (1) seconds :: wedo
  wait (0.5) seconds
  set motor direction to [that way v] :: wedo
  turn motor on for (1) seconds :: wedo
  wait (0.5) seconds
end`
  },
  "robot-atlas": {
    code: `when green flag clicked
set motor power to (60) :: wedo
set light color to (3) :: wedo
turn motor on :: wedo
when distance < (20) :: wedo
turn motor off :: wedo
set light color to (9) :: wedo`
  },
  "robot-spot": {
    code: `when green flag clicked
set motor power to (70) :: wedo
forever
  turn motor on for (2) seconds :: wedo
  wait (0.5) seconds
  set motor direction to [that way v] :: wedo
  turn motor on for (1) seconds :: wedo
  set motor direction to [this way v] :: wedo
end`
  },
  "robot-na-vizku": {
    code: `when green flag clicked
set motor power to (75) :: wedo
turn motor on :: wedo
when distance < (15) :: wedo
turn motor off :: wedo
play note (55) for (0.4) beats`
  },
  "robot-hitaryst": {
    code: `when green flag clicked
set motor power to (45) :: wedo
turn motor on :: wedo
forever
  play note (60) for (0.3) beats
  play note (64) for (0.3) beats
  play note (67) for (0.3) beats
  play note (64) for (0.3) beats
end`
  },
  "tankbot": {
    code: `when green flag clicked
set motor power to (80) :: wedo
set light color to (5) :: wedo
turn motor on :: wedo
forever
  if <(distance :: wedo) < (20)> then
    set motor direction to [that way v] :: wedo
    turn motor on for (1.5) seconds :: wedo
    set motor direction to [this way v] :: wedo
  end
end`
  },
  "krokuiuchyi-robot-z-antenamy": {
    code: `when green flag clicked
set motor power to (65) :: wedo
turn motor on for (4) seconds :: wedo
set light color to (7) :: wedo
turn motor off :: wedo`
  },
  "robo-ruka-z-shesterniamy": {
    code: `when tilted [up v] :: wedo
set motor direction to [this way v] :: wedo
set motor power to (45) :: wedo
turn motor on for (0.6) seconds :: wedo

when tilted [down v] :: wedo
set motor direction to [that way v] :: wedo
set motor power to (45) :: wedo
turn motor on for (0.6) seconds :: wedo`
  },
  "kvadratnyi-krokuiuchyi-robot": {
    code: `when green flag clicked
set motor power to (60) :: wedo
forever
  turn motor on for (2) seconds :: wedo
  wait (0.4) seconds
end`
  },
  "plaska-robo-ruka": {
    code: `when green flag clicked
set motor power to (40) :: wedo
forever
  set motor direction to [this way v] :: wedo
  turn motor on for (0.8) seconds :: wedo
  wait (0.5) seconds
  set motor direction to [that way v] :: wedo
  turn motor on for (0.8) seconds :: wedo
end`
  },
  "robo-ruka-z-knopkoiu": {
    code: `when green flag clicked
set motor power to (50) :: wedo
forever
  if <(distance :: wedo) < (12)> then
    turn motor on for (0.7) seconds :: wedo
    set motor direction to [that way v] :: wedo
    wait (1) seconds
    turn motor on for (0.7) seconds :: wedo
    set motor direction to [this way v] :: wedo
  end
end`
  },
  "krokuiuchyi-robot-iz-synimy-nohamy": {
    code: `when green flag clicked
set light color to (3) :: wedo
set motor power to (65) :: wedo
turn motor on for (3) seconds :: wedo
turn motor off :: wedo`
  },
  "krokuiuchyi-robot-z-velykymy-stupniamy": {
    code: `when green flag clicked
set motor power to (55) :: wedo
forever
  turn motor on for (2) seconds :: wedo
  if <(distance :: wedo) < (20)> then
    turn motor off :: wedo
    wait (1.5) seconds
  end
end`
  },
  "krokuiuchyi-robot-z-pomaranchevymy-rukamy": {
    code: `when green flag clicked
set light color to (8) :: wedo
set motor power to (60) :: wedo
turn motor on for (4) seconds :: wedo`
  },
  "android-na-kolesakh": {
    code: `when green flag clicked
set motor power to (70) :: wedo
turn motor on :: wedo
when distance < (20) :: wedo
turn motor off :: wedo
set light color to (9) :: wedo`
  },
  "khudyi-krokuiuchyi-robot": {
    code: `when green flag clicked
set motor power to (55) :: wedo
turn motor on for (3) seconds :: wedo
turn motor off :: wedo`
  },
  "yaitsebot-na-rami": {
    code: `when green flag clicked
set motor power to (35) :: wedo
turn motor on for (5) seconds :: wedo
turn motor off :: wedo`
  },
  "velyka-robo-ruka": {
    code: `when tilted [left v] :: wedo
set motor direction to [this way v] :: wedo
set motor power to (50) :: wedo
turn motor on for (0.8) seconds :: wedo

when tilted [right v] :: wedo
set motor direction to [that way v] :: wedo
set motor power to (50) :: wedo
turn motor on for (0.8) seconds :: wedo`
  },
  "manipuliator-sortuvalnyk": {
    code: `when green flag clicked
set motor power to (45) :: wedo
forever
  if <(distance :: wedo) < (10)> then
    set light color to (5) :: wedo
    turn motor on for (1) seconds :: wedo
    set motor direction to [that way v] :: wedo
    turn motor on for (1) seconds :: wedo
    set motor direction to [this way v] :: wedo
  end
end`
  },
  "plaskyi-robot-sumoist": {
    code: `when green flag clicked
set motor power to (100) :: wedo
set light color to (9) :: wedo
forever
  if <(distance :: wedo) < (30)> then
    turn motor on for (1.5) seconds :: wedo
  else
    turn motor off :: wedo
  end
end`
  },
  "vysokyi-krokuiuchyi-robot": {
    code: `when green flag clicked
set motor power to (60) :: wedo
turn motor on for (4) seconds :: wedo
turn motor off :: wedo`
  },
  "krokuiuchyi-robot-z-vukhamy": {
    code: `when green flag clicked
set motor power to (60) :: wedo
set light color to (6) :: wedo
turn motor on for (3) seconds :: wedo
turn motor off :: wedo`
  },
  "valli-na-kolesakh": {
    code: `when green flag clicked
set motor power to (65) :: wedo
turn motor on :: wedo
forever
  if <(distance :: wedo) < (18)> then
    turn motor off :: wedo
    play note (69) for (0.2) beats
    play note (72) for (0.3) beats
    set motor direction to [that way v] :: wedo
    turn motor on for (1) seconds :: wedo
    set motor direction to [this way v] :: wedo
  end
end`
  },
  "ankilozavr": {
    code: `when green flag clicked
set motor power to (65) :: wedo
forever
  if <(distance :: wedo) < (25)> then
    set light color to (9) :: wedo
    turn motor on for (1.5) seconds :: wedo
  else
    set light color to (5) :: wedo
    turn motor off :: wedo
  end
end`
  },
  "artroplevra": {
    code: `when green flag clicked
set motor power to (70) :: wedo
set light color to (5) :: wedo
turn motor on for (4) seconds :: wedo
turn motor off :: wedo`
  },
  "hodzilla": {
    code: `when green flag clicked
set light color to (9) :: wedo
set motor power to (75) :: wedo
forever
  turn motor on for (1.5) seconds :: wedo
  play note (48) for (0.5) beats
  wait (0.4) seconds
end`
  },
  "holova-dynozavra": {
    code: `when green flag clicked
set motor power to (50) :: wedo
forever
  if <(distance :: wedo) < (15)> then
    set light color to (9) :: wedo
    turn motor on for (0.6) seconds :: wedo
    set motor direction to [that way v] :: wedo
    turn motor on for (0.6) seconds :: wedo
    set motor direction to [this way v] :: wedo
  end
end`
  },
  "dynozavr": {
    code: `when green flag clicked
set motor power to (60) :: wedo
turn motor on for (3) seconds :: wedo
play note (50) for (0.4) beats
turn motor off :: wedo`
  },
  "dimetrodon": {
    code: `when green flag clicked
set motor power to (65) :: wedo
set light color to (5) :: wedo
turn motor on for (3) seconds :: wedo
turn motor off :: wedo`
  },
  "zauropod-z-dovhoiu-shyieiu": {
    code: `when green flag clicked
set motor power to (45) :: wedo
forever
  set motor direction to [this way v] :: wedo
  turn motor on for (1) seconds :: wedo
  wait (0.5) seconds
  set motor direction to [that way v] :: wedo
  turn motor on for (1) seconds :: wedo
end`
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { WEDO_PROGRAMS };
}

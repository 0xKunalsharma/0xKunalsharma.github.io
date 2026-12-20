export type SpeakerId =
  | 'cat'
  | 'robot'
  | 'tux'
  | 'napcat'
  | 'sheep'
  | 'fox'
  | 'bunny'
  | 'duck'
  | 'farm'
  | 'bird';

export const SPEAKER_LABELS: Record<SpeakerId, string> = {
  cat: 'cat',
  robot: 'robot',
  tux: 'tux',
  napcat: 'ginger cat',
  sheep: 'sheep',
  fox: 'fox',
  bunny: 'bunny',
  duck: 'duck',
  farm: 'farm',
  bird: 'bird',
};

export const DIALOGUE_TABLE: Record<SpeakerId, string[]> = {
  cat: [
    'life is expensive… like softmax.',
    'gradient says push uphill.',
    'oops, momentum term too high.',
    'is this ball in-distribution?',
    'if it rolls down, that is just annealing.',
  ],
  robot: [
    'beep boop: loss went down.',
    'have you checked your eval split?',
    'vmap() makes me go wheee.',
    'all my weights feel cozy today.',
    'zero trackers detected.',
  ],
  tux: [
    'hello from Antarctica!',
    'keep it simple, ship clean.',
    'pond water passes the chill check.',
    'sudo give me fish.',
    'nice warm sunset today.',
  ],
  napcat: [
    'zzz… dreaming in fp8.',
    'wake me when training converges.',
    'hay bale > heat sink.',
  ],
  sheep: [
    'baa. sampling with temp=0.',
    'grass is iid today.',
    'baaa-ckprop time.',
  ],
  fox: [
    'quick fox, zero priors.',
    'sniffing out reward hacks.',
    'these flowers look calibrated.',
  ],
  bunny: [
    'hop! learning rate spike!',
    'tiny steps, big hops.',
    'no carrots, only logits.',
  ],
  duck: [
    'quack. rubber-ducking your jax code.',
    'ripple ripple… smooth policy.',
  ],
  farm: [
    'fresh seeds & clean baselines.',
    'windmill powered by good priors.',
  ],
  bird: [
    'chirp! nice skyline view.',
    'migrating to lower loss.',
  ],
};

export const ASTRO_CAT_LINES: string[] = [
  'ground control to major mew.',
  'zero gravity, zero trackers.',
  'wheee! angular momentum!',
  'orbiting your cursor.',
  'one small hop for catkind.',
  'telemetry: paws nominal.',
];

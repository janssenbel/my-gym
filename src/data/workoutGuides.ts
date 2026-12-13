import anteriorWarmupImg from '../assets/images/anterior_warmup_guide_1797205718145.jpg';
import anteriorCooldownImg from '../assets/images/anterior_cooldown_guide_1797205719274.jpg';
import posteriorWarmupImg from '../assets/images/posterior_warmup_guide_1797205720276.jpg';
import posteriorCooldownImg from '../assets/images/posterior_cooldown_guide_1797205722333.jpg';
import anteriorMainLiftsImg from '../assets/images/anterior_main_lifts_1797205723993.jpg';
import posteriorMainLiftsImg from '../assets/images/posterior_main_lifts_1797205722804.jpg';

export type GuideSplitDay = 'ANTERIOR DAY' | 'POSTERIOR DAY';

export type ExerciseDiagramKey =
  // Main Anterior lifts
  | 'flat-press'
  | 'incline-fly'
  | 'shoulder-press'
  | 'lateral-raise'
  | 'leg-extension'
  | 'cable-crunch'
  | 'overhead-extension'
  | 'pushdown'
  // Main Posterior lifts
  | 'lat-pulldown'
  | 'close-grip-row'
  | 'kelso-shrug'
  | 'rear-delt-fly'
  | 'bicep-curl'
  | 'hammer-curl'
  | 'hamstring-curl'
  | 'rdl'
  | 'toe-press'
  | 'back-extension'
  // Pre-workout warm-up movements
  | 'arm-circles'
  | 'band-pull-aparts'
  | 'scapular-pushups'
  | 'bodyweight-squats'
  | 'shoulder-rotations'
  | 'thoracic-rotations'
  | 'cat-cow'
  | 'bird-dog'
  | 'glute-bridges'
  | 'hip-hinge'
  | 'arm-swings'
  // Post-workout cooldown stretches
  | 'doorway-chest-stretch'
  | 'overhead-triceps-stretch'
  | 'cross-body-shoulder-stretch'
  | 'standing-quad-stretch'
  | 'abdominal-stretch'
  | 'childs-pose'
  | 'seated-hamstring-stretch'
  | 'figure-four-stretch'
  | 'hip-flexor-stretch'
  | 'standing-calf-stretch'
  | 'overhead-lat-stretch';

export interface RoutineExerciseItem {
  id: string;
  name: string;
  durationOrReps: string;
  targetArea: string;
  diagramKey: ExerciseDiagramKey;
  steps: [string, string, string];
  tip: string;
}

export interface SplitRoutineGuide {
  splitDay: GuideSplitDay;
  numberLabel: string;
  schedule: string;
  focus: string;
  warmupTitle: string;
  warmupImage: string;
  warmupImageAlt: string;
  warmupExercises: RoutineExerciseItem[];
  additionalPreparation: string[];
  mainLiftsImage: string;
  mainLiftsImageAlt: string;
  cooldownTitle: string;
  cooldownImage: string;
  cooldownImageAlt: string;
  cooldownExercises: RoutineExerciseItem[];
}

export interface MainExerciseFormGuide {
  diagramKey: ExerciseDiagramKey;
  equipment: string;
  steps: [string, string, string];
  proTip: string;
}

export const SPLIT_ROUTINES: Record<GuideSplitDay, SplitRoutineGuide> = {
  'ANTERIOR DAY': {
    splitDay: 'ANTERIOR DAY',
    numberLabel: '1. ANTERIOR DAY',
    schedule: 'Monday and Thursday',
    focus: 'Chest, front and side shoulders, quadriceps, abs, and triceps.',
    warmupTitle: 'Pre-workout warm-up (5–8 minutes)',
    warmupImage: anteriorWarmupImg,
    warmupImageAlt:
      'Anterior Day pre-workout warm-up illustrations: arm circles, band pull-aparts, scapular push-ups, and bodyweight squats',
    warmupExercises: [
      {
        id: 'ant-wu-arm-circles',
        name: 'Arm circles',
        durationOrReps: '30 seconds',
        targetArea: 'Shoulder joints & rotator cuff',
        diagramKey: 'arm-circles',
        steps: [
          'Stand tall with feet shoulder-width apart and extend both arms straight out to your sides at shoulder height.',
          'Draw smooth circles forward for 15 seconds, gradually increasing circle size to warm the joint capsule.',
          'Reverse direction and circle backward for 15 seconds while keeping your ribcage steady.',
        ],
        tip: 'Keep your neck relaxed and avoid shrugging your shoulders toward your ears.',
      },
      {
        id: 'ant-wu-band-pull-aparts',
        name: 'Band pull-aparts',
        durationOrReps: '15 reps',
        targetArea: 'Upper back & rear delts',
        diagramKey: 'band-pull-aparts',
        steps: [
          'Hold a light resistance band in front of your chest with straight arms and palms facing down.',
          'Pull the band apart horizontally until it lightly touches your sternum by squeezing your shoulder blades together.',
          'Return slowly to the starting position with constant tension on the band.',
        ],
        tip: 'Keep wrists neutral and shoulders depressed throughout all 15 reps.',
      },
      {
        id: 'ant-wu-scapular-pushups',
        name: 'Scapular push-ups',
        durationOrReps: '10 reps',
        targetArea: 'Serratus anterior & scapular stability',
        diagramKey: 'scapular-pushups',
        steps: [
          'Set up in a high plank position with hands stacked directly underneath your shoulders and elbows locked straight.',
          'Without bending your elbows, slowly sink your chest down to squeeze your shoulder blades together.',
          'Push the floor away to round your upper back slightly and protract your shoulder blades at the top.',
        ],
        tip: 'Brace your abs and glutes so your lower back stays completely flat.',
      },
      {
        id: 'ant-wu-bodyweight-squats',
        name: 'Bodyweight squats',
        durationOrReps: '15 reps',
        targetArea: 'Quadriceps, knees & hips',
        diagramKey: 'bodyweight-squats',
        steps: [
          'Stand with feet slightly wider than shoulder width and toes angled gently outward.',
          'Push your hips back and bend your knees to lower smoothly until your thighs are parallel to the floor.',
          'Drive through your whole foot to stand back up tall and squeeze your quads at the top.',
        ],
        tip: 'Track your knees in line with your toes and keep your chest upright.',
      },
      {
        id: 'ant-wu-shoulder-rotations',
        name: 'Shoulder rotations',
        durationOrReps: '10 each direction',
        targetArea: 'Rotator cuff & glenohumeral joint',
        diagramKey: 'shoulder-rotations',
        steps: [
          'Raise your upper arms out to 90 degrees at shoulder height with elbows bent at 90 degrees.',
          'Rotate your forearms smoothly upward until hands point toward the ceiling (external rotation).',
          'Rotate forward and downward with control (internal rotation) for 10 smooth cycles in each direction.',
        ],
        tip: 'Keep your elbow height fixed in space so rotation comes purely from the shoulder joint.',
      },
      {
        id: 'ant-wu-thoracic-rotations',
        name: 'Thoracic rotations',
        durationOrReps: '10 each side',
        targetArea: 'Upper spine mobility & posture',
        diagramKey: 'thoracic-rotations',
        steps: [
          'Start on hands and knees (or in a half-kneeling stance) and place one hand gently behind your head.',
          'Rotate your elbow inward toward the opposite supporting arm as you exhale.',
          'Open your chest upward toward the ceiling, following your elbow with your eyes, then repeat for 10 reps per side.',
        ],
        tip: 'Keep your hips square so the twist comes from your mid-upper back rather than your lower back.',
      },
    ],
    additionalPreparation: [
      'Before bench press, do 1–2 lighter warm-up sets.',
      'Before shoulder press, do one light set.',
      'Before leg extensions, do 10–15 light repetitions.',
    ],
    mainLiftsImage: anteriorMainLiftsImg,
    mainLiftsImageAlt:
      'Anterior Day main strength lifts: flat bench press, seated shoulder press, lateral raise, and leg extension',
    cooldownTitle: 'Post-workout cooldown (5–8 minutes)',
    cooldownImage: anteriorCooldownImg,
    cooldownImageAlt:
      'Anterior Day post-workout cooldown stretches: doorway chest stretch, overhead triceps stretch, cross-body shoulder stretch, and standing quadriceps stretch',
    cooldownExercises: [
      {
        id: 'ant-cd-doorway-chest',
        name: 'Doorway chest stretch',
        durationOrReps: '30 seconds',
        targetArea: 'Pectorals & anterior delts',
        diagramKey: 'doorway-chest-stretch',
        steps: [
          'Stand inside an open doorway and place your forearms and palms against each side of the door frame at 90 degrees.',
          'Step one foot gently forward and lean your chest through the doorway until you feel a deep, comfortable pec stretch.',
          'Hold steady for 30 seconds while taking slow, deep nasal breaths.',
        ],
        tip: 'Avoid shrugging or over-arching your lower back; keep ribs tucked softly down.',
      },
      {
        id: 'ant-cd-overhead-triceps',
        name: 'Overhead triceps stretch',
        durationOrReps: '20–30 seconds each arm',
        targetArea: 'Triceps (long head) & lats',
        diagramKey: 'overhead-triceps-stretch',
        steps: [
          'Reach one arm straight overhead, then bend your elbow so your palm rests near the center of your upper back.',
          'Use your opposite hand to gently press the raised elbow backward and slightly inward.',
          'Hold for 20–30 seconds with tall posture, then switch arms.',
        ],
        tip: 'Keep your head neutral—do not push your chin down into your chest.',
      },
      {
        id: 'ant-cd-cross-body-shoulder',
        name: 'Cross-body shoulder stretch',
        durationOrReps: '20–30 seconds each arm',
        targetArea: 'Posterior & lateral deltoids',
        diagramKey: 'cross-body-shoulder-stretch',
        steps: [
          'Bring one straight arm horizontally across the front of your chest at shoulder height.',
          'Hook your opposite forearm just above the elbow and pull the arm gently closer to your torso.',
          'Hold for 20–30 seconds while keeping the stretched shoulder down away from your ear, then switch sides.',
        ],
        tip: 'Press on the upper arm rather than directly on the elbow joint.',
      },
      {
        id: 'ant-cd-standing-quad',
        name: 'Standing quadriceps stretch',
        durationOrReps: '30 seconds each leg',
        targetArea: 'Quadriceps & front hip',
        diagramKey: 'standing-quad-stretch',
        steps: [
          'Stand tall (hold a wall or rack with one hand for balance if needed) and bend one knee behind you.',
          'Grasp your ankle or top of your foot and draw your heel gently toward your glute.',
          'Keep both knees close together and gently tuck your pelvis forward for 30 seconds per leg.',
        ],
        tip: 'Squeezing the glute on the stretched side deepens the quad release safely.',
      },
      {
        id: 'ant-cd-abdominal-stretch',
        name: 'Gentle abdominal stretch',
        durationOrReps: '20–30 seconds',
        targetArea: 'Abdominals & hip flexors',
        diagramKey: 'abdominal-stretch',
        steps: [
          'Lie face down on a mat with your hands planted under your shoulders (or forearms on the floor for sphinx pose).',
          'Press smoothly upward to lift your chest while keeping your hips and pelvis grounded on the mat.',
          'Breathe slowly into your belly and hold the gentle anterior stretch for 20–30 seconds.',
        ],
        tip: 'Keep the lift mild and pain-free in the lower back; focus on lengthening the front torso.',
      },
    ],
  },

  'POSTERIOR DAY': {
    splitDay: 'POSTERIOR DAY',
    numberLabel: '2. POSTERIOR DAY',
    schedule: 'Tuesday and Friday',
    focus:
      'Back, traps, rear delts, biceps, hamstrings, glutes, calves, and lower back.',
    warmupTitle: 'Pre-workout warm-up (5–10 minutes)',
    warmupImage: posteriorWarmupImg,
    warmupImageAlt:
      'Posterior Day pre-workout warm-up illustrations: cat-cow, bird dog, glute bridges, and hip hinge practice',
    warmupExercises: [
      {
        id: 'post-wu-cat-cow',
        name: 'Cat-cow',
        durationOrReps: '10 repetitions',
        targetArea: 'Thoracic & lumbar spine mobility',
        diagramKey: 'cat-cow',
        steps: [
          'Position yourself on hands and knees with wrists under shoulders and knees under hips.',
          'Inhale as you drop your belly, lift your chest, and tilt your tailbone gently upward (Cow).',
          'Exhale as you press the floor away, tuck your pelvis, and round your entire spine toward the ceiling (Cat).',
        ],
        tip: 'Move one vertebra at a time in sync with slow, deliberate breathing.',
      },
      {
        id: 'post-wu-bird-dog',
        name: 'Bird dog',
        durationOrReps: '10 each side',
        targetArea: 'Core stability, erectors & glutes',
        diagramKey: 'bird-dog',
        steps: [
          'From a tabletop hands-and-knees position, brace your core to keep your spine flat and level.',
          'Simultaneously extend your right arm straight forward and your left leg straight back until parallel with the floor.',
          'Pause 1 second while squeezing your glute, return with control, and alternate sides for 10 reps each.',
        ],
        tip: 'Avoid twisting your hips or overarching your lower back as you kick back.',
      },
      {
        id: 'post-wu-glute-bridges',
        name: 'Glute bridges',
        durationOrReps: '15 reps',
        targetArea: 'Glutes & hamstrings activation',
        diagramKey: 'glute-bridges',
        steps: [
          'Lie on your back with knees bent, feet flat on the floor hip-width apart, and arms resting at your sides.',
          'Drive firmly through your heels to lift your hips until your body forms a straight line from shoulders to knees.',
          'Squeeze your glutes firmly for 1 second at the top, then lower slowly back to the mat.',
        ],
        tip: 'Keep your ribs tucked down at the top so the glutes—not your lower back—do the work.',
      },
      {
        id: 'post-wu-hip-hinge',
        name: 'Hip hinge practice',
        durationOrReps: '12 reps',
        targetArea: 'Posterior chain pattern & hamstrings',
        diagramKey: 'hip-hinge',
        steps: [
          'Stand tall with feet hip-width apart, knees softly unlocked, and hands resting lightly along your thighs.',
          'Push your hips straight backward while keeping your spine completely neutral until your torso nears a 45° angle.',
          'Feel the tension load into your hamstrings, then drive hips forward to stand tall and squeeze your glutes.',
        ],
        tip: 'Imagine closing a car door behind you with your hips rather than squatting straight down.',
      },
      {
        id: 'post-wu-arm-swings',
        name: 'Arm swings',
        durationOrReps: '30 seconds',
        targetArea: 'Shoulders, chest & upper back blood flow',
        diagramKey: 'arm-swings',
        steps: [
          'Stand relaxed with feet shoulder-width apart and raise both arms out to shoulder level.',
          'Swing both arms smoothly across your chest in a hug motion, then open them wide behind you.',
          'Alternate which arm crosses on top each swing for 30 continuous, rhythmic seconds.',
        ],
        tip: 'Keep the swings crisp and controlled without whipping your lower back.',
      },
      {
        id: 'post-wu-band-pull-aparts',
        name: 'Band pull-aparts',
        durationOrReps: '15 reps',
        targetArea: 'Rhomboids, mid-traps & rear delts',
        diagramKey: 'band-pull-aparts',
        steps: [
          'Hold a resistance band straight out at chest level with shoulder-width grip and soft elbows.',
          'Pull the band apart until your arms form a T-shape and the band touches your chest.',
          'Pause briefly with shoulder blades retracted, then return smoothly under control.',
        ],
        tip: 'Lead with your upper back muscles rather than shrugging your traps.',
      },
    ],
    additionalPreparation: [
      'Before lat pulldowns, do one light set.',
      'Before rows, do one light set.',
      'Before RDL, practice the hip hinge without weights.',
      'Before hamstring curls, do 10 light repetitions.',
    ],
    mainLiftsImage: posteriorMainLiftsImg,
    mainLiftsImageAlt:
      'Posterior Day main strength lifts: cable lat pulldown, seated close-grip cable row, bicep curl, and Romanian deadlift',
    cooldownTitle: 'Post-workout cooldown (5–8 minutes)',
    cooldownImage: posteriorCooldownImg,
    cooldownImageAlt:
      'Posterior Day post-workout cooldown stretches: child pose, seated hamstring stretch, figure-four glute stretch, and standing calf stretch',
    cooldownExercises: [
      {
        id: 'post-cd-childs-pose',
        name: "Child's pose",
        durationOrReps: '30 seconds',
        targetArea: 'Lats, lower back & shoulders',
        diagramKey: 'childs-pose',
        steps: [
          'Kneel on a mat with big toes touching and knees separated slightly wider than your torso.',
          'Sit your hips back toward your heels and walk your arms straight out in front of you on the floor.',
          'Rest your forehead down and breathe deeply into your upper back and ribs for 30 seconds.',
        ],
        tip: 'Reach fingertips slightly farther forward on each exhale to lengthen your lats.',
      },
      {
        id: 'post-cd-seated-hamstring',
        name: 'Seated hamstring stretch',
        durationOrReps: '30 seconds',
        targetArea: 'Hamstrings & calves',
        diagramKey: 'seated-hamstring-stretch',
        steps: [
          'Sit tall on a mat with one leg extended straight ahead (or both legs straight) and toes flexed upward.',
          'Hinge forward from your hips with a long spine, reaching your hands toward your shin, ankle, or toes.',
          'Hold at a mild, comfortable stretch for 30 seconds without bouncing.',
        ],
        tip: 'Lead with your chest toward your thighs instead of rounding your upper back aggressively.',
      },
      {
        id: 'post-cd-figure-four',
        name: 'Figure-four glute stretch',
        durationOrReps: '30 seconds each leg',
        targetArea: 'Glutes & piriformis',
        diagramKey: 'figure-four-stretch',
        steps: [
          'Lie flat on your back with both knees bent and feet resting on the floor.',
          'Cross your right ankle over your left thigh just above the knee to form a figure-four shape.',
          'Thread your hands behind your left thigh and draw the leg gently toward your chest for 30 seconds, then switch legs.',
        ],
        tip: 'Keep your head and shoulders relaxed on the mat while gently pressing the crossed knee outward.',
      },
      {
        id: 'post-cd-hip-flexor',
        name: 'Hip flexor stretch',
        durationOrReps: '30 seconds each leg',
        targetArea: 'Hip flexors & psoas',
        diagramKey: 'hip-flexor-stretch',
        steps: [
          'Kneel in a half-kneeling lunge with your back knee resting on a mat and front foot planted firmly ahead.',
          'Tuck your tailbone under slightly and squeeze the glute of your back leg.',
          'Shift your hips gently forward until you feel a clean stretch along the front of the rear hip; hold 30 seconds each leg.',
        ],
        tip: 'Keep your torso upright—avoid arching your lower back forward.',
      },
      {
        id: 'post-cd-standing-calf',
        name: 'Standing calf stretch',
        durationOrReps: '30 seconds each leg',
        targetArea: 'Gastrocnemius & soleus calves',
        diagramKey: 'standing-calf-stretch',
        steps: [
          'Stand facing a wall with both palms pressed against it at shoulder height and stagger your stance.',
          'Keep your back leg straight with the heel glued firmly to the floor and toes pointing straight ahead.',
          'Bend your front knee and lean gently into the wall for 30 seconds, then switch legs.',
        ],
        tip: 'Bend the back knee slightly for the final 10 seconds to target the deeper soleus muscle.',
      },
      {
        id: 'post-cd-overhead-lat',
        name: 'Overhead lat stretch',
        durationOrReps: '30 seconds',
        targetArea: 'Latissimus dorsi & side torso',
        diagramKey: 'overhead-lat-stretch',
        steps: [
          'Stand tall (or hold onto a sturdy rack/doorframe overhead) and interlace or clasp one wrist above your head.',
          'Gently pull your arm upward and lean sideways away from the stretched side to open your ribcage.',
          'Hold for 15 seconds per side (30 seconds total) while taking deep breaths into your side ribs.',
        ],
        tip: 'Push your hip gently outward on the stretched side to lengthen the full lat line.',
      },
    ],
  },
};

export const MAIN_EXERCISE_GUIDES: Record<string, MainExerciseFormGuide> = {
  'flat press or pec fly': {
    diagramKey: 'flat-press',
    equipment: 'Flat Bench + Dumbbells / Barbell or Pec Deck Machine',
    steps: [
      'Lie flat with shoulder blades pinched together and down into the bench, feet planted firmly on the floor.',
      'Lower the weight with a controlled 2–3 second descent until you feel a deep stretch across the mid-chest.',
      'Drive straight up (or sweep arms together on pec fly) to a controlled lockout while keeping shoulders pinned back.',
    ],
    proTip:
      'Keep elbows angled ~45° from your torso on presses to maximize chest tension and protect your front shoulders.',
  },
  'low-to-high fly or incline press': {
    diagramKey: 'incline-fly',
    equipment: '30° Incline Bench + Dumbbells/Barbell or Low Cable Pulleys',
    steps: [
      'Set the bench to a low 30° incline (or set cable handles at the lowest pulley setting) and lift your chest tall.',
      'Lower smoothly toward the upper chest (or sweep handles upward and inward across your collarbone on cable flies).',
      'Squeeze the upper clavicular pecs for 1 second at the top, then lower slowly under full control.',
    ],
    proTip:
      'Avoid setting the incline above 45°, which shifts tension away from the upper chest onto the front delts.',
  },
  'shoulder press': {
    diagramKey: 'shoulder-press',
    equipment: 'Seated Back-Supported Bench + Dumbbells or Shoulder Press Machine',
    steps: [
      'Sit upright with back firmly supported, core braced, and handles positioned near ear height with elbows slightly forward.',
      'Press smoothly overhead along the scapular plane until arms are extended just shy of hard joint lock.',
      'Lower slowly over 2–3 seconds back to ear/chin level without letting your lower back arch off the pad.',
    ],
    proTip:
      'Keeping elbows 20–30° forward of your torso aligns with the natural shoulder socket for safer, stronger pressing.',
  },
  'lateral raise': {
    diagramKey: 'lateral-raise',
    equipment: 'Dumbbells or Cable Machine',
    steps: [
      'Stand tall with a slight forward lean, holding dumbbells at your sides with a soft bend in the elbows.',
      'Sweep arms out and slightly forward (about 30° in front of your body) up to shoulder height.',
      'Pause briefly at the top without shrugging your traps, then lower slowly over 2–3 seconds.',
    ],
    proTip:
      'Think about pushing the weights outward toward the side walls rather than lifting them straight upward.',
  },
  'leg extension': {
    diagramKey: 'leg-extension',
    equipment: 'Seated Leg Extension Machine',
    steps: [
      'Adjust the backrest so your knee joint aligns directly with the machine pivot and the shin pad rests just above your ankles.',
      'Grip the side handles tightly to anchor your hips into the seat, then extend your knees smoothly to full contraction.',
      'Hold a crisp 1-second quad squeeze at the top before lowering slowly without slamming the weight stack.',
    ],
    proTip:
      'Keep your toes pulled slightly upward (dorsiflexed) and never let your hips lift off the seat during heavy reps.',
  },
  'cable crunch': {
    diagramKey: 'cable-crunch',
    equipment: 'High Cable Pulley + Rope Attachment',
    steps: [
      'Kneel below a high cable pulley and hold the rope ends firmly beside your ears or temples.',
      'Keep your hips fixed directly over your knees and curl your ribcage downward toward your pelvis by flexing your spine.',
      'Exhale fully at the bottom contraction, then slowly uncurl vertebra by vertebra back to a mild ab stretch.',
    ],
    proTip:
      'Do not sit back onto your heels or pull with your arms—the movement should come purely from spinal flexion.',
  },
  'overhead extension': {
    diagramKey: 'overhead-extension',
    equipment: 'Cable Rope / EZ-Bar or Dumbbell',
    steps: [
      'Position your upper arms overhead with elbows pointing upward/slightly forward to place the triceps long head on full stretch.',
      'Lock your upper arms still and bend deeply at the elbows until forearms approach your biceps.',
      'Extend smoothly back to full elbow lockout while keeping your ribs down and core tight.',
    ],
    proTip:
      'Take a full controlled pause in the stretched bottom position—the long head responds exceptionally well to loaded stretch.',
  },
  'pushdown, dips or jm press': {
    diagramKey: 'pushdown',
    equipment: 'High Cable Attachment, Dip Bars, or Barbell/Smith Bench',
    steps: [
      'Pin your upper arms tightly against your torso (for pushdowns) or keep torso upright (for triceps dips).',
      'Drive forearms down to full elbow extension while keeping shoulders depressed and elbows stationary.',
      'Return slowly until forearms break past parallel with the floor, maintaining constant triceps tension.',
    ],
    proTip:
      'Avoid leaning over the bar or letting your elbows drift forward as fatigue sets in.',
  },
  'lat pulldown': {
    diagramKey: 'lat-pulldown',
    equipment: 'Lat Pulldown Machine (Wide, Neutral, or Medium Grip)',
    steps: [
      'Lock your thighs snugly beneath the knee pad, grip the bar slightly wider than shoulder width, and lean back ~10–15°.',
      'Initiate by depressing your shoulder blades down, then drive your elbows straight down toward your hips.',
      'Bring the bar smoothly to your upper chest/clavicle, pause briefly, and control the stretch all the way back up.',
    ],
    proTip:
      'Think of your hands as hooks and pull through your elbows to engage the lats instead of overusing your biceps.',
  },
  'close grip row': {
    diagramKey: 'close-grip-row',
    equipment: 'Seated Cable Row (V-Bar) or Chest-Supported Machine Row',
    steps: [
      'Sit tall with knees softly bent, chest lifted, and grip a narrow neutral handle with arms fully extended forward.',
      'Keep your elbows tucked close to your ribs and pull the handle smoothly toward your lower stomach/navel.',
      'Squeeze your lats at the back for 1 second, then let the weight pull your arms forward into a full controlled stretch.',
    ],
    proTip:
      'Avoid swinging your torso backward with momentum; keep your torso angle stable throughout every rep.',
  },
  'kelso shrug or upper back row': {
    diagramKey: 'kelso-shrug',
    equipment: 'Chest-Supported Row, Incline Bench + Dumbbells, or Cable Row',
    steps: [
      'Anchor your chest on a supported pad (or hinge stably) with arms extended and shoulder blades fully protracted forward.',
      'With arms straight (Kelso shrug) or elbows flared 45–60° (upper back row), retract and squeeze your shoulder blades hard together.',
      'Hold peak contraction across the mid-traps and rhomboids for 1 second, then release slowly into a full protraction stretch.',
    ],
    proTip:
      'Do not shrug upward toward your ears—pull your shoulder blades directly back and together across your spine.',
  },
  'rear delt fly': {
    diagramKey: 'rear-delt-fly',
    equipment: 'Reverse Pec Deck Machine, Cables, or Dumbbells',
    steps: [
      'Sit facing the reverse pec deck pad (or hinge over with dumbbells) with arms extended forward and soft elbows.',
      'Sweep your arms wide and outward in a horizontal arc until they align roughly with your torso.',
      'Control the return slowly forward without letting the weight stack bounce between reps.',
    ],
    proTip:
      'Push your hands outward toward opposite walls rather than pinching your shoulder blades together—this isolates the rear delts.',
  },
  'bicep curl (cable / preacher / incline)': {
    diagramKey: 'bicep-curl',
    equipment: 'Cable Curl Bar, Preacher Bench, or Incline Dumbbell Bench',
    steps: [
      'Start with elbows fully extended and upper arms locked in position (resting on preacher pad or pinned behind torso on incline).',
      'Curl the weight smoothly upward with palms supinated (facing up), squeezing hard at peak elbow flexion.',
      'Lower slowly over 2–3 seconds all the way to full elbow extension before starting the next rep.',
    ],
    proTip:
      'Keep your wrists neutral (not curled inward) and prevent your elbows from swinging forward at the top.',
  },
  'hammer or reverse curl': {
    diagramKey: 'hammer-curl',
    equipment: 'Dumbbells, Cable Rope, or EZ-Bar',
    steps: [
      'Stand tall holding dumbbells with a neutral thumbs-up grip (hammer curl) or palms-down grip (reverse curl).',
      'Pin your elbows against your sides and curl the weight smoothly up toward your shoulders.',
      'Pause briefly at the top to contract the brachioradialis and forearms, then lower slowly to full extension.',
    ],
    proTip:
      'Keep your wrists straight and strong throughout the curl to maximize forearm extensor and brachialis engagement.',
  },
  'hamstring curl': {
    diagramKey: 'hamstring-curl',
    equipment: 'Seated or Lying Leg Curl Machine',
    steps: [
      'Align your knees with the machine pivot axis and lock the thigh pad snugly so your pelvis cannot shift.',
      'Curl your heels smoothly back and down as far as your range of motion allows, squeezing your hamstrings hard.',
      'Control the eccentric return over 2–3 seconds until legs are nearly straight without slamming the stack.',
    ],
    proTip:
      'Press your hips firmly into the bench/seat the entire set—lifting your hips cheats the hamstring contraction.',
  },
  'rdl or hip thrust': {
    diagramKey: 'rdl',
    equipment: 'Barbell or Dumbbells (RDL) / Bench + Barbell (Hip Thrust)',
    steps: [
      'For RDL: stand tall holding the bar close to your thighs, unlock knees slightly, and brace your core.',
      'Push your hips straight backward with a flat back until the bar glides just below your knees and hamstrings feel taut.',
      'Drive your hips powerfully forward to return upright, squeezing your glutes firmly at lockout (or driving hips to tabletop on hip thrust).',
    ],
    proTip:
      'Stop descending the instant your hips stop moving backward—going lower only rounds your lower back.',
  },
  'toe press': {
    diagramKey: 'toe-press',
    equipment: 'Leg Press Sled, Standing Calf Raise, or Seated Calf Machine',
    steps: [
      'Place the balls of your feet firmly on the bottom edge of the platform with knees nearly straight (tiny soft unlock).',
      'Lower your heels smoothly into the deepest comfortable ankle stretch and hold a full 1–2 second pause at the bottom.',
      'Press explosively through the balls of your feet onto your toes, pause at peak contraction, and repeat.',
    ],
    proTip:
      'Eliminating the bounce at the bottom removes Achilles tendon recoil and forces pure calf hypertrophy.',
  },
  'back extension or stiff-leg deadlift': {
    diagramKey: 'back-extension',
    equipment: '45° Back Extension Bench or Barbell/Dumbbells',
    steps: [
      'Set the back extension pad just below your hip crease so your pelvis can hinge freely while feet are anchored.',
      'Lower your torso smoothly under control with a braced spine until you feel a deep stretch through glutes and erectors.',
      'Extend back up until your torso forms a clean straight line with your legs—squeeze glutes and spinal erectors without hyperextending.',
    ],
    proTip:
      'Hold a weight plate close to your chest once bodyweight reps become easy, keeping movements slow and deliberate.',
  },
};

export function getMainExerciseFormGuide(
  exerciseName: string
): MainExerciseFormGuide | null {
  const key = exerciseName.trim().toLowerCase();
  if (!key) return null;
  return MAIN_EXERCISE_GUIDES[key] || null;
}

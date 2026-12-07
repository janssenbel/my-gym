import React, { useState, useEffect, useMemo } from 'react';
import {
  Dumbbell,
  Plus,
  Trash2,
  Edit3,
  Copy,
  Download,
  Calendar,
  Search,
  Sun,
  Moon,
  Check,
  X,
  ArrowUpDown,
  Sparkles,
  Smartphone,
} from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { usePWAInstall } from './usePWAInstall';

export type MuscleCategory =
  | 'Chest'
  | 'Back'
  | 'Legs'
  | 'Shoulders'
  | 'Arms'
  | 'Core'
  | 'Full Body'
  | 'Cardio';

export type WeightUnit = 'kg' | 'lbs';

export interface WorkoutEntry {
  id: string;
  exercise: string;
  category: MuscleCategory;
  reps: number;
  weight: number;
  unit: WeightUnit;
  setNumber: number;
  date: string; // YYYY-MM-DD
  notes: string;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export const CATEGORIES: MuscleCategory[] = [
  'Chest',
  'Back',
  'Legs',
  'Shoulders',
  'Arms',
  'Core',
  'Full Body',
  'Cardio',
];

export type SplitDay = 'ANTERIOR DAY' | 'POSTERIOR DAY';

export interface ExercisePreset {
  name: string;
  splitDay: SplitDay;
  schedule: string;
  targetMuscle: string;
  category: MuscleCategory;
  defaultWeightKg: number;
  defaultReps: number;
  optional?: boolean;
  cues: string;
}

export const EXERCISE_PRESETS: ExercisePreset[] = [
  // ANTERIOR DAY — Monday + Thursday (1-2 sets each · 6-8 reps, 10 max)
  {
    name: 'Flat press or pec fly',
    splitDay: 'ANTERIOR DAY',
    schedule: 'Monday + Thursday',
    targetMuscle: 'Mid + lower chest',
    category: 'Chest',
    defaultWeightKg: 80,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Controlled eccentric with full chest stretch.',
  },
  {
    name: 'Low-to-high fly or incline press',
    splitDay: 'ANTERIOR DAY',
    schedule: 'Monday + Thursday',
    targetMuscle: 'Upper chest',
    category: 'Chest',
    defaultWeightKg: 60,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · 30° bench angle or upward cable path targeting clavicular pec.',
  },
  {
    name: 'Shoulder press',
    splitDay: 'ANTERIOR DAY',
    schedule: 'Monday + Thursday',
    targetMuscle: 'Front delts',
    category: 'Shoulders',
    defaultWeightKg: 50,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Press vertically in scapular plane without lower back arch.',
  },
  {
    name: 'Lateral raise',
    splitDay: 'ANTERIOR DAY',
    schedule: 'Monday + Thursday',
    targetMuscle: 'Side delts',
    category: 'Shoulders',
    defaultWeightKg: 12,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Lead with elbows slightly forward, controlled pause at shoulder height.',
  },
  {
    name: 'Leg extension',
    splitDay: 'ANTERIOR DAY',
    schedule: 'Monday + Thursday',
    targetMuscle: 'Quads',
    category: 'Legs',
    defaultWeightKg: 70,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Align knee joint with machine pivot, full lockout squeeze.',
  },
  {
    name: 'Cable crunch',
    splitDay: 'ANTERIOR DAY',
    schedule: 'Monday + Thursday',
    targetMuscle: 'Abs',
    category: 'Core',
    defaultWeightKg: 45,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Flex spine segmentally bringing ribs toward pelvis.',
  },
  {
    name: 'Overhead extension',
    splitDay: 'ANTERIOR DAY',
    schedule: 'Monday + Thursday',
    targetMuscle: 'Triceps (long head)',
    category: 'Arms',
    defaultWeightKg: 30,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Keep elbows fixed overhead to maximize long head stretch.',
  },
  {
    name: 'Pushdown, dips or JM press',
    splitDay: 'ANTERIOR DAY',
    schedule: 'Monday + Thursday',
    targetMuscle: 'Triceps (medial/lateral heads)',
    category: 'Arms',
    defaultWeightKg: 40,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Lock elbows at sides and drive to full elbow extension.',
  },

  // POSTERIOR DAY — Tuesday + Friday (1-2 sets each · 6-8 reps, 10 max)
  {
    name: 'Lat pulldown',
    splitDay: 'POSTERIOR DAY',
    schedule: 'Tuesday + Friday',
    targetMuscle: 'Lats',
    category: 'Back',
    defaultWeightKg: 70,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Depress scapula and drive elbows down toward hips.',
  },
  {
    name: 'Close grip row',
    splitDay: 'POSTERIOR DAY',
    schedule: 'Tuesday + Friday',
    targetMuscle: 'Lats',
    category: 'Back',
    defaultWeightKg: 75,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Keep elbows tucked close to torso and pull to lower ribs.',
  },
  {
    name: 'Kelso shrug or upper back row',
    splitDay: 'POSTERIOR DAY',
    schedule: 'Tuesday + Friday',
    targetMuscle: 'Traps + rhomboids',
    category: 'Back',
    defaultWeightKg: 65,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Flare elbows ~45-60° and retract shoulder blades hard.',
  },
  {
    name: 'Rear delt fly',
    splitDay: 'POSTERIOR DAY',
    schedule: 'Tuesday + Friday',
    targetMuscle: 'Rear delts',
    category: 'Shoulders',
    defaultWeightKg: 15,
    defaultReps: 8,
    optional: true,
    cues: 'Optional · 1-2 sets · 6-8 reps (10 max) · Sweep arms wide without pinching traps.',
  },
  {
    name: 'Bicep curl (cable / preacher / incline)',
    splitDay: 'POSTERIOR DAY',
    schedule: 'Tuesday + Friday',
    targetMuscle: 'Biceps',
    category: 'Arms',
    defaultWeightKg: 25,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Full elbow extension at bottom, supinate wrists at peak.',
  },
  {
    name: 'Hammer or reverse curl',
    splitDay: 'POSTERIOR DAY',
    schedule: 'Tuesday + Friday',
    targetMuscle: 'Forearms',
    category: 'Arms',
    defaultWeightKg: 20,
    defaultReps: 8,
    optional: true,
    cues: 'Optional · 1-2 sets · 6-8 reps (10 max) · Neutral or pronated grip targeting brachioradialis.',
  },
  {
    name: 'Hamstring curl',
    splitDay: 'POSTERIOR DAY',
    schedule: 'Tuesday + Friday',
    targetMuscle: 'Hamstrings',
    category: 'Legs',
    defaultWeightKg: 60,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Keep hips pressed into pad through full knee flexion.',
  },
  {
    name: 'RDL or hip thrust',
    splitDay: 'POSTERIOR DAY',
    schedule: 'Tuesday + Friday',
    targetMuscle: 'Glutes',
    category: 'Legs',
    defaultWeightKg: 100,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Hinge at hips with neutral spine and controlled stretch.',
  },
  {
    name: 'Toe press',
    splitDay: 'POSTERIOR DAY',
    schedule: 'Tuesday + Friday',
    targetMuscle: 'Calves',
    category: 'Legs',
    defaultWeightKg: 110,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · 2-second pause in deep ankle dorsiflexion stretch at bottom.',
  },
  {
    name: 'Back extension or stiff-leg deadlift',
    splitDay: 'POSTERIOR DAY',
    schedule: 'Tuesday + Friday',
    targetMuscle: 'Erectors',
    category: 'Back',
    defaultWeightKg: 85,
    defaultReps: 8,
    cues: '1-2 sets · 6-8 reps (10 max) · Controlled posterior chain extension under load.',
  },
];

// Blueprint validation constants (strictly synced with firebase-blueprint.json & firestore.rules)
const EXERCISE_MAX_LEN = 100;
const NOTES_MAX_LEN = 300;
const DATE_REGEX = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
const ID_REGEX = /^[a-zA-Z0-9_-]+$/;

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getOffsetIsoDate(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function calculateEpley1RM(weight: number, reps: number): number {
  if (weight <= 0 || reps <= 0) return 0;
  if (reps === 1) return weight;
  return Math.round(weight * (1 + reps / 30) * 10) / 10;
}

function generateSafeId(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'wk_';
  for (let i = 0; i < 20; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

type ActiveSection =
  | 'log'
  | 'history'
  | 'analytics'
  | 'library'
  | 'summary'
  | 'settings';

const WORKOUTS_STORAGE_KEY = 'ironledger_workouts_v1';

function loadStoredWorkouts(): WorkoutEntry[] {
  try {
    const raw = localStorage.getItem(WORKOUTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item === 'object')
      .map((d) => ({
        id: String(d.id || generateSafeId()),
        exercise: String(d.exercise ?? ''),
        category: CATEGORIES.includes(d.category)
          ? (d.category as MuscleCategory)
          : 'Full Body',
        reps: Math.max(1, Number(d.reps ?? 1)),
        weight: Math.max(0, Number(d.weight ?? 0)),
        unit: d.unit === 'lbs' ? 'lbs' : 'kg',
        setNumber: Math.max(1, Number(d.setNumber ?? 1)),
        date:
          typeof d.date === 'string' && DATE_REGEX.test(d.date)
            ? d.date
            : getTodayIsoDate(),
        notes: String(d.notes ?? ''),
        createdAt: typeof d.createdAt === 'string' ? d.createdAt : null,
        updatedAt: typeof d.updatedAt === 'string' ? d.updatedAt : null,
      }));
  } catch {
    return [];
  }
}

function saveStoredWorkouts(entries: WorkoutEntry[]): void {
  try {
    localStorage.setItem(WORKOUTS_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage write errors
  }
}

function GymTrackerContent() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('ironledger_dark_mode');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [activeSection, setActiveSection] = useState<ActiveSection>('log');

  // Offline-first workouts persisted in localStorage
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>(() =>
    loadStoredWorkouts()
  );

  // Default weight unit preference persisted in localStorage
  const [defaultUnit, setDefaultUnit] = useState<WeightUnit>(() => {
    try {
      const saved = localStorage.getItem('ironledger_default_unit');
      return saved === 'lbs' ? 'lbs' : 'kg';
    } catch {
      return 'kg';
    }
  });

  // Form state for logging a workout set
  const [exercise, setExercise] = useState<string>('Flat press or pec fly');
  const [category, setCategory] = useState<MuscleCategory>('Chest');
  const [reps, setReps] = useState<string>('8');
  const [weight, setWeight] = useState<string>('80');
  const [unit, setUnit] = useState<WeightUnit>(defaultUnit);
  const [setNumber, setSetNumber] = useState<string>('1');
  const [date, setDate] = useState<string>(getTodayIsoDate());
  const [notes, setNotes] = useState<string>('');
  const [quickSplitTab, setQuickSplitTab] = useState<SplitDay>('ANTERIOR DAY');
  const [formFeedback, setFormFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // Editing state (supports both inline table row edit and full tactile form edit)
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formEditingId, setFormEditingId] = useState<string | null>(null);
  const [editExercise, setEditExercise] = useState<string>('');
  const [editCategory, setEditCategory] = useState<MuscleCategory>('Chest');
  const [editReps, setEditReps] = useState<string>('8');
  const [editWeight, setEditWeight] = useState<string>('80');
  const [editUnit, setEditUnit] = useState<WeightUnit>('kg');
  const [editSetNumber, setEditSetNumber] = useState<string>('1');
  const [editDate, setEditDate] = useState<string>(getTodayIsoDate());
  const [editNotes, setEditNotes] = useState<string>('');

  // Batch session date editor state in Date Sessions view
  const [reassigningSessionDate, setReassigningSessionDate] = useState<string | null>(null);
  const [newSessionDateTarget, setNewSessionDateTarget] = useState<string>(getTodayIsoDate());

  // Editable App Name ("IronLedger") state
  const [appName, setAppName] = useState<string>(() => {
    try {
      return localStorage.getItem('ironledger_app_name') || 'IronLedger';
    } catch {
      return 'IronLedger';
    }
  });
  const [isEditingAppName, setIsEditingAppName] = useState<boolean>(false);
  const [appNameDraft, setAppNameDraft] = useState<string>(appName);

  // PWA & iPhone Home Screen / Bookmark modal state
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [showIphoneIconModal, setShowIphoneIconModal] = useState<boolean>(false);
  const [showCsvExportModal, setShowCsvExportModal] = useState<boolean>(false);
  const [csvExportData, setCsvExportData] = useState<{
    filename: string;
    content: string;
    rowCount: number;
  } | null>(null);
  const [csvCopied, setCsvCopied] = useState<boolean>(false);

  // Editable workspace headline state
  const [workspaceHeadline, setWorkspaceHeadline] = useState<string>(() => {
    try {
      return (
        localStorage.getItem('ironledger_headline') ||
        'Record workouts, repetitions, resistance weight, and training dates.'
      );
    } catch {
      return 'Record workouts, repetitions, resistance weight, and training dates.';
    }
  });
  const [isEditingHeadline, setIsEditingHeadline] = useState<boolean>(false);
  const [headlineDraft, setHeadlineDraft] = useState<string>(workspaceHeadline);

  // Settings tab feedback & two-step clear confirmation
  const [settingsFeedback, setSettingsFeedback] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState<boolean>(false);

  // Selected day in the Summary tab 30-day workout calendar
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<string>(
    getTodayIsoDate()
  );

  // Filtering & Sorting state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | MuscleCategory>('ALL');
  const [dateFilter, setDateFilter] = useState<string>('ALL');
  const [sortOrder, setSortOrder] = useState<'date-desc' | 'weight-desc' | 'volume-desc'>('date-desc');

  // Sync dark mode class on <html> and persist offline
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('ironledger_dark_mode', String(darkMode));
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  // Persist workouts to localStorage on every update
  useEffect(() => {
    saveStoredWorkouts(workouts);
  }, [workouts]);

  // Sync workouts across multiple open tabs
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === WORKOUTS_STORAGE_KEY) {
        setWorkouts(loadStoredWorkouts());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Sync custom appName with document.title and iPhone apple-mobile-web-app-title meta tag
  useEffect(() => {
    document.title = `${appName} — Precision Gym & Strength Tracker`;
    const appleTitleMeta = document.querySelector(
      'meta[name="apple-mobile-web-app-title"]'
    );
    if (appleTitleMeta) {
      appleTitleMeta.setAttribute('content', appName);
    }
  }, [appName]);

  // Auto-compute next set number when exercise or date changes (only when not editing an existing set in the form)
  useEffect(() => {
    if (formEditingId) return;
    const trimmed = exercise.trim().toLowerCase();
    if (!trimmed) return;
    const matchingSets = workouts.filter(
      (w) => w.date === date && w.exercise.trim().toLowerCase() === trimmed
    );
    const maxSet = matchingSets.reduce((max, item) => Math.max(max, item.setNumber), 0);
    setSetNumber(String(Math.min(50, maxSet + 1)));
  }, [exercise, date, workouts, formEditingId]);

  const handleSaveAppName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = appNameDraft.trim() || 'IronLedger';
    setAppName(cleaned);
    setAppNameDraft(cleaned);
    setIsEditingAppName(false);
    try {
      localStorage.setItem('ironledger_app_name', cleaned);
    } catch {
      // ignore storage errors
    }
  };

  const handleSaveHeadline = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned =
      headlineDraft.trim() ||
      'Record workouts, repetitions, resistance weight, and training dates.';
    setWorkspaceHeadline(cleaned);
    setIsEditingHeadline(false);
    try {
      localStorage.setItem('ironledger_headline', cleaned);
    } catch {
      // ignore storage errors
    }
  };

  const validatePayload = (input: {
    exercise: string;
    category: MuscleCategory;
    reps: number;
    weight: number;
    unit: WeightUnit;
    setNumber: number;
    date: string;
    notes: string;
  }): string | null => {
    const cleanExercise = input.exercise.trim();
    if (cleanExercise.length < 1 || cleanExercise.length > EXERCISE_MAX_LEN) {
      return `Workout name must be between 1 and ${EXERCISE_MAX_LEN} characters.`;
    }
    if (!CATEGORIES.includes(input.category)) {
      return 'Invalid muscle category selected.';
    }
    if (!Number.isFinite(input.reps) || input.reps < 1 || input.reps > 1000) {
      return 'Reps must be a valid number between 1 and 1,000.';
    }
    if (!Number.isFinite(input.weight) || input.weight < 0 || input.weight > 2000) {
      return 'Weight must be between 0 and 2,000.';
    }
    if (input.unit !== 'kg' && input.unit !== 'lbs') {
      return 'Unit must be kg or lbs.';
    }
    if (!Number.isFinite(input.setNumber) || input.setNumber < 1 || input.setNumber > 50) {
      return 'Set number must be between 1 and 50.';
    }
    if (input.date.length !== 10 || !DATE_REGEX.test(input.date)) {
      return 'Date must be in YYYY-MM-DD format.';
    }
    if (input.notes.length > NOTES_MAX_LEN) {
      return `Notes must be ${NOTES_MAX_LEN} characters or fewer.`;
    }
    return null;
  };

  const handleLogSet = (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);

    const parsedReps = Math.round(Number(reps));
    const parsedWeight = Math.round(Number(weight) * 100) / 100;
    const parsedSetNum = Math.round(Number(setNumber));
    const cleanExercise = exercise.trim().slice(0, EXERCISE_MAX_LEN);
    const cleanNotes = notes.trim().slice(0, NOTES_MAX_LEN);

    const validationError = validatePayload({
      exercise: cleanExercise,
      category,
      reps: parsedReps,
      weight: parsedWeight,
      unit,
      setNumber: parsedSetNum,
      date,
      notes: cleanNotes,
    });

    if (validationError) {
      setFormFeedback({ type: 'error', message: validationError });
      return;
    }

    const nowIso = new Date().toISOString();

    // If form is in Edit Mode, update the existing workout entry locally
    if (formEditingId) {
      setSubmitting(true);
      setWorkouts((prev) =>
        prev.map((item) =>
          item.id === formEditingId
            ? {
                ...item,
                exercise: cleanExercise,
                category,
                reps: parsedReps,
                weight: parsedWeight,
                unit,
                setNumber: parsedSetNum,
                date,
                notes: cleanNotes,
                updatedAt: nowIso,
              }
            : item
        )
      );
      setFormFeedback({
        type: 'success',
        message: `Updated ${cleanExercise} — Set #${parsedSetNum}: ${parsedReps} reps × ${parsedWeight} ${unit} (${date})`,
      });
      setFormEditingId(null);
      setEditingId(null);
      setNotes('');
      setSubmitting(false);
      return;
    }

    const newId = generateSafeId();
    if (!ID_REGEX.test(newId)) {
      setFormFeedback({ type: 'error', message: 'Generated ID invalid.' });
      return;
    }

    setSubmitting(true);
    const newEntry: WorkoutEntry = {
      id: newId,
      exercise: cleanExercise,
      category,
      reps: parsedReps,
      weight: parsedWeight,
      unit,
      setNumber: parsedSetNum,
      date,
      notes: cleanNotes,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    setWorkouts((prev) => [newEntry, ...prev]);
    setFormFeedback({
      type: 'success',
      message: `Saved ${cleanExercise} — Set #${parsedSetNum}: ${parsedReps} reps × ${parsedWeight} ${unit} (${date})`,
    });
    setNotes('');
    setSubmitting(false);
  };

  const handleDuplicateSet = (entry: WorkoutEntry) => {
    const matchingSets = workouts.filter(
      (w) =>
        w.date === entry.date &&
        w.exercise.trim().toLowerCase() === entry.exercise.trim().toLowerCase()
    );
    const nextSet = Math.min(
      50,
      matchingSets.reduce((max, item) => Math.max(max, item.setNumber), 0) + 1
    );
    const newId = generateSafeId();
    const nowIso = new Date().toISOString();
    const duplicatedEntry: WorkoutEntry = {
      id: newId,
      exercise: entry.exercise.slice(0, EXERCISE_MAX_LEN),
      category: entry.category,
      reps: entry.reps,
      weight: entry.weight,
      unit: entry.unit,
      setNumber: nextSet,
      date: entry.date,
      notes: entry.notes.slice(0, NOTES_MAX_LEN),
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    setWorkouts((prev) => [duplicatedEntry, ...prev]);
    setFormFeedback({
      type: 'success',
      message: `Added Set #${nextSet} for ${entry.exercise} (${entry.reps} × ${entry.weight} ${entry.unit})`,
    });
  };

  // Start inline editing right inside any table row
  const startEditing = (entry: WorkoutEntry) => {
    setEditingId(entry.id);
    setEditExercise(entry.exercise);
    setEditCategory(entry.category);
    setEditReps(String(entry.reps));
    setEditWeight(String(entry.weight));
    setEditUnit(entry.unit);
    setEditSetNumber(String(entry.setNumber));
    setEditDate(entry.date);
    setEditNotes(entry.notes);
  };

  // Load any recorded entry into the left-column Tactile Form Editor
  const loadIntoFormEditor = (entry: WorkoutEntry) => {
    setFormEditingId(entry.id);
    setExercise(entry.exercise);
    setCategory(entry.category);
    setReps(String(entry.reps));
    setWeight(String(entry.weight));
    setUnit(entry.unit);
    setSetNumber(String(entry.setNumber));
    setDate(entry.date);
    setNotes(entry.notes);
    setFormFeedback(null);
    setActiveSection('log');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelFormEditing = () => {
    setFormEditingId(null);
    setFormFeedback(null);
    setNotes('');
  };

  const handleSaveEdit = (entryId: string) => {
    const parsedReps = Math.round(Number(editReps));
    const parsedWeight = Math.round(Number(editWeight) * 100) / 100;
    const parsedSetNum = Math.round(Number(editSetNumber));
    const cleanExercise = editExercise.trim().slice(0, EXERCISE_MAX_LEN);
    const cleanNotes = editNotes.trim().slice(0, NOTES_MAX_LEN);

    const validationError = validatePayload({
      exercise: cleanExercise,
      category: editCategory,
      reps: parsedReps,
      weight: parsedWeight,
      unit: editUnit,
      setNumber: parsedSetNum,
      date: editDate,
      notes: cleanNotes,
    });

    if (validationError) {
      setFormFeedback({ type: 'error', message: validationError });
      return;
    }

    const nowIso = new Date().toISOString();
    setWorkouts((prev) =>
      prev.map((item) =>
        item.id === entryId
          ? {
              ...item,
              exercise: cleanExercise,
              category: editCategory,
              reps: parsedReps,
              weight: parsedWeight,
              unit: editUnit,
              setNumber: parsedSetNum,
              date: editDate,
              notes: cleanNotes,
              updatedAt: nowIso,
            }
          : item
      )
    );
    setEditingId(null);
    if (formEditingId === entryId) {
      setFormEditingId(null);
    }
    setFormFeedback({
      type: 'success',
      message: `Updated ${cleanExercise} — Set #${parsedSetNum}: ${parsedReps} reps × ${parsedWeight} ${editUnit} (${editDate}).`,
    });
  };

  // Batch update all sets from one training date to a new date
  const handleReassignSessionDate = (
    oldDate: string,
    entries: WorkoutEntry[]
  ) => {
    if (
      newSessionDateTarget.length !== 10 ||
      !DATE_REGEX.test(newSessionDateTarget)
    ) {
      setFormFeedback({
        type: 'error',
        message: 'Target date must be in YYYY-MM-DD format.',
      });
      return;
    }
    if (newSessionDateTarget === oldDate) {
      setReassigningSessionDate(null);
      return;
    }

    setSubmitting(true);
    const targetIds = new Set(entries.map((e) => e.id));
    const nowIso = new Date().toISOString();
    setWorkouts((prev) =>
      prev.map((item) =>
        targetIds.has(item.id)
          ? {
              ...item,
              date: newSessionDateTarget,
              updatedAt: nowIso,
            }
          : item
      )
    );
    setReassigningSessionDate(null);
    setFormFeedback({
      type: 'success',
      message: `Moved ${entries.length} workout ${
        entries.length === 1 ? 'set' : 'sets'
      } from ${oldDate} to ${newSessionDateTarget}.`,
    });
    setSubmitting(false);
  };

  const handleDeleteSet = (entryId: string, exerciseName: string) => {
    setWorkouts((prev) => prev.filter((item) => item.id !== entryId));
    if (editingId === entryId) setEditingId(null);
    if (formEditingId === entryId) setFormEditingId(null);
    setFormFeedback({
      type: 'success',
      message: `Removed ${exerciseName} set from log.`,
    });
  };

  // Explicit user-triggered sample seeding (works 100% offline)
  const handleSeedSampleWeek = () => {
    setSubmitting(true);
    const today = getTodayIsoDate();
    const yesterday = getOffsetIsoDate(-1);
    const threeDaysAgo = getOffsetIsoDate(-3);
    const nowIso = new Date().toISOString();

    const sampleSets: WorkoutEntry[] = [
      {
        id: generateSafeId(),
        exercise: 'Flat press or pec fly',
        category: 'Chest',
        reps: 8,
        weight: 80,
        unit: 'kg',
        setNumber: 1,
        date: today,
        notes: 'Anterior Day · Mid + lower chest',
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: generateSafeId(),
        exercise: 'Low-to-high fly or incline press',
        category: 'Chest',
        reps: 8,
        weight: 60,
        unit: 'kg',
        setNumber: 1,
        date: today,
        notes: 'Anterior Day · Upper chest',
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: generateSafeId(),
        exercise: 'Shoulder press',
        category: 'Shoulders',
        reps: 8,
        weight: 50,
        unit: 'kg',
        setNumber: 1,
        date: today,
        notes: 'Anterior Day · Front delts',
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: generateSafeId(),
        exercise: 'Lat pulldown',
        category: 'Back',
        reps: 8,
        weight: 70,
        unit: 'kg',
        setNumber: 1,
        date: yesterday,
        notes: 'Posterior Day · Lats',
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: generateSafeId(),
        exercise: 'Close grip row',
        category: 'Back',
        reps: 8,
        weight: 75,
        unit: 'kg',
        setNumber: 1,
        date: yesterday,
        notes: 'Posterior Day · Lats',
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: generateSafeId(),
        exercise: 'RDL or hip thrust',
        category: 'Legs',
        reps: 8,
        weight: 100,
        unit: 'kg',
        setNumber: 1,
        date: threeDaysAgo,
        notes: 'Posterior Day · Glutes',
        createdAt: nowIso,
        updatedAt: nowIso,
      },
    ];

    setWorkouts((prev) => [...sampleSets, ...prev]);
    setFormFeedback({
      type: 'success',
      message: 'Loaded 6 sample workout sets across your recent training dates.',
    });
    setSettingsFeedback('Loaded 6 sample workout sets.');
    setSubmitting(false);
  };

  // Build CSV payload from logged workouts
  const buildCsvPayload = () => {
    const header = [
      'Date',
      'Workout / Exercise',
      'Category',
      'Set Number',
      'Reps',
      'Weight',
      'Unit',
      'Volume',
      'Est 1RM',
      'Notes',
    ];
    const sortedForExport = [...workouts].sort((a, b) => {
      const dateCmp = b.date.localeCompare(a.date);
      if (dateCmp !== 0) return dateCmp;
      const exCmp = a.exercise.localeCompare(b.exercise);
      if (exCmp !== 0) return exCmp;
      return a.setNumber - b.setNumber;
    });
    const rows = sortedForExport.map((w) => [
      w.date,
      `"${w.exercise.replace(/"/g, '""')}"`,
      w.category,
      w.setNumber,
      w.reps,
      w.weight,
      w.unit,
      Math.round(w.reps * w.weight * 10) / 10,
      calculateEpley1RM(w.weight, w.reps),
      `"${w.notes.replace(/"/g, '""')}"`,
    ]);
    const content = [header.join(','), ...rows.map((r) => r.join(','))].join(
      '\r\n'
    );
    const filename = `${(appName || 'ironledger')
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')}-workouts-${getTodayIsoDate()}.csv`;

    return {
      filename,
      content,
      rowCount: sortedForExport.length,
    };
  };

  // Trigger native iOS / mobile Share Sheet ("Save to Files" on iPhone)
  const handleShareCsvFile = async (payload?: {
    filename: string;
    content: string;
    rowCount: number;
  }) => {
    const target = payload || csvExportData || buildCsvPayload();
    try {
      const csvFile = new File(['\uFEFF' + target.content], target.filename, {
        type: 'text/csv;charset=utf-8',
      });
      if (
        typeof navigator !== 'undefined' &&
        navigator.canShare &&
        navigator.canShare({ files: [csvFile] })
      ) {
        await navigator.share({
          files: [csvFile],
          title: target.filename,
        });
        setSettingsFeedback(
          `Opened iPhone Share Sheet for ${target.filename}. Tap "Save to Files" to save on your iPhone.`
        );
        return true;
      }
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: target.filename,
          text: target.content,
        });
        setSettingsFeedback(
          `Opened iPhone Share Sheet for ${target.filename}.`
        );
        return true;
      }
    } catch (err) {
      // If user cancelled the native share sheet, keep modal open so they can copy or download
      if (err instanceof Error && err.name === 'AbortError') {
        return true;
      }
    }
    return false;
  };

  // Copy CSV text to clipboard (works on iPhone Safari, Home Screen PWA, and all browsers)
  const handleCopyCsvText = async (payload?: {
    filename: string;
    content: string;
    rowCount: number;
  }) => {
    const target = payload || csvExportData || buildCsvPayload();
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(target.content);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = target.content;
        textArea.style.position = 'fixed';
        textArea.style.top = '0';
        textArea.style.left = '0';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        textArea.setSelectionRange(0, target.content.length);
        copied = document.execCommand('copy');
        document.body.removeChild(textArea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCsvCopied(true);
      setSettingsFeedback(
        `Copied ${target.rowCount} workout ${
          target.rowCount === 1 ? 'set' : 'sets'
        } as CSV to clipboard.`
      );
      setTimeout(() => setCsvCopied(false), 3500);
    }
  };

  // Direct browser file download helper
  const triggerBrowserCsvDownload = (payload?: {
    filename: string;
    content: string;
    rowCount: number;
  }) => {
    const target = payload || csvExportData || buildCsvPayload();
    const blob = new Blob(['\uFEFF' + target.content], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', target.filename);
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 3000);

    setSettingsFeedback(
      `Exported ${target.filename} (${target.rowCount} ${
        target.rowCount === 1 ? 'set' : 'sets'
      }).`
    );
  };

  // Main CSV export handler (supports iPhone Safari, iPhone Home Screen PWA, and Desktop)
  const handleExportCsv = async () => {
    const payload = buildCsvPayload();
    setCsvExportData(payload);
    setCsvCopied(false);
    setShowCsvExportModal(true);

    const isIos =
      typeof navigator !== 'undefined' &&
      (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

    if (isIos) {
      await handleShareCsvFile(payload);
    } else {
      triggerBrowserCsvDownload(payload);
    }
  };

  // Distinct logged dates for filter bar
  const distinctDates = useMemo(() => {
    const set = new Set<string>();
    workouts.forEach((w) => set.add(w.date));
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [workouts]);

  // Last 7 days strip for rapid date selection
  const recentSevenDays = useMemo(() => {
    const days: Array<{ iso: string; dayName: string; dayNum: string }> = [];
    for (let i = -6; i <= 0; i++) {
      const iso = getOffsetIsoDate(i);
      const parsed = new Date(`${iso}T12:00:00`);
      const dayName = parsed.toLocaleDateString('en-US', { weekday: 'short' });
      const dayNum = parsed.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
      days.push({ iso, dayName, dayNum });
    }
    return days.reverse();
  }, []);

  // 30-Day Workout Calendar data for Summary tab
  const calendar30Days = useMemo(() => {
    const entriesByDate = new Map<string, WorkoutEntry[]>();
    workouts.forEach((w) => {
      const list = entriesByDate.get(w.date);
      if (list) {
        list.push(w);
      } else {
        entriesByDate.set(w.date, [w]);
      }
    });

    const days: Array<{
      iso: string;
      dayOfWeekShort: string;
      dayOfWeekIndex: number;
      monthShort: string;
      dayNum: string;
      fullLabel: string;
      isToday: boolean;
      entries: WorkoutEntry[];
      totalSets: number;
      totalReps: number;
      totalVolume: number;
      categories: MuscleCategory[];
      hasWorkout: boolean;
    }> = [];

    for (let i = -29; i <= 0; i++) {
      const iso = getOffsetIsoDate(i);
      const parsed = new Date(`${iso}T12:00:00`);
      const dayOfWeekShort = parsed.toLocaleDateString('en-US', {
        weekday: 'short',
      });
      const dayOfWeekIndex = parsed.getDay();
      const monthShort = parsed.toLocaleDateString('en-US', { month: 'short' });
      const dayNum = parsed.toLocaleDateString('en-US', { day: 'numeric' });
      const fullLabel = parsed.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
      const dayEntries = (entriesByDate.get(iso) || []).slice().sort(
        (a, b) =>
          a.exercise.localeCompare(b.exercise) || a.setNumber - b.setNumber
      );
      const totalSets = dayEntries.length;
      const totalReps = dayEntries.reduce((sum, e) => sum + e.reps, 0);
      const totalVolume = dayEntries.reduce(
        (sum, e) => sum + Math.round(e.reps * e.weight),
        0
      );
      const categorySet = new Set<MuscleCategory>();
      dayEntries.forEach((e) => categorySet.add(e.category));

      days.push({
        iso,
        dayOfWeekShort,
        dayOfWeekIndex,
        monthShort,
        dayNum,
        fullLabel,
        isToday: i === 0,
        entries: dayEntries,
        totalSets,
        totalReps,
        totalVolume,
        categories: Array.from(categorySet),
        hasWorkout: totalSets > 0,
      });
    }

    const activeDaysCount = days.filter((d) => d.hasWorkout).length;
    const totalSetsIn30 = days.reduce((sum, d) => sum + d.totalSets, 0);
    const totalVolumeIn30 = days.reduce((sum, d) => sum + d.totalVolume, 0);
    const leadingEmptyCells = days.length > 0 ? days[0].dayOfWeekIndex : 0;

    return {
      days,
      activeDaysCount,
      restDaysCount: 30 - activeDaysCount,
      consistencyPct: Math.round((activeDaysCount / 30) * 100),
      totalSetsIn30,
      totalVolumeIn30,
      leadingEmptyCells,
      rangeStartLabel: days[0]?.fullLabel || '',
      rangeEndLabel: days[days.length - 1]?.fullLabel || '',
    };
  }, [workouts]);

  // Workout Days by Week and by Month for Summary Tab
  const workoutDaysStats = useMemo(() => {
    const trainedDatesSet = new Set<string>();
    workouts.forEach((w) => trainedDatesSet.add(w.date));

    // Helper to format YYYY-MM-DD from a local Date object
    const toIso = (d: Date) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    };

    const now = new Date();
    const todayLocal = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      12,
      0,
      0
    );

    // Compute Monday of the current week (ISO week Mon-Sun)
    const dayOfWeek = todayLocal.getDay(); // 0 (Sun) - 6 (Sat)
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const currentWeekMonday = new Date(todayLocal);
    currentWeekMonday.setDate(todayLocal.getDate() + diffToMonday);

    // Build last 6 weeks (This Week + previous 5 weeks)
    const weeklyBreakdown: Array<{
      weekKey: string;
      label: string;
      rangeLabel: string;
      workoutDaysCount: number;
      dayStatuses: Array<{
        iso: string;
        dayShort: string;
        trained: boolean;
      }>;
    }> = [];

    for (let w = 0; w < 6; w++) {
      const monday = new Date(currentWeekMonday);
      monday.setDate(currentWeekMonday.getDate() - w * 7);
      const sunday = new Date(monday);
      sunday.setDate(monday.getDate() + 6);

      const dayStatuses: Array<{
        iso: string;
        dayShort: string;
        trained: boolean;
      }> = [];
      let count = 0;

      for (let d = 0; d < 7; d++) {
        const cur = new Date(monday);
        cur.setDate(monday.getDate() + d);
        const iso = toIso(cur);
        const trained = trainedDatesSet.has(iso);
        if (trained) count += 1;
        dayStatuses.push({
          iso,
          dayShort: cur.toLocaleDateString('en-US', { weekday: 'short' }),
          trained,
        });
      }

      const startFmt = monday.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
      const endFmt = sunday.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });

      const label =
        w === 0
          ? 'This Week'
          : w === 1
          ? 'Last Week'
          : `${w} Weeks Ago`;

      weeklyBreakdown.push({
        weekKey: toIso(monday),
        label,
        rangeLabel: `${startFmt} – ${endFmt}`,
        workoutDaysCount: count,
        dayStatuses,
      });
    }

    // Also compute rolling last 7 days count
    let rolling7DaysCount = 0;
    for (let i = -6; i <= 0; i++) {
      if (trainedDatesSet.has(getOffsetIsoDate(i))) {
        rolling7DaysCount += 1;
      }
    }

    // Build Monthly breakdown (last 6 calendar months + any older months with logged workouts)
    const monthKeysSet = new Set<string>();
    for (let m = 0; m < 6; m++) {
      const d = new Date(now.getFullYear(), now.getMonth() - m, 1, 12, 0, 0);
      const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
        2,
        '0'
      )}`;
      monthKeysSet.add(ym);
    }
    trainedDatesSet.forEach((iso) => {
      if (iso.length >= 7) {
        monthKeysSet.add(iso.slice(0, 7));
      }
    });

    const sortedMonths = Array.from(monthKeysSet).sort((a, b) =>
      b.localeCompare(a)
    );

    const currentYearMonth = `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, '0')}`;
    const prevMonthDate = new Date(
      now.getFullYear(),
      now.getMonth() - 1,
      1,
      12,
      0,
      0
    );
    const lastYearMonth = `${prevMonthDate.getFullYear()}-${String(
      prevMonthDate.getMonth() + 1
    ).padStart(2, '0')}`;

    const monthlyBreakdown = sortedMonths.map((ym) => {
      const [yearStr, monthStr] = ym.split('-');
      const yearNum = Number(yearStr);
      const monthNum = Number(monthStr);
      const daysInMonth = new Date(yearNum, monthNum, 0).getDate();
      const monthDate = new Date(yearNum, monthNum - 1, 1, 12, 0, 0);
      const monthLabel = monthDate.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      });

      let workoutDaysCount = 0;
      trainedDatesSet.forEach((iso) => {
        if (iso.startsWith(`${ym}-`)) {
          workoutDaysCount += 1;
        }
      });

      return {
        monthKey: ym,
        monthLabel,
        isCurrentMonth: ym === currentYearMonth,
        isLastMonth: ym === lastYearMonth,
        workoutDaysCount,
        daysInMonth,
        pct: Math.round((workoutDaysCount / daysInMonth) * 100),
      };
    });

    const thisWeekStats = weeklyBreakdown[0];
    const lastWeekStats = weeklyBreakdown[1];
    const thisMonthStats =
      monthlyBreakdown.find((m) => m.isCurrentMonth) || monthlyBreakdown[0];
    const lastMonthStats = monthlyBreakdown.find((m) => m.isLastMonth);

    return {
      thisWeekDays: thisWeekStats ? thisWeekStats.workoutDaysCount : 0,
      thisWeekRange: thisWeekStats ? thisWeekStats.rangeLabel : '',
      lastWeekDays: lastWeekStats ? lastWeekStats.workoutDaysCount : 0,
      lastWeekRange: lastWeekStats ? lastWeekStats.rangeLabel : '',
      rolling7DaysCount,
      thisMonthDays: thisMonthStats ? thisMonthStats.workoutDaysCount : 0,
      thisMonthLabel: thisMonthStats ? thisMonthStats.monthLabel : '',
      thisMonthTotalDays: thisMonthStats ? thisMonthStats.daysInMonth : 30,
      lastMonthDays: lastMonthStats ? lastMonthStats.workoutDaysCount : 0,
      lastMonthLabel: lastMonthStats ? lastMonthStats.monthLabel : 'Last Month',
      weeklyBreakdown,
      monthlyBreakdown,
    };
  }, [workouts]);

  // Filtered and sorted workouts
  const filteredWorkouts = useMemo(() => {
    return workouts
      .filter((w) => {
        if (categoryFilter !== 'ALL' && w.category !== categoryFilter) {
          return false;
        }
        if (dateFilter !== 'ALL' && w.date !== dateFilter) {
          return false;
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchExercise = w.exercise.toLowerCase().includes(q);
          const matchCategory = w.category.toLowerCase().includes(q);
          const matchNotes = w.notes.toLowerCase().includes(q);
          const matchDate = w.date.includes(q);
          if (!matchExercise && !matchCategory && !matchNotes && !matchDate) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortOrder === 'weight-desc') {
          return b.weight - a.weight || b.date.localeCompare(a.date);
        }
        if (sortOrder === 'volume-desc') {
          return b.reps * b.weight - a.reps * a.weight || b.date.localeCompare(a.date);
        }
        // Default: date descending, then exercise, then setNumber ascending
        const dateCmp = b.date.localeCompare(a.date);
        if (dateCmp !== 0) return dateCmp;
        const exCmp = a.exercise.localeCompare(b.exercise);
        if (exCmp !== 0) return exCmp;
        return a.setNumber - b.setNumber;
      });
  }, [workouts, categoryFilter, dateFilter, searchQuery, sortOrder]);

  // Aggregate KPIs
  const metrics = useMemo(() => {
    const totalSets = workouts.length;
    const totalReps = workouts.reduce((sum, w) => sum + w.reps, 0);
    const totalVolume = workouts.reduce(
      (sum, w) => sum + Math.round(w.reps * w.weight),
      0
    );
    const trainingDaysCount = distinctDates.length;

    // Personal Records by Exercise (Max Weight & Max Estimated 1RM)
    const prMap = new Map<
      string,
      {
        exercise: string;
        category: MuscleCategory;
        maxWeight: number;
        repsAtMax: number;
        unit: WeightUnit;
        best1RM: number;
        date: string;
        totalSets: number;
      }
    >();

    workouts.forEach((w) => {
      const key = w.exercise.trim().toLowerCase();
      const est1rm = calculateEpley1RM(w.weight, w.reps);
      const current = prMap.get(key);
      if (!current) {
        prMap.set(key, {
          exercise: w.exercise,
          category: w.category,
          maxWeight: w.weight,
          repsAtMax: w.reps,
          unit: w.unit,
          best1RM: est1rm,
          date: w.date,
          totalSets: 1,
        });
      } else {
        current.totalSets += 1;
        if (
          w.weight > current.maxWeight ||
          (w.weight === current.maxWeight && w.reps > current.repsAtMax)
        ) {
          current.maxWeight = w.weight;
          current.repsAtMax = w.reps;
          current.unit = w.unit;
          current.date = w.date;
        }
        if (est1rm > current.best1RM) {
          current.best1RM = est1rm;
        }
      }
    });

    const personalRecords = Array.from(prMap.values()).sort(
      (a, b) => b.best1RM - a.best1RM
    );

    // Group workouts by date for History view
    const byDateMap = new Map<
      string,
      {
        date: string;
        entries: WorkoutEntry[];
        totalSets: number;
        totalReps: number;
        totalVolume: number;
      }
    >();

    workouts.forEach((w) => {
      const group = byDateMap.get(w.date);
      const vol = Math.round(w.reps * w.weight);
      if (!group) {
        byDateMap.set(w.date, {
          date: w.date,
          entries: [w],
          totalSets: 1,
          totalReps: w.reps,
          totalVolume: vol,
        });
      } else {
        group.entries.push(w);
        group.totalSets += 1;
        group.totalReps += w.reps;
        group.totalVolume += vol;
      }
    });

    const sessionsByDate = Array.from(byDateMap.values()).sort((a, b) =>
      b.date.localeCompare(a.date)
    );
    sessionsByDate.forEach((s) =>
      s.entries.sort(
        (a, b) =>
          a.exercise.localeCompare(b.exercise) || a.setNumber - b.setNumber
      )
    );

    return {
      totalSets,
      totalReps,
      totalVolume,
      trainingDaysCount,
      personalRecords,
      sessionsByDate,
    };
  }, [workouts, distinctDates]);

  const applyPresetToForm = (preset: ExercisePreset) => {
    setFormEditingId(null);
    setExercise(preset.name);
    setCategory(preset.category);
    setWeight(String(preset.defaultWeightKg));
    setReps(String(preset.defaultReps));
    setUnit('kg');
    setActiveSection('log');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Bar Contract: 1-row, 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('log');
            }}
            className="text-xl font-bold tracking-tight font-display text-slate-900 dark:text-slate-100 hover:text-amber-600 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            {appName}
          </a>

          {/* Navigation tabs */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
            <button
              type="button"
              onClick={() => setActiveSection('log')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'log'
                  ? 'border-amber-500 text-slate-900 dark:text-white font-semibold'
                  : 'border-transparent hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Workout Log
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('history')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'history'
                  ? 'border-amber-500 text-slate-900 dark:text-white font-semibold'
                  : 'border-transparent hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Date Sessions
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('analytics')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'analytics'
                  ? 'border-amber-500 text-slate-900 dark:text-white font-semibold'
                  : 'border-transparent hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Personal Records
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('library')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'library'
                  ? 'border-amber-500 text-slate-900 dark:text-white font-semibold'
                  : 'border-transparent hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Exercise Presets
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('summary')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'summary'
                  ? 'border-amber-500 text-slate-900 dark:text-white font-semibold'
                  : 'border-transparent hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Summary
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('settings')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'settings'
                  ? 'border-amber-500 text-slate-900 dark:text-white font-semibold'
                  : 'border-transparent hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Settings
            </button>
          </nav>
        </div>
      </header>

      {/* Main Desktop & Touch-Responsive Workspace Canvas */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Mobile Section Switcher */}
        <div className="flex md:hidden flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
          {(
            [
              { id: 'log', label: 'Log' },
              { id: 'history', label: 'Dates' },
              { id: 'analytics', label: 'PRs' },
              { id: 'library', label: 'Presets' },
              { id: 'summary', label: 'Summary' },
              { id: 'settings', label: 'Settings' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSection(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === tab.id
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* iPhone Bookmark & Home Screen Barbell Icon Preview Modal */}
        {showIphoneIconModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
                  iPhone Home Screen & Bookmark Icon
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIphoneIconModal(false)}
                  className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Barbell App Icon Preview */}
              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl">
                <img
                  src={`${import.meta.env.BASE_URL}apple-touch-icon.png`}
                  alt="Barbell App Icon"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-2xl border border-slate-700/40 shrink-0 shadow-md"
                />
                <div className="space-y-1 min-w-0">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    iOS Home Screen Preview
                  </div>
                  <div className="text-base font-bold font-display text-slate-900 dark:text-white truncate">
                    {appName}
                  </div>
                  <div className="text-xs text-amber-600 dark:text-amber-400">
                    180×180 Apple Touch Barbell Icon Ready
                  </div>
                </div>
              </div>

              {/* Customize Bookmark / App Name inline inside modal */}
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Customize App & Bookmark Name
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={appName}
                    onChange={(e) => {
                      const val = e.target.value;
                      setAppName(val);
                      setAppNameDraft(val);
                      try {
                        localStorage.setItem(
                          'ironledger_app_name',
                          val.trim() || 'IronLedger'
                        );
                      } catch {
                        // ignore
                      }
                    }}
                    maxLength={40}
                    className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <p className="font-semibold text-slate-900 dark:text-slate-200">
                  How to add to your iPhone with the Barbell Icon:
                </p>
                <ol className="list-decimal list-inside space-y-1.5">
                  <li>
                    Open this page in <strong>Safari</strong> on your iPhone.
                  </li>
                  <li>
                    Tap the <strong>Share</strong> button at the bottom of Safari.
                  </li>
                  <li>
                    Tap <strong>Add to Home Screen</strong> or{' '}
                    <strong>Add Bookmark</strong> — iOS will automatically use the barbell icon and your custom app name (<strong>{appName || 'IronLedger'}</strong>).
                  </li>
                </ol>
              </div>

              <button
                type="button"
                onClick={() => setShowIphoneIconModal(false)}
                className="w-full py-2.5 text-xs font-semibold bg-amber-500 text-slate-950 rounded-lg hover:bg-amber-400 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}

        {/* iPhone & Desktop CSV Export Modal (Save to iPhone Files / Copy CSV / Direct Download) */}
        {showCsvExportModal && csvExportData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
                    Export Workouts CSV (iPhone & Desktop)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
                    {csvExportData.filename} · {csvExportData.rowCount}{' '}
                    {csvExportData.rowCount === 1 ? 'set' : 'sets'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCsvExportModal(false)}
                  className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5">
                {/* Primary iPhone Action: Save to iPhone Files via iOS Share Sheet */}
                <button
                  type="button"
                  onClick={() => handleShareCsvFile(csvExportData)}
                  className="w-full py-3 px-4 text-xs font-semibold bg-amber-500 text-slate-950 rounded-xl hover:bg-amber-400 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Smartphone className="w-4 h-4" />
                  Save to iPhone Files / Share CSV Sheet
                </button>

                {/* Secondary Action: One-Tap Copy CSV for Apple Numbers / Excel / Notes */}
                <button
                  type="button"
                  onClick={() => handleCopyCsvText(csvExportData)}
                  className={`w-full py-2.5 px-4 text-xs font-semibold rounded-xl border transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                    csvCopied
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-amber-500/50'
                  }`}
                >
                  {csvCopied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      Copied CSV! Paste into Numbers, Excel, Sheets, or Notes
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-amber-500" />
                      Copy CSV to Clipboard
                    </>
                  )}
                </button>

                {/* Standard Browser File Download */}
                <button
                  type="button"
                  onClick={() => triggerBrowserCsvDownload(csvExportData)}
                  className="w-full py-2.5 px-4 text-xs font-semibold bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-500/50 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-amber-500" />
                  Direct Browser Download (.csv)
                </button>
              </div>

              {/* CSV Text Preview */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    CSV Data Preview
                  </label>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    On iPhone: tap &ldquo;Save to iPhone Files&rdquo; then choose &ldquo;Save to Files&rdquo;
                  </span>
                </div>
                <textarea
                  readOnly
                  value={csvExportData.content}
                  rows={5}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full p-3 text-xs font-mono tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowCsvExportModal(false)}
                className="w-full py-2.5 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* SECTION 0: DEDICATED SUMMARY TAB (Headline and Training Summary KPIs) */}
        {activeSection === 'summary' && (
          <div className="space-y-8">
            {/* Headline Banner */}
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {appName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{getTodayIsoDate()}</span>
                  <span aria-hidden="true">·</span>
                  <span>Offline-Ready On-Device Storage</span>
                </div>

                <h1
                  className="text-2xl sm:text-3xl font-bold tracking-tight font-display text-slate-900 dark:text-white"
                  style={{ textWrap: 'balance' }}
                >
                  {workspaceHeadline}
                </h1>
              </div>

              {workouts.length === 0 && (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleSeedSampleWeek}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-amber-500 text-slate-950 rounded-lg hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Load Sample Week</span>
                </button>
              )}
            </section>

            {/* Workout Days by Week & by Month Summary Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Workout Days This Week
                </div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-amber-600 dark:text-amber-400">
                    {workoutDaysStats.thisWeekDays}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    / 7 days
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {workoutDaysStats.thisWeekRange} (Mon–Sun)
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Workout Days Last Week
                </div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {workoutDaysStats.lastWeekDays}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    / 7 days
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {workoutDaysStats.lastWeekRange}
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Workout Days This Month
                </div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-amber-600 dark:text-amber-400">
                    {workoutDaysStats.thisMonthDays}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    / {workoutDaysStats.thisMonthTotalDays} days
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {workoutDaysStats.thisMonthLabel}
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Workout Days (Last 30 Days)
                </div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {calendar30Days.activeDaysCount}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    / 30 days
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {workoutDaysStats.lastMonthLabel}: {workoutDaysStats.lastMonthDays}{' '}
                  {workoutDaysStats.lastMonthDays === 1 ? 'day' : 'days'}
                </div>
              </div>
            </section>

            {/* Detailed Breakdown: Workout Days by Week & Workout Days by Month */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* By Week Breakdown Card */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div>
                    <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
                      Workout Days by Week
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Number of days you worked out each week (Mon–Sun)
                    </p>
                  </div>
                  <span className="text-xs font-mono tabular-nums px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 font-semibold">
                    Last 7d: {workoutDaysStats.rolling7DaysCount}{' '}
                    {workoutDaysStats.rolling7DaysCount === 1 ? 'day' : 'days'}
                  </span>
                </div>

                <div className="space-y-3">
                  {workoutDaysStats.weeklyBreakdown.map((week, idx) => (
                    <div
                      key={week.weekKey}
                      className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        idx === 0
                          ? 'bg-amber-500/5 border-amber-500/30'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {week.label}
                          </span>
                          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                            ({week.rangeLabel})
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-2">
                          {week.dayStatuses.map((ds) => (
                            <button
                              key={ds.iso}
                              type="button"
                              onClick={() => setSelectedCalendarDate(ds.iso)}
                              title={`${ds.dayShort} (${ds.iso}): ${
                                ds.trained ? 'Worked Out' : 'Rest Day'
                              }`}
                              className={`px-1.5 py-1 rounded-md text-[10px] font-mono font-semibold transition-colors cursor-pointer ${
                                ds.trained
                                  ? 'bg-amber-500 text-slate-950'
                                  : 'bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {ds.dayShort.slice(0, 2)}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-baseline sm:items-end justify-between shrink-0">
                        <span className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                          {week.workoutDaysCount}{' '}
                          <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                            / 7 {week.workoutDaysCount === 1 ? 'day' : 'days'}
                          </span>
                        </span>
                        <span className="text-[11px] font-mono tabular-nums text-amber-600 dark:text-amber-400">
                          {Math.round((week.workoutDaysCount / 7) * 100)}% of week
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* By Month Breakdown Card */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div>
                    <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
                      Workout Days by Month
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Number of days you worked out each calendar month
                    </p>
                  </div>
                  <span className="text-xs font-mono tabular-nums px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                    All-Time: {metrics.trainingDaysCount}{' '}
                    {metrics.trainingDaysCount === 1 ? 'day' : 'days'}
                  </span>
                </div>

                <div className="space-y-3">
                  {workoutDaysStats.monthlyBreakdown.map((month) => (
                    <div
                      key={month.monthKey}
                      className={`p-3.5 rounded-xl border space-y-2 ${
                        month.isCurrentMonth
                          ? 'bg-amber-500/5 border-amber-500/30'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {month.monthLabel}
                          </span>
                          {month.isCurrentMonth && (
                            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-xs bg-amber-500 text-slate-950">
                              Current Month
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                          {month.workoutDaysCount}{' '}
                          <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                            / {month.daysInMonth}{' '}
                            {month.workoutDaysCount === 1 ? 'day' : 'days'} (
                            {month.pct}%)
                          </span>
                        </div>
                      </div>

                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full transition-all"
                          style={{
                            width: `${Math.min(100, month.pct)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 30-Day Workout Calendar */}
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-amber-500 shrink-0" />
                    <h2 className="text-lg font-bold font-display text-slate-900 dark:text-white">
                      30-Day Workout Calendar
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Last 30 days ({calendar30Days.rangeStartLabel} –{' '}
                    {calendar30Days.rangeEndLabel}) · Tap any day to inspect or log workouts.
                  </p>
                </div>

                {/* 30-Day Consistency & Legend Pills */}
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <div className="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 font-semibold font-mono tabular-nums">
                    {calendar30Days.activeDaysCount} / 30 Workout Days (
                    {calendar30Days.consistencyPct}%)
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono tabular-nums">
                    {calendar30Days.totalSetsIn30} sets in 30d
                  </div>
                  <div className="flex items-center gap-3 pl-1 text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-xs bg-amber-500 inline-block" />
                      <span>Workout Day</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-xs bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 inline-block" />
                      <span>Rest Day</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* 7-Column 30-Day Calendar Grid (7 cols on lg) */}
                <div className="lg:col-span-7 space-y-2">
                  {/* Weekday Headers */}
                  <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 pb-1">
                    <div>Sun</div>
                    <div>Mon</div>
                    <div>Tue</div>
                    <div>Wed</div>
                    <div>Thu</div>
                    <div>Fri</div>
                    <div>Sat</div>
                  </div>

                  {/* Calendar Cells */}
                  <div className="grid grid-cols-7 gap-1.5">
                    {Array.from({
                      length: calendar30Days.leadingEmptyCells,
                    }).map((_, idx) => (
                      <div
                        key={`empty-${idx}`}
                        className="h-16 sm:h-20 rounded-xl bg-slate-50/40 dark:bg-slate-950/30 border border-dashed border-slate-200/60 dark:border-slate-800/50"
                        aria-hidden="true"
                      />
                    ))}

                    {calendar30Days.days.map((day, idx) => {
                      const isSelected = selectedCalendarDate === day.iso;
                      const showMonthLabel =
                        idx === 0 || day.dayNum === '1' || day.isToday;

                      return (
                        <button
                          key={day.iso}
                          type="button"
                          onClick={() => setSelectedCalendarDate(day.iso)}
                          className={`h-16 sm:h-20 p-2 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer relative ${
                            day.hasWorkout
                              ? isSelected
                                ? 'bg-amber-500 text-slate-950 border-amber-600 ring-2 ring-amber-500/50 shadow-sm'
                                : 'bg-amber-500/15 dark:bg-amber-500/20 border-amber-500/40 text-slate-900 dark:text-white hover:bg-amber-500/25'
                              : isSelected
                              ? 'bg-slate-200 dark:bg-slate-800 border-amber-500 ring-2 ring-amber-500/40 text-slate-900 dark:text-white'
                              : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 w-full">
                            <span
                              className={`text-xs font-mono tabular-nums font-bold leading-none ${
                                day.hasWorkout
                                  ? isSelected
                                    ? 'text-slate-950'
                                    : 'text-amber-700 dark:text-amber-300'
                                  : ''
                              }`}
                            >
                              {showMonthLabel
                                ? `${day.monthShort} ${day.dayNum}`
                                : day.dayNum}
                            </span>
                            {day.isToday && (
                              <span
                                className={`text-[9px] font-bold uppercase px-1 py-0.5 rounded-xs leading-none ${
                                  day.hasWorkout && isSelected
                                    ? 'bg-slate-950 text-amber-400'
                                    : 'bg-amber-500 text-slate-950'
                                }`}
                              >
                                Today
                              </span>
                            )}
                          </div>

                          {day.hasWorkout ? (
                            <div className="space-y-0.5">
                              <div
                                className={`inline-flex items-center gap-1 text-[11px] font-bold font-mono tabular-nums leading-tight ${
                                  isSelected
                                    ? 'text-slate-950'
                                    : 'text-amber-700 dark:text-amber-300'
                                }`}
                              >
                                <Dumbbell className="w-3 h-3 shrink-0" />
                                <span>
                                  {day.totalSets}{' '}
                                  {day.totalSets === 1 ? 'set' : 'sets'}
                                </span>
                              </div>
                              <div
                                className={`text-[10px] truncate leading-tight hidden sm:block ${
                                  isSelected
                                    ? 'text-slate-900 font-medium'
                                    : 'text-slate-600 dark:text-slate-400'
                                }`}
                              >
                                {day.categories.join(', ')}
                              </div>
                            </div>
                          ) : (
                            <div className="text-[10px] text-slate-400 dark:text-slate-600">
                              Rest
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Calendar Day Workout Breakdown Panel (5 cols on lg) */}
                <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
                  {(() => {
                    const selectedDay =
                      calendar30Days.days.find(
                        (d) => d.iso === selectedCalendarDate
                      ) ||
                      calendar30Days.days[calendar30Days.days.length - 1];

                    if (!selectedDay) return null;

                    return (
                      <>
                        <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold font-display text-slate-900 dark:text-white">
                                {selectedDay.fullLabel}
                              </span>
                              {selectedDay.hasWorkout ? (
                                <span className="px-2 py-0.5 text-[11px] font-semibold bg-amber-500 text-slate-950 rounded-md">
                                  Workout Logged
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 text-[11px] font-medium bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md">
                                  Rest Day
                                </span>
                              )}
                            </div>
                            <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 mt-0.5">
                              {selectedDay.iso}
                              {selectedDay.hasWorkout
                                ? ` · ${selectedDay.totalSets} ${
                                    selectedDay.totalSets === 1 ? 'set' : 'sets'
                                  } · ${selectedDay.totalReps} reps · ${selectedDay.totalVolume.toLocaleString()} vol`
                                : ' · No sets recorded on this date'}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setDate(selectedDay.iso);
                              setActiveSection('log');
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-amber-500 text-slate-950 rounded-lg hover:bg-amber-400 transition-colors shrink-0 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Log Set</span>
                          </button>
                        </div>

                        {selectedDay.hasWorkout ? (
                          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                            {selectedDay.entries.map((entry) => (
                              <div
                                key={entry.id}
                                className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center justify-between gap-3"
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                                      {entry.exercise}
                                    </span>
                                    <span className="text-[11px] px-1.5 py-0.5 rounded-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono tabular-nums shrink-0">
                                      Set #{entry.setNumber}
                                    </span>
                                  </div>
                                  <div className="text-xs font-mono tabular-nums text-amber-600 dark:text-amber-400 mt-0.5">
                                    {entry.weight} {entry.unit} × {entry.reps}{' '}
                                    reps{' '}
                                    <span className="text-slate-400 dark:text-slate-500">
                                      ({entry.category})
                                    </span>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => loadIntoFormEditor(entry)}
                                  className="px-2.5 py-1.5 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-500 hover:text-slate-950 rounded-lg transition-colors inline-flex items-center gap-1 shrink-0 cursor-pointer"
                                >
                                  <Edit3 className="w-3 h-3" />
                                  <span>Edit</span>
                                </button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="py-6 text-center space-y-2">
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              No workouts recorded on{' '}
                              <span className="font-semibold text-slate-700 dark:text-slate-300">
                                {selectedDay.fullLabel}
                              </span>
                              .
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setDate(selectedDay.iso);
                                setActiveSection('log');
                              }}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-amber-500 hover:text-slate-950 rounded-lg transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Record Workout for {selectedDay.monthShort} {selectedDay.dayNum}</span>
                            </button>
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* SECTION 1: WORKOUT LOGGER / EDITOR & LEDGER TABLE */}
        {activeSection === 'log' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column (5 cols): Tactile Set Recorder & Editor Form */}
            <section
              className={`lg:col-span-5 bg-white dark:bg-slate-900 border rounded-xl p-6 space-y-5 transition-colors ${
                formEditingId
                  ? 'border-amber-500 ring-1 ring-amber-500/30'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-bold font-display text-slate-900 dark:text-white">
                    {formEditingId ? 'Edit Recorded Workout Set' : 'Record Workout Set'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {formEditingId
                      ? 'Modify workout name, repetitions, resistance weight, or training date.'
                      : 'Enter exercise name, number of reps, weight, and date.'}
                  </p>
                </div>
                {formEditingId ? (
                  <button
                    type="button"
                    onClick={cancelFormEditing}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Cancel Edit</span>
                  </button>
                ) : (
                  <Dumbbell className="w-5 h-5 text-amber-500 shrink-0" />
                )}
              </div>

              {/* Rapid 7-Day Date Strip Selector */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="workout-date-input"
                    className="font-medium text-slate-700 dark:text-slate-300"
                  >
                    Training Date
                  </label>
                  <button
                    type="button"
                    onClick={() => setDate(getTodayIsoDate())}
                    className="text-amber-600 dark:text-amber-400 hover:underline font-medium cursor-pointer"
                  >
                    Set to Today
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {recentSevenDays.map((d) => {
                    const isSelected = date === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setDate(d.iso)}
                        className={`min-h-[48px] py-1.5 px-1 rounded-lg border text-center transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500 border-amber-500 text-slate-950 font-semibold'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                        }`}
                      >
                        <div className="text-[10px] leading-tight">{d.dayName}</div>
                        <div className="text-xs font-mono tabular-nums mt-0.5">
                          {d.iso.slice(8)}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="relative pt-1">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="workout-date-input"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full min-h-[44px] pl-9 pr-3 py-2 text-sm font-mono tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <form onSubmit={handleLogSet} className="space-y-4">
                {/* Workout / Exercise Name */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="exercise-input"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Workout / Exercise Name
                    </label>
                    <span className="text-[11px] font-mono tabular-nums text-slate-400">
                      {exercise.length}/{EXERCISE_MAX_LEN}
                    </span>
                  </div>
                  <input
                    id="exercise-input"
                    type="text"
                    list="exercise-presets-datalist"
                    value={exercise}
                    onChange={(e) => setExercise(e.target.value)}
                    placeholder="e.g., Barbell Bench Press, Back Squat..."
                    maxLength={EXERCISE_MAX_LEN}
                    required
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-500"
                  />
                  <datalist id="exercise-presets-datalist">
                    {EXERCISE_PRESETS.map((p) => (
                      <option key={p.name} value={p.name} />
                    ))}
                  </datalist>

                  {/* Quick Anterior / Posterior Split Exercise Selector Buttons */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          { id: 'ANTERIOR DAY', label: 'Anterior Day (Mon + Thu)' },
                          { id: 'POSTERIOR DAY', label: 'Posterior Day (Tue + Fri)' },
                        ] as const
                      ).map((split) => (
                        <button
                          key={split.id}
                          type="button"
                          onClick={() => setQuickSplitTab(split.id)}
                          className={`px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors cursor-pointer ${
                            quickSplitTab === split.id
                              ? 'bg-amber-500 border-amber-500 text-slate-950'
                              : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {split.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {EXERCISE_PRESETS.filter(
                        (p) => p.splitDay === quickSplitTab
                      ).map((preset) => (
                        <button
                          key={preset.name}
                          type="button"
                          onClick={() => {
                            setExercise(preset.name);
                            setCategory(preset.category);
                            setReps(String(preset.defaultReps));
                          }}
                          className={`px-2.5 py-1 text-xs rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            exercise === preset.name
                              ? 'bg-slate-900 dark:bg-slate-800 border-slate-900 dark:border-slate-700 text-white'
                              : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {preset.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Category & Set Number Row */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="category-select"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Muscle Group
                    </label>
                    <select
                      id="category-select"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as MuscleCategory)}
                      className="w-full min-h-[44px] px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="set-number-input"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Set Number
                    </label>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setSetNumber((prev) =>
                            String(Math.max(1, (Number(prev) || 1) - 1))
                          )
                        }
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-mono font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        -
                      </button>
                      <input
                        id="set-number-input"
                        type="number"
                        min={1}
                        max={50}
                        value={setNumber}
                        onChange={(e) => setSetNumber(e.target.value)}
                        required
                        className="w-full min-h-[44px] px-2 py-2 text-center text-sm font-mono tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setSetNumber((prev) =>
                            String(Math.min(50, (Number(prev) || 1) + 1))
                          )
                        }
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-mono font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Number of Reps with Tactile Steppers */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="reps-input"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Number of Repetitions
                    </label>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      1 – 1,000 reps
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setReps((prev) =>
                          String(Math.max(1, (Number(prev) || 1) - 1))
                        )
                      }
                      className="min-h-[44px] px-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                    >
                      -1
                    </button>
                    <input
                      id="reps-input"
                      type="number"
                      min={1}
                      max={1000}
                      value={reps}
                      onChange={(e) => setReps(e.target.value)}
                      required
                      className="w-full min-h-[44px] px-3 py-2 text-center text-base font-bold font-mono tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setReps((prev) =>
                          String(Math.min(1000, (Number(prev) || 0) + 1))
                        )
                      }
                      className="min-h-[44px] px-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                    >
                      +1
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setReps((prev) =>
                          String(Math.min(1000, (Number(prev) || 0) + 5))
                        )
                      }
                      className="min-h-[44px] px-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                    >
                      +5
                    </button>
                  </div>
                </div>

                {/* Weight & Unit with Plate Steppers */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="weight-input"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Resistance Weight ({unit})
                    </label>
                    <div className="inline-flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md">
                      {(['kg', 'lbs'] as const).map((u) => (
                        <button
                          key={u}
                          type="button"
                          onClick={() => setUnit(u)}
                          className={`px-2.5 py-0.5 text-xs font-mono font-medium rounded-xs transition-colors cursor-pointer ${
                            unit === u
                              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {u}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setWeight((prev) =>
                          String(Math.max(0, (Number(prev) || 0) - 2.5))
                        )
                      }
                      className="min-h-[44px] px-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      -2.5
                    </button>
                    <input
                      id="weight-input"
                      type="number"
                      min={0}
                      max={2000}
                      step="0.5"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      required
                      className="w-full min-h-[44px] px-3 py-2 text-center text-base font-bold font-mono tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setWeight((prev) =>
                          String(Math.min(2000, (Number(prev) || 0) + 2.5))
                        )
                      }
                      className="min-h-[44px] px-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      +2.5
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setWeight((prev) =>
                          String(Math.min(2000, (Number(prev) || 0) + 5))
                        )
                      }
                      className="min-h-[44px] px-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      +5
                    </button>
                  </div>

                  {/* Live Set Volume & Est. 1RM Preview */}
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
                    <span>
                      Set Volume:{' '}
                      <strong className="font-mono tabular-nums text-slate-800 dark:text-slate-200">
                        {Math.round((Number(reps) || 0) * (Number(weight) || 0) * 10) /
                          10}{' '}
                        {unit}
                      </strong>
                    </span>
                    <span>
                      Est. 1RM:{' '}
                      <strong className="font-mono tabular-nums text-amber-600 dark:text-amber-400">
                        {calculateEpley1RM(Number(weight) || 0, Number(reps) || 0)}{' '}
                        {unit}
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Optional Notes */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="notes-input"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Training Notes (Optional)
                    </label>
                    <span className="text-[11px] font-mono tabular-nums text-slate-400">
                      {notes.length}/{NOTES_MAX_LEN}
                    </span>
                  </div>
                  <input
                    id="notes-input"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    maxLength={NOTES_MAX_LEN}
                    placeholder="e.g., RPE 8.5, pause rep, beltless..."
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-500"
                  />
                </div>

                {formFeedback && (
                  <div
                    className={`p-3 rounded-lg border text-xs ${
                      formFeedback.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                        : 'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-300'
                    }`}
                  >
                    {formFeedback.message}
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full min-h-[48px] px-5 py-3 text-sm font-semibold bg-amber-500 text-slate-950 rounded-lg hover:bg-amber-400 disabled:opacity-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {formEditingId ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>
                          {submitting
                            ? 'Updating Workout Set...'
                            : `Save Edited Set #${setNumber} (${date})`}
                        </span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>
                          {submitting
                            ? 'Saving Workout Set...'
                            : `Record Set #${setNumber} (${date})`}
                        </span>
                      </>
                    )}
                  </button>

                  {formEditingId && (
                    <button
                      type="button"
                      onClick={cancelFormEditing}
                      className="min-h-[48px] px-4 py-3 text-sm font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </section>

            {/* Right Column (7 cols): High-Density Workout Ledger & Filter Bar */}
            <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-bold font-display text-slate-900 dark:text-white">
                    Recorded Workout Sets
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Showing {filteredWorkouts.length} of {workouts.length} logged sets · Click any field or Edit to modify workout, reps, weight, or date
                  </p>
                </div>

                {/* Search & Date Filter */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter exercise or date..."
                      className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <select
                    aria-label="Filter by date"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="px-2.5 py-1.5 text-xs font-mono tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300"
                  >
                    <option value="ALL">All Dates</option>
                    {distinctDates.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() =>
                      setSortOrder((prev) =>
                        prev === 'date-desc'
                          ? 'weight-desc'
                          : prev === 'weight-desc'
                          ? 'volume-desc'
                          : 'date-desc'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 dark:text-slate-300 hover:border-slate-400 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ArrowUpDown className="w-3.5 h-3.5" />
                    <span>
                      {sortOrder === 'date-desc'
                        ? 'Sort: Date'
                        : sortOrder === 'weight-desc'
                        ? 'Sort: Weight'
                        : 'Sort: Volume'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Interactive Muscle Category Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200/70 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setCategoryFilter('ALL')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    categoryFilter === 'ALL'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  All Groups
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      categoryFilter === cat
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-2xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* State Completeness: Empty and Populated Data Table */}
              {filteredWorkouts.length === 0 ? (
                <div className="py-12 text-center space-y-3 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl p-6">
                  <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    No workout sets recorded for this filter
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                    Use the form on the left to record your first exercise, number of reps, weight, and date, or load a sample training week to explore analytics.
                  </p>
                  {workouts.length === 0 && (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleSeedSampleWeek}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Load Sample Training Week</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        <th className="py-2.5 pr-3">Training Date</th>
                        <th className="py-2.5 px-3">Workout / Exercise</th>
                        <th className="py-2.5 px-2 text-right">Set</th>
                        <th className="py-2.5 px-3 text-right">Reps</th>
                        <th className="py-2.5 px-3 text-right">Weight</th>
                        <th className="py-2.5 px-3 text-right">Volume</th>
                        <th className="py-2.5 pl-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80 text-sm">
                      {filteredWorkouts.map((entry) => {
                        const isEditing = editingId === entry.id;
                        const isFormEditing = formEditingId === entry.id;
                        const volume =
                          Math.round(entry.reps * entry.weight * 10) / 10;
                        const est1rm = calculateEpley1RM(
                          entry.weight,
                          entry.reps
                        );

                        if (isEditing) {
                          return (
                            <tr
                              key={entry.id}
                              className="bg-amber-500/5 dark:bg-amber-500/10"
                            >
                              <td className="py-3 pr-2 align-top">
                                <label className="block text-[10px] text-slate-500 mb-0.5">
                                  Date
                                </label>
                                <input
                                  type="date"
                                  value={editDate}
                                  onChange={(e) => setEditDate(e.target.value)}
                                  className="w-32 px-2 py-1.5 text-xs font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
                                />
                              </td>
                              <td className="py-3 px-2 space-y-1.5 align-top">
                                <label className="block text-[10px] text-slate-500">
                                  Workout & Category
                                </label>
                                <input
                                  type="text"
                                  list="exercise-presets-datalist"
                                  value={editExercise}
                                  onChange={(e) =>
                                    setEditExercise(e.target.value)
                                  }
                                  maxLength={EXERCISE_MAX_LEN}
                                  className="w-full px-2.5 py-1.5 text-xs font-medium bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
                                />
                                <div className="flex gap-1.5">
                                  <select
                                    value={editCategory}
                                    onChange={(e) =>
                                      setEditCategory(
                                        e.target.value as MuscleCategory
                                      )
                                    }
                                    className="px-2 py-1 text-[11px] bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
                                  >
                                    {CATEGORIES.map((c) => (
                                      <option key={c} value={c}>
                                        {c}
                                      </option>
                                    ))}
                                  </select>
                                  <input
                                    type="text"
                                    value={editNotes}
                                    onChange={(e) =>
                                      setEditNotes(e.target.value)
                                    }
                                    placeholder="Notes..."
                                    maxLength={NOTES_MAX_LEN}
                                    className="w-full px-2 py-1 text-[11px] bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
                                  />
                                </div>
                              </td>
                              <td className="py-3 px-1 text-right align-top">
                                <label className="block text-[10px] text-slate-500 mb-0.5">
                                  Set
                                </label>
                                <input
                                  type="number"
                                  min={1}
                                  max={50}
                                  value={editSetNumber}
                                  onChange={(e) =>
                                    setEditSetNumber(e.target.value)
                                  }
                                  className="w-12 px-1.5 py-1.5 text-right text-xs font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
                                />
                              </td>
                              <td className="py-3 px-1 text-right align-top">
                                <label className="block text-[10px] text-slate-500 mb-0.5">
                                  Reps
                                </label>
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setEditReps((prev) =>
                                        String(Math.max(1, (Number(prev) || 1) - 1))
                                      )
                                    }
                                    className="px-1.5 py-1 text-xs font-mono bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded cursor-pointer"
                                  >
                                    -
                                  </button>
                                  <input
                                    type="number"
                                    min={1}
                                    max={1000}
                                    value={editReps}
                                    onChange={(e) => setEditReps(e.target.value)}
                                    className="w-14 px-1.5 py-1.5 text-right text-xs font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setEditReps((prev) =>
                                        String(Math.min(1000, (Number(prev) || 0) + 1))
                                      )
                                    }
                                    className="px-1.5 py-1 text-xs font-mono bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded cursor-pointer"
                                  >
                                    +
                                  </button>
                                </div>
                              </td>
                              <td className="py-3 px-1 text-right align-top">
                                <label className="block text-[10px] text-slate-500 mb-0.5">
                                  Weight
                                </label>
                                <div className="inline-flex items-center gap-1">
                                  <input
                                    type="number"
                                    min={0}
                                    max={2000}
                                    step="0.5"
                                    value={editWeight}
                                    onChange={(e) =>
                                      setEditWeight(e.target.value)
                                    }
                                    className="w-16 px-1.5 py-1.5 text-right text-xs font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
                                  />
                                  <select
                                    value={editUnit}
                                    onChange={(e) =>
                                      setEditUnit(e.target.value as WeightUnit)
                                    }
                                    className="px-1.5 py-1.5 text-xs font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
                                  >
                                    <option value="kg">kg</option>
                                    <option value="lbs">lbs</option>
                                  </select>
                                </div>
                              </td>
                              <td className="py-3 px-2 text-right font-mono tabular-nums text-xs text-slate-500 align-top pt-7">
                                {Math.round(
                                  (Number(editReps) || 0) *
                                    (Number(editWeight) || 0) *
                                    10
                                ) / 10}{' '}
                                {editUnit}
                              </td>
                              <td className="py-3 pl-2 text-right align-top pt-6">
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => handleSaveEdit(entry.id)}
                                    title="Save changes"
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold bg-emerald-600 text-white rounded-md hover:bg-emerald-500 cursor-pointer"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                    <span>Save</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingId(null)}
                                    title="Cancel"
                                    className="p-1.5 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-md cursor-pointer"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        }

                        return (
                          <tr
                            key={entry.id}
                            className={`transition-colors ${
                              isFormEditing
                                ? 'bg-amber-500/10 dark:bg-amber-500/15'
                                : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                            }`}
                          >
                            <td
                              onClick={() => startEditing(entry)}
                              title="Click to edit training date"
                              className="py-3 pr-3 font-mono tabular-nums text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap cursor-pointer hover:text-amber-600 dark:hover:text-amber-400"
                            >
                              {entry.date}
                            </td>
                            <td
                              onClick={() => startEditing(entry)}
                              title="Click to edit workout name"
                              className="py-3 px-3 cursor-pointer"
                            >
                              <div className="font-semibold text-slate-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400">
                                {entry.exercise}
                              </div>
                              {/* Unboxed metadata with typographic separators (Zero-Pill Discipline) */}
                              <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                <span>{entry.category}</span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums">
                                  Est. 1RM {est1rm} {entry.unit}
                                </span>
                                {entry.notes && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-slate-600 dark:text-slate-300">
                                      {entry.notes}
                                    </span>
                                  </>
                                )}
                              </div>
                            </td>
                            <td
                              onClick={() => startEditing(entry)}
                              title="Click to edit set number"
                              className="py-3 px-2 text-right font-mono tabular-nums text-xs text-slate-600 dark:text-slate-400 cursor-pointer"
                            >
                              #{entry.setNumber}
                            </td>
                            <td
                              onClick={() => startEditing(entry)}
                              title="Click to edit repetitions"
                              className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-white cursor-pointer hover:text-amber-600 dark:hover:text-amber-400"
                            >
                              {entry.reps}
                            </td>
                            <td
                              onClick={() => startEditing(entry)}
                              title="Click to edit resistance weight"
                              className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-amber-600 dark:text-amber-400 whitespace-nowrap cursor-pointer hover:underline"
                            >
                              {entry.weight} {entry.unit}
                            </td>
                            <td className="py-3 px-3 text-right font-mono tabular-nums text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                              {volume.toLocaleString()} {entry.unit}
                            </td>
                            <td className="py-3 pl-3 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => startEditing(entry)}
                                  title="Inline edit workout, reps, weight & date"
                                  className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-950 rounded-md transition-colors cursor-pointer"
                                >
                                  <Edit3 className="w-3 h-3" />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => loadIntoFormEditor(entry)}
                                  title="Open in full tactile editor form"
                                  className="px-2 py-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
                                >
                                  Form
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDuplicateSet(entry)}
                                  title="Duplicate as next set"
                                  className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors cursor-pointer"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteSet(entry.id, entry.exercise)
                                  }
                                  title="Delete set"
                                  className="p-1.5 text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/10 rounded transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}

        {/* SECTION 2: SESSIONS GROUPED BY DATE (WITH INLINE & BATCH DATE EDITING) */}
        {activeSection === 'history' && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">
                  Training Sessions by Date
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Edit individual workouts, repetitions, and weights, or move an entire session to a different training date.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveSection('log')}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-amber-500 text-slate-950 rounded-lg hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log New Set</span>
              </button>
            </div>

            {metrics.sessionsByDate.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
                <div className="text-base font-semibold text-slate-900 dark:text-white">
                  No dated sessions recorded yet
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Record your first workout set with a date to view daily training summaries.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {metrics.sessionsByDate.map((session) => {
                  const isReassigningDate =
                    reassigningSessionDate === session.date;
                  return (
                    <div
                      key={session.date}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                            {session.date}
                          </span>
                          <span aria-hidden="true" className="text-slate-400">
                            ·
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {new Date(
                              `${session.date}T12:00:00`
                            ).toLocaleDateString('en-US', {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>

                          {isReassigningDate ? (
                            <div className="inline-flex items-center gap-1.5">
                              <input
                                type="date"
                                value={newSessionDateTarget}
                                onChange={(e) =>
                                  setNewSessionDateTarget(e.target.value)
                                }
                                className="px-2 py-1 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-amber-500 rounded-md"
                              />
                              <button
                                type="button"
                                disabled={submitting}
                                onClick={() =>
                                  handleReassignSessionDate(
                                    session.date,
                                    session.entries
                                  )
                                }
                                className="px-2.5 py-1 text-xs font-semibold bg-amber-500 text-slate-950 rounded-md hover:bg-amber-400 cursor-pointer"
                              >
                                Move Date
                              </button>
                              <button
                                type="button"
                                onClick={() => setReassigningSessionDate(null)}
                                className="px-2 py-1 text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setReassigningSessionDate(session.date);
                                setNewSessionDateTarget(session.date);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md transition-colors cursor-pointer"
                            >
                              <Calendar className="w-3 h-3" />
                              <span>Edit Session Date</span>
                            </button>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                          <span>{session.totalSets} sets</span>
                          <span aria-hidden="true">·</span>
                          <span>{session.totalReps} total reps</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-amber-600 dark:text-amber-400 font-semibold">
                            {session.totalVolume.toLocaleString()} total volume
                          </span>
                        </div>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-sm">
                          <thead>
                            <tr className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800/80">
                              <th className="py-2 pr-3">Exercise</th>
                              <th className="py-2 px-3">Category</th>
                              <th className="py-2 px-2 text-right">Set</th>
                              <th className="py-2 px-3 text-right">Reps</th>
                              <th className="py-2 px-3 text-right">Weight</th>
                              <th className="py-2 px-3">Notes</th>
                              <th className="py-2 pl-3 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                            {session.entries.map((item) => {
                              const isRowEditing = editingId === item.id;
                              if (isRowEditing) {
                                return (
                                  <tr
                                    key={item.id}
                                    className="bg-amber-500/5 dark:bg-amber-500/10"
                                  >
                                    <td className="py-2.5 pr-2">
                                      <input
                                        type="text"
                                        value={editExercise}
                                        onChange={(e) =>
                                          setEditExercise(e.target.value)
                                        }
                                        maxLength={EXERCISE_MAX_LEN}
                                        className="w-full px-2 py-1 text-xs bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded"
                                      />
                                    </td>
                                    <td className="py-2.5 px-2">
                                      <div className="flex items-center gap-1">
                                        <select
                                          value={editCategory}
                                          onChange={(e) =>
                                            setEditCategory(
                                              e.target.value as MuscleCategory
                                            )
                                          }
                                          className="px-1.5 py-1 text-xs bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded"
                                        >
                                          {CATEGORIES.map((c) => (
                                            <option key={c} value={c}>
                                              {c}
                                            </option>
                                          ))}
                                        </select>
                                        <input
                                          type="date"
                                          value={editDate}
                                          onChange={(e) =>
                                            setEditDate(e.target.value)
                                          }
                                          className="w-32 px-1.5 py-1 text-xs font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded"
                                        />
                                      </div>
                                    </td>
                                    <td className="py-2.5 px-1 text-right">
                                      <input
                                        type="number"
                                        min={1}
                                        max={50}
                                        value={editSetNumber}
                                        onChange={(e) =>
                                          setEditSetNumber(e.target.value)
                                        }
                                        className="w-12 px-1.5 py-1 text-right text-xs font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded"
                                      />
                                    </td>
                                    <td className="py-2.5 px-1 text-right">
                                      <input
                                        type="number"
                                        min={1}
                                        max={1000}
                                        value={editReps}
                                        onChange={(e) =>
                                          setEditReps(e.target.value)
                                        }
                                        className="w-16 px-1.5 py-1 text-right text-xs font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded"
                                      />
                                    </td>
                                    <td className="py-2.5 px-1 text-right">
                                      <div className="inline-flex items-center gap-1">
                                        <input
                                          type="number"
                                          min={0}
                                          max={2000}
                                          step="0.5"
                                          value={editWeight}
                                          onChange={(e) =>
                                            setEditWeight(e.target.value)
                                          }
                                          className="w-16 px-1.5 py-1 text-right text-xs font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded"
                                        />
                                        <select
                                          value={editUnit}
                                          onChange={(e) =>
                                            setEditUnit(
                                              e.target.value as WeightUnit
                                            )
                                          }
                                          className="px-1 py-1 text-xs font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded"
                                        >
                                          <option value="kg">kg</option>
                                          <option value="lbs">lbs</option>
                                        </select>
                                      </div>
                                    </td>
                                    <td className="py-2.5 px-2">
                                      <input
                                        type="text"
                                        value={editNotes}
                                        onChange={(e) =>
                                          setEditNotes(e.target.value)
                                        }
                                        maxLength={NOTES_MAX_LEN}
                                        className="w-full px-2 py-1 text-xs bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded"
                                      />
                                    </td>
                                    <td className="py-2.5 pl-2 text-right whitespace-nowrap">
                                      <div className="inline-flex items-center gap-1">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            handleSaveEdit(item.id)
                                          }
                                          className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold bg-emerald-600 text-white rounded hover:bg-emerald-500 cursor-pointer"
                                        >
                                          <Check className="w-3.5 h-3.5" />
                                          <span>Save</span>
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setEditingId(null)}
                                          className="p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 rounded cursor-pointer"
                                        >
                                          <X className="w-4 h-4" />
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                );
                              }

                              return (
                                <tr key={item.id}>
                                  <td className="py-2.5 pr-3 font-medium text-slate-900 dark:text-white">
                                    {item.exercise}
                                  </td>
                                  <td className="py-2.5 px-3 text-xs text-slate-500 dark:text-slate-400">
                                    {item.category}
                                  </td>
                                  <td className="py-2.5 px-2 text-right font-mono tabular-nums text-xs text-slate-500">
                                    #{item.setNumber}
                                  </td>
                                  <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold">
                                    {item.reps}
                                  </td>
                                  <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-amber-600 dark:text-amber-400">
                                    {item.weight} {item.unit}
                                  </td>
                                  <td className="py-2.5 px-3 text-xs text-slate-500 dark:text-slate-400">
                                    {item.notes || '—'}
                                  </td>
                                  <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                                    <div className="inline-flex items-center gap-1">
                                      <button
                                        type="button"
                                        onClick={() => startEditing(item)}
                                        className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-950 rounded transition-colors cursor-pointer"
                                      >
                                        <Edit3 className="w-3 h-3" />
                                        <span>Edit</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => loadIntoFormEditor(item)}
                                        className="px-2 py-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors cursor-pointer"
                                      >
                                        Form
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleDeleteSet(
                                            item.id,
                                            item.exercise
                                          )
                                        }
                                        className="p-1 text-slate-500 hover:text-red-600 dark:hover:text-red-400 rounded cursor-pointer"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* SECTION 3: PERSONAL RECORDS & STRENGTH ANALYTICS */}
        {activeSection === 'analytics' && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold font-display text-slate-900 dark:text-white">
                  Personal Records & Estimated 1RM Table
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Peak weight lifted and Epley estimated one-rep maximum for every logged movement.
                </p>
              </div>
            </div>

            {metrics.personalRecords.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
                Log workout sets to automatically compute personal records and 1RM benchmarks.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      <th className="py-2.5 pr-3">Workout / Exercise</th>
                      <th className="py-2.5 px-3">Muscle Group</th>
                      <th className="py-2.5 px-3 text-right">Logged Sets</th>
                      <th className="py-2.5 px-3 text-right">Heaviest Set</th>
                      <th className="py-2.5 px-3 text-right">Est. 1RM</th>
                      <th className="py-2.5 pl-3 text-right">PR Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800 text-sm">
                    {metrics.personalRecords.map((pr) => (
                      <tr
                        key={pr.exercise}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                      >
                        <td className="py-3 pr-3 font-semibold text-slate-900 dark:text-white">
                          {pr.exercise}
                        </td>
                        <td className="py-3 px-3 text-xs text-slate-500 dark:text-slate-400">
                          {pr.category}
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums text-xs text-slate-600 dark:text-slate-400">
                          {pr.totalSets}
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                          {pr.maxWeight} {pr.unit} × {pr.repsAtMax}
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums font-bold text-amber-600 dark:text-amber-400">
                          {pr.best1RM} {pr.unit}
                        </td>
                        <td className="py-3 pl-3 text-right font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                          {pr.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* SECTION 4: EXERCISE PRESET LIBRARY (ANTERIOR DAY & POSTERIOR DAY SPLIT) */}
        {activeSection === 'library' && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold font-display text-slate-900 dark:text-white">
                  Anterior & Posterior Split Workout Presets
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Select any movement from Anterior Day (Monday + Thursday) or Posterior Day (Tuesday + Friday) to load it into the Workout Logger.
                </p>
              </div>
              <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                1-2 sets each · 6-8 reps, 10 max
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              {(
                [
                  {
                    splitDay: 'ANTERIOR DAY' as SplitDay,
                    schedule: 'Monday + Thursday',
                  },
                  {
                    splitDay: 'POSTERIOR DAY' as SplitDay,
                    schedule: 'Tuesday + Friday',
                  },
                ] as const
              ).map((dayGroup) => {
                const dayPresets = EXERCISE_PRESETS.filter(
                  (p) => p.splitDay === dayGroup.splitDay
                );
                return (
                  <div
                    key={dayGroup.splitDay}
                    className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
                  >
                    {/* Split Day Header matching the reference split chart */}
                    <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                      <div>
                        <h3 className="text-2xl font-extrabold tracking-tight font-display text-amber-600 dark:text-amber-400">
                          {dayGroup.splitDay}
                        </h3>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                          {dayGroup.schedule}
                        </p>
                      </div>
                      <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0 pt-1">
                        {dayPresets.length} movements
                      </span>
                    </div>

                    {/* Exercise Rows */}
                    <div className="divide-y divide-slate-200 dark:divide-slate-800/90">
                      {dayPresets.map((preset) => (
                        <div
                          key={preset.name}
                          className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-base font-bold font-display text-slate-900 dark:text-white leading-snug">
                              {preset.name}
                            </div>
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="font-semibold text-amber-600 dark:text-amber-400">
                                {preset.targetMuscle}
                              </span>
                              <span
                                aria-hidden="true"
                                className="text-slate-400 dark:text-slate-600"
                              >
                                ·
                              </span>
                              <span className="text-slate-500 dark:text-slate-400">
                                {preset.category}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5 shrink-0">
                            {preset.optional && (
                              <span className="px-2 py-0.5 text-[10px] font-extrabold tracking-wider uppercase bg-orange-500 text-slate-950 rounded">
                                OPTIONAL
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => applyPresetToForm(preset)}
                              className="px-3 py-1.5 text-xs font-semibold bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-amber-500 hover:border-amber-500 hover:text-slate-950 transition-colors whitespace-nowrap cursor-pointer"
                            >
                              Log Exercise
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Footer prescription */}
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                      1-2 sets each · 6-8 reps, 10 max
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* SECTION 5: SETTINGS TAB */}
        {activeSection === 'settings' && (
          <section className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-bold font-display text-slate-900 dark:text-white">
                  Application & Training Settings
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Configure your IronLedger branding, iPhone Home Screen barbell icon, color theme, and recorded workout data.
                </p>
              </div>

              {/* Primary Settings Action Buttons (Edit Name, Edit Headline, iPhone Icon & Bookmark, Download CSV, Light Theme) */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setAppNameDraft(appName);
                    setIsEditingAppName(true);
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-amber-500/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5 text-amber-500" />
                  <span>Edit Name</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setHeadlineDraft(workspaceHeadline);
                    setIsEditingHeadline(true);
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-amber-500/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5 text-amber-500" />
                  <span>Edit Headline</span>
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    if (isInstallable && !isInstalled) {
                      await install();
                    } else {
                      setShowIphoneIconModal(true);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-amber-500/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5 text-amber-500" />
                  <span>iPhone Icon & Bookmark</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-500" />
                  <span>Download CSV</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDarkMode((prev) => {
                      const next = !prev;
                      setSettingsFeedback(
                        next ? 'Switched to Dark Theme.' : 'Switched to Light Theme.'
                      );
                      return next;
                    });
                  }}
                  aria-label="Toggle color theme"
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {darkMode ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-400" />
                      <span>Light Theme</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-slate-700" />
                      <span>Dark Theme</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {settingsFeedback && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 rounded-lg">
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>{settingsFeedback}</span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Card 1: Branding & App Identity */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
                      Branding & App Identity
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Customize the application name and workspace headline displayed across your training ledger and iPhone bookmark.
                    </p>
                  </div>
                  {(isEditingAppName || isEditingHeadline) && (
                    <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 shrink-0">
                      Editing
                    </span>
                  )}
                </div>

                {/* App Name Editor */}
                <form
                  onSubmit={(e) => {
                    handleSaveAppName(e);
                    setSettingsFeedback('App & bookmark name saved.');
                  }}
                  className="space-y-2"
                >
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    App & iPhone Bookmark Name
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={appNameDraft}
                      onChange={(e) => setAppNameDraft(e.target.value)}
                      maxLength={40}
                      placeholder="IronLedger"
                      className="flex-1 min-h-[42px] px-3 py-2 text-sm font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="submit"
                        className="min-h-[42px] px-4 py-2 text-xs font-semibold bg-amber-500 text-slate-950 rounded-lg hover:bg-amber-400 transition-colors cursor-pointer"
                      >
                        Save App Name
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAppName('IronLedger');
                          setAppNameDraft('IronLedger');
                          try {
                            localStorage.setItem('ironledger_app_name', 'IronLedger');
                          } catch {
                            // Ignore storage write errors
                          }
                          setSettingsFeedback('App name reset to IronLedger.');
                        }}
                        className="min-h-[42px] px-3 py-2 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </form>

                {/* Workspace Headline Editor */}
                <form
                  onSubmit={(e) => {
                    handleSaveHeadline(e);
                    setSettingsFeedback('Workspace headline saved.');
                  }}
                  className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-800"
                >
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Workspace Banner Headline
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={headlineDraft}
                      onChange={(e) => setHeadlineDraft(e.target.value)}
                      maxLength={140}
                      placeholder="Record workouts, repetitions, resistance weight, and training dates."
                      className="flex-1 min-h-[42px] px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="submit"
                        className="min-h-[42px] px-4 py-2 text-xs font-semibold bg-amber-500 text-slate-950 rounded-lg hover:bg-amber-400 transition-colors cursor-pointer"
                      >
                        Save Headline
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const defaultHeadline =
                            'Record workouts, repetitions, resistance weight, and training dates.';
                          setWorkspaceHeadline(defaultHeadline);
                          setHeadlineDraft(defaultHeadline);
                          try {
                            localStorage.setItem('ironledger_headline', defaultHeadline);
                          } catch {
                            // Ignore storage write errors
                          }
                          setSettingsFeedback('Workspace headline reset to default.');
                        }}
                        className="min-h-[42px] px-3 py-2 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              {/* Card 2: Training & Display Preferences */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                  <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
                    Training & Display Preferences
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Set your preferred resistance unit for new sets and customize the workspace appearance.
                  </p>
                </div>

                {/* Default Weight Unit */}
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Default Resistance Weight Unit
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['kg', 'lbs'] as WeightUnit[]).map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => {
                          setDefaultUnit(u);
                          setUnit(u);
                          try {
                            localStorage.setItem('ironledger_default_unit', u);
                          } catch {
                            // Ignore storage write errors
                          }
                          setSettingsFeedback(
                            `Default weight unit set to ${u.toUpperCase()}.`
                          );
                        }}
                        className={`min-h-[44px] px-4 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                          defaultUnit === u
                            ? 'bg-amber-500 text-slate-950 border-amber-500'
                            : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-amber-500/50'
                        }`}
                      >
                        {u === 'kg' ? 'Kilograms (kg)' : 'Pounds (lbs)'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Theme Preference */}
                <div className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Interface Color Theme
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setDarkMode(true);
                        setSettingsFeedback('Switched to Dark Theme.');
                      }}
                      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        darkMode
                          ? 'bg-amber-500 text-slate-950 border-amber-500'
                          : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-amber-500/50'
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" />
                      <span>Dark Theme</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDarkMode(false);
                        setSettingsFeedback('Switched to Light Theme.');
                      }}
                      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        !darkMode
                          ? 'bg-amber-500 text-slate-950 border-amber-500'
                          : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-amber-500/50'
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" />
                      <span>Light Theme</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 3: iPhone Home Screen & Bookmark Icon */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                  <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
                    iPhone Home Screen & Barbell Icon
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Preview your high-contrast barbell icon configured for iOS Safari bookmarks and Home Screen installation.
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={`${import.meta.env.BASE_URL}apple-touch-icon.png`}
                    alt="Barbell App Icon"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-2xl border border-slate-700/40 shrink-0 shadow-md"
                  />
                  <div className="space-y-1 min-w-0">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Apple Touch Icon (180×180 PNG)
                    </div>
                    <div className="text-base font-bold font-display text-slate-900 dark:text-white truncate">
                      {appName}
                    </div>
                    <div className="text-xs text-amber-600 dark:text-amber-400">
                      Barbell Icon Active for Bookmarks & Home Screen
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    How to add to iPhone Home Screen or Bookmarks:
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5 leading-relaxed">
                    <li>
                      Open this app in <strong>Safari</strong> on your iPhone.
                    </li>
                    <li>
                      Tap the <strong>Share</strong> button at the bottom of the screen.
                    </li>
                    <li>
                      Select <strong>Add to Home Screen</strong> or <strong>Add Bookmark</strong> — the barbell icon and <strong>{appName}</strong> title will appear automatically.
                    </li>
                  </ol>
                </div>

                {isInstallable && !isInstalled && (
                  <button
                    type="button"
                    onClick={install}
                    className="w-full min-h-[42px] px-4 py-2 text-xs font-semibold bg-amber-500 text-slate-950 rounded-lg hover:bg-amber-400 transition-colors cursor-pointer"
                  >
                    Install App to Device Now
                  </button>
                )}
              </div>

              {/* Card 4: Offline Storage & Data Management */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                  <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
                    Offline Storage & Data Management
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    All workouts are saved automatically on your device for instant offline access—no sign-in required.
                  </p>
                </div>

                {/* Offline Status Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">
                      100% Offline-Ready Local Storage Active
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {workouts.length} {workouts.length === 1 ? 'workout set' : 'workout sets'} stored locally on this device.
                    </div>
                  </div>
                </div>

                {/* Export & Sample Data Actions */}
                <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-200/70 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-500" />
                    <span>Export All Workouts (CSV)</span>
                  </button>

                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleSeedSampleWeek}
                    className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Load Sample Training Week</span>
                  </button>
                </div>

                {/* Clear All Recorded Workouts (Two-Step Inline Confirmation) */}
                <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800">
                  {!confirmClearAll ? (
                    <button
                      type="button"
                      disabled={workouts.length === 0 || submitting}
                      onClick={() => setConfirmClearAll(true)}
                      className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-red-600 dark:text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg hover:bg-red-500/20 disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>
                        Clear All Recorded Workouts ({workouts.length})
                      </span>
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-red-600 dark:text-red-400">
                        Delete all {workouts.length} logged sets?
                      </span>
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => {
                          setWorkouts([]);
                          setConfirmClearAll(false);
                          setSettingsFeedback(
                            'All recorded workout sets cleared.'
                          );
                        }}
                        className="px-3 py-1.5 text-xs font-semibold bg-red-600 text-white rounded-lg hover:bg-red-500 transition-colors cursor-pointer"
                      >
                        Yes, Delete All
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearAll(false)}
                        className="px-3 py-1.5 text-xs font-medium bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:opacity-90 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <GymTrackerContent />
    </ErrorBoundary>
  );
}

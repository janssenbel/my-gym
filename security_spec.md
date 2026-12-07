# Payload-First Security TDD Specification (`security_spec.md`)

## 1. Data Invariants

1. **Ownership & Identity Invariant**: Every document in `/workouts/{workoutId}` belongs exclusively to `userId == request.auth.uid` where `request.auth.token.email_verified == true`. No user can read, list, create, update, or delete another user's workout entries.
2. **Strict Key & Schema Invariant**: Every `/workouts/{workoutId}` document must contain the exact 11 required keys (`userId`, `exercise`, `category`, `reps`, `weight`, `unit`, `setNumber`, `date`, `notes`, `createdAt`, `updatedAt`) and no shadow/undeclared keys.
3. **Volumetric & Type Bounds**:
   - `workoutId`: matches `^[a-zA-Z0-9_\-]+$` and `.size() <= 128`.
   - `exercise`: `string`, `1 <= size <= 100`.
   - `category`: `string`, `in ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body', 'Cardio']`.
   - `reps`: `number`, `1 <= reps <= 1000`.
   - `weight`: `number`, `0 <= weight <= 2000`.
   - `unit`: `string`, `in ['kg', 'lbs']`.
   - `setNumber`: `number`, `1 <= setNumber <= 50`.
   - `date`: `string`, `size == 10`, matches `^[0-9]{4}-[0-9]{2}-[0-9]{2}$`.
   - `notes`: `string`, `size <= 300`.
4. **Temporal & Immutable Invariant**: `createdAt` must equal `request.time` on creation and cannot be changed on update. `updatedAt` must equal `request.time` on both creation and update. `userId` is immutable on update.

## 2. The "Dirty Dozen" Payloads

1. **Identity Spoofing on Create**: `{ "userId": "victim_uid_999", "exercise": "Bench Press", "category": "Chest", "reps": 8, "weight": 100, "unit": "kg", "setNumber": 1, "date": "2026-12-06", "notes": "", "createdAt": "SERVER_TIMESTAMP", "updatedAt": "SERVER_TIMESTAMP" }` -> `PERMISSION_DENIED`
2. **Unverified Email Write**: Authenticated user with `email_verified: false` attempting to create a valid workout entry -> `PERMISSION_DENIED`
3. **Shadow Field Injection on Create**: Valid payload plus `"isAdmin": true` -> `PERMISSION_DENIED`
4. **Shadow Field Injection on Update**: Updating `reps: 10` plus `"isVerified": true` -> `PERMISSION_DENIED`
5. **Ownership Hijack on Update**: Updating `userId` from `attacker_uid` to `victim_uid` -> `PERMISSION_DENIED`
6. **Immutable Timestamp Tampering**: Updating `createdAt` to a new timestamp -> `PERMISSION_DENIED`
7. **Client Timestamp Forgery**: Setting `updatedAt` to a past timestamp instead of `request.time` -> `PERMISSION_DENIED`
8. **Exercise String Overflow (Denial of Wallet)**: Setting `exercise` to a 500-character string (`> 100`) -> `PERMISSION_DENIED`
9. **Invalid Category Enum**: Setting `category` to `"InvalidMuscleGroup"` -> `PERMISSION_DENIED`
10. **Out-of-Range Reps / Negative Weight**: Setting `reps: 0` or `weight: -25` -> `PERMISSION_DENIED`
11. **Malformed Date String**: Setting `date: "12/06/2026"` or `"2026-12-6"` -> `PERMISSION_DENIED`
12. **Cross-Tenant List Scraping**: Querying `/workouts` without `where('userId', '==', request.auth.uid)` -> `PERMISSION_DENIED`

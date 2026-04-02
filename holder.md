Okay I implemented all those changes. However, I got the following errors.

stolidwisdom@swanforge:~/code/our-routine-helper-backend$ npx prisma migrate reset --force
Loaded Prisma config from prisma.config.ts.

Prisma schema loaded from prisma/schema.prisma.
Datasource "db": SQLite database "dev.db" at "file:./dev.db"

Database reset successful


stolidwisdom@swanforge:~/code/our-routine-helper-backend$ npx prisma generate
Loaded Prisma config from prisma.config.ts.

Prisma schema loaded from prisma/schema.prisma.
Error: Prisma schema validation - (get-dmmf wasm)
Error code: P1012
error: Error validating field `wheelItems` in model `TaskDefinition`: The relation field `wheelItems` on model `TaskDefinition` is missing an opposite relation field on the model `WheelItem`. Either run `prisma format` or add it manually.
  -->  prisma/schema.prisma:163
   |
162 |   instances   TaskInstance[]
163 |   wheelItems  WheelItem[]      @relation("WheelItemTaskDefinition")
164 |   schedule    TaskSchedule?
   |
error: Error validating field `items` in model `Wheel`: The relation field `items` on model `Wheel` is missing an opposite relation field on the model `WheelItem`. Either run `prisma format` or add it manually.
  -->  prisma/schema.prisma:334
   |
333 |
334 |   items            WheelItem[]
335 |   states           WheelItemState[]
   |
error: Error validating field `states` in model `Wheel`: The relation field `states` on model `Wheel` is missing an opposite relation field on the model `WheelItemState`. Either run `prisma format` or add it manually.
  -->  prisma/schema.prisma:335
   |
334 |   items            WheelItem[]
335 |   states           WheelItemState[]
336 |
   |
error: Error validating field `taskDefinition` in model `WheelItem`: The relation field `taskDefinition` on model `WheelItem` is missing an opposite relation field on the model `TaskDefinition`. Either run `prisma format` or add it manually.
  -->  prisma/schema.prisma:348
   |
347 |   wheel           RotationWheel    @relation(fields: [wheelId], references: [id], onDelete: Cascade)
348 |   taskDefinition  TaskDefinition   @relation(fields: [taskDefinitionId], references: [id], onDelete: Cascade)
349 |
   |
error: Error validating field `wheel` in model `WheelTaskLink`: The relation field `wheel` on model `WheelTaskLink` is missing an opposite relation field on the model `RotationWheel`. Either run `prisma format` or add it manually.
  -->  prisma/schema.prisma:383
   |
382 |   taskInstance   TaskInstance @relation(fields: [taskInstanceId], references: [id], onDelete: Cascade)
383 |   wheel          RotationWheel @relation(fields: [wheelId], references: [id], onDelete: Cascade)
384 |   wheelItem      WheelItem    @relation(fields: [wheelItemId], references: [id], onDelete: Cascade)
   |

Validation Error Count: 5
[Context: getDmmf]

Prisma CLI Version : 7.3.0
stolidwisdom@swanforge:~/code/our-routine-helper-backend$ npx prisma db seed
Loaded Prisma config from prisma.config.ts.

Running seed command `tsx prisma/seed.ts` ...
PrismaClientKnownRequestError:
Invalid `prisma.person.upsert()` invocation in
/home/stolidwisdom/code/our-routine-helper-backend/prisma/seed.ts:458:37

  455 }
  456 assertReferencesExist(tasks, dependencies, wheels);
  457
→ 458 const scott = await prisma.person.upsert(
The table `main.Person` does not exist in the current database.
    at Vr.handleRequestError (/home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/client/src/runtime/RequestHandler.ts:228:13)
    at Vr.handleAndLogRequestError (/home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/client/src/runtime/RequestHandler.ts:174:12)
    at Vr.request (/home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/client/src/runtime/RequestHandler.ts:143:12)
    at async a (/home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/client/src/runtime/getPrismaClient.ts:805:24)
    at async main (/home/stolidwisdom/code/our-routine-helper-backend/prisma/seed.ts:458:17) {
  code: 'P2021',
  meta: {
    modelName: 'Person',
    driverAdapterError: DriverAdapterError: TableDoesNotExist
        at BetterSQLite3Transaction.onError (file:///home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/adapter-better-sqlite3/dist/index.mjs:532:11)
        at BetterSQLite3Transaction.performIO (file:///home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/adapter-better-sqlite3/dist/index.mjs:527:12)
        at BetterSQLite3Transaction.queryRaw (file:///home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/adapter-better-sqlite3/dist/index.mjs:468:63)
        at callback (/home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/client-engine-runtime/src/interpreter/query-interpreter.ts:184:16)
        at withQuerySpanAndEvent (/home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/client-engine-runtime/src/tracing.ts:80:12)
        at e.#withQuerySpanAndEvent (/home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/client-engine-runtime/src/interpreter/query-interpreter.ts:363:12)
        at e.interpretNode (/home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/client-engine-runtime/src/interpreter/query-interpreter.ts:182:37)
        at e.interpretNode (/home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/client-engine-runtime/src/interpreter/query-interpreter.ts:124:40)
        at e.interpretNode (/home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/client-engine-runtime/src/interpreter/query-interpreter.ts:268:52)
        at e.interpretNode (/home/stolidwisdom/code/our-routine-helper-backend/node_modules/@prisma/client-engine-runtime/src/interpreter/query-interpreter.ts:258:36) {
      cause: [Object]
    }
  },
  clientVersion: '7.3.0'
}

An error occurred while running the seed command:
Error: Command failed with exit code 1: tsx prisma/seed.ts
stolidwisdom@swanforge:~/code/our-routine-helper-backend$ npx prisma db push --force-reset
Loaded Prisma config from prisma.config.ts.

Prisma schema loaded from prisma/schema.prisma.
Datasource "db": SQLite database "dev.db" at "file:./dev.db"

The SQLite database "dev.db" at "file:./dev.db" was successfully reset.
Error: P1012

error: Error validating field `wheelItems` in model `TaskDefinition`: The relation field `wheelItems` on model `TaskDefinition` is missing an opposite relation field on the model `WheelItem`. Either run `prisma format` or add it manually.
  -->  prisma/schema.prisma:163
   |
162 |   instances   TaskInstance[]
163 |   wheelItems  WheelItem[]      @relation("WheelItemTaskDefinition")
164 |   schedule    TaskSchedule?
   |
error: Error validating field `items` in model `Wheel`: The relation field `items` on model `Wheel` is missing an opposite relation field on the model `WheelItem`. Either run `prisma format` or add it manually.
  -->  prisma/schema.prisma:334
   |
333 |
334 |   items            WheelItem[]
335 |   states           WheelItemState[]
   |
error: Error validating field `states` in model `Wheel`: The relation field `states` on model `Wheel` is missing an opposite relation field on the model `WheelItemState`. Either run `prisma format` or add it manually.
  -->  prisma/schema.prisma:335
   |
334 |   items            WheelItem[]
335 |   states           WheelItemState[]
336 |
   |
error: Error validating field `taskDefinition` in model `WheelItem`: The relation field `taskDefinition` on model `WheelItem` is missing an opposite relation field on the model `TaskDefinition`. Either run `prisma format` or add it manually.
  -->  prisma/schema.prisma:348
   |
347 |   wheel           RotationWheel    @relation(fields: [wheelId], references: [id], onDelete: Cascade)
348 |   taskDefinition  TaskDefinition   @relation(fields: [taskDefinitionId], references: [id], onDelete: Cascade)
349 |
   |
error: Error validating field `wheel` in model `WheelTaskLink`: The relation field `wheel` on model `WheelTaskLink` is missing an opposite relation field on the model `RotationWheel`. Either run `prisma format` or add it manually.
  -->  prisma/schema.prisma:383
   |
382 |   taskInstance   TaskInstance @relation(fields: [taskInstanceId], references: [id], onDelete: Cascade)
383 |   wheel          RotationWheel @relation(fields: [wheelId], references: [id], onDelete: Cascade)
384 |   wheelItem      WheelItem    @relation(fields: [wheelItemId], references: [id], onDelete: Cascade)
   |


stolidwisdom@swanforge:~/code/our-routine-helper-backend$

src/planner/wheels.ts:

// src/planner/wheels.ts
import { Prisma, PrismaClient } from "../generated/prisma/client.js";

import { addDaysIso, assertIsoDate, daysBetweenIso, monthNumberFromIso, weekdayFromIso } from "./dateUtils.js";
import type { DayContextRow, HouseholdDisruptionRow, PersonRow, Weekday } from "./types.js";
import type { TaskConstraintRecord } from "./constraints.js";
import { evaluateTaskEligibility } from "./eligibility.js";
import { chooseEitherAssignee, getAssignedCountsForDate } from "./assignment.js";

export const HOUSEHOLD_SCOPE_KEY = "HOUSEHOLD";

export type PlanningCtx = {
  date: string;      // planDate
  asOfDate: string;  // real today
  dayContexts: DayContextRow[];
  disruption: HouseholdDisruptionRow;
  scott: PersonRow;
  ashley: PersonRow;
  overwriteAssignments: boolean;
};

type BudgetInfo = {
  scottBudget: number;
  ashleyBudget: number;
  householdBudget: number; // combined
};

type LoadInfo = {
  scottLoad: number;
  ashleyLoad: number;
  householdUnassignedLoad: number;
  totalLoad: number;
};

type Candidate = {
  wheelId: string;
  wheelName: string;
  wheelCadence: string;
  wheelGraceDays: number;
  wheelMaxNewTasksPerDay: number;

  wheelItemId: string;

  taskDefinitionId: string;
  taskTitle: string;
  taskPriority: string;
  segment: string;
  participants: string;
  together: boolean;
  estimatedMinutes: number;

  scopeKey: string; // HOUSEHOLD or personId
  dueDateIso: string;
  deadlineIso: string;

  // If true, scheduler should schedule even when overloaded.
  mustSchedule: boolean;

  // Higher is more urgent
  urgencyScore: number;

  // For logging
  debugWhy: string;
};

const wheelWithItemsArgs = Prisma.validator<Prisma.RotationWheelDefaultArgs>()({
  include: {
    items: {
      orderBy: { order: "asc" },
      include: {
        taskDefinition: { include: { constraints: true } },
        states: true,
      },
    },
  },
});
type WheelWithItems = Prisma.RotationWheelGetPayload<typeof wheelWithItemsArgs>;


function cadencePeriodDays(cadence: string): number {
  switch (cadence) {
    case "DAILY": return 1;
    case "WEEKLY": return 7;
    case "BIWEEKLY": return 14;
    case "MONTHLY": return 30;
    case "QUARTERLY": return 90;
    case "SEMIANNUAL": return 182;
    case "ANNUAL": return 365;
    default: return 30;
  }
}

// Defaults that implement your “weekly ~9 days”, “yearly ~13 months” rule.
// You can override per wheel by setting RotationWheel.graceDays explicitly.
function defaultGraceDays(cadence: string): number {
  switch (cadence) {
    case "DAILY": return 0;
    case "WEEKLY": return 2;
    case "BIWEEKLY": return 4;
    case "MONTHLY": return 7;
    case "QUARTERLY": return 30;
    case "SEMIANNUAL": return 31;
    case "ANNUAL": return 31;
    default: return 7;
  }
}

function effectiveGraceDays(wheel: { cadence: any; graceDays: number | null }): number {
  const g = wheel.graceDays;
  if (typeof g === "number") return Math.max(0, Math.floor(g));
  return defaultGraceDays(String(wheel.cadence));
}

function earlyScheduleWindowDays(periodDays: number, graceDays: number): number {
  // allow pulling work forward a bit to avoid overload and tighten “window-only” items
  const baseline = Math.max(2, Math.floor(periodDays * 0.3));
  return Math.max(0, Math.min(graceDays, Math.min(30, baseline)));
}

function priorityBonus(priority: string): number {
  switch (priority) {
    case "ESSENTIAL": return 300;
    case "IMPORTANT": return 100;
    case "OPTIONAL": return 0;
    default: return 0;
  }
}

function toConstraintRecords(constraints: Array<{ id: string; kind: any; strength: any; params: any; order: number }>): TaskConstraintRecord[] {
  return constraints.map((c) => ({
    id: c.id,
    kind: String(c.kind) as any,
    strength: String(c.strength) as any,
    params: c.params,
    order: c.order ?? 0,
  }));
}

function isCalendarHardConstraint(kind: string): boolean {
  return (
    kind === "DAY_OF_WEEK_IN" ||
    kind === "DAY_OF_WEEK_NOT_IN" ||
    kind === "MONTH_IN" ||
    kind === "MONTH_NOT_IN" ||
    kind === "SEASON_IN" ||
    kind === "SEASON_NOT_IN"
  );
}

function seasonMonths(seasonRaw: string): number[] {
  const s = seasonRaw.toUpperCase();
  switch (s) {
    case "WINTER":
      return [11, 12, 1, 2, 3];
    case "SPRING":
      return [3, 4, 5];
    case "SUMMER":
      return [6, 7, 8, 9];
    case "FALL":
      return [9, 10, 11];
    default:
      return [];
  }
}

function readStringArray(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v.filter((x) => typeof x === "string") as string[];
}

function readNumberArray(v: unknown): number[] {
  if (!Array.isArray(v)) return [];
  return v.filter((x) => typeof x === "number") as number[];
}

function calendarEligible(constraints: TaskConstraintRecord[], dateIso: string): boolean {
  const weekday = weekdayFromIso(dateIso);
  const month = monthNumberFromIso(dateIso);

  for (const c of constraints) {
    if (String(c.strength) !== "HARD") continue;
    const kind = String(c.kind);

    if (!isCalendarHardConstraint(kind)) continue;

    const params: any = c.params ?? {};

    switch (kind) {
      case "DAY_OF_WEEK_IN": {
        const days = readStringArray(params.days);
        if (days.length > 0 && !days.includes(weekday)) return false;
        break;
      }
      case "DAY_OF_WEEK_NOT_IN": {
        const days = readStringArray(params.days);
        if (days.length > 0 && days.includes(weekday)) return false;
        break;
      }
      case "MONTH_IN": {
        const months = readNumberArray(params.months);
        if (months.length > 0 && !months.includes(month)) return false;
        break;
      }
      case "MONTH_NOT_IN": {
        const months = readNumberArray(params.months);
        if (months.length > 0 && months.includes(month)) return false;
        break;
      }
      case "SEASON_IN": {
        const s = typeof params.season === "string" ? params.season : "";
        const ok = seasonMonths(s).includes(month);
        if (!ok) return false;
        break;
      }
      case "SEASON_NOT_IN": {
        const s = typeof params.season === "string" ? params.season : "";
        const ok = !seasonMonths(s).includes(month);
        if (!ok) return false;
        break;
      }
    }
  }

  return true;
}

function nextCalendarEligibleDate(constraints: TaskConstraintRecord[], startDateIso: string, maxLookaheadDays: number): string | null {
  assertIsoDate(startDateIso);
  const max = Math.max(0, Math.min(2000, Math.floor(maxLookaheadDays)));
  for (let i = 0; i <= max; i++) {
    const d = addDaysIso(startDateIso, i);
    if (calendarEligible(constraints, d)) return d;
  }
  return null;
}

function scopeKeysForTaskDefinition(td: { participants: string; together: boolean }, people: { scott: PersonRow; ashley: PersonRow }): string[] {
  const participants = String(td.participants);

  if (participants === "SCOTT") return [people.scott.id];
  if (participants === "ASHLEY") return [people.ashley.id];

  if (participants === "BOTH") {
    if (td.together) return [HOUSEHOLD_SCOPE_KEY];
    return [people.scott.id, people.ashley.id];
  }

  // EITHER => household scope
  return [HOUSEHOLD_SCOPE_KEY];
}

function scopeKeyForTaskInstance(td: { participants: string; together: boolean }, inst: { assignedToId?: string | null }): string {
  const participants = String(td.participants);
  const assignedToId = inst.assignedToId ?? null;

  if (participants === "SCOTT" || participants === "ASHLEY") return String(assignedToId ?? "");
  if (participants === "BOTH") {
    if (td.together) return HOUSEHOLD_SCOPE_KEY;
    return String(assignedToId ?? "");
  }
  // EITHER
  return HOUSEHOLD_SCOPE_KEY;
}

function baseBudgetMinutes(kind: string): number {
  // Hard opinion: start conservative. Let the rolling-average headroom adapt upward automatically.
  switch (kind) {
    case "WORK":
      return 90;
    case "REMOTE_WORK":
      return 120;
    case "OFF":
      return 240;
    default:
      return 120;
  }
}

function modifierMultiplier(modifier: string): number {
  // DISRUPTED means “we have less time for routine work”.
  return modifier === "DISRUPTED" ? 0.6 : 1.0;
}

async function rollingAverageMinutes(prisma: PrismaClient, personId: string, dateIso: string, days: number): Promise<number> {
  const n = Math.max(1, Math.min(60, Math.floor(days)));
  const start = addDaysIso(dateIso, -n);

  const rows = await prisma.taskInstance.findMany({
    where: {
      assignedToId: personId,
      date: { gte: start, lt: dateIso },
      status: { in: ["TODO", "DONE", "DEFERRED"] },
    },
    select: {
      taskDefinition: { select: { estimatedMinutes: true } },
    },
  });

  const total = rows.reduce((sum, r) => sum + Number(r.taskDefinition.estimatedMinutes ?? 0), 0);
  return total / n;
}

async function computeBudgets(prisma: PrismaClient, ctx: PlanningCtx): Promise<BudgetInfo> {
  const scottCtx = ctx.dayContexts.find((d) => d.person.id === ctx.scott.id);
  const ashleyCtx = ctx.dayContexts.find((d) => d.person.id === ctx.ashley.id);

  const scottBase = baseBudgetMinutes(scottCtx?.kind ?? "WORK") * modifierMultiplier(scottCtx?.modifier ?? "NORMAL");
  const ashleyBase = baseBudgetMinutes(ashleyCtx?.kind ?? "WORK") * modifierMultiplier(ashleyCtx?.modifier ?? "NORMAL");

  const [scottAvg, ashleyAvg] = await Promise.all([
    rollingAverageMinutes(prisma, ctx.scott.id, ctx.date, 14),
    rollingAverageMinutes(prisma, ctx.ashley.id, ctx.date, 14),
  ]);

  const scottBudget = Math.max(scottBase, Math.round(scottAvg * 1.15));
  const ashleyBudget = Math.max(ashleyBase, Math.round(ashleyAvg * 1.15));
  const householdBudget = scottBudget + ashleyBudget;

  return { scottBudget, ashleyBudget, householdBudget };
}

async function loadActiveCarryoversForDate(prisma: PrismaClient, dateIso: string): Promise<Array<{ assignedToId: string | null; minutes: number }>> {
  const carryovers = await prisma.taskInstance.findMany({
    where: {
      AND: [
        { date: { lt: dateIso } },
        { rolledIntoTaskInstanceId: null },
        { status: { in: ["TODO", "DEFERRED"] } },
        { OR: [{ snoozedUntilDate: null }, { snoozedUntilDate: { lte: dateIso } }] },
        // IMPORTANT: wheel tasks carry even if skippable.
        { OR: [{ taskDefinition: { skippable: false } }, { snoozedUntilDate: { not: null } }, { wheelLinks: { some: {} } }] },
      ],
    },
    select: {
      assignedToId: true,
      taskDefinition: { select: { estimatedMinutes: true } },
    },
  });

  return carryovers.map((c) => ({
    assignedToId: c.assignedToId ?? null,
    minutes: Number(c.taskDefinition.estimatedMinutes ?? 0),
  }));
}

async function loadTodaysTasksForDate(prisma: PrismaClient, dateIso: string): Promise<Array<{ assignedToId: string | null; minutes: number }>> {
  const rows = await prisma.taskInstance.findMany({
    where: { date: dateIso },
    select: { assignedToId: true, taskDefinition: { select: { estimatedMinutes: true } } },
  });

  return rows.map((r) => ({
    assignedToId: r.assignedToId ?? null,
    minutes: Number(r.taskDefinition.estimatedMinutes ?? 0),
  }));
}

async function computeLoads(prisma: PrismaClient, ctx: PlanningCtx): Promise<LoadInfo> {
  const [todayRows, carryRows] = await Promise.all([
    loadTodaysTasksForDate(prisma, ctx.date),
    loadActiveCarryoversForDate(prisma, ctx.date),
  ]);

  let scottLoad = 0;
  let ashleyLoad = 0;
  let householdUnassignedLoad = 0;

  const all = [...todayRows, ...carryRows];
  for (const r of all) {
    if (r.assignedToId === ctx.scott.id) scottLoad += r.minutes;
    else if (r.assignedToId === ctx.ashley.id) ashleyLoad += r.minutes;
    else householdUnassignedLoad += r.minutes;
  }

  return {
    scottLoad,
    ashleyLoad,
    householdUnassignedLoad,
    totalLoad: scottLoad + ashleyLoad + householdUnassignedLoad,
  };
}

function wouldScheduleFit(
  assignedToId: string | null,
  minutes: number,
  budgets: BudgetInfo,
  loads: LoadInfo,
  ctx: PlanningCtx,
  mode: "UPCOMING" | "DUE" | "MUST"
): boolean {
  const totalAfter = loads.totalLoad + minutes;
  const householdOk =
    mode === "UPCOMING"
      ? totalAfter <= budgets.householdBudget * 0.85
      : mode === "DUE"
        ? totalAfter <= budgets.householdBudget * 1.15
        : true; // MUST may exceed

  if (!householdOk && mode !== "MUST") return false;

  if (assignedToId === ctx.scott.id) {
    const after = loads.scottLoad + minutes;
    if (mode === "UPCOMING") return after <= budgets.scottBudget * 0.85;
    if (mode === "DUE") return after <= budgets.scottBudget * 1.15;
    return true;
  }

  if (assignedToId === ctx.ashley.id) {
    const after = loads.ashleyLoad + minutes;
    if (mode === "UPCOMING") return after <= budgets.ashleyBudget * 0.85;
    if (mode === "DUE") return after <= budgets.ashleyBudget * 1.15;
    return true;
  }

  // Unassigned household tasks: only enforce household budget
  return mode === "UPCOMING" ? totalAfter <= budgets.householdBudget * 0.85 : mode === "DUE" ? totalAfter <= budgets.householdBudget * 1.15 : true;
}

function addMinutesToLoads(assignedToId: string | null, minutes: number, loads: LoadInfo, ctx: PlanningCtx): void {
  if (assignedToId === ctx.scott.id) loads.scottLoad += minutes;
  else if (assignedToId === ctx.ashley.id) loads.ashleyLoad += minutes;
  else loads.householdUnassignedLoad += minutes;

  loads.totalLoad += minutes;
}

function chooseAssigneeForEitherWithLoad(
  prismaChoice: { personId: string; debug?: string },
  budgets: BudgetInfo,
  loads: LoadInfo,
  ctx: PlanningCtx
): { personId: string; debug?: string } {
  const scottRatio = budgets.scottBudget > 0 ? loads.scottLoad / budgets.scottBudget : 999;
  const ashleyRatio = budgets.ashleyBudget > 0 ? loads.ashleyLoad / budgets.ashleyBudget : 999;

  // If one is clearly less loaded, choose them.
  if (Math.abs(scottRatio - ashleyRatio) >= 0.08) {
    if (scottRatio < ashleyRatio) return { personId: ctx.scott.id, debug: "EITHER assigned to Scott (lower overload ratio)." };
    return { personId: ctx.ashley.id, debug: "EITHER assigned to Ashley (lower overload ratio)." };
  }

  // Otherwise trust the existing alternation + disruption logic.
  return prismaChoice;
}

export async function ensureWheelTasksScheduled(prisma: PrismaClient, ctx: PlanningCtx): Promise<{ debug: string[] }> {
  const debug: string[] = [];

  if (ctx.date !== ctx.asOfDate) {
    debug.push(`Wheel scheduling skipped: planDate=${ctx.date} != asOfDate=${ctx.asOfDate} (schedule wheels on the actual day).`);
    return { debug };
  }

  const wheels: WheelWithItems[] = await prisma.rotationWheel.findMany({
    where: { enabled: true },
    orderBy: { name: "asc" },
    ...wheelWithItemsArgs,
  });

  if (wheels.length === 0) {
    debug.push("No enabled wheels.");
    return { debug };
  }

  // Build a map of wheelItemState by wheelItemId+scopeKey
  const allStates = await prisma.wheelItemState.findMany({
    where: { wheelItemId: { in: wheels.flatMap((w) => w.items.map((it) => it.id)) } },
  });

  const stateByKey = new Map<string, typeof allStates[number]>();
  for (const s of allStates) stateByKey.set(`${s.wheelItemId}:${s.scopeKey}`, s);

  // Identify open active wheel tasks (avoid duplicates)
  const openWheelTasks = await prisma.taskInstance.findMany({
    where: {
      rolledIntoTaskInstanceId: null,
      status: { in: ["TODO", "DEFERRED"] },
      OR: [{ snoozedUntilDate: null }, { snoozedUntilDate: { lte: ctx.date } }],
      wheelLinks: { some: {} },
    },
    select: {
      id: true,
      assignedToId: true,
      taskDefinition: { select: { participants: true, together: true } },
      wheelLinks: { select: { wheelItemId: true } },
    },
  });

  const openKeySet = new Set<string>(); // `${wheelItemId}:${scopeKey}`
  for (const t of openWheelTasks) {
    const td = { participants: String(t.taskDefinition.participants), together: !!t.taskDefinition.together };
    const scopeKey = scopeKeyForTaskInstance(td, { assignedToId: t.assignedToId ?? null });

    for (const link of t.wheelLinks) {
      openKeySet.add(`${link.wheelItemId}:${scopeKey}`);
    }
  }

  const budgets = await computeBudgets(prisma, ctx);
  const loads = await computeLoads(prisma, ctx);

  debug.push(
    `Wheel budgets: Scott=${budgets.scottBudget}m Ashley=${budgets.ashleyBudget}m Household=${budgets.householdBudget}m. Loads: Scott=${loads.scottLoad}m Ashley=${loads.ashleyLoad}m HouseholdUnassigned=${loads.householdUnassignedLoad}m Total=${loads.totalLoad}m`
  );

  const assignedCounts = await getAssignedCountsForDate(prisma, ctx.date);

  const candidates: Candidate[] = [];

  // Ensure missing states (rare) and build candidates
  for (const wheel of wheels) {
    const wheelGraceDays = effectiveGraceDays({ cadence: wheel.cadence, graceDays: wheel.graceDays ?? null });
    const wheelMaxNewTasksPerDay = Math.max(0, Number(wheel.maxNewTasksPerDay ?? 1));
    const periodDays = cadencePeriodDays(String(wheel.cadence));
    const earlyWindow = earlyScheduleWindowDays(periodDays, wheelGraceDays);

    for (const item of wheel.items) {
      const td = item.taskDefinition;
      if (!td || !td.enabled) continue;

      const scopes = scopeKeysForTaskDefinition(
        { participants: String(td.participants), together: !!td.together },
        { scott: ctx.scott, ashley: ctx.ashley }
      );

      const constraints = toConstraintRecords(td.constraints ?? []);

      for (const scopeKey of scopes) {
        const stateKey = `${item.id}:${scopeKey}`;
        let st = stateByKey.get(stateKey);

        if (!st) {
          // Create a state with a reasonable first due date.
          // We do not want to “miss” the task; so default to next eligible calendar day starting today.
          const initial =
            nextCalendarEligibleDate(constraints, ctx.date, periodDays + wheelGraceDays + 400) ?? ctx.date;

          st = await prisma.wheelItemState.create({
            data: {
              wheelItemId: item.id,
              scopeKey,
              nextDueDate: initial,
              anchor: "FIXED",
              lastCompletedAt: null,
            },
          });

          stateByKey.set(stateKey, st);
          debug.push(`Created missing WheelItemState wheelItem=${item.id} scope=${scopeKey} nextDue=${initial}`);
        }

        const dueDateIso = String(st.nextDueDate);
        assertIsoDate(dueDateIso);

        const deadlineIso = addDaysIso(dueDateIso, wheelGraceDays);

        const daysUntilDue = daysBetweenIso(dueDateIso, ctx.date); // due - today
        const isDueOrOverdue = ctx.date >= dueDateIso;
        const withinEarly = !isDueOrOverdue && daysUntilDue <= earlyWindow;

        if (!isDueOrOverdue && !withinEarly) continue;

        const openKey = `${item.id}:${scopeKey}`;
        if (openKeySet.has(openKey)) continue;

        // Full eligibility check for today (includes day-kind requirements + disruption)
        const weekday = weekdayFromIso(ctx.date) as Weekday;
        const month = monthNumberFromIso(ctx.date);

        const elig = evaluateTaskEligibility(
          {
            id: td.id,
            title: td.title,
            segment: String(td.segment) as any,
            disruptionSensitive: td.disruptionSensitive,
          },
          constraints,
          {
            date: ctx.date,
            weekday,
            month,
            dayContexts: ctx.dayContexts,
            disruption: ctx.disruption,
          }
        );

        if (!elig.eligible) {
          debug.push(
            `Wheel "${wheel.name}" item "${td.title}" scope=${scopeKey} not schedulable today (${ctx.date}): ${elig.reasons.join("; ")}`
          );
          continue;
        }

        const overdueBy = ctx.date > deadlineIso ? daysBetweenIso(ctx.date, deadlineIso) : 0;

        // mustSchedule means “we cannot keep pushing this without breaching grace”
        const mustSchedule = ctx.date >= deadlineIso;

        let urgencyScore = 0;
        if (ctx.date > deadlineIso) {
          urgencyScore = 100000 + overdueBy * 50;
        } else if (ctx.date >= dueDateIso) {
          const daysUntilDeadline = daysBetweenIso(deadlineIso, ctx.date); // deadline - today
          urgencyScore = 50000 + (1000 - Math.max(0, daysUntilDeadline)) * 10;
        } else {
          urgencyScore = 10000 + (100 - Math.max(0, daysUntilDue)) * 5;
        }

        urgencyScore += priorityBonus(String(td.priority));

        const why =
          ctx.date > deadlineIso
            ? `OVERDUE by ${overdueBy}d (due=${dueDateIso} deadline=${deadlineIso})`
            : ctx.date >= dueDateIso
              ? `DUE (due=${dueDateIso} deadline=${deadlineIso})`
              : `UPCOMING (due in ${daysUntilDue}d; due=${dueDateIso})`;

        candidates.push({
          wheelId: wheel.id,
          wheelName: wheel.name,
          wheelCadence: String(wheel.cadence),
          wheelGraceDays,
          wheelMaxNewTasksPerDay,

          wheelItemId: item.id,

          taskDefinitionId: td.id,
          taskTitle: td.title,
          taskPriority: String(td.priority),
          segment: String(td.segment),
          participants: String(td.participants),
          together: !!td.together,
          estimatedMinutes: Number(td.estimatedMinutes ?? 0),

          scopeKey,
          dueDateIso,
          deadlineIso,

          mustSchedule,
          urgencyScore,
          debugWhy: why,
        });
      }
    }
  }

  if (candidates.length === 0) {
    debug.push("No wheel candidates to schedule today.");
    return { debug };
  }

  candidates.sort((a, b) => b.urgencyScore - a.urgencyScore);

  const scheduledByWheel = new Map<string, number>();

  for (const c of candidates) {
    const already = scheduledByWheel.get(c.wheelId) ?? 0;

    const isUpcoming = ctx.date < c.dueDateIso;
    const mode: "UPCOMING" | "DUE" | "MUST" =
      c.mustSchedule ? "MUST" : isUpcoming ? "UPCOMING" : "DUE";

    const limitedByWheel =
      !c.mustSchedule &&
      c.wheelMaxNewTasksPerDay > 0 &&
      already >= c.wheelMaxNewTasksPerDay &&
      mode !== "MUST";

    if (limitedByWheel) continue;

    let assignedToId: string | null = null;

    if (c.scopeKey === ctx.scott.id) assignedToId = ctx.scott.id;
    else if (c.scopeKey === ctx.ashley.id) assignedToId = ctx.ashley.id;
    else {
      // Household scope
      if (c.participants === "EITHER") {
        const choice = await chooseEitherAssignee(prisma, {
          date: ctx.date,
          taskDefinitionId: c.taskDefinitionId,
          scott: ctx.scott,
          ashley: ctx.ashley,
          dayContexts: ctx.dayContexts,
          existingAssignedCounts: assignedCounts,
        });

        const picked = chooseAssigneeForEitherWithLoad(choice, budgets, loads, ctx);
        assignedToId = picked.personId;
        if (picked.debug) debug.push(`[${c.taskTitle}] ${picked.debug}`);
      } else if (c.participants === "BOTH" && c.together) {
        assignedToId = null;
      } else {
        // Should not happen (BOTH not-together is per-person scope)
        assignedToId = null;
      }
    }

    const fits = wouldScheduleFit(assignedToId, c.estimatedMinutes, budgets, loads, ctx, mode);

    if (!fits && mode !== "MUST") {
      continue;
    }

    const sourceKey = `WHEEL:${c.wheelId}:${c.wheelItemId}:${c.scopeKey}`;

    const systemReason =
      `Wheel "${c.wheelName}" scheduled: ${c.debugWhy}. ` +
      (mode === "UPCOMING"
        ? "Pulled forward to smooth workload."
        : mode === "DUE"
          ? "Scheduled because it is due."
          : "Scheduled despite overload because it must not miss grace.");

    const taskInstance = await prisma.taskInstance.upsert({
      where: { date_sourceKey: { date: ctx.date, sourceKey } },
      update: {
        taskDefinitionId: c.taskDefinitionId,
        segment: c.segment as any,
        assignedToId: ctx.overwriteAssignments ? assignedToId : undefined,
        systemReason,
        // do not auto-clear snooze here; if user snoozed, it should be respected by carryover rules
      },
      create: {
        date: ctx.date,
        segment: c.segment as any,
        status: "TODO",
        notes: null,
        sourceKey,
        systemReason,
        snoozedUntilDate: null,
        taskDefinitionId: c.taskDefinitionId,
        assignedToId,
      },
      select: { id: true },
    });

    await prisma.wheelTaskLink.upsert({
      where: { taskInstanceId_wheelId: { taskInstanceId: taskInstance.id, wheelId: c.wheelId } },
      update: { wheelItemId: c.wheelItemId },
      create: { taskInstanceId: taskInstance.id, wheelId: c.wheelId, wheelItemId: c.wheelItemId },
    });

    scheduledByWheel.set(c.wheelId, already + 1);

    if (assignedToId != null) {
      assignedCounts.set(assignedToId, (assignedCounts.get(assignedToId) ?? 0) + 1);
    }

    addMinutesToLoads(assignedToId, c.estimatedMinutes, loads, ctx);

    debug.push(
      `Scheduled wheel task "${c.taskTitle}" wheel="${c.wheelName}" scope=${c.scopeKey} assignedTo=${assignedToId ?? "HOUSEHOLD"} minutes=${c.estimatedMinutes} reason=${c.debugWhy}`
    );
  }

  return { debug };
}

// Called when a wheel-linked TaskInstance is resolved DONE.
// This updates the nextDueDate for the WheelItemState(s) linked to this instance.
export async function updateWheelItemStatesForResolvedTaskInstance(
  prisma: PrismaClient,
  opts: { taskInstanceId: string; resolvedAtIso: string }
): Promise<string[]> {
  const debug: string[] = [];
  assertIsoDate(opts.resolvedAtIso);

  const inst = await prisma.taskInstance.findUnique({
    where: { id: opts.taskInstanceId },
    include: {
      taskDefinition: { include: { constraints: true } },
      wheelLinks: {
        include: {
          wheel: true,
          wheelItem: true,
        },
      },
    },
  });

  if (!inst) return debug;
  if (!inst.wheelLinks || inst.wheelLinks.length === 0) return debug;

  const td = inst.taskDefinition;
  const constraints = toConstraintRecords(td.constraints ?? []);

  const scopeKey = scopeKeyForTaskInstance(
    { participants: String(td.participants), together: !!td.together },
    { assignedToId: inst.assignedToId ?? null }
  );

  if (!scopeKey) {
    debug.push(`Wheel state update skipped: could not compute scopeKey for taskInstance=${inst.id}`);
    return debug;
  }

  for (const link of inst.wheelLinks) {
    const wheel = link.wheel;
    const wheelItemId = link.wheelItemId;

    const period = cadencePeriodDays(String(wheel.cadence));
    const grace = effectiveGraceDays({ cadence: wheel.cadence, graceDays: wheel.graceDays ?? null });

    const st =
      (await prisma.wheelItemState.findUnique({
        where: { wheelItemId_scopeKey: { wheelItemId, scopeKey } },
      })) ??
      (await prisma.wheelItemState.create({
        data: {
          wheelItemId,
          scopeKey,
          nextDueDate: opts.resolvedAtIso,
          anchor: "FIXED",
          lastCompletedAt: null,
        },
      }));

    const anchor = String(st.anchor ?? "FIXED");

    let candidate: string;
    if (anchor === "COMPLETION") {
      candidate = addDaysIso(opts.resolvedAtIso, period);
    } else {
      // FIXED: keep stable phase based on previous due date,
      // but if we’re very late, avoid “immediately due again” by snapping to completion+period.
      candidate = addDaysIso(String(st.nextDueDate), period);
      if (candidate <= opts.resolvedAtIso) {
        candidate = addDaysIso(opts.resolvedAtIso, period);
      }
    }

    // Snap forward to the next calendar-eligible day so month/season/weekday constraints behave as intended.
    const snapped = nextCalendarEligibleDate(constraints, candidate, period + grace + 400) ?? candidate;

    await prisma.wheelItemState.update({
      where: { id: st.id },
      data: { nextDueDate: snapped, lastCompletedAt: new Date() },
    });
src/planner/wheels.ts
    debug.push(
      `WheelItemState advanced wheel="${wheel.name}" cadence=${wheel.cadence} scope=${scopeKey} nextDue ${st.nextDueDate} -> ${snapped} (anchor=${anchor})`
    );
  }

  return debug;
}

src/planner/scheduler.ts:
import { DateId, DEFAULT_TIME_ZONE, addDays, diffDays, listDateIdsInclusive, toDateId } from "./date.js";
import { cadenceIntervalDays, WheelCadence } from "./cadence.js";
import { isDateAllowedByHardConstraints, softConstraintPenalty, TaskConstraint } from "./constraints.js";
import { WorkloadTracker } from "./workload.js";

export type TaskKey = string;

export type TaskDefinitionLike = {
  key: TaskKey;
  enabled: boolean;
  estimatedMinutes: number;
  constraints?: TaskConstraint[] | null;
};

export type WheelLike = {
  id: string;
  name: string;
  enabled: boolean;
  cadence: WheelCadence;
  graceDays: number;
  maxNewTasksPerDay: number;
};

export type WheelItemLike = {
  id: string;
  wheelId: string;
  taskKey: TaskKey;
  enabled: boolean;
  order: number;
  wheelItemState?: { lastCompletedAt: Date | null } | null;
};

export type PlannedWheelTask = {
  dateId: DateId;
  wheelId: string;
  wheelItemId: string;
  taskKey: TaskKey;
};

type Occurrence = {
  wheel: WheelLike;
  item: WheelItemLike;
  task: TaskDefinitionLike;

  idealDate: DateId;
  deadlineDate: DateId;

  candidateDates: DateId[];
};

function buildInitialLastDoneDateId(
  startDateId: DateId,
  intervalDays: number,
  itemOrder: number,
  itemCount: number,
  timeZone: string
): DateId {
  if (itemCount <= 1) return addDays(startDateId, -Math.min(intervalDays, 1), timeZone);

  // Spread lastDone across [0..intervalDays-1]
  const offset = Math.floor((itemOrder * intervalDays) / itemCount);
  return addDays(startDateId, -offset, timeZone);
}

function nearestDateByAbsDiff(target: DateId, candidates: DateId[]): DateId {
  let best = candidates[0];
  let bestDist = Math.abs(diffDays(target, best));
  for (let i = 1; i < candidates.length; i++) {
    const d = candidates[i];
    const dist = Math.abs(diffDays(target, d));
    if (dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  return best;
}

/**
 * Main scheduling function:
 * - independent wheels
 * - each wheel item schedules its NEXT occurrence only
 * - can shift within [today..deadline] to avoid overload, but never past deadline unless constraints make it impossible
 */
export function scheduleWheelTasksForRange(args: {
  startDateId: DateId;
  endDateId: DateId;
  wheels: WheelLike[];
  wheelItems: WheelItemLike[];
  tasksByKey: Map<TaskKey, TaskDefinitionLike>;
  timeZone?: string;
  initialDayMinutes?: Map<DateId, number>;
}): PlannedWheelTask[] {
  const timeZone = args.timeZone ?? DEFAULT_TIME_ZONE;

  const days = listDateIdsInclusive(args.startDateId, args.endDateId, timeZone);
  const workload = new WorkloadTracker(days, args.initialDayMinutes);

  const itemsByWheelId = new Map<string, WheelItemLike[]>();
  for (const it of args.wheelItems) {
    const arr = itemsByWheelId.get(it.wheelId) ?? [];
    arr.push(it);
    itemsByWheelId.set(it.wheelId, arr);
  }
  for (const arr of itemsByWheelId.values()) arr.sort((a, b) => a.order - b.order);

  const occurrences: Occurrence[] = [];

  for (const wheel of args.wheels) {
    if (!wheel.enabled) continue;

    const intervalDays = cadenceIntervalDays(wheel.cadence);
    const items = itemsByWheelId.get(wheel.id) ?? [];
    const enabledItems = items.filter((it) => it.enabled);

    for (const item of enabledItems) {
      const task = args.tasksByKey.get(item.taskKey);
      if (!task || !task.enabled) continue;

      const lastCompletedAt = item.wheelItemState?.lastCompletedAt ?? null;
      const lastDoneDateId = lastCompletedAt
        ? toDateId(lastCompletedAt, timeZone)
        : buildInitialLastDoneDateId(args.startDateId, intervalDays, item.order, enabledItems.length, timeZone);

      const idealDate = addDays(lastDoneDateId, intervalDays, timeZone);
      const deadlineDate = addDays(lastDoneDateId, intervalDays + wheel.graceDays, timeZone);

      // If it’s not even close to relevant in this range, skip (it’ll show up later)
      if (diffDays(args.endDateId, idealDate) < 0 && diffDays(args.endDateId, deadlineDate) < 0) {
        continue;
      }

      // Candidate window is [today..min(deadline, endDate)].
      const windowEnd = diffDays(deadlineDate, args.endDateId) <= 0 ? deadlineDate : args.endDateId;
      const windowDays = listDateIdsInclusive(args.startDateId, windowEnd, timeZone);

      const candidates = windowDays.filter((d) => isDateAllowedByHardConstraints(task.constraints ?? undefined, d, timeZone));

      // If we covered through the true deadline and STILL have no candidates, constraints make the deadline impossible.
      // In that case, search forward until we find the first feasible day *within the planning range*.
      let finalCandidates = candidates;
      if (finalCandidates.length === 0 && windowEnd === deadlineDate) {
        const forwardDays = listDateIdsInclusive(addDays(deadlineDate, 1, timeZone), args.endDateId, timeZone);
        const firstFeasible = forwardDays.find((d) => isDateAllowedByHardConstraints(task.constraints ?? undefined, d, timeZone));
        if (firstFeasible) finalCandidates = [firstFeasible];
      }

      if (finalCandidates.length === 0) {
        // Not schedulable in this planning range. Fine; it will appear when the range includes a feasible day.
        continue;
      }

      occurrences.push({
        wheel,
        item,
        task,
        idealDate,
        deadlineDate,
        candidateDates: finalCandidates,
      });
    }
  }

  // Least-flexible first, then earliest deadline.
  occurrences.sort((a, b) => {
    const flex = a.candidateDates.length - b.candidateDates.length;
    if (flex !== 0) return flex;
    return diffDays(a.deadlineDate, b.deadlineDate);
  });

  const plan: PlannedWheelTask[] = [];

  for (const occ of occurrences) {
    const cap = workload.getDynamicCapacityMinutes();

    // Prefer nearest to ideal, but avoid overload unless approaching deadline.
    const preferred = nearestDateByAbsDiff(occ.idealDate, occ.candidateDates);

    let best = preferred;
    let bestCost = Number.POSITIVE_INFINITY;

    for (const cand of occ.candidateDates) {
      const projected = workload.getMinutes(cand) + occ.task.estimatedMinutes;

      const daysUntilDeadline = diffDays(cand, occ.deadlineDate); // deadline - cand (positive if before deadline)
      const deadlinePressure = daysUntilDeadline <= 0 ? 0 : Math.min(1, 3 / (daysUntilDeadline + 1)); // ramps up near deadline

      const overload = Math.max(0, projected - cap);
      const overloadPenalty = overload === 0 ? 0 : overload * overload;

      const distPenalty = Math.abs(diffDays(cand, occ.idealDate)) * 4; // strong preference toward average cadence
      const wheelCount = workload.getWheelCount(cand, occ.wheel.id);
      const wheelLimitPenalty =
        wheelCount >= occ.wheel.maxNewTasksPerDay && daysUntilDeadline > 0 ? 10_000 : 0;

      const softPenalty = softConstraintPenalty(occ.task.constraints ?? undefined, cand, DEFAULT_TIME_ZONE);

      // If we're near deadline, we de-emphasize overload avoidance (can't miss tasks).
      const cost =
        distPenalty +
        wheelLimitPenalty +
        softPenalty +
        overloadPenalty * (1 - deadlinePressure);

      if (cost < bestCost) {
        best = cand;
        bestCost = cost;
      }
    }

    plan.push({
      dateId: best,
      wheelId: occ.wheel.id,
      wheelItemId: occ.item.id,
      taskKey: occ.item.taskKey,
    });

    workload.addMinutes(best, occ.task.estimatedMinutes);
    workload.addWheelCount(best, occ.wheel.id, 1);
  }

  return plan;
}

src/planner/dayPlan.ts:
import type { PrismaClient } from "../generated/prisma/client.js";
import type { DayContextRow, HouseholdDisruptionRow, PersonRow } from "./types.js";
import { assertIsoDate, addDaysIso, monthNumberFromIso, weekdayFromIso } from "./dateUtils.js";
import { evaluateTaskEligibility } from "./eligibility.js";
import type { TaskConstraintRecord } from "./constraints.js";
import { isTaskDue, computeWeekWindow } from "./schedule.js";
import type { TaskScheduleRecord, ScheduleStats } from "./schedule.js";
import { chooseEitherAssignee, getAssignedCountsForDate } from "./assignment.js";
import { ensureWheelTasksScheduled } from "./wheels.js";

import { loadTaskDependenciesForInstances, applyBlockedByToInstances, sortTasksByDependencies } from "./dependencies.js";

export type SegmentPlanResult = {
  segment: "MORNING" | "LUNCH" | "NIGHT" | "ANY";
  tasks: any[];
  totalMinutes: number;
};

export type DayPlanResult = {
  date: string;
  segments: SegmentPlanResult[];
  carryovers: any[];
  dayContexts: DayContextRow[];
  disruption: HouseholdDisruptionRow;
  debugTrace: string[];
};

const HOUSEHOLD_KEY = "HOUSEHOLD";

function isoLt(a: string, b: string): boolean {
  return a < b;
}

function defaultDisruption(date: string): HouseholdDisruptionRow {
  return {
    date,
    morningAvailable: true,
    lunchAvailable: true,
    nightAvailable: true,
    reason: null,
    updatedAt: new Date(),
  };
}

const wheelLinksIncludeDeep: any = {
  include: {
    wheel: true,
    wheelItem: {
      include: {
        taskDefinition: true,
      },
    },
  },
  orderBy: { createdAt: "asc" },
};

async function ensurePeople(prisma: PrismaClient): Promise<{ scott: PersonRow; ashley: PersonRow; debug: string[] }> {
  const debug: string[] = [];

  const [scott, ashley] = await Promise.all([
    prisma.person.upsert({ where: { name: "Scott" }, update: {}, create: { name: "Scott" } }),
    prisma.person.upsert({ where: { name: "Ashley" }, update: {}, create: { name: "Ashley" } }),
  ]);

  debug.push(`People ensured: Scott=${scott.id}, Ashley=${ashley.id}`);
  return { scott, ashley, debug };
}

async function ensureDayContexts(
  prisma: PrismaClient,
  date: string,
  people: PersonRow[]
): Promise<{ dayContexts: DayContextRow[]; debug: string[] }> {
  const debug: string[] = [];

  const existing = await prisma.dayContext.findMany({
    where: { date, personId: { in: people.map((p) => p.id) } },
    include: { person: true },
    orderBy: { person: { name: "asc" } },
  });

  const existingByPersonId = new Map(existing.map((dc) => [dc.personId, dc]));

  for (const person of people) {
    if (existingByPersonId.has(person.id)) continue;

    const last = await prisma.dayContext.findFirst({
      where: { personId: person.id, date: { lt: date } },
      orderBy: { date: "desc" },
    });

    const kind = ((last?.kind ?? "WORK") as DayContextRow["kind"]) ?? "WORK";

    const created = await prisma.dayContext.create({
      data: { date, personId: person.id, kind, modifier: "NORMAL" },
      include: { person: true },
    });

    debug.push(`Created DayContext for ${person.name} on ${date}: kind=${created.kind}, modifier=${created.modifier}`);
    existingByPersonId.set(person.id, created);
  }

  const dayContexts = Array.from(existingByPersonId.values())
    .map((dc) => ({
      id: dc.id,
      date: dc.date,
      kind: dc.kind as DayContextRow["kind"],
      modifier: dc.modifier as DayContextRow["modifier"],
      person: { id: dc.person.id, name: dc.person.name },
    }))
    .sort((a, b) => a.person.name.localeCompare(b.person.name));

  return { dayContexts, debug };
}

async function ensureDisruption(prisma: PrismaClient, date: string): Promise<{ disruption: HouseholdDisruptionRow; debug: string[] }> {
  const debug: string[] = [];
  const existing = await prisma.householdDisruption.findUnique({ where: { date } });

  if (existing) {
    return {
      disruption: {
        date: existing.date,
        morningAvailable: existing.morningAvailable,
        lunchAvailable: existing.lunchAvailable,
        nightAvailable: existing.nightAvailable,
        reason: existing.reason,
        updatedAt: existing.updatedAt,
      },
      debug,
    };
  }

  const created = await prisma.householdDisruption.create({
    data: { date, morningAvailable: true, lunchAvailable: true, nightAvailable: true, reason: null },
  });

  debug.push(`Created HouseholdDisruption row for ${date} (all available).`);
  return {
    disruption: {
      date: created.date,
      morningAvailable: created.morningAvailable,
      lunchAvailable: created.lunchAvailable,
      nightAvailable: created.nightAvailable,
      reason: created.reason,
      updatedAt: created.updatedAt,
    },
    debug,
  };
}

function toConstraintRecords(constraints: Array<{ id: string; kind: any; strength: any; params: any; order: number }>): TaskConstraintRecord[] {
  return constraints.map((c) => ({
    id: c.id,
    kind: String(c.kind) as any,
    strength: String(c.strength) as any,
    params: c.params,
    order: c.order ?? 0,
  }));
}

function scheduleFromDb(dbSchedule: any | null): TaskScheduleRecord {
  if (!dbSchedule) {
    return {
      kind: "DAILY",
      intervalDays: null,
      anchor: null,
      timesPerWeek: null,
      weekStartsOn: null,
    };
  }

  return {
    kind: String(dbSchedule.kind) as any,
    intervalDays: dbSchedule.intervalDays ?? null,
    anchor: (dbSchedule.anchor ? String(dbSchedule.anchor) : null) as any,
    timesPerWeek: dbSchedule.timesPerWeek ?? null,
    weekStartsOn: (dbSchedule.weekStartsOn ? String(dbSchedule.weekStartsOn) : null) as any,
  };
}

function priorityWeight(p: string): number {
  switch (p) {
    case "ESSENTIAL":
      return 0;
    case "IMPORTANT":
      return 1;
    case "OPTIONAL":
      return 2;
    default:
      return 9;
  }
}

function segmentOrder(s: string): number {
  switch (s) {
    case "MORNING":
      return 0;
    case "LUNCH":
      return 1;
    case "NIGHT":
      return 2;
    case "ANY":
      return 3;
    default:
      return 9;
  }
}

type StatsKey = string;
function statsKey(taskDefinitionId: string, scope: string): StatsKey {
  return `${taskDefinitionId}:${scope}`;
}

function scheduleScopeForTaskDef(td: { participants: string; together: boolean }, scott: PersonRow, ashley: PersonRow): Array<{ scope: string; assignedToId: string | null }> {
  if (td.participants === "SCOTT") return [{ scope: scott.id, assignedToId: scott.id }];
  if (td.participants === "ASHLEY") return [{ scope: ashley.id, assignedToId: ashley.id }];

  if (td.participants === "BOTH") {
    if (td.together) return [{ scope: HOUSEHOLD_KEY, assignedToId: null }];
    return [
      { scope: scott.id, assignedToId: scott.id },
      { scope: ashley.id, assignedToId: ashley.id },
    ];
  }

  return [{ scope: HOUSEHOLD_KEY, assignedToId: null }];
}

async function computeScheduleStats(
  prisma: PrismaClient,
  date: string,
  scott: PersonRow,
  ashley: PersonRow,
  taskDefs: Array<{ id: string; participants: any; together: boolean; schedule: any | null }>
): Promise<Map<StatsKey, ScheduleStats>> {
  const stats = new Map<StatsKey, ScheduleStats>();

  const intervalTaskIds = new Set<string>();
  const timesPerWeekTaskIdsByWeekStart = new Map<string, Set<string>>();

  for (const td of taskDefs) {
    const s = scheduleFromDb(td.schedule);
    const scopes = scheduleScopeForTaskDef({ participants: String(td.participants), together: !!td.together }, scott, ashley);

    for (const scope of scopes) {
      stats.set(statsKey(td.id, scope.scope), {});
    }

    if (s.kind === "INTERVAL_DAYS") intervalTaskIds.add(td.id);
    if (s.kind === "TIMES_PER_WEEK") {
      const weekStartOn = String(s.weekStartsOn ?? "MON");
      if (!timesPerWeekTaskIdsByWeekStart.has(weekStartOn)) timesPerWeekTaskIdsByWeekStart.set(weekStartOn, new Set());
      timesPerWeekTaskIdsByWeekStart.get(weekStartOn)!.add(td.id);
    }
  }

  if (intervalTaskIds.size > 0) {
    const done = await prisma.taskInstance.findMany({
      where: { taskDefinitionId: { in: Array.from(intervalTaskIds) }, status: "DONE", completedAt: { not: null } },
      select: { taskDefinitionId: true, assignedToId: true, completedAt: true, taskDefinition: { select: { participants: true, together: true } } },
      orderBy: [{ completedAt: "desc" }],
    });

    const seen = new Set<string>();
    for (const row of done) {
      const participants = String(row.taskDefinition.participants);
      const together = !!row.taskDefinition.together;

      let scope = HOUSEHOLD_KEY;
      if (participants === "SCOTT" || participants === "ASHLEY") scope = String(row.assignedToId ?? "");
      else if (participants === "BOTH" && !together) scope = String(row.assignedToId ?? "");
      else scope = HOUSEHOLD_KEY;

      if (!scope) continue;

      const k = statsKey(row.taskDefinitionId, scope);
      if (seen.has(k)) continue;
      seen.add(k);

      const iso = (row.completedAt as Date).toISOString().slice(0, 10);
      stats.set(k, { ...(stats.get(k) ?? {}), lastCompletedDateIso: iso });
    }
  }

  for (const [weekStartsOn, idSet] of timesPerWeekTaskIdsByWeekStart.entries()) {
    const ids = Array.from(idSet);
    const { weekStartIso, weekEndIso } = computeWeekWindow(date, weekStartsOn as any);

    const done = await prisma.taskInstance.findMany({
      where: {
        taskDefinitionId: { in: ids },
        status: "DONE",
        date: { gte: weekStartIso, lte: weekEndIso },
      },
      select: { taskDefinitionId: true, assignedToId: true, taskDefinition: { select: { participants: true, together: true } } },
    });

    const counts = new Map<string, number>();

    for (const row of done) {
      const participants = String(row.taskDefinition.participants);
      const together = !!row.taskDefinition.together;

      let scope = HOUSEHOLD_KEY;
      if (participants === "SCOTT" || participants === "ASHLEY") scope = String(row.assignedToId ?? "");
      else if (participants === "BOTH" && !together) scope = String(row.assignedToId ?? "");
      else scope = HOUSEHOLD_KEY;

      if (!scope) continue;

      const k = statsKey(row.taskDefinitionId, scope);
      counts.set(k, (counts.get(k) ?? 0) + 1);
    }

    for (const id of ids) {
      const fakeTd = taskDefs.find((t) => t.id === id);
      if (!fakeTd) continue;
      const scopes = scheduleScopeForTaskDef({ participants: String(fakeTd.participants), together: !!fakeTd.together }, scott, ashley);
      for (const sc of scopes) {
        const k = statsKey(id, sc.scope);
        stats.set(k, { ...(stats.get(k) ?? {}), completionsThisWeek: counts.get(k) ?? 0 });
      }
    }
  }

  return stats;
}

async function activateDueSnoozes(prisma: PrismaClient, asOfDate: string): Promise<string[]> {
  const debug: string[] = [];

  const updated = await prisma.taskInstance.updateMany({
    where: {
      status: "DEFERRED",
      snoozedUntilDate: { lte: asOfDate },
    },
    data: {
      status: "TODO",
      snoozedUntilDate: null,
      systemReason: "Auto-activated from snooze",
    },
  });

  if (updated.count > 0) debug.push(`Activated ${updated.count} snoozed tasks as-of ${asOfDate}.`);
  return debug;
}

async function autoSkipStaleSkippables(prisma: PrismaClient, asOfDate: string): Promise<string[]> {
  const debug: string[] = [];

  // IMPORTANT: Do NOT auto-skip wheel tasks. Wheel obligations must not be “lost” by time passing.
  const stale = await prisma.taskInstance.findMany({
    where: {
      date: { lt: asOfDate },
      status: "TODO",
      snoozedUntilDate: null,
      rolledIntoTaskInstanceId: null,
      wheelLinks: { none: {} },
      taskDefinition: { skippable: true },
    },
    select: { id: true, date: true },
  });

  for (const inst of stale) {
    await prisma.taskInstance.update({
      where: { id: inst.id },
      data: { status: "SKIPPED", systemReason: "Auto-skipped because date passed", completedAt: null },
    });
  }

  if (stale.length > 0) debug.push(`Auto-skipped stale skippables as-of ${asOfDate}: ${stale.length}`);
  return debug;
}

type InstanceSpec = {
  kind: "HOUSEHOLD" | "PERSON";
  assignedToId: string | null;
  sourceKey: string;
  scopeKey: string;
};

function buildInstanceSpecsForTask(td: { id: string; participants: any; together: boolean }, people: { scott: PersonRow; ashley: PersonRow }): InstanceSpec[] {
  const participants = String(td.participants);

  if (participants === "SCOTT") {
    return [{ kind: "PERSON", assignedToId: people.scott.id, sourceKey: `BASE:${td.id}`, scopeKey: people.scott.id }];
  }
  if (participants === "ASHLEY") {
    return [{ kind: "PERSON", assignedToId: people.ashley.id, sourceKey: `BASE:${td.id}`, scopeKey: people.ashley.id }];
  }

  if (participants === "BOTH") {
    if (td.together) {
      return [{ kind: "HOUSEHOLD", assignedToId: null, sourceKey: `BASE:${td.id}`, scopeKey: HOUSEHOLD_KEY }];
    }
    return [
      { kind: "PERSON", assignedToId: people.scott.id, sourceKey: `BASE:${td.id}:SCOTT`, scopeKey: people.scott.id },
      { kind: "PERSON", assignedToId: people.ashley.id, sourceKey: `BASE:${td.id}:ASHLEY`, scopeKey: people.ashley.id },
    ];
  }

  return [{ kind: "HOUSEHOLD", assignedToId: null, sourceKey: `BASE:${td.id}`, scopeKey: HOUSEHOLD_KEY }];
}

async function ensureBaseTasks(
  prisma: PrismaClient,
  ctx: {
    date: string;
    asOfDate: string;
    dayContexts: DayContextRow[];
    disruption: HouseholdDisruptionRow;
    scott: PersonRow;
    ashley: PersonRow;
    overwriteAssignments: boolean;
  },
  debug: string[]
): Promise<void> {
  const baseTaskDefs = await prisma.taskDefinition.findMany({
    where: { enabled: true, wheelItems: { none: {} } },
    include: { schedule: true, constraints: true },
    orderBy: { title: "asc" },
  });

  debug.push(`Enabled base TaskDefinitions: ${baseTaskDefs.length}`);

  const scheduleStats = await computeScheduleStats(prisma, ctx.date, ctx.scott, ctx.ashley, baseTaskDefs);

  const assignedCounts = await getAssignedCountsForDate(prisma, ctx.date);

  const openCarryovers = await prisma.taskInstance.findMany({
    where: {
      date: { lt: ctx.date },
      rolledIntoTaskInstanceId: null,
      status: { in: ["TODO", "DEFERRED"] },
      OR: [{ snoozedUntilDate: null }, { snoozedUntilDate: { lte: ctx.date } }],
      taskDefinition: {
        enabled: true,
        wheelItems: { none: {} },
      },
    },
    select: {
      id: true,
      date: true,
      status: true,
      taskDefinitionId: true,
      assignedToId: true,
      snoozedUntilDate: true,
      taskDefinition: { select: { skippable: true, mergeOverdueIntoToday: true, title: true, participants: true, together: true } },
      sourceKey: true,
    },
  });

  const openByKey = new Map<string, typeof openCarryovers[number]>();

  for (const inst of openCarryovers) {
    const participants = String(inst.taskDefinition.participants);
    const together = !!inst.taskDefinition.together;

    let scopeKey = HOUSEHOLD_KEY;
    if (participants === "SCOTT" || participants === "ASHLEY") scopeKey = String(inst.assignedToId ?? "");
    else if (participants === "BOTH" && !together) scopeKey = String(inst.assignedToId ?? "");
    else scopeKey = HOUSEHOLD_KEY;

    if (!scopeKey) continue;
    const key = `${inst.taskDefinitionId}:${scopeKey}`;

    const existing = openByKey.get(key);
    if (!existing || inst.date < existing.date) openByKey.set(key, inst);
  }

  const weekday = weekdayFromIso(ctx.date);
  const month = monthNumberFromIso(ctx.date);

  for (const td of baseTaskDefs) {
    const schedule = scheduleFromDb(td.schedule);

    const specs = buildInstanceSpecsForTask(
      { id: td.id, participants: td.participants, together: !!td.together },
      { scott: ctx.scott, ashley: ctx.ashley }
    );

    for (const spec of specs) {
      const stats = scheduleStats.get(statsKey(td.id, spec.scopeKey)) ?? {};

      const due = isTaskDue(ctx.date, schedule, stats);
      if (!due) continue;

      let desiredAssignedToId: string | null = spec.assignedToId;

      if (String(td.participants) === "EITHER") {
        const choice = await chooseEitherAssignee(prisma, {
          date: ctx.date,
          taskDefinitionId: td.id,
          scott: ctx.scott,
          ashley: ctx.ashley,
          dayContexts: ctx.dayContexts,
          existingAssignedCounts: assignedCounts,
        });
        desiredAssignedToId = choice.personId;
        if (choice.debug) debug.push(`[${td.title}] ${choice.debug}`);
      }

      const constraints = toConstraintRecords(td.constraints);
      const elig = evaluateTaskEligibility(
        {
          id: td.id,
          title: td.title,
          segment: String(td.segment) as any,
          disruptionSensitive: td.disruptionSensitive,
        },
        constraints,
        {
          date: ctx.date,
          weekday,
          month,
          dayContexts: ctx.dayContexts,
          disruption: ctx.disruption,
        }
      );

      const hardFailed = elig.reasons.some((r) => r.startsWith("Requires"));
      if (!elig.eligible && !elig.blockedByDisruption && hardFailed) continue;

      const openKey = `${td.id}:${spec.scopeKey}`;
      const open = openByKey.get(openKey);
      const sourceKey = spec.sourceKey;

      if (open) {
        const isManualSnooze = open.snoozedUntilDate != null || open.status === "DEFERRED";
        const shouldCarry = !open.taskDefinition.skippable || isManualSnooze;

        if (shouldCarry) {
          if (td.mergeOverdueIntoToday) {
            const todayInst = await prisma.taskInstance.upsert({
              where: { date_sourceKey: { date: ctx.date, sourceKey } },
              update: { segment: td.segment },
              create: {
                date: ctx.date,
                segment: td.segment,
                status: "TODO",
                notes: null,
                sourceKey,
                systemReason: `Rolled forward from ${open.date}`,
                snoozedUntilDate: null,
                taskDefinitionId: td.id,
                assignedToId: desiredAssignedToId,
              },
            });

            await prisma.taskInstance.update({
              where: { id: open.id },
              data: {
                rolledIntoTaskInstanceId: todayInst.id,
                status: "DEFERRED",
                systemReason: `Rolled into ${ctx.date}`,
                snoozedUntilDate: null,
              },
            });

            debug.push(`Rolled "${td.title}" (${spec.scopeKey}) from ${open.date} -> ${ctx.date}`);
          } else {
            continue;
          }
        }
      }

      const existing = await prisma.taskInstance.findUnique({
        where: { date_sourceKey: { date: ctx.date, sourceKey } },
        select: { id: true, status: true, assignedToId: true },
      });

      if (!existing) {
        if (elig.blockedByDisruption) {
          if (td.skippable) {
            await prisma.taskInstance.create({
              data: {
                date: ctx.date,
                segment: td.segment,
                status: "SKIPPED",
                notes: null,
                sourceKey,
                systemReason: "Auto-skipped due to disruption",
                snoozedUntilDate: null,
                taskDefinitionId: td.id,
                assignedToId: desiredAssignedToId,
              },
            });
          } else {
            await prisma.taskInstance.create({
              data: {
                date: ctx.date,
                segment: td.segment,
                status: "DEFERRED",
                notes: null,
                sourceKey,
                systemReason: "Auto-deferred due to disruption",
                snoozedUntilDate: addDaysIso(ctx.date, 1),
                taskDefinitionId: td.id,
                assignedToId: desiredAssignedToId,
              },
            });
          }
        } else {
          await prisma.taskInstance.create({
            data: {
              date: ctx.date,
              segment: td.segment,
              status: "TODO",
              notes: null,
              sourceKey,
              systemReason: null,
              snoozedUntilDate: null,
              taskDefinitionId: td.id,
              assignedToId: desiredAssignedToId,
            },
          });
        }
        continue;
      }

      if (existing.status === "DONE" || existing.status === "SKIPPED") continue;

      if (elig.blockedByDisruption) {
        if (td.skippable) {
          await prisma.taskInstance.update({
            where: { id: existing.id },
            data: { status: "SKIPPED", systemReason: "Auto-skipped due to disruption" },
          });
        } else {
          await prisma.taskInstance.update({
            where: { id: existing.id },
            data: {
              status: "DEFERRED",
              snoozedUntilDate: addDaysIso(ctx.date, 1),
              systemReason: "Auto-deferred due to disruption",
            },
          });
        }
        continue;
      }

      if (String(td.participants) === "SCOTT" || String(td.participants) === "ASHLEY") {
        if (existing.assignedToId !== desiredAssignedToId) {
          await prisma.taskInstance.update({ where: { id: existing.id }, data: { assignedToId: desiredAssignedToId } });
        }
      } else if (String(td.participants) === "BOTH") {
        if (td.together) {
          if (existing.assignedToId !== null) {
            await prisma.taskInstance.update({ where: { id: existing.id }, data: { assignedToId: null } });
          }
        } else {
          if (existing.assignedToId !== desiredAssignedToId) {
            await prisma.taskInstance.update({ where: { id: existing.id }, data: { assignedToId: desiredAssignedToId } });
          }
        }
      } else if (String(td.participants) === "EITHER") {
        if (ctx.overwriteAssignments) {
          if (existing.assignedToId !== desiredAssignedToId) {
            await prisma.taskInstance.update({ where: { id: existing.id }, data: { assignedToId: desiredAssignedToId } });
          }
        } else {
          if (existing.assignedToId == null && desiredAssignedToId != null) {
            await prisma.taskInstance.update({ where: { id: existing.id }, data: { assignedToId: desiredAssignedToId } });
          }
        }
      }
    }
  }
}

export async function readDayPlan(prisma: PrismaClient, date: string): Promise<DayPlanResult> {
  assertIsoDate(date);

  const [instances, dayContexts, disruption] = await Promise.all([
    prisma.taskInstance.findMany({
      where: { date },
      include: {
        taskDefinition: true,
        assignedTo: true,
        wheelLinks: wheelLinksIncludeDeep,
      },
    }),
    prisma.dayContext.findMany({
      where: { date },
      include: { person: true },
      orderBy: { person: { name: "asc" } },
    }),
    prisma.householdDisruption.findUnique({ where: { date } }),
  ]);

  const disruptionRow: HouseholdDisruptionRow = disruption
    ? {
      date: disruption.date,
      morningAvailable: disruption.morningAvailable,
      lunchAvailable: disruption.lunchAvailable,
      nightAvailable: disruption.nightAvailable,
      reason: disruption.reason,
      updatedAt: disruption.updatedAt,
    }
    : defaultDisruption(date);

  const dayContextRows: DayContextRow[] = dayContexts.map((dc) => ({
    id: dc.id,
    date: dc.date,
    kind: dc.kind as any,
    modifier: dc.modifier as any,
    person: { id: dc.person.id, name: dc.person.name },
  }));

  const carryovers = await prisma.taskInstance.findMany({
    where: {
      AND: [
        { date: { lt: date } },
        { rolledIntoTaskInstanceId: null },
        { status: { in: ["TODO", "DEFERRED"] } },
        { OR: [{ snoozedUntilDate: null }, { snoozedUntilDate: { lte: date } }] },

        // IMPORTANT UX FIX:
        // - non-skippable tasks carry
        // - snoozed tasks carry
        // - wheel tasks carry (even if skippable) so they don't “disappear”
        { OR: [{ taskDefinition: { skippable: false } }, { snoozedUntilDate: { not: null } }, { wheelLinks: { some: {} } }] },
      ],
    },
    include: {
      taskDefinition: true,
      assignedTo: true,
      wheelLinks: wheelLinksIncludeDeep,
    },
    orderBy: [{ date: "asc" }],
  });

  // --- Dependencies + blockedBy (today tasks + carryovers share the same "board") ---
  const allForDeps = [...instances, ...carryovers];
  const deps = await loadTaskDependenciesForInstances(prisma, allForDeps);
  applyBlockedByToInstances(allForDeps, deps);

  const bySegment = new Map<SegmentPlanResult["segment"], any[]>();
  for (const seg of ["MORNING", "LUNCH", "NIGHT", "ANY"] as const) bySegment.set(seg, []);

  for (const ti of instances) {
    const seg = (ti.segment as any) ?? "ANY";
    bySegment.get(seg)!.push(ti);
  }

  const segments: SegmentPlanResult[] = Array.from(bySegment.entries())
    .map(([segment, tasks]) => {
      const sorted = sortTasksByDependencies(tasks, deps);
      const totalMinutes = sorted.reduce((sum, t) => sum + (t.taskDefinition.estimatedMinutes ?? 0), 0);
      return { segment, tasks: sorted, totalMinutes };
    })
    .sort((a, b) => segmentOrder(a.segment) - segmentOrder(b.segment));

  return {
    date,
    segments,
    carryovers,
    dayContexts: dayContextRows,
    disruption: disruptionRow,
    debugTrace: [],
  };
}

export async function generateDayPlan(
  prisma: PrismaClient,
  opts: { date: string; asOfDate: string; overwriteAssignments: boolean }
): Promise<DayPlanResult> {
  assertIsoDate(opts.date);
  assertIsoDate(opts.asOfDate);

  if (isoLt(opts.date, opts.asOfDate)) {
    throw new Error(`generateDayPlan rejected: planDate=${opts.date} is before asOfDate=${opts.asOfDate}. Past dates are read-only.`);
  }

  const debugTrace: string[] = [];

  const { scott, ashley, debug: peopleDebug } = await ensurePeople(prisma);
  debugTrace.push(...peopleDebug);

  const { dayContexts, debug: dcDebug } = await ensureDayContexts(prisma, opts.date, [scott, ashley]);
  debugTrace.push(...dcDebug);

  const { disruption, debug: disDebug } = await ensureDisruption(prisma, opts.date);
  debugTrace.push(...disDebug);

  debugTrace.push(`Generation semantics: planDate=${opts.date}, asOfDate=${opts.asOfDate}`);

  debugTrace.push(...(await activateDueSnoozes(prisma, opts.asOfDate)));
  debugTrace.push(...(await autoSkipStaleSkippables(prisma, opts.asOfDate)));

  await ensureBaseTasks(
    prisma,
    { date: opts.date, asOfDate: opts.asOfDate, dayContexts, disruption, scott, ashley, overwriteAssignments: opts.overwriteAssignments },
    debugTrace
  );

  const wheelRes = await ensureWheelTasksScheduled(prisma, {
    date: opts.date,
    asOfDate: opts.asOfDate,
    dayContexts,
    disruption,
    scott,
    ashley,
    overwriteAssignments: opts.overwriteAssignments,
  });
  debugTrace.push(...wheelRes.debug);

  const plan = await readDayPlan(prisma, opts.date);
  plan.dayContexts = dayContexts;
  plan.disruption = disruption;
  plan.debugTrace = debugTrace;
  return plan;
}

src/resolvers.ts:
// src/resolvers.ts
import type { GraphQLContext } from "./context.js";

import { JSONScalar, DateTimeScalar } from "./graphql/scalars.js";
import { requireViewer } from "./auth/requireViewer.js";

import { generateDayPlan, readDayPlan } from "./planner/dayPlan.js";
import { filterDayPlanForPerson } from "./planner/visibility.js";

import { assertIsoDate, addDaysIso } from "./planner/dateUtils.js";

import { SYSTEM_TIME_ZONE, todayIso } from "./time/todayIso.js";

import { computeSupplyInsights } from "./supplies/insights.js";

import { loadTaskDependenciesForInstances, applyBlockedByToInstances, dependencyApplies, blocksForDependency } from "./planner/dependencies.js";

import { updateWheelItemStatesForResolvedTaskInstance } from "./planner/wheels.js";

const wheelLinksIncludeDeep: any = {
  include: {
    wheel: true,
    wheelItem: {
      include: {
        taskDefinition: true,
        states: true,
      },
    },
  },
  orderBy: { createdAt: "asc" },
};

function ensureTogetherValid(participants: string, together: boolean): void {
  if (together && participants !== "BOTH") {
    throw new Error(`Invalid task config: together=true is only valid when participants=BOTH (got ${participants}).`);
  }
}

async function assertNoDependencyCycle(tx: any, fromId: string, toId: string): Promise<void> {
  // Adding edge fromId -> toId creates a cycle iff there is already a path toId -> fromId
  const edges = await tx.taskDependency.findMany({
    select: { fromTaskDefinitionId: true, toTaskDefinitionId: true },
  });

  const adj = new Map<string, Set<string>>();
  for (const e of edges) {
    const a = String(e.fromTaskDefinitionId);
    const b = String(e.toTaskDefinitionId);
    if (!adj.has(a)) adj.set(a, new Set());
    adj.get(a)!.add(b);
  }

  const seen = new Set<string>();
  const stack: string[] = [toId];

  while (stack.length) {
    const cur = stack.pop()!;
    if (cur === fromId) {
      throw new Error("Invalid dependency: would create a cycle.");
    }
    if (seen.has(cur)) continue;
    seen.add(cur);

    for (const nxt of adj.get(cur) ?? []) {
      if (!seen.has(nxt)) stack.push(nxt);
    }
  }
}

async function insertWheelItemTask(tx: any, wheelId: string, taskDefinitionId: string, order?: number | null): Promise<any> {
  const n = await tx.wheelItem.count({ where: { wheelId } });

  let insertAt = typeof order === "number" ? order : n;
  if (!Number.isFinite(insertAt)) insertAt = n;
  if (insertAt < 0) throw new Error("wheelOrder must be >= 0.");
  if (insertAt > n) insertAt = n;

  // Shift items >= insertAt up by 1 (descending update avoids unique constraint collisions).
  const items = await tx.wheelItem.findMany({
    where: { wheelId },
    orderBy: { order: "desc" },
    select: { id: true, order: true },
  });

  for (const it of items) {
    if (it.order >= insertAt) {
      await tx.wheelItem.update({ where: { id: it.id }, data: { order: it.order + 1 } });
    }
  }

  return tx.wheelItem.create({
    data: { wheelId, order: insertAt, taskDefinitionId },
    include: { taskDefinition: true, wheel: true, states: true },
  });
}

async function ensureWheelItemStatesForWheelItem(tx: any, wheelItemId: string): Promise<void> {
  // We keep this minimal and robust:
  // - Ensure Scott + Ashley exist
  // - Create a state row for each required scope if missing
  const [scott, ashley] = await Promise.all([
    tx.person.upsert({ where: { name: "Scott" }, update: {}, create: { name: "Scott" } }),
    tx.person.upsert({ where: { name: "Ashley" }, update: {}, create: { name: "Ashley" } }),
  ]);

  const item = await tx.wheelItem.findUnique({
    where: { id: wheelItemId },
    include: { taskDefinition: { include: { constraints: true } }, wheel: true },
  });
  if (!item) return;

  const td = item.taskDefinition;
  const participants = String(td.participants);
  const together = !!td.together;

  const scopes: string[] = [];
  if (participants === "SCOTT") scopes.push(scott.id);
  else if (participants === "ASHLEY") scopes.push(ashley.id);
  else if (participants === "BOTH") {
    if (together) scopes.push("HOUSEHOLD");
    else scopes.push(scott.id, ashley.id);
  } else {
    // EITHER
    scopes.push("HOUSEHOLD");
  }

  const existing = await tx.wheelItemState.findMany({ where: { wheelItemId } });
  const set = new Set(existing.map((s: any) => `${s.wheelItemId}:${s.scopeKey}`));

  const today = todayIso(SYSTEM_TIME_ZONE);

  for (const scopeKey of scopes) {
    const key = `${wheelItemId}:${scopeKey}`;
    if (set.has(key)) continue;

    await tx.wheelItemState.create({
      data: {
        wheelItemId,
        scopeKey,
        nextDueDate: today,
        anchor: "FIXED",
        lastCompletedAt: null,
      },
    });
  }
}

export const resolvers = {
  JSON: JSONScalar,
  DateTime: DateTimeScalar,

  Query: {
    health: () => "ok",

    systemInfo: () => ({
      timeZone: SYSTEM_TIME_ZONE,
      todayIso: todayIso(SYSTEM_TIME_ZONE),
    }),

    me: async (_: unknown, __: unknown, ctx: GraphQLContext) => {
      if (!ctx.viewer) return null;
      return {
        role: ctx.viewer.role,
        person: { id: ctx.viewer.personId, name: ctx.viewer.name },
      };
    },

    people: async (_: unknown, __: unknown, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.person.findMany({ orderBy: { name: "asc" } });
    },

    taskDefinitions: async (_: unknown, args: { enabledOnly?: boolean }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.taskDefinition.findMany({
        where: args.enabledOnly ? { enabled: true } : undefined,
        include: {
          schedule: true,
          constraints: true,
          dependenciesFrom: {
            include: { fromTaskDefinition: true, toTaskDefinition: true },
            orderBy: [{ order: "asc" }, { createdAt: "asc" }],
          },
        },
        orderBy: { title: "asc" },
      });
    },

    taskInstances: async (_: unknown, args: { date: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      assertIsoDate(args.date);

      const rows = await ctx.prisma.taskInstance.findMany({
        where: { date: args.date },
        include: {
          taskDefinition: true,
          assignedTo: true,
          wheelLinks: wheelLinksIncludeDeep,
        },
        orderBy: [{ segment: "asc" }, { id: "asc" }],
      });

      const deps = await loadTaskDependenciesForInstances(ctx.prisma as any, rows as any[]);
      applyBlockedByToInstances(rows as any[], deps);

      return rows;
    },

    dayContexts: async (_: unknown, args: { date: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      assertIsoDate(args.date);

      return ctx.prisma.dayContext.findMany({
        where: { date: args.date },
        include: { person: true },
        orderBy: { person: { name: "asc" } },
      });
    },

    disruption: async (_: unknown, args: { date: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      assertIsoDate(args.date);

      return ctx.prisma.householdDisruption.findUnique({ where: { date: args.date } });
    },

    dayPlan: async (_: unknown, args: { date: string; personId?: string | null }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      assertIsoDate(args.date);

      const plan = await readDayPlan(ctx.prisma, args.date);
      if (args.personId) {
        return filterDayPlanForPerson(plan, args.personId);
      }
      return plan;
    },

    myDayPlan: async (_: unknown, args: { date: string }, ctx: GraphQLContext) => {
      const viewer = requireViewer(ctx);
      assertIsoDate(args.date);

      const plan = await readDayPlan(ctx.prisma, args.date);
      return filterDayPlanForPerson(plan, viewer.personId);
    },

    wheels: async (_: unknown, __: unknown, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.rotationWheel.findMany({
        orderBy: { name: "asc" },
        include: {
          items: {
            orderBy: { order: "asc" },
            include: {
              taskDefinition: true,
              states: true,
            },
          },
        },
      });
    },

    wheel: async (_: unknown, args: { id: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.rotationWheel.findUnique({
        where: { id: args.id },
        include: {
          items: {
            orderBy: { order: "asc" },
            include: {
              taskDefinition: true,
              states: true,
            },
          },
        },
      });
    },

    supplies: async (_: unknown, args: { includeArchived?: boolean; needsSoonOnly?: boolean }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const includeArchived = args.includeArchived ?? false;
      const needsSoonOnly = args.needsSoonOnly ?? false;

      return ctx.prisma.supplyItem.findMany({
        where: {
          ...(includeArchived ? {} : { archived: false }),
          ...(needsSoonOnly ? { needSoon: true } : {}),
        },
        orderBy: [{ priority: "desc" }, { name: "asc" }],
      });
    },

    supply: async (_: unknown, args: { id: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.supplyItem.findUnique({ where: { id: args.id } });
    },
  },

  Mutation: {
    createPerson: async (_: unknown, args: { name: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.person.create({ data: { name: args.name } });
    },

    createTaskDefinition: async (_: unknown, args: { input: any }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const input = args.input;
      const participants = String(input.participants);
      const together = Boolean(input.together ?? false);
      ensureTogetherValid(participants, together);

      return ctx.prisma.taskDefinition.create({
        data: {
          title: input.title,
          segment: input.segment,
          participants: input.participants,
          estimatedMinutes: input.estimatedMinutes ?? 5,
          priority: input.priority ?? "IMPORTANT",
          enabled: true,

          together,

          skippable: input.skippable ?? true,
          disruptionSensitive: input.disruptionSensitive ?? true,
          mergeOverdueIntoToday: input.mergeOverdueIntoToday ?? false,
        },
      });
    },

    createTaskDefinitionFull: async (_: unknown, args: { input: any }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const input = args.input;

      const participants = String(input.participants);
      const together = Boolean(input.together ?? false);
      ensureTogetherValid(participants, together);

      return ctx.prisma.$transaction(async (tx) => {
        const td = await tx.taskDefinition.create({
          data: {
            title: input.title,
            segment: input.segment,
            participants: input.participants,
            estimatedMinutes: input.estimatedMinutes ?? 5,
            priority: input.priority ?? "IMPORTANT",
            enabled: input.enabled ?? true,

            together,

            skippable: input.skippable ?? true,
            disruptionSensitive: input.disruptionSensitive ?? true,
            mergeOverdueIntoToday: input.mergeOverdueIntoToday ?? false,
          },
          select: { id: true },
        });

        if (input.schedule) {
          await tx.taskSchedule.create({
            data: {
              taskDefinitionId: td.id,
              kind: input.schedule.kind,
              intervalDays: input.schedule.intervalDays ?? null,
              anchor: input.schedule.anchor ?? "COMPLETION",
              timesPerWeek: input.schedule.timesPerWeek ?? null,
              weekStartsOn: input.schedule.weekStartsOn ?? "MON",
            },
          });
        }

        const constraints: any[] = Array.isArray(input.constraints) ? input.constraints : [];
        if (constraints.length > 0) {
          for (let i = 0; i < constraints.length; i++) {
            const c = constraints[i];
            await tx.taskConstraint.create({
              data: {
                taskDefinitionId: td.id,
                kind: c.kind,
                strength: c.strength ?? "HARD",
                params: c.params,
                order: typeof c.order === "number" ? c.order : i,
              },
            });
          }
        }

        if (input.addToWheelId) {
          const wi = await insertWheelItemTask(tx, input.addToWheelId, td.id, input.wheelOrder ?? null);
          await ensureWheelItemStatesForWheelItem(tx, wi.id);
        }

        return tx.taskDefinition.findUnique({
          where: { id: td.id },
          include: { schedule: true, constraints: true },
        });
      });
    },

    updateTaskDefinition: async (_: unknown, args: { input: any }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const input = args.input;
      const id = String(input.id);

      const existing = await ctx.prisma.taskDefinition.findUnique({
        where: { id },
        select: { participants: true, together: true },
      });
      if (!existing) throw new Error("TaskDefinition not found.");

      const participants = String(input.participants ?? existing.participants);
      const together = input.together == null ? Boolean(existing.together) : Boolean(input.together);

      ensureTogetherValid(participants, together);

      const data: any = {};
      if (input.title !== undefined) data.title = input.title;
      if (input.segment !== undefined) data.segment = input.segment;
      if (input.participants !== undefined) data.participants = input.participants;
      if (input.estimatedMinutes !== undefined) data.estimatedMinutes = input.estimatedMinutes;
      if (input.priority !== undefined) data.priority = input.priority;
      if (input.enabled !== undefined) data.enabled = input.enabled;

      if (input.together !== undefined) data.together = Boolean(input.together);

      if (input.skippable !== undefined) data.skippable = Boolean(input.skippable);
      if (input.disruptionSensitive !== undefined) data.disruptionSensitive = Boolean(input.disruptionSensitive);
      if (input.mergeOverdueIntoToday !== undefined) data.mergeOverdueIntoToday = Boolean(input.mergeOverdueIntoToday);

      return ctx.prisma.taskDefinition.update({
        where: { id },
        data,
      });
    },

    upsertTaskSchedule: async (_: unknown, args: { input: any }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const input = args.input;
      return ctx.prisma.taskSchedule.upsert({
        where: { taskDefinitionId: input.taskDefinitionId },
        update: {
          kind: input.kind,
          intervalDays: input.intervalDays ?? null,
          anchor: input.anchor ?? "COMPLETION",
          timesPerWeek: input.timesPerWeek ?? null,
          weekStartsOn: input.weekStartsOn ?? "MON",
        },
        create: {
          taskDefinitionId: input.taskDefinitionId,
          kind: input.kind,
          intervalDays: input.intervalDays ?? null,
          anchor: input.anchor ?? "COMPLETION",
          timesPerWeek: input.timesPerWeek ?? null,
          weekStartsOn: input.weekStartsOn ?? "MON",
        },
      });
    },

    deleteTaskSchedule: async (_: unknown, args: { taskDefinitionId: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      await ctx.prisma.taskSchedule.deleteMany({ where: { taskDefinitionId: args.taskDefinitionId } });
      return true;
    },

    addTaskConstraint: async (_: unknown, args: { input: any }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      const input = args.input;

      return ctx.prisma.taskConstraint.create({
        data: {
          taskDefinitionId: input.taskDefinitionId,
          kind: input.kind,
          strength: input.strength ?? "HARD",
          params: input.params,
          order: input.order ?? 0,
        },
      });
    },

    updateTaskConstraint: async (_: unknown, args: { input: any }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      const input = args.input;
      const { id, ...rest } = input;

      return ctx.prisma.taskConstraint.update({
        where: { id },
        data: rest,
      });
    },

    deleteTaskConstraint: async (_: unknown, args: { id: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      await ctx.prisma.taskConstraint.delete({ where: { id: args.id } });
      return true;
    },

    addTaskDependency: async (_: unknown, args: { input: any }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const input = args.input;
      const fromTaskDefinitionId = String(input.fromTaskDefinitionId);
      const toTaskDefinitionId = String(input.toTaskDefinitionId);

      if (!fromTaskDefinitionId || !toTaskDefinitionId) throw new Error("Missing task definition IDs.");
      if (fromTaskDefinitionId === toTaskDefinitionId) throw new Error("Invalid dependency: cannot depend on itself.");

      return ctx.prisma.$transaction(async (tx) => {
        const [fromTd, toTd] = await Promise.all([
          tx.taskDefinition.findUnique({ where: { id: fromTaskDefinitionId }, select: { id: true } }),
          tx.taskDefinition.findUnique({ where: { id: toTaskDefinitionId }, select: { id: true } }),
        ]);
        if (!fromTd) throw new Error("fromTaskDefinitionId not found.");
        if (!toTd) throw new Error("toTaskDefinitionId not found.");

        await assertNoDependencyCycle(tx, fromTaskDefinitionId, toTaskDefinitionId);

        return tx.taskDependency.create({
          data: {
            fromTaskDefinitionId,
            toTaskDefinitionId,
            strength: input.strength ?? "HARD",
            when: input.when ?? "IF_PREREQ_NOT_LATER",
            scope: input.scope ?? "SAME_ASSIGNEE",
            order: typeof input.order === "number" ? input.order : 0,
          },
          include: { fromTaskDefinition: true, toTaskDefinition: true },
        });
      });
    },

    updateTaskDependency: async (_: unknown, args: { input: any }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      const input = args.input;

      return ctx.prisma.taskDependency.update({
        where: { id: String(input.id) },
        data: {
          strength: input.strength ?? undefined,
          when: input.when ?? undefined,
          scope: input.scope ?? undefined,
          order: typeof input.order === "number" ? input.order : undefined,
        },
        include: { fromTaskDefinition: true, toTaskDefinition: true },
      });
    },

    deleteTaskDependency: async (_: unknown, args: { id: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      await ctx.prisma.taskDependency.delete({ where: { id: args.id } });
      return true;
    },

    upsertDayContext: async (_: unknown, args: { input: any }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      const { date, personId, kind, modifier } = args.input;
      assertIsoDate(date);

      return ctx.prisma.dayContext.upsert({
        where: { date_personId: { date, personId } },
        update: { kind, modifier },
        create: { date, personId, kind, modifier },
        include: { person: true },
      });
    },

    setDisruption: async (_: unknown, args: { input: any }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      const { date, morningAvailable, lunchAvailable, nightAvailable, reason } = args.input;
      assertIsoDate(date);

      return ctx.prisma.householdDisruption.upsert({
        where: { date },
        update: { morningAvailable, lunchAvailable, nightAvailable, reason: reason ?? null },
        create: { date, morningAvailable, lunchAvailable, nightAvailable, reason: reason ?? null },
      });
    },

    generateDayPlan: async (_: unknown, args: { date: string; asOfDate?: string | null; overwriteAssignments?: boolean }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      assertIsoDate(args.date);

      const asOfDate = args.asOfDate ?? todayIso(SYSTEM_TIME_ZONE);
      assertIsoDate(asOfDate);

      return generateDayPlan(ctx.prisma, {
        date: args.date,
        asOfDate,
        overwriteAssignments: args.overwriteAssignments ?? false,
      });
    },

    createTaskInstance: async (_: unknown, args: any, ctx: GraphQLContext) => {
      requireViewer(ctx);
      assertIsoDate(args.date);

      return ctx.prisma.taskInstance.create({
        data: {
          date: args.date,
          segment: args.segment,
          taskDefinitionId: args.taskDefinitionId,
          assignedToId: args.assignedToId ?? null,
          notes: args.notes ?? null,
          sourceKey: args.sourceKey ?? null,
        },
        include: { taskDefinition: true, assignedTo: true, wheelLinks: wheelLinksIncludeDeep },
      });
    },

    completeTaskInstance: async (_: unknown, args: { taskInstanceId: string; personId?: string; notes?: string }, ctx: GraphQLContext) => {
      const viewer = requireViewer(ctx);

      return ctx.prisma.$transaction(async (tx) => {
        const existing = await tx.taskInstance.findUnique({
          where: { id: args.taskInstanceId },
          select: {
            id: true,
            date: true,
            segment: true,
            status: true,
            assignedToId: true,
            taskDefinitionId: true,
          },
        });
        if (!existing) throw new Error("TaskInstance not found.");

        const hardDeps = await tx.taskDependency.findMany({
          where: { fromTaskDefinitionId: existing.taskDefinitionId, strength: "HARD" },
          orderBy: [{ order: "asc" }, { createdAt: "asc" }],
        });

        if (hardDeps.length > 0) {
          const activeDateIso = todayIso(SYSTEM_TIME_ZONE);
          const prereqIds = hardDeps.map((d: any) => String(d.toTaskDefinitionId));

          const prereqs = await tx.taskInstance.findMany({
            where: {
              taskDefinitionId: { in: prereqIds },
              status: "TODO",
              rolledIntoTaskInstanceId: null,
              date: { lte: activeDateIso },
            },
            select: {
              id: true,
              segment: true,
              status: true,
              assignedToId: true,
              taskDefinitionId: true,
              taskDefinition: { select: { title: true } },
            },
          });

          const blockingTitles: string[] = [];
          for (const dep of hardDeps) {
            const toId = String(dep.toTaskDefinitionId);
            const candidates = prereqs.filter((p) => String(p.taskDefinitionId) === toId);

            for (const p of candidates) {
              if (!dependencyApplies(dep as any, existing as any, p as any)) continue;
              if (!blocksForDependency(p.status as any)) continue;

              blockingTitles.push(String(p.taskDefinition?.title ?? toId));
            }
          }

          if (blockingTitles.length > 0) {
            const uniq: string[] = [];
            for (const t of blockingTitles) if (!uniq.includes(t)) uniq.push(t);

            throw new Error(`BLOCKED. Complete prerequisites first: ${uniq.join(", ")}`);
          }
        }

        const updated = await tx.taskInstance.update({
          where: { id: args.taskInstanceId },
          data: {
            status: "DONE",
            completedAt: new Date(),
            snoozedUntilDate: null,
            completion: {
              upsert: {
                create: {
                  personId: args.personId ?? viewer.personId,
                  notes: args.notes ?? null,
                  completedAt: new Date(),
                },
                update: {
                  personId: args.personId ?? viewer.personId,
                  notes: args.notes ?? null,
                  completedAt: new Date(),
                },
              },
            },
          },
          include: { taskDefinition: true, assignedTo: true, wheelLinks: wheelLinksIncludeDeep },
        });

        const resolvedAtIso = todayIso(SYSTEM_TIME_ZONE);
        const wheelDebug = await updateWheelItemStatesForResolvedTaskInstance(tx as any, { taskInstanceId: updated.id, resolvedAtIso });

        return {
          ...updated,
          systemReason: updated.systemReason,
          _wheelDebug: wheelDebug,
        };
      });
    },

    skipTaskInstance: async (_: unknown, args: { taskInstanceId: string; reason?: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      return ctx.prisma.$transaction(async (tx) => {
        const inst = await tx.taskInstance.findUnique({
          where: { id: args.taskInstanceId },
          include: { taskDefinition: true, assignedTo: true, wheelLinks: true },
        });
        if (!inst) throw new Error("TaskInstance not found");

        const hasWheel = (inst.wheelLinks ?? []).length > 0;

        if (hasWheel) {
          // Wheel tasks are obligations; “skip” means “not today” => defer.
          const today = todayIso(SYSTEM_TIME_ZONE);
          const until = addDaysIso(today, 1);

          return tx.taskInstance.update({
            where: { id: inst.id },
            data: {
              status: "DEFERRED",
              snoozedUntilDate: until,
              systemReason: args.reason ? `Deferred (wheel): ${args.reason}` : "Deferred (wheel)",
              completedAt: null,
            },
            include: { taskDefinition: true, assignedTo: true, wheelLinks: wheelLinksIncludeDeep },
          });
        }

        if (!inst.taskDefinition.skippable) {
          const today = todayIso(SYSTEM_TIME_ZONE);
          const until = addDaysIso(today, 1);

          return tx.taskInstance.update({
            where: { id: inst.id },
            data: {
              status: "DEFERRED",
              snoozedUntilDate: until,
              systemReason: args.reason ? `Deferred (non-skippable): ${args.reason}` : "Deferred (non-skippable)",
            },
            include: { taskDefinition: true, assignedTo: true, wheelLinks: wheelLinksIncludeDeep },
          });
        }

        return tx.taskInstance.update({
          where: { id: inst.id },
          data: {
            status: "SKIPPED",
            systemReason: args.reason ?? "Skipped",
            snoozedUntilDate: null,
            completedAt: null,
          },
          include: { taskDefinition: true, assignedTo: true, wheelLinks: wheelLinksIncludeDeep },
        });
      });
    },

    reopenTaskInstance: async (_: unknown, args: { taskInstanceId: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      return ctx.prisma.$transaction(async (tx) => {
        await tx.completionRecord.deleteMany({ where: { taskInstanceId: args.taskInstanceId } });
        return tx.taskInstance.update({
          where: { id: args.taskInstanceId },
          data: { status: "TODO", completedAt: null, systemReason: "Reopened" },
          include: { taskDefinition: true, assignedTo: true, wheelLinks: wheelLinksIncludeDeep },
        });
      });
    },

    snoozeTaskInstance: async (_: unknown, args: { taskInstanceId: string; untilDate: string; reason?: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      assertIsoDate(args.untilDate);

      return ctx.prisma.taskInstance.update({
        where: { id: args.taskInstanceId },
        data: {
          status: "DEFERRED",
          snoozedUntilDate: args.untilDate,
          systemReason: args.reason ? `Snoozed: ${args.reason}` : "Snoozed",
        },
        include: { taskDefinition: true, assignedTo: true, wheelLinks: wheelLinksIncludeDeep },
      });
    },

    updateTaskInstanceNotes: async (_: unknown, args: { taskInstanceId: string; notes?: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      return ctx.prisma.taskInstance.update({
        where: { id: args.taskInstanceId },
        data: { notes: args.notes ?? null },
        include: { taskDefinition: true, assignedTo: true, wheelLinks: wheelLinksIncludeDeep },
      });
    },

    reassignTaskInstance: async (_: unknown, args: { taskInstanceId: string; assignedToId?: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      return ctx.prisma.taskInstance.update({
        where: { id: args.taskInstanceId },
        data: { assignedToId: args.assignedToId ?? null },
        include: { taskDefinition: true, assignedTo: true, wheelLinks: wheelLinksIncludeDeep },
      });
    },

    // ----- Wheel management -----
    createWheel: async (_: unknown, args: any, ctx: GraphQLContext) => {
      requireViewer(ctx);

      return ctx.prisma.rotationWheel.create({
        data: {
          name: args.name,
          cadence: args.cadence,
          enabled: true,
          graceDays: args.graceDays ?? null,
          maxNewTasksPerDay: args.maxNewTasksPerDay ?? 1,
        },
        include: { items: { orderBy: { order: "asc" }, include: { taskDefinition: true, states: true } } },
      });
    },

    renameWheel: async (_: unknown, args: { wheelId: string; name: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.rotationWheel.update({ where: { id: args.wheelId }, data: { name: args.name } });
    },

    setWheelCadence: async (_: unknown, args: any, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.rotationWheel.update({ where: { id: args.wheelId }, data: { cadence: args.cadence } });
    },

    setWheelGraceDays: async (_: unknown, args: { wheelId: string; graceDays: number }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.rotationWheel.update({ where: { id: args.wheelId }, data: { graceDays: args.graceDays } });
    },

    setWheelMaxNewTasksPerDay: async (_: unknown, args: { wheelId: string; maxNewTasksPerDay: number }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.rotationWheel.update({ where: { id: args.wheelId }, data: { maxNewTasksPerDay: args.maxNewTasksPerDay } });
    },

    setWheelEnabled: async (_: unknown, args: { wheelId: string; enabled: boolean }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.rotationWheel.update({ where: { id: args.wheelId }, data: { enabled: args.enabled } });
    },

    addWheelItemTask: async (_: unknown, args: any, ctx: GraphQLContext) => {
      requireViewer(ctx);

      return ctx.prisma.$transaction(async (tx) => {
        const wi = await insertWheelItemTask(tx, args.wheelId, args.taskDefinitionId, typeof args.order === "number" ? args.order : null);
        await ensureWheelItemStatesForWheelItem(tx, wi.id);

        return tx.wheelItem.findUnique({
          where: { id: wi.id },
          include: { taskDefinition: true, wheel: true, states: true },
        });
      });
    },

    removeWheelItem: async (_: unknown, args: { wheelItemId: string }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      await ctx.prisma.wheelItemState.deleteMany({ where: { wheelItemId: args.wheelItemId } });
      await ctx.prisma.wheelItem.delete({ where: { id: args.wheelItemId } });
      return true;
    },

    reorderWheelItems: async (_: unknown, args: { wheelId: string; wheelItemIds: string[] }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const ids = args.wheelItemIds;

      return ctx.prisma.$transaction(async (tx) => {
        const items = await tx.wheelItem.findMany({ where: { wheelId: args.wheelId } });
        const set = new Set(items.map((i) => i.id));
        for (const id of ids) if (!set.has(id)) throw new Error("wheelItemIds contains an item not in the wheel");
        if (ids.length !== items.length) throw new Error("wheelItemIds length must match wheel items length");

        for (let i = 0; i < ids.length; i++) {
          await tx.wheelItem.update({ where: { id: ids[i] }, data: { order: i } });
        }

        return tx.wheelItem.findMany({
          where: { wheelId: args.wheelId },
          orderBy: { order: "asc" },
          include: { taskDefinition: true, states: true },
        });
      });
    },

    // ----- Supplies -----
    upsertSupplyItem: async (_: unknown, args: { name: string; notes?: string | null; priority?: number | null; archived?: boolean | null }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const name = args.name.trim();
      if (!name) throw new Error("Supply name cannot be empty.");

      return ctx.prisma.supplyItem.upsert({
        where: { name },
        update: {
          notes: args.notes ?? undefined,
          priority: args.priority ?? undefined,
          archived: args.archived ?? undefined,
        },
        create: {
          name,
          notes: args.notes ?? null,
          priority: args.priority ?? 0,
          archived: args.archived ?? false,
        },
      });
    },

    updateSupplyItem: async (_: unknown, args: { id: string; name?: string | null; notes?: string | null; priority?: number | null; needSoon?: boolean | null; archived?: boolean | null }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const data: any = {};
      if (args.name != null) {
        const n = args.name.trim();
        if (!n) throw new Error("Supply name cannot be empty.");
        data.name = n;
      }
      if (args.notes !== undefined) data.notes = args.notes;
      if (args.priority != null) data.priority = args.priority;
      if (args.needSoon != null) data.needSoon = args.needSoon;
      if (args.archived != null) data.archived = args.archived;

      return ctx.prisma.supplyItem.update({
        where: { id: args.id },
        data,
      });
    },

    setSupplyNeedSoon: async (_: unknown, args: { supplyItemId: string; needSoon: boolean }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      return ctx.prisma.supplyItem.update({
        where: { id: args.supplyItemId },
        data: { needSoon: args.needSoon },
      });
    },

    markSupplyBought: async (_: unknown, args: { supplyItemId: string; boughtAt?: Date | null; notes?: string | null }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const boughtAt: Date = args.boughtAt instanceof Date ? args.boughtAt : new Date();

      return ctx.prisma.$transaction(async (tx) => {
        await tx.supplyPurchase.create({
          data: {
            supplyItemId: args.supplyItemId,
            boughtAt,
            notes: args.notes ?? null,
          },
        });

        return tx.supplyItem.update({
          where: { id: args.supplyItemId },
          data: {
            needSoon: false,
            lastBoughtAt: boughtAt,
          },
        });
      });
    },
  },

  // -------------------------
  // Field resolvers (N+1-safe)
  // -------------------------
  TaskDefinition: {
    schedule: async (parent: any, _: unknown, ctx: GraphQLContext) => {
      if (Object.prototype.hasOwnProperty.call(parent, "schedule")) return parent.schedule ?? null;
      return ctx.prisma.taskSchedule.findUnique({ where: { taskDefinitionId: parent.id } });
    },
    constraints: async (parent: any, _: unknown, ctx: GraphQLContext) => {
      if (Object.prototype.hasOwnProperty.call(parent, "constraints") && Array.isArray(parent.constraints)) {
        return parent.constraints;
      }
      return ctx.prisma.taskConstraint.findMany({
        where: { taskDefinitionId: parent.id },
        orderBy: [{ order: "asc" }, { createdAt: "asc" }],
      });
    },
    dependencies: async (parent: any, _: unknown, ctx: GraphQLContext) => {
      requireViewer(ctx);

      if (Object.prototype.hasOwnProperty.call(parent, "dependenciesFrom") && Array.isArray(parent.dependenciesFrom)) {
        return parent.dependenciesFrom;
      }

      return ctx.prisma.taskDependency.findMany({
        where: { fromTaskDefinitionId: parent.id },
        include: { fromTaskDefinition: true, toTaskDefinition: true },
        orderBy: [{ order: "asc" }, { createdAt: "asc" }],
      });
    },
  },

  TaskInstance: {
    wheelLinks: async (parent: any, _: unknown, ctx: GraphQLContext) => {
      if (Object.prototype.hasOwnProperty.call(parent, "wheelLinks") && Array.isArray(parent.wheelLinks)) {
        return parent.wheelLinks;
      }
      return ctx.prisma.wheelTaskLink.findMany({
        where: { taskInstanceId: parent.id },
        include: {
          wheel: true,
          wheelItem: { include: { taskDefinition: true, states: true } },
        },
        orderBy: { createdAt: "asc" },
      });
    },

    blockedBy: async (parent: any, _: unknown, ctx: GraphQLContext) => {
      requireViewer(ctx);

      if (Array.isArray(parent?.blockedBy)) return parent.blockedBy;

      const date = String(parent?.date ?? "");
      if (!date) return [];

      const rows = await ctx.prisma.taskInstance.findMany({
        where: { date },
        include: { taskDefinition: true, assignedTo: true },
      });

      const deps = await loadTaskDependenciesForInstances(ctx.prisma as any, rows as any[]);
      applyBlockedByToInstances(rows as any[], deps);

      const me = rows.find((r) => r.id === parent.id) as any;
      return Array.isArray(me?.blockedBy) ? me.blockedBy : [];
    },

    isBlocked: (parent: any) => {
      return Array.isArray(parent?.blockedBy) ? parent.blockedBy.length > 0 : false;
    },

    supplyCandidates: async (parent: any, args: { asOfDate?: string | null }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const tdKind =
        parent?.taskDefinition?.kind ??
        (await ctx.prisma.taskDefinition.findUnique({
          where: { id: parent.taskDefinitionId },
          select: { kind: true },
        }))?.kind;

      if (String(tdKind) !== "SUPPLY_REVIEW") return [];

      const asOfDateIso = args.asOfDate ?? todayIso(SYSTEM_TIME_ZONE);
      assertIsoDate(asOfDateIso);

      const items = await ctx.prisma.supplyItem.findMany({
        where: { archived: false },
        orderBy: [{ needSoon: "desc" }, { priority: "desc" }, { name: "asc" }],
      });

      const ids = items.map((i) => i.id);

      const purchases = await ctx.prisma.supplyPurchase.findMany({
        where: { supplyItemId: { in: ids } },
        orderBy: [{ supplyItemId: "asc" }, { boughtAt: "desc" }],
      });

      const byItem = new Map<string, string[]>();
      for (const p of purchases) {
        const arr = byItem.get(p.supplyItemId) ?? [];
        if (arr.length < 12) arr.push((p.boughtAt as Date).toISOString().slice(0, 10));
        byItem.set(p.supplyItemId, arr);
      }

      const out: any[] = [];
      for (const item of items) {
        const purchaseDatesIsoDesc = byItem.get(item.id) ?? [];
        const lastBoughtAtIso = item.lastBoughtAt ? (item.lastBoughtAt as Date).toISOString().slice(0, 10) : null;

        const insights = computeSupplyInsights({
          asOfDateIso,
          lastBoughtAtIso,
          purchaseDatesIsoDesc,
        });

        if (item.needSoon || insights.suggestedNeedSoon) {
          out.push({ item, insights });
        }
      }

      return out;
    },
  },

  RotationWheel: {
    items: async (parent: any, _: unknown, ctx: GraphQLContext) => {
      if (Object.prototype.hasOwnProperty.call(parent, "items") && Array.isArray(parent.items)) return parent.items;
      return ctx.prisma.wheelItem.findMany({
        where: { wheelId: parent.id },
        orderBy: { order: "asc" },
        include: { taskDefinition: true, states: true },
      });
    },
  },

  WheelTaskLink: {
    wheel: async (parent: any, _: unknown, ctx: GraphQLContext) => {
      if (Object.prototype.hasOwnProperty.call(parent, "wheel") && parent.wheel) return parent.wheel;
      return ctx.prisma.rotationWheel.findUnique({ where: { id: parent.wheelId } });
    },
    wheelItem: async (parent: any, _: unknown, ctx: GraphQLContext) => {
      if (Object.prototype.hasOwnProperty.call(parent, "wheelItem") && parent.wheelItem) return parent.wheelItem;
      return ctx.prisma.wheelItem.findUnique({
        where: { id: parent.wheelItemId },
        include: { taskDefinition: true, states: true },
      });
    },
  },

  SupplyItem: {
    purchases: async (parent: any, args: { limit?: number }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const take = Math.max(1, Math.min(50, args.limit ?? 10));
      return ctx.prisma.supplyPurchase.findMany({
        where: { supplyItemId: parent.id },
        orderBy: { boughtAt: "desc" },
        take,
      });
    },

    insights: async (parent: any, args: { asOfDate?: string | null }, ctx: GraphQLContext) => {
      requireViewer(ctx);

      const asOfDateIso = args.asOfDate ?? todayIso(SYSTEM_TIME_ZONE);
      assertIsoDate(asOfDateIso);

      const purchases = await ctx.prisma.supplyPurchase.findMany({
        where: { supplyItemId: parent.id },
        orderBy: { boughtAt: "desc" },
        take: 12,
        select: { boughtAt: true },
      });
      const purchaseDatesIsoDesc = purchases.map((p) => (p.boughtAt as Date).toISOString().slice(0, 10));

      const lastBoughtAtIso =
        parent.lastBoughtAt instanceof Date
          ? parent.lastBoughtAt.toISOString().slice(0, 10)
          : parent.lastBoughtAt
            ? String(parent.lastBoughtAt).slice(0, 10)
            : null;

      return computeSupplyInsights({
        asOfDateIso,
        lastBoughtAtIso,
        purchaseDatesIsoDesc,
      });
    },
  },
};

prisma/seed.ts:
// prisma/seed.ts
import "dotenv/config";
import fs from "node:fs";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client.js";
import { todayIso, SYSTEM_TIME_ZONE } from "../src/time/todayIso.js";
import { addDaysIso, weekdayFromIso, monthNumberFromIso } from "../src/planner/dateUtils.js";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});

const prisma = new PrismaClient({ adapter });

type SeedTask = {
  key: string;
  title: string;
  segment: "MORNING" | "LUNCH" | "NIGHT" | "ANY";
  participants: "SCOTT" | "ASHLEY" | "BOTH" | "EITHER";
  estimatedMinutes: number;
  priority: "ESSENTIAL" | "IMPORTANT" | "OPTIONAL";
  enabled: boolean;

  kind?: "NORMAL" | "SUPPLY_REVIEW";

  together?: boolean;

  skippable: boolean;
  disruptionSensitive: boolean;
  mergeOverdueIntoToday: boolean;

  schedule?: {
    kind: "DAILY" | "INTERVAL_DAYS" | "TIMES_PER_WEEK";
    intervalDays?: number;
    timesPerWeek?: number;
    weekStartsOn?: "MON" | "TUE" | "WED" | "THU" | "FRI" | "SAT" | "SUN";
  };

  constraints?: Array<{
    kind:
      | "DAY_OF_WEEK_IN"
      | "DAY_OF_WEEK_NOT_IN"
      | "MONTH_IN"
      | "MONTH_NOT_IN"
      | "SEASON_IN"
      | "SEASON_NOT_IN"
      | "REQUIRE_DAY_KIND"
      | "REQUIRE_NOT_DISRUPTED"
      | "PREFER_DAY_KIND"
      | "PREFER_NOT_DISRUPTED";
    strength?: "HARD" | "SOFT";
    params: any;
    order?: number;
  }>;
};

type SeedWheelItemSpec = { taskKey: string };

type SeedWheel = {
  name: string;
  cadence:
    | "DAILY"
    | "WEEKLY"
    | "BIWEEKLY"
    | "MONTHLY"
    | "QUARTERLY"
    | "SEMIANNUAL"
    | "ANNUAL";
  advancePolicy?: "ON_COMPLETE";
  enabled?: boolean;
  graceDays?: number | null;
  maxNewTasksPerDay?: number | null;
  items: Array<{ taskKey: string }>;
};

type SeedDependency = {
  fromKey: string;
  toKey: string;
  strength?: "HARD" | "SOFT";
  when?: "ALWAYS" | "IF_PREREQ_NOT_LATER" | "IF_SAME_SEGMENT";
  scope?: "SAME_ASSIGNEE" | "HOUSEHOLD";
  order?: number;
};

function readJsonFile<T>(relativeToThisFileUrl: string): T {
  const url = new URL(relativeToThisFileUrl, import.meta.url);
  const raw = fs.readFileSync(url, "utf8");
  return JSON.parse(raw) as T;
}

function normKey(key: string): string {
  return key.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}

function taskId(key: string): string {
  return `task_${normKey(key)}`;
}

function assertNoParensInTitle(t: SeedTask): void {
  if (t.title.includes("(") || t.title.includes(")")) {
    throw new Error(`Task "${t.key}" title contains parentheses: "${t.title}"`);
  }
}

function assertTogetherValid(t: SeedTask): void {
  if ((t.together ?? false) && t.participants !== "BOTH") {
    throw new Error(`Task "${t.key}" invalid: together=true requires participants=BOTH.`);
  }
}

function assertUniqueKeys(tasks: SeedTask[]): void {
  const seen = new Set<string>();
  for (const t of tasks) {
    if (seen.has(t.key)) throw new Error(`Duplicate task key: ${t.key}`);
    seen.add(t.key);
  }
}

function assertReferencesExist(tasks: SeedTask[], deps: SeedDependency[], wheels: SeedWheel[]): void {
  const keys = new Set(tasks.map((t) => t.key));

  for (const d of deps) {
    if (!keys.has(d.fromKey)) throw new Error(`Dependency fromKey missing in tasks: ${d.fromKey}`);
    if (!keys.has(d.toKey)) throw new Error(`Dependency toKey missing in tasks: ${d.toKey}`);
  }

  for (const w of wheels) {
    for (const item of w.items) {
      if (!keys.has(item.taskKey)) {
        throw new Error(`Wheel "${w.name}" references missing taskKey: ${item.taskKey}`);
      }
    }
  }
}

async function upsertDependency(spec: SeedDependency) {
  return prisma.taskDependency.upsert({
    where: {
      fromTaskDefinitionId_toTaskDefinitionId_scope_when: {
        fromTaskDefinitionId: taskId(spec.fromKey),
        toTaskDefinitionId: taskId(spec.toKey),
        scope: (spec.scope ?? "SAME_ASSIGNEE") as any,
        when: (spec.when ?? "IF_PREREQ_NOT_LATER") as any,
      },
    },
    update: {
      strength: (spec.strength ?? "HARD") as any,
      order: spec.order ?? 0,
    },
    create: {
      fromTaskDefinitionId: taskId(spec.fromKey),
      toTaskDefinitionId: taskId(spec.toKey),
      strength: (spec.strength ?? "HARD") as any,
      when: (spec.when ?? "IF_PREREQ_NOT_LATER") as any,
      scope: (spec.scope ?? "SAME_ASSIGNEE") as any,
      order: spec.order ?? 0,
    },
  });
}

async function upsertTask(t: SeedTask) {
  assertNoParensInTitle(t);
  assertTogetherValid(t);

  const td = await prisma.taskDefinition.upsert({
    where: { id: taskId(t.key) },
    update: {
      title: t.title,
      segment: t.segment,
      participants: t.participants,
      estimatedMinutes: t.estimatedMinutes,
      priority: t.priority,
      enabled: t.enabled,

      kind: (t.kind ?? "NORMAL") as any,
      together: t.together ?? false,

      skippable: t.skippable,
      disruptionSensitive: t.disruptionSensitive,
      mergeOverdueIntoToday: t.mergeOverdueIntoToday,
    },
    create: {
      id: taskId(t.key),
      title: t.title,
      segment: t.segment,
      participants: t.participants,
      estimatedMinutes: t.estimatedMinutes,
      priority: t.priority,
      enabled: t.enabled,

      kind: (t.kind ?? "NORMAL") as any,
      together: t.together ?? false,

      skippable: t.skippable,
      disruptionSensitive: t.disruptionSensitive,
      mergeOverdueIntoToday: t.mergeOverdueIntoToday,
    },
  });

  if (t.schedule) {
    await prisma.taskSchedule.upsert({
      where: { taskDefinitionId: td.id },
      update: {
        kind: t.schedule.kind,
        intervalDays: t.schedule.intervalDays ?? null,
        timesPerWeek: t.schedule.timesPerWeek ?? null,
        weekStartsOn: t.schedule.weekStartsOn ?? "MON",
      },
      create: {
        taskDefinitionId: td.id,
        kind: t.schedule.kind,
        intervalDays: t.schedule.intervalDays ?? null,
        timesPerWeek: t.schedule.timesPerWeek ?? null,
        weekStartsOn: t.schedule.weekStartsOn ?? "MON",
      },
    });
  } else {
    await prisma.taskSchedule.deleteMany({ where: { taskDefinitionId: td.id } });
  }

  await prisma.taskConstraint.deleteMany({ where: { taskDefinitionId: td.id } });
  for (const [i, c] of (t.constraints ?? []).entries()) {
    await prisma.taskConstraint.create({
      data: {
        taskDefinitionId: td.id,
        kind: c.kind,
        strength: c.strength ?? "HARD",
        params: c.params,
        order: c.order ?? i,
      },
    });
  }

  return td;
}

function cadencePeriodDays(cadence: string): number {
  switch (cadence) {
    case "DAILY": return 1;
    case "WEEKLY": return 7;
    case "BIWEEKLY": return 14;
    case "MONTHLY": return 30;
    case "QUARTERLY": return 90;
    case "SEMIANNUAL": return 182;
    case "ANNUAL": return 365;
    default: return 30;
  }
}

function isCalendarHardConstraint(kind: string): boolean {
  return (
    kind === "DAY_OF_WEEK_IN" ||
    kind === "DAY_OF_WEEK_NOT_IN" ||
    kind === "MONTH_IN" ||
    kind === "MONTH_NOT_IN" ||
    kind === "SEASON_IN" ||
    kind === "SEASON_NOT_IN"
  );
}

function seasonMonths(seasonRaw: string): number[] {
  const s = seasonRaw.toUpperCase();
  switch (s) {
    case "WINTER":
      return [11, 12, 1, 2, 3];
    case "SPRING":
      return [3, 4, 5];
    case "SUMMER":
      return [6, 7, 8, 9];
    case "FALL":
      return [9, 10, 11];
    default:
      return [];
  }
}

function readStringArray(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v.filter((x) => typeof x === "string") as string[];
}

function readNumberArray(v: unknown): number[] {
  if (!Array.isArray(v)) return [];
  return v.filter((x) => typeof x === "number") as number[];
}

function calendarEligible(constraints: Array<{ kind: any; strength: any; params: any }>, dateIso: string): boolean {
  const weekday = weekdayFromIso(dateIso);
  const month = monthNumberFromIso(dateIso);

  for (const c of constraints) {
    if (String(c.strength ?? "HARD") !== "HARD") continue;
    const kind = String(c.kind);
    if (!isCalendarHardConstraint(kind)) continue;
    const params: any = c.params ?? {};

    switch (kind) {
      case "DAY_OF_WEEK_IN": {
        const days = readStringArray(params.days);
        if (days.length > 0 && !days.includes(weekday)) return false;
        break;
      }
      case "DAY_OF_WEEK_NOT_IN": {
        const days = readStringArray(params.days);
        if (days.length > 0 && days.includes(weekday)) return false;
        break;
      }
      case "MONTH_IN": {
        const months = readNumberArray(params.months);
        if (months.length > 0 && !months.includes(month)) return false;
        break;
      }
      case "MONTH_NOT_IN": {
        const months = readNumberArray(params.months);
        if (months.length > 0 && months.includes(month)) return false;
        break;
      }
      case "SEASON_IN": {
        const s = typeof params.season === "string" ? params.season : "";
        if (!seasonMonths(s).includes(month)) return false;
        break;
      }
      case "SEASON_NOT_IN": {
        const s = typeof params.season === "string" ? params.season : "";
        if (seasonMonths(s).includes(month)) return false;
        break;
      }
    }
  }

  return true;
}

function nextCalendarEligibleDate(constraints: Array<{ kind: any; strength: any; params: any }>, startIso: string, maxLookaheadDays: number): string | null {
  const max = Math.max(0, Math.min(2000, Math.floor(maxLookaheadDays)));
  for (let i = 0; i <= max; i++) {
    const d = addDaysIso(startIso, i);
    if (calendarEligible(constraints, d)) return d;
  }
  return null;
}

async function upsertWheel(spec: SeedWheel) {
  const enabled = spec.enabled ?? true;
  const advancePolicy = spec.advancePolicy ?? "ON_COMPLETE";

  return prisma.rotationWheel.upsert({
    where: { name: spec.name },
    update: {
      cadence: spec.cadence as any,
      enabled,
      advancePolicy: advancePolicy as any,
      graceDays: spec.graceDays ?? null,
      maxNewTasksPerDay: spec.maxNewTasksPerDay ?? 0,
    },
    create: {
      name: spec.name,
      cadence: spec.cadence as any,
      enabled,
      advancePolicy: advancePolicy as any,
      graceDays: spec.graceDays ?? null,
      maxNewTasksPerDay: spec.maxNewTasksPerDay ?? 0,
    },
  });
}

async function setWheelItems(wheelId: string, items: Array<SeedWheelItemSpec>) {
  for (let order = 0; order < items.length; order++) {
    const spec = items[order];
    const tdId = taskId(spec.taskKey);

    await prisma.wheelItem.upsert({
      where: { wheelId_order: { wheelId, order } },
      update: { taskDefinitionId: tdId },
      create: { wheelId, order, taskDefinitionId: tdId },
    });
  }

  await prisma.wheelItem.deleteMany({
    where: {
      wheelId,
      order: { gte: items.length },
    },
  });
}

async function ensureWheelItemStatesForWheel(wheelId: string, dateIso: string, scottId: string, ashleyId: string) {
  const wheel = await prisma.rotationWheel.findUnique({
    where: { id: wheelId },
    include: {
      items: {
        orderBy: { order: "asc" },
        include: { taskDefinition: { include: { constraints: true } } },
      },
    },
  });
  if (!wheel) return;

  const period = cadencePeriodDays(String(wheel.cadence));

  for (const item of wheel.items) {
    const td = item.taskDefinition;
    if (!td || !td.enabled) continue;

    const participants = String(td.participants);
    const together = !!td.together;

    const scopes: string[] = [];
    if (participants === "SCOTT") scopes.push(scottId);
    else if (participants === "ASHLEY") scopes.push(ashleyId);
    else if (participants === "BOTH") {
      if (together) scopes.push("HOUSEHOLD");
      else scopes.push(scottId, ashleyId);
    } else {
      scopes.push("HOUSEHOLD");
    }

    // Seed nextDueDate: use “spread out” heuristic within the next period,
    // but snap to eligible calendar day for that task.
    const n = Math.max(1, wheel.items.length);
    const idealOffset = Math.floor(((item.order + 0.5) * period) / n);
    const idealDate = addDaysIso(dateIso, idealOffset);

    const snapped =
      nextCalendarEligibleDate(td.constraints ?? [], idealDate, period + 400) ??
      nextCalendarEligibleDate(td.constraints ?? [], dateIso, period + 400) ??
      dateIso;

    for (const scopeKey of scopes) {
      await prisma.wheelItemState.upsert({
        where: { wheelItemId_scopeKey: { wheelItemId: item.id, scopeKey } },
        update: {},
        create: {
          wheelItemId: item.id,
          scopeKey,
          nextDueDate: snapped,
          anchor: "FIXED",
          lastCompletedAt: null,
        },
      });
    }
  }
}

async function main() {
  const tasks = readJsonFile<SeedTask[]>("./seed-data/tasks.json");
  const dependencies = readJsonFile<SeedDependency[]>("./seed-data/dependencies.json");
  const supplies = readJsonFile<string[]>("./seed-data/supplies.json");
  const wheels = readJsonFile<SeedWheel[]>("./seed-data/wheels.json");

  assertUniqueKeys(tasks);
  for (const t of tasks) {
    assertNoParensInTitle(t);
    assertTogetherValid(t);
  }
  assertReferencesExist(tasks, dependencies, wheels);

  const scott = await prisma.person.upsert({
    where: { name: "Scott" },
    update: {},
    create: { name: "Scott" },
  });

  const ashley = await prisma.person.upsert({
    where: { name: "Ashley" },
    update: {},
    create: { name: "Ashley" },
  });

  for (const t of tasks) await upsertTask(t);
  for (const d of dependencies) await upsertDependency(d);

  for (const name of supplies) {
    await prisma.supplyItem.upsert({ where: { name }, update: {}, create: { name } });
  }

  // Wheels + items
  const wheelNameToId = new Map<string, string>();
  for (const w of wheels) {
    const wheel = await upsertWheel(w.name, w.cadence, w.enabled ?? true, w.graceDays ?? null, w.maxNewTasksPerDay ?? null);
    wheelNameToId.set(w.name, wheel.id);
  }

  for (const w of wheels) {
    const wheelId = wheelNameToId.get(w.name);
    if (!wheelId) throw new Error(`Wheel missing after upsert: ${w.name}`);
    await setWheelItems(wheelId, w.items);
  }

  const today = todayIso(SYSTEM_TIME_ZONE);

  // Ensure wheel item states exist
  for (const w of wheels) {
    const wheelId = wheelNameToId.get(w.name);
    if (!wheelId) continue;
    await ensureWheelItemStatesForWheel(wheelId, today, scott.id, ashley.id);
  }

  await prisma.dayContext.upsert({
    where: { date_personId: { date: today, personId: scott.id } },
    update: { kind: "REMOTE_WORK", modifier: "NORMAL" },
    create: { date: today, personId: scott.id, kind: "REMOTE_WORK", modifier: "NORMAL" },
  });

  await prisma.dayContext.upsert({
    where: { date_personId: { date: today, personId: ashley.id } },
    update: { kind: "WORK", modifier: "NORMAL" },
    create: { date: today, personId: ashley.id, kind: "WORK", modifier: "NORMAL" },
  });

  console.log(`Seed complete: tasks=${tasks.length}, supplies=${supplies.length}, wheels=${wheels.length}, deps=${dependencies.length}`);
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

stolidwisdom@swanforge:~/code/our-routine-helper-backend$ tree -I "node_modules"
.
├── IDEAS.md
├── dev.db
├── dist
│   ├── context.js
│   ├── generated
│   │   └── prisma
│   │       ├── browser.js
│   │       ├── client.js
│   │       ├── commonInputTypes.js
│   │       ├── enums.js
│   │       ├── internal
│   │       │   ├── class.js
│   │       │   ├── prismaNamespace.js
│   │       │   └── prismaNamespaceBrowser.js
│   │       ├── models
│   │       │   ├── CompletionRecord.js
│   │       │   ├── DayContext.js
│   │       │   ├── HouseholdDisruption.js
│   │       │   ├── Person.js
│   │       │   ├── RotationWheel.js
│   │       │   ├── SupplyItem.js
│   │       │   ├── TaskConstraint.js
│   │       │   ├── TaskDefinition.js
│   │       │   ├── TaskInstance.js
│   │       │   ├── TaskSchedule.js
│   │       │   ├── WheelItem.js
│   │       │   ├── WheelState.js
│   │       │   └── WheelTaskLink.js
│   │       └── models.js
│   ├── planner
│   │   ├── assignment.js
│   │   ├── constraints.js
│   │   ├── dateUtils.js
│   │   ├── dayPlan.js
│   │   ├── eligibility.js
│   │   ├── schedule.js
│   │   ├── types.js
│   │   └── wheels.js
│   ├── prisma.js
│   ├── resolvers.js
│   ├── server.js
│   └── typeDefs.js
├── package-lock.json
├── package.json
├── prisma
│   ├── schema.prisma
│   ├── seed-data
│   │   ├── dependencies.json
│   │   ├── supplies.json
│   │   ├── tasks.json
│   │   └── wheels.json
│   └── seed.ts
├── prisma.config.ts
├── src
│   ├── auth
│   │   ├── requireViewer.ts
│   │   └── tokens.ts
│   ├── context.ts
│   ├── generated
│   │   └── prisma
│   │       ├── browser.ts
│   │       ├── client.ts
│   │       ├── commonInputTypes.ts
│   │       ├── enums.ts
│   │       ├── internal
│   │       │   ├── class.ts
│   │       │   ├── prismaNamespace.ts
│   │       │   └── prismaNamespaceBrowser.ts
│   │       ├── models
│   │       │   ├── CompletionRecord.ts
│   │       │   ├── DayContext.ts
│   │       │   ├── HouseholdDisruption.ts
│   │       │   ├── Person.ts
│   │       │   ├── RotationWheel.ts
│   │       │   ├── SupplyItem.ts
│   │       │   ├── SupplyPurchase.ts
│   │       │   ├── TaskConstraint.ts
│   │       │   ├── TaskDefinition.ts
│   │       │   ├── TaskDependency.ts
│   │       │   ├── TaskInstance.ts
│   │       │   ├── TaskSchedule.ts
│   │       │   ├── WheelItem.ts
│   │       │   ├── WheelState.ts
│   │       │   └── WheelTaskLink.ts
│   │       └── models.ts
│   ├── graphql
│   │   └── scalars.ts
│   ├── planner
│   │   ├── assignment.ts
│   │   ├── cadence.ts
│   │   ├── constraints.ts
│   │   ├── date.ts
│   │   ├── dateUtils.ts
│   │   ├── dayPlan.ts
│   │   ├── dependencies.ts
│   │   ├── deps.ts
│   │   ├── eligibility.ts
│   │   ├── schedule.ts
│   │   ├── scheduler.ts
│   │   ├── time.ts
│   │   ├── types.ts
│   │   ├── visibility.ts
│   │   ├── wheels.ts
│   │   └── workload.ts
│   ├── prisma.ts
│   ├── resolvers.ts
│   ├── server.ts
│   ├── supplies
│   │   └── insights.ts
│   ├── time
│   │   └── todayIso.ts
│   └── typeDefs.ts
└── tsconfig.json

19 directories, 95 files

-----

prisma/schema.prisma:
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "sqlite"
}

enum Segment {
  MORNING
  LUNCH
  NIGHT
  ANY
}

enum Participants {
  SCOTT
  ASHLEY
  BOTH
  EITHER
}

enum TaskPriority {
  ESSENTIAL
  IMPORTANT
  OPTIONAL
}

enum TaskStatus {
  TODO
  DONE
  SKIPPED
  DEFERRED
}

enum DayKind {
  WORK
  REMOTE_WORK
  OFF
}

enum DayModifier {
  NORMAL
  DISRUPTED
}

enum WheelCadence {
  DAILY
  WEEKLY
  BIWEEKLY
  MONTHLY
  QUARTERLY
  SEMIANNUAL
  ANNUAL
}

enum WheelAdvancePolicy {
  ON_COMPLETE
}

enum WheelAnchor {
  FIXED
  COMPLETION
}

enum Weekday {
  MON
  TUE
  WED
  THU
  FRI
  SAT
  SUN
}

enum ScheduleKind {
  DAILY
  INTERVAL_DAYS
  TIMES_PER_WEEK
}

enum ScheduleAnchor {
  COMPLETION
  FIXED
}

enum ConstraintKind {
  DAY_OF_WEEK_IN
  DAY_OF_WEEK_NOT_IN
  MONTH_IN
  MONTH_NOT_IN
  SEASON_IN
  SEASON_NOT_IN

  REQUIRE_DAY_KIND
  REQUIRE_NOT_DISRUPTED

  PREFER_DAY_KIND
  PREFER_NOT_DISRUPTED
}

enum ConstraintStrength {
  HARD
  SOFT
}

enum TaskDefinitionKind {
  NORMAL
  SUPPLY_REVIEW
}

enum DependencyStrength {
  HARD
  SOFT
}

enum DependencyWhen {
  ALWAYS
  IF_PREREQ_NOT_LATER
  IF_SAME_SEGMENT
}

enum DependencyScope {
  SAME_ASSIGNEE
  HOUSEHOLD
}

model Person {
  id   String @id @default(cuid())
  name String @unique

  dayContexts   DayContext[]
  assignedTasks TaskInstance[]     @relation("AssignedTasks")
  completions   CompletionRecord[]
}

model TaskDefinition {
  id               String       @id @default(cuid())
  title            String
  segment          Segment
  participants     Participants
  estimatedMinutes Int
  priority         TaskPriority
  enabled          Boolean      @default(true)

  kind TaskDefinitionKind @default(NORMAL)

  // when participants=BOTH:
  // - together=false => 2 independent per-person instances
  // - together=true  => 1 shared household instance
  together Boolean @default(false)

  // Disruption + carry policy
  skippable             Boolean @default(true)
  disruptionSensitive   Boolean @default(true)
  mergeOverdueIntoToday Boolean @default(false)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  instances   TaskInstance[]
  wheelItems  WheelItem[]      @relation("WheelItemTaskDefinition")
  schedule    TaskSchedule?
  constraints TaskConstraint[]

  // Dependencies:
  // fromTaskDefinition -> toTaskDefinition (from depends on to)
  dependenciesFrom TaskDependency[] @relation("TaskDependencyFrom")
  dependenciesTo   TaskDependency[] @relation("TaskDependencyTo")
}

model TaskDependency {
  id String @id @default(cuid())

  fromTaskDefinitionId String
  fromTaskDefinition   TaskDefinition @relation("TaskDependencyFrom", fields: [fromTaskDefinitionId], references: [id], onDelete: Cascade)

  toTaskDefinitionId String
  toTaskDefinition   TaskDefinition @relation("TaskDependencyTo", fields: [toTaskDefinitionId], references: [id], onDelete: Cascade)

  strength DependencyStrength @default(HARD)
  when     DependencyWhen     @default(IF_PREREQ_NOT_LATER)
  scope    DependencyScope    @default(SAME_ASSIGNEE)

  order Int @default(0)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([fromTaskDefinitionId, toTaskDefinitionId, scope, when])
  @@index([fromTaskDefinitionId])
  @@index([toTaskDefinitionId])
}

model TaskSchedule {
  id               String         @id @default(cuid())
  taskDefinitionId String         @unique
  taskDefinition   TaskDefinition @relation(fields: [taskDefinitionId], references: [id], onDelete: Cascade)

  kind ScheduleKind @default(DAILY)

  // INTERVAL_DAYS
  intervalDays Int?
  anchor       ScheduleAnchor @default(COMPLETION)

  // TIMES_PER_WEEK
  timesPerWeek Int?
  weekStartsOn Weekday @default(MON)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model TaskConstraint {
  id               String         @id @default(cuid())
  taskDefinitionId String
  taskDefinition   TaskDefinition @relation(fields: [taskDefinitionId], references: [id], onDelete: Cascade)

  kind     ConstraintKind
  strength ConstraintStrength @default(HARD)
  params   Json

  order Int @default(0)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([taskDefinitionId])
}

model TaskInstance {
  id      String  @id @default(cuid())
  date    String // YYYY-MM-DD (the day it was created/scheduled for)
  segment Segment

  status TaskStatus @default(TODO)
  notes  String?

  sourceKey String?

  // Disruption/carry metadata
  systemReason     String?
  snoozedUntilDate String?

  rolledIntoTaskInstanceId String?
  rolledInto               TaskInstance?  @relation("RolledInto", fields: [rolledIntoTaskInstanceId], references: [id], onDelete: SetNull)
  rolledFrom               TaskInstance[] @relation("RolledInto")

  taskDefinitionId String
  taskDefinition   TaskDefinition @relation(fields: [taskDefinitionId], references: [id], onDelete: Cascade)

  assignedToId String?
  assignedTo   Person? @relation("AssignedTasks", fields: [assignedToId], references: [id])

  completedAt DateTime?
  completion  CompletionRecord?

  wheelLinks WheelTaskLink[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([date, sourceKey])
  @@index([date, segment])
  @@index([taskDefinitionId, date])
  @@index([status, date])
  @@index([snoozedUntilDate])
}

model CompletionRecord {
  id String @id @default(cuid())

  taskInstanceId String       @unique
  taskInstance   TaskInstance @relation(fields: [taskInstanceId], references: [id], onDelete: Cascade)

  personId String?
  person   Person? @relation(fields: [personId], references: [id])

  completedAt DateTime @default(now())
  notes       String?
}

model DayContext {
  id       String @id @default(cuid())
  date     String // YYYY-MM-DD
  personId String
  person   Person @relation(fields: [personId], references: [id], onDelete: Cascade)

  kind     DayKind
  modifier DayModifier

  @@unique([date, personId])
  @@index([date])
}

model HouseholdDisruption {
  date String @id // YYYY-MM-DD

  morningAvailable Boolean @default(true)
  lunchAvailable   Boolean @default(true)
  nightAvailable   Boolean @default(true)

  reason    String?
  updatedAt DateTime @updatedAt
}

model RotationWheel {
  id                String            @id @default(cuid())
  name              String            @unique
  enabled           Boolean           @default(true)
  cadence           WheelCadence
  advancePolicy     WheelAdvancePolicy @default(ON_COMPLETE)

  graceDays         Int?
  maxNewTasksPerDay Int               @default(0)

  items             WheelItem[]

  createdAt         DateTime          @default(now())
  updatedAt         DateTime          @updatedAt
}

model Wheel {
  id               String @id @default(cuid())
  name             String @unique
  enabled          Boolean @default(true)
  cadence          WheelCadence
  advancePolicy    WheelAdvancePolicy

  graceDays        Int @default(0)
  maxNewTasksPerDay Int @default(1)

  items            WheelItem[]
  states           WheelItemState[]

  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
}

model WheelItem {
  id               String          @id @default(cuid())
  wheelId          String
  order            Int
  taskDefinitionId String

  wheel           RotationWheel    @relation(fields: [wheelId], references: [id], onDelete: Cascade)
  taskDefinition  TaskDefinition   @relation(fields: [taskDefinitionId], references: [id], onDelete: Cascade)

  states          WheelItemState[]
  wheelLinks      WheelTaskLink[]

  createdAt       DateTime         @default(now())
  updatedAt       DateTime         @updatedAt

  @@unique([wheelId, order])
}


model WheelItemState {
  id          String      @id @default(cuid())
  wheelItemId String
  scopeKey    String
  nextDueDate String
  anchor      WheelAnchor @default(FIXED)
  lastCompletedAt DateTime?

  wheelItem   WheelItem   @relation(fields: [wheelItemId], references: [id], onDelete: Cascade)

  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt

  @@unique([wheelItemId, scopeKey])
}

model WheelTaskLink {
  id             String       @id @default(cuid())
  taskInstanceId String
  wheelId        String
  wheelItemId    String

  taskInstance   TaskInstance @relation(fields: [taskInstanceId], references: [id], onDelete: Cascade)
  wheel          RotationWheel @relation(fields: [wheelId], references: [id], onDelete: Cascade)
  wheelItem      WheelItem    @relation(fields: [wheelItemId], references: [id], onDelete: Cascade)

  createdAt      DateTime     @default(now())

  @@unique([taskInstanceId, wheelId])
}

model SupplyItem {
  id       String  @id @default(cuid())
  name     String  @unique
  notes    String?
  priority Int     @default(0)

  // Manual user signal: "check this soon"
  needSoon Boolean @default(false)

  // Soft-delete / hide from normal lists (preferred over hard delete)
  archived Boolean @default(false)

  // Convenience cache: updated when a purchase is recorded
  lastBoughtAt DateTime?

  purchases SupplyPurchase[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model SupplyPurchase {
  id           String     @id @default(cuid())
  supplyItemId String
  supplyItem   SupplyItem @relation(fields: [supplyItemId], references: [id], onDelete: Cascade)

  boughtAt DateTime @default(now())
  notes    String?

  createdAt DateTime @default(now())

  @@index([supplyItemId, boughtAt])
}

src/typeDefs.ts:
// src/typeDefs.ts
export const typeDefs = /* GraphQL */ `
  scalar JSON
  scalar DateTime

  enum Segment { MORNING LUNCH NIGHT ANY }
  enum Participants { SCOTT ASHLEY BOTH EITHER }
  enum TaskPriority { ESSENTIAL IMPORTANT OPTIONAL }
  enum TaskStatus { TODO DONE SKIPPED DEFERRED }
  enum DayKind { WORK REMOTE_WORK OFF }
  enum DayModifier { NORMAL DISRUPTED }

  enum Weekday { MON TUE WED THU FRI SAT SUN }
  enum ScheduleKind { DAILY INTERVAL_DAYS TIMES_PER_WEEK }
  enum ScheduleAnchor { COMPLETION FIXED }

  enum ConstraintKind {
    DAY_OF_WEEK_IN
    DAY_OF_WEEK_NOT_IN
    MONTH_IN
    MONTH_NOT_IN
    SEASON_IN
    SEASON_NOT_IN
    REQUIRE_DAY_KIND
    REQUIRE_NOT_DISRUPTED
    PREFER_DAY_KIND
    PREFER_NOT_DISRUPTED
  }
  enum ConstraintStrength { HARD SOFT }

  enum WheelCadence { DAILY WEEKLY BIWEEKLY MONTHLY QUARTERLY SEMIANNUAL ANNUAL }

  enum ViewerRole { SCOTT ASHLEY }

  enum TaskDefinitionKind { NORMAL SUPPLY_REVIEW }

  enum DependencyStrength { HARD SOFT }
  enum DependencyWhen { ALWAYS IF_PREREQ_NOT_LATER IF_SAME_SEGMENT }
  enum DependencyScope { SAME_ASSIGNEE HOUSEHOLD }

  type Person {
    id: ID!
    name: String!
  }

  type Viewer {
    role: ViewerRole!
    person: Person!
  }

  type SystemInfo {
    timeZone: String!
    todayIso: String!
  }

  type TaskDependency {
    id: ID!
    fromTaskDefinition: TaskDefinition!
    toTaskDefinition: TaskDefinition!
    strength: DependencyStrength!
    when: DependencyWhen!
    scope: DependencyScope!
    order: Int!
    createdAt: DateTime!
    updatedAt: DateTime!
  }

  type TaskSchedule {
    id: ID!
    kind: ScheduleKind!
    intervalDays: Int
    anchor: ScheduleAnchor
    timesPerWeek: Int
    weekStartsOn: Weekday
    createdAt: DateTime!
    updatedAt: DateTime!
  }

  type TaskConstraint {
    id: ID!
    kind: ConstraintKind!
    strength: ConstraintStrength!
    params: JSON!
    order: Int!
    createdAt: DateTime!
    updatedAt: DateTime!
  }

  type TaskDefinition {
    id: ID!
    title: String!
    segment: Segment!
    participants: Participants!
    estimatedMinutes: Int!
    priority: TaskPriority!
    enabled: Boolean!

    kind: TaskDefinitionKind!

    # If true and participants=BOTH => single shared household task instance
    together: Boolean!

    skippable: Boolean!
    disruptionSensitive: Boolean!
    mergeOverdueIntoToday: Boolean!

    schedule: TaskSchedule
    constraints: [TaskConstraint!]!

    dependencies: [TaskDependency!]!

    createdAt: DateTime!
    updatedAt: DateTime!
  }

  type RotationWheel {
    id: ID!
    name: String!
    cadence: WheelCadence!

    # If null, server uses default grace for cadence.
    graceDays: Int

    # Throttle for non-urgent scheduling (urgent due/overdue may exceed this)
    maxNewTasksPerDay: Int!

    enabled: Boolean!
    items: [WheelItem!]!
  }

  type WheelItem {
    id: ID!
    order: Int!
    taskDefinition: TaskDefinition!
    states: [WheelItemState!]!
  }

  type WheelItemState {
    id: ID!
    scopeKey: String!
    nextDueDate: String!     # YYYY-MM-DD
    anchor: ScheduleAnchor!
    lastCompletedAt: DateTime
    updatedAt: DateTime!
  }

  type WheelTaskLink {
    id: ID!
    wheel: RotationWheel!
    wheelItem: WheelItem!
    createdAt: DateTime!
  }

  type TaskInstance {
    id: ID!
    date: String!          # YYYY-MM-DD
    segment: Segment!
    status: TaskStatus!
    notes: String
    sourceKey: String

    systemReason: String
    snoozedUntilDate: String
    rolledIntoTaskInstanceId: ID

    taskDefinition: TaskDefinition!
    assignedTo: Person
    completedAt: DateTime

    wheelLinks: [WheelTaskLink!]!

    blockedBy: [TaskInstance!]!
    isBlocked: Boolean!

    supplyCandidates(asOfDate: String): [SupplyCandidate!]!

    createdAt: DateTime!
    updatedAt: DateTime!
  }

  type SupplyPurchase {
    id: ID!
    boughtAt: DateTime!
    notes: String
    createdAt: DateTime!
  }

  type SupplyInsights {
    asOfDate: String!
    lastBoughtAt: String
    daysSinceLastBuy: Int
    estimatedDaysPerPurchase: Float
    predictedNextBuyDate: String
    sampleSize: Int!
    confidence: Float!
    suggestedNeedSoon: Boolean!
    suggestedNeedSoonReason: String
  }

  type SupplyItem {
    id: ID!
    name: String!
    notes: String
    priority: Int!
    needSoon: Boolean!
    archived: Boolean!
    lastBoughtAt: DateTime
    createdAt: DateTime!
    updatedAt: DateTime!

    purchases(limit: Int = 10): [SupplyPurchase!]!
    insights(asOfDate: String): SupplyInsights!
  }

  type SupplyCandidate {
    item: SupplyItem!
    insights: SupplyInsights!
  }

  type DayContext {
    id: ID!
    date: String!          # YYYY-MM-DD
    person: Person!
    kind: DayKind!
    modifier: DayModifier!
  }

  type HouseholdDisruption {
    date: String!          # YYYY-MM-DD
    morningAvailable: Boolean!
    lunchAvailable: Boolean!
    nightAvailable: Boolean!
    reason: String
    updatedAt: DateTime!
  }

  type SegmentPlan {
    segment: Segment!
    totalMinutes: Int!
    tasks: [TaskInstance!]!
  }

  type DayPlan {
    date: String!          # YYYY-MM-DD
    debugTrace: [String!]!
    disruption: HouseholdDisruption!
    dayContexts: [DayContext!]!
    segments: [SegmentPlan!]!
    carryovers: [TaskInstance!]!
  }

  input CreateTaskDefinitionInput {
    title: String!
    segment: Segment!
    participants: Participants!
    estimatedMinutes: Int = 5
    priority: TaskPriority = IMPORTANT

    together: Boolean = false

    skippable: Boolean = true
    disruptionSensitive: Boolean = true
    mergeOverdueIntoToday: Boolean = false
  }

  input UpdateTaskDefinitionInput {
    id: ID!
    title: String
    segment: Segment
    participants: Participants
    estimatedMinutes: Int
    priority: TaskPriority
    enabled: Boolean

    together: Boolean

    skippable: Boolean
    disruptionSensitive: Boolean
    mergeOverdueIntoToday: Boolean
  }

  input UpsertTaskScheduleInput {
    taskDefinitionId: ID!
    kind: ScheduleKind!
    intervalDays: Int
    anchor: ScheduleAnchor = COMPLETION
    timesPerWeek: Int
    weekStartsOn: Weekday = MON
  }

  input TaskScheduleSpecInput {
    kind: ScheduleKind!
    intervalDays: Int
    anchor: ScheduleAnchor = COMPLETION
    timesPerWeek: Int
    weekStartsOn: Weekday = MON
  }

  input AddTaskConstraintInput {
    taskDefinitionId: ID!
    kind: ConstraintKind!
    strength: ConstraintStrength = HARD
    params: JSON!
    order: Int = 0
  }

  input TaskConstraintSpecInput {
    kind: ConstraintKind!
    strength: ConstraintStrength = HARD
    params: JSON!
    order: Int = 0
  }

  input CreateTaskDefinitionFullInput {
    title: String!
    segment: Segment!
    participants: Participants!
    estimatedMinutes: Int = 5
    priority: TaskPriority = IMPORTANT
    enabled: Boolean = true

    together: Boolean = false
    skippable: Boolean = true
    disruptionSensitive: Boolean = true
    mergeOverdueIntoToday: Boolean = false

    schedule: TaskScheduleSpecInput
    constraints: [TaskConstraintSpecInput!]

    addToWheelId: ID
    wheelOrder: Int
  }

  input AddTaskDependencyInput {
    fromTaskDefinitionId: ID!
    toTaskDefinitionId: ID!
    strength: DependencyStrength = HARD
    when: DependencyWhen = IF_PREREQ_NOT_LATER
    scope: DependencyScope = SAME_ASSIGNEE
    order: Int = 0
  }

  input UpdateTaskDependencyInput {
    id: ID!
    strength: DependencyStrength
    when: DependencyWhen
    scope: DependencyScope
    order: Int
  }

  input UpdateTaskConstraintInput {
    id: ID!
    kind: ConstraintKind
    strength: ConstraintStrength
    params: JSON
    order: Int
  }

  input UpsertDayContextInput {
    date: String!        # YYYY-MM-DD
    personId: ID!
    kind: DayKind!
    modifier: DayModifier = NORMAL
  }

  input SetDisruptionInput {
    date: String!        # YYYY-MM-DD
    morningAvailable: Boolean!
    lunchAvailable: Boolean!
    nightAvailable: Boolean!
    reason: String
  }

  type Query {
    health: String!
    systemInfo: SystemInfo!

    me: Viewer
    people: [Person!]!

    taskDefinitions(enabledOnly: Boolean = false): [TaskDefinition!]!
    taskInstances(date: String!): [TaskInstance!]!
    dayContexts(date: String!): [DayContext!]!
    disruption(date: String!): HouseholdDisruption

    dayPlan(date: String!, personId: ID): DayPlan!
    myDayPlan(date: String!): DayPlan!

    wheels: [RotationWheel!]!
    wheel(id: ID!): RotationWheel

    supplies(includeArchived: Boolean = false, needsSoonOnly: Boolean = false): [SupplyItem!]!
    supply(id: ID!): SupplyItem
  }

  type Mutation {
    createPerson(name: String!): Person!

    createTaskDefinition(input: CreateTaskDefinitionInput!): TaskDefinition!
    createTaskDefinitionFull(input: CreateTaskDefinitionFullInput!): TaskDefinition!
    updateTaskDefinition(input: UpdateTaskDefinitionInput!): TaskDefinition!

    upsertTaskSchedule(input: UpsertTaskScheduleInput!): TaskSchedule!
    deleteTaskSchedule(taskDefinitionId: ID!): Boolean!

    addTaskConstraint(input: AddTaskConstraintInput!): TaskConstraint!
    updateTaskConstraint(input: UpdateTaskConstraintInput!): TaskConstraint!
    deleteTaskConstraint(id: ID!): Boolean!

    addTaskDependency(input: AddTaskDependencyInput!): TaskDependency!
    updateTaskDependency(input: UpdateTaskDependencyInput!): TaskDependency!
    deleteTaskDependency(id: ID!): Boolean!

    upsertDayContext(input: UpsertDayContextInput!): DayContext!
    setDisruption(input: SetDisruptionInput!): HouseholdDisruption!

    generateDayPlan(date: String!, asOfDate: String, overwriteAssignments: Boolean = false): DayPlan!

    createTaskInstance(
      date: String!
      segment: Segment!
      taskDefinitionId: ID!
      assignedToId: ID
      notes: String
      sourceKey: String
    ): TaskInstance!

    completeTaskInstance(taskInstanceId: ID!, personId: ID, notes: String): TaskInstance!

    # NOTE: Wheel-linked tasks are never “skipped into oblivion”.
    # skipTaskInstance will defer wheel tasks instead.
    skipTaskInstance(taskInstanceId: ID!, reason: String): TaskInstance!

    reopenTaskInstance(taskInstanceId: ID!): TaskInstance!
    snoozeTaskInstance(taskInstanceId: ID!, untilDate: String!, reason: String): TaskInstance!
    updateTaskInstanceNotes(taskInstanceId: ID!, notes: String): TaskInstance!
    reassignTaskInstance(taskInstanceId: ID!, assignedToId: ID): TaskInstance!

    # Wheel management
    createWheel(
      name: String!,
      cadence: WheelCadence!,
      graceDays: Int,
      maxNewTasksPerDay: Int = 1
    ): RotationWheel!

    renameWheel(wheelId: ID!, name: String!): RotationWheel!
    setWheelCadence(wheelId: ID!, cadence: WheelCadence!): RotationWheel!
    setWheelGraceDays(wheelId: ID!, graceDays: Int): RotationWheel!
    setWheelMaxNewTasksPerDay(wheelId: ID!, maxNewTasksPerDay: Int!): RotationWheel!
    setWheelEnabled(wheelId: ID!, enabled: Boolean!): RotationWheel!

    addWheelItemTask(wheelId: ID!, taskDefinitionId: ID!, order: Int): WheelItem!
    removeWheelItem(wheelItemId: ID!): Boolean!
    reorderWheelItems(wheelId: ID!, wheelItemIds: [ID!]!): [WheelItem!]!

    upsertSupplyItem(name: String!, notes: String, priority: Int, archived: Boolean): SupplyItem!
    updateSupplyItem(
      id: ID!
      name: String
      notes: String
      priority: Int
      needSoon: Boolean
      archived: Boolean
    ): SupplyItem!

    setSupplyNeedSoon(supplyItemId: ID!, needSoon: Boolean!): SupplyItem!
    markSupplyBought(supplyItemId: ID!, boughtAt: DateTime, notes: String): SupplyItem!
  }
`;

----

In src/planner/wheels.ts on line: import type { TaskConstraintRecord } from "./constraints.js";

we get:
'"./constraints.js"' has no exported member named 'TaskConstraintRecord'. Did you mean 'TaskConstraint'?ts(2724)

In src/planner/dayPlan.ts:
on line: import type { TaskConstraintRecord } from "./constraints.js";
we get: '"./constraints.js"' has no exported member named 'TaskConstraintRecord'. Did you mean 'TaskConstraint'?ts(2724)

In src/resolvers.ts:
on line:
    wheels: async (_: unknown, __: unknown, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.rotationWheel.findMany({
        orderBy: { name: "asc" },
        include: {
          items: {
            orderBy: { order: "asc" },
            include: {
              taskDefinition: true,
              states: true,
            },
          },
        },
      });
    },

we get: Object literal may only specify known properties, and 'states' does not exist in type 'WheelItemInclude<DefaultArgs>'.ts(2353)

we get the same error for wheel.

also on:
      return ctx.prisma.rotationWheel.create({
        data: {
          name: args.name,
          cadence: args.cadence,
          enabled: true,
          graceDays: args.graceDays ?? null,
          maxNewTasksPerDay: args.maxNewTasksPerDay ?? 1,
        },
        include: { items: { orderBy: { order: "asc" }, include: { taskDefinition: true, states: true } } },
      });

we get: 
Object literal may only specify known properties, and 'graceDays' does not exist in type '(Without<RotationWheelCreateInput, RotationWheelUncheckedCreateInput> & RotationWheelUncheckedCreateInput) | (Without<...> & RotationWheelCreateInput)'.ts(2353)
RotationWheel.ts(1413, 3): The expected type comes from property 'data' which is declared here on type '{ select?: RotationWheelSelect<DefaultArgs> | null | undefined; omit?: RotationWheelOmit<DefaultArgs> | null | undefined; include?: RotationWheelInclude<...> | ... 1 more ... | undefined; data: (Without<...> & RotationWheelUncheckedCreateInput) | (Without<...> & RotationWheelCreateInput); }'
and we also get:
Object literal may only specify known properties, and 'states' does not exist in type 'WheelItemInclude<DefaultArgs>'.ts(2353)

and on line:
    setWheelMaxNewTasksPerDay: async (_: unknown, args: { wheelId: string; maxNewTasksPerDay: number }, ctx: GraphQLContext) => {
      requireViewer(ctx);
      return ctx.prisma.rotationWheel.update({ where: { id: args.wheelId }, data: { maxNewTasksPerDay: args.maxNewTasksPerDay } });
    },

we get:
    setWheelEnabled: async (_: unknown, args: { wheelId: string; enabled: boolean }, ctx: GraphQLContext) => {

In prisma/seed.ts:
on lines:
  return prisma.rotationWheel.upsert({
    where: { name: spec.name },
    update: {
      cadence: spec.cadence as any,
      enabled,
      advancePolicy: advancePolicy as any,
      graceDays: spec.graceDays ?? null,
      maxNewTasksPerDay: spec.maxNewTasksPerDay ?? 0,
    },
    create: {
      name: spec.name,
      cadence: spec.cadence as any,
      enabled,
      advancePolicy: advancePolicy as any,
      graceDays: spec.graceDays ?? null,
      maxNewTasksPerDay: spec.maxNewTasksPerDay ?? 0,
    },
  });
}

we get: 
Object literal may only specify known properties, and 'graceDays' does not exist in type '(Without<RotationWheelUpdateInput, RotationWheelUncheckedUpdateInput> & RotationWheelUncheckedUpdateInput) | (Without<...> & RotationWheelUpdateInput)'.ts(2353)
RotationWheel.ts(1541, 3): The expected type comes from property 'update' which is declared here on type '{ select?: RotationWheelSelect<DefaultArgs> | null | undefined; omit?: RotationWheelOmit<DefaultArgs> | null | undefined; include?: RotationWheelInclude<...> | ... 1 more ... | undefined; where: RotationWheelWhereUniqueInput; create: (Without<...> & RotationWheelUncheckedCreateInput) | (Without<...> & RotationWheelC...'
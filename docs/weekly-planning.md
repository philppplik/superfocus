# Weekly planning

Status: concept, step 1 of 3 (research and product concept). Interface
design is step 2, implementation is step 3. Nothing in this document is
built yet.

Superfocus today is a day planner with a week around it: goals, tasks on
weekdays, a focus timer, and a review. Weekly planning turns that into a
product with a weekly rhythm: decide on Monday what the week is for,
adapt it in two minutes each morning, and close it on Friday. The day
stays the unit of execution. The week becomes the unit of intention.

## Research summary

### What good products do

**Quest** connects long-term goals to the daily plan and tracks focused
time against them, with keyboard-first capture and a calm daily
reflection rhythm. The lesson: the goal is the anchor, the day is where
it becomes real, and tracked time is the feedback loop. Quest has no
explicit weekly planning layer; the week is implied by goals and review.
Source: <https://quest.app/>

**Sunsama** is the reference for rituals. Weekly planning and weekly
review are two short guided rituals built around weekly objectives.
Planning lists unfinished objectives from last week with an explicit
carry-over action, shows a backlog bucket for the next week or two, and
a "what remains" card that checks whether the planned work fits the
week. Daily planning forces time estimates against real capacity and
warns on overflow; the shutdown ritual rolls unfinished tasks over
deliberately instead of silently. Sources:
<https://help.sunsama.com/docs/usage-guides/weekly-objectives/weekly-planning/>,
<https://lifestack.ai/blog/sunsama-review>

**Akiflow** combines a universal inbox, time frames (Today, This Week,
This Month, Someday), and guided rituals for daily and weekly planning
and shutdown. Tasks can live in a broader time frame until the user is
ready to place them on a day or into a calendar slot. Weekly planning
reviews completed and overdue work, prior goals, new weekly goals, and
then time blocking. The lesson: a holding layer between "someday" and
"Tuesday 10:00" is what makes weekly planning possible at all. Sources:
<https://akiflow.com/blog/best-weekly-planner-apps-2026>,
<https://dhruvirzala.com/akiflow-review/>

**Motion** is the opposite pole: automatic scheduling by duration,
deadline, and priority, continuously replanned when the calendar
changes, with feasibility warnings when commitments no longer fit. The
lesson is not the automation itself but the honesty: a plan that
physically cannot fit must say so early. The risk is a plan that moves
on its own and stops feeling like a commitment. Sources:
<https://saastracker.org/products/motion>,
<https://viktor.com/blog/motion-ai-review>

**Things 3** shows the calm list model: Today, Upcoming (a timeline of
the coming days), Anytime (no date, ready when you are), Someday (not
committed). Weekly planning is a fluid drag between these lists, with no
capacity math and no rituals. The lesson: separation of commitment
levels keeps lists trustworthy; the cost is that overload stays
invisible. Sources:
<https://www.gappsy.com/tools/culturedcode/>,
<https://gocarnet.com/en/blog/things-3-alternative>

**Structured** makes the day a single vertical timeline where gaps are
real space, so overcommitment is visible before it happens, and the
week is seven of those columns side by side. An inbox holds unscheduled
tasks, and an energy total flags overplanned days. The lesson: capacity
can be shown spatially, without numbers or warnings. Source:
<https://coolcuration.com/structured-app-review-uk>

**Amie** pairs calendar and todos with drag-to-schedule chips. Its
weekly planner template is instructive: three outcomes that would make
the week a win, one main focus per day, and a 30-minute weekly review
split into look back, clear the decks, look ahead. Source:
<https://amie.so/templates/weekly-planner>

**Morgen** adds Frames: recurring templates of the ideal week (deep work
mornings, admin afternoons) with filters, so planning places tasks into
the right kind of time instead of any open slot. Its planner suggests a
plan as preview blocks and only schedules what the user approves. The
lesson: suggestions with approval beat silent automation, and an ideal
week template reduces weekly decisions. Sources:
<https://www.morgen.so/guides/how-to-use-frames>,
<https://www.morgen.so/ai-planner>

**Routine** is the all-in-one pole: tasks, calendar, notes, and projects
in one workspace with a keyboard console and a single-screen weekly
planner. The lesson is capture speed; the risk is scope. Superfocus
should not become a workspace. Sources:
<https://akiflow.com/blog/sunsama-vs-routine>,
<https://toolguide.io/en/tool/routine/>

**Notion Calendar** shows the database approach: tasks become blocks
when dragged onto hours in a week grid, color-coded by category. It
works, but only after the user builds the system. The lesson:
flexibility without opinion creates setup work. Source:
<https://blokit.io/blog/notion-time-blocking>

**Todoist** contributes the review habit and simple weekly goals:
completed-task counts per day and week, a weekly goal, and a written
weekly review method (get clear, get current, get creative) with top
priorities laid out Monday to Friday. Sources:
<https://www.todoist.com/productivity-methods/weekly-review>,
<https://www.todoist.com/help/todoist/features/use-the-productivity-view-in-todoist-6S63uAa9>

**Linear Cycles** are the team version of the same idea: a time-boxed
set of work, a capacity dial estimated from the previous three cycles,
a scope line that makes mid-cycle additions visible, and automatic
rollover of unfinished issues. The lessons: capacity should be learned
from history, scope creep should be visible, and rollover policy is a
product decision, not an accident. Source:
<https://linear.app/docs/use-cycles>

**GTD (David Allen)** supplies the ritual skeleton: capture, clarify,
organize, reflect, engage, with the weekly review as the critical
habit, in three parts: get clear (inboxes to zero), get current
(calendar past and future, every project has a next action), get
creative (someday/maybe). Sources:
<https://bookexplained.com/books/getting-things-done/lessons/>,
<https://tydy.dev/en/blog/getting-things-done-method>

**Cal Newport** supplies the execution layer: a weekly plan that
allocates days to objectives, daily time blocks derived from it, a
revision method when the day breaks (redraw the remaining blocks instead
of abandoning the plan), and a shutdown ritual that closes open loops.
Sources: <https://cyklio.eu/en/cal-newport-time-block-planner/>,
<https://blokit.io/blog/cal-newport-time-blocking>

### Patterns that repeat everywhere

1. **A weekly intention layer above tasks.** Objectives, outcomes, or
   a top three. Weeks planned as task lists fail; weeks planned as a
   few outcomes hold.
2. **Capacity is explicit.** Estimates against available hours, spatial
   gaps, a capacity dial, or a feasibility warning. Every serious tool
   makes overload visible before the week starts.
3. **A holding layer.** Backlog, Anytime, This Week, Someday. Work needs
   a place that is committed to the week but not yet to a day.
4. **Rituals, not screens.** Monday planning, a two-minute morning
   adaptation, Friday review and shutdown. The flow matters more than
   the grid.
5. **Carry-over is a decision.** Sunsama asks, Linear automates, GTD
   reviews. Silent infinite rollover is the failure mode.
6. **Review feeds planning.** Last week's actuals (tracked time,
   completed objectives) are the input to next week's capacity and
   intentions.
7. **Suggestions need approval.** Morgen previews, Motion moves. For a
   calm personal tool, preview wins.

## Product concept

### The weekly layer

Superfocus gains one new concept: the **week plan**. A week plan has:

- **Three outcomes.** Short statements of what would make the week a
  win, each linked to a goal. Not tasks: outcomes. "Homepage rework
  shipped", not "work on homepage". Maximum three, enforced by the UI.
- **Goal budgets.** Planned focus hours per goal for this week, against
  the existing weekly goal in hours. Budgets answer "where should my
  focused time go" before tasks answer "what exactly".
- **A week list.** Tasks committed to this week but not yet to a day.
  This is the holding layer Superfocus lacks today: currently every
  task must sit on a weekday, which forces fake precision on Monday.
- **Capacity.** Planned minutes (estimates) against the weekly goal.
  One quiet bar, no warnings, no red. Overfull is shown, not scolded.

Everything else already exists: tasks on days (Plan), today's selection
and timeline (Today), execution (Focus), the month (Calendar), and
actuals (Review). Weekly planning connects them into a loop:

```text
Goals -> Week plan (outcomes, budgets, week list)
      -> Plan (tasks on days)
      -> Today (selection, timeline)
      -> Focus (tracked time)
      -> Review (actuals vs. budgets and outcomes)
      -> next Week plan (carry-over decisions, learned capacity)
```

### How it flows into the existing views

- **Today** shows the week's outcomes as one quiet line at the top and
  marks tasks that serve an outcome. The morning question changes from
  "what is on my list" to "what moves an outcome today".
- **Plan** stays the seven day columns, but gains the week list as an
  eighth, narrower column on the left ("This week"). Planning the week
  is dragging from the week list onto days; adapting is dragging back.
- **Calendar** stays the month overview. Days show outcome markers when
  a task serving an outcome sits on them. No new interaction.
- **Review** compares planned vs. actual: budget hours per goal against
  tracked hours, outcomes done/moved/dropped, and the capacity lesson
  ("planned 22 h, tracked 15.8 h") that seeds next week's budgets.
- **Goals** shows each goal's budget for the current week next to its
  tracked progress.

### Carry-over policy

Unfinished work never rolls over silently. At the Friday review (or the
first open of a new week), each unfinished outcome and week-list task
gets one explicit choice: carry to next week, move to Someday, or drop.
Tasks left on past days surface in the same step. This is the Sunsama
model, deliberately not the Linear model: for one person, the decision
is the point.

### Scope discipline

Deliberately not part of weekly planning in Superfocus:

- No automatic scheduling. The app may suggest, never move work alone.
- No calendar integration, meetings, or booking links.
- No inbox from other tools, no notes, no projects hierarchy.
- No priorities beyond outcomes (no P1-P4 flags on every task).
- No streaks, karma, or gamification.
- No multi-week planning beyond next week. One week of intention, one
  week of preview at most.

## User flows

### Weekly planning ritual (Monday, about 10 minutes)

Entry: a quiet card on Today on the first open of the week, or the
"Plan the week" action in Plan. Guided, one step per screen, skippable,
resumable. No modal wall.

1. **Look back.** Last week's outcomes (done/moved/dropped), tracked
   hours against budget per goal. One screen, read-only.
2. **Carry over.** Unfinished outcomes and week-list tasks, one choice
   each: carry, someday, drop. Default focus on carry, one key each.
3. **Outcomes.** Write up to three outcomes, pick a goal for each.
   Empty is allowed; three is the cap.
4. **Budgets.** Planned hours per goal with steppers, prefilled from
   last week's actuals, summed against the weekly goal. The capacity
   bar fills as budgets grow.
5. **Week list.** Pull tasks into the week: existing tasks from goals,
   quick-add new ones, each with an optional estimate (15/30/60/90
   minutes chips, no free-form numbers). Planned minutes update the
   capacity bar.
6. **Place the big rocks.** Optionally drag the largest tasks onto
   days in Plan. The ritual ends by opening Plan with the week list
   visible, not by demanding a full schedule.

### Daily adaptation (morning, about 2 minutes)

Not a wizard. Today opens with yesterday's unfinished tasks first, each
with three quiet actions: today, week list, drop. Then the outcomes
line and today's tasks. One optional estimate check: today's planned
minutes against a soft day budget derived from the weekly goal. Done.

### Weekly review (Friday, about 10 minutes)

Entry: card on Today from Friday afternoon, or Review view action.

1. **Outcomes.** Mark each done, moved, or dropped. One line of
   reflection per outcome, optional.
2. **Actuals.** Tracked hours per goal against budget, focus share,
   best day. Read-only, from existing Review data.
3. **Clear the decks.** Week list and past-day leftovers: carry,
   someday, drop, same interaction as Monday step 2.
4. **Next week seed.** Optionally write next week's first outcome.
   Monday planning then starts pre-filled, not blank.

The review writes a week record (see data model) so history survives
even though tasks keep moving.

## Data model implications

Current `Doc`: goals, tasks (goal, weekday 0-6, done, tracked seconds,
start, duration), next id, weekly goal hours, theme, week seconds.
All additions are optional fields with defaults, so old documents load
unchanged and new documents degrade gracefully in old builds.

New entities:

```text
WeekPlan {
  week_start: str        // ISO date of Monday, e.g. "2027-01-04"
  outcomes: Vec<Outcome> // max 3
  budgets: Vec<Budget>   // per goal
  planned_at: u64        // ritual completion, 0 = not planned
  reviewed_at: u64       // 0 = not reviewed
}
Outcome { id, title, goal_id, state }        // state: open/done/moved/dropped
Budget  { goal_id, planned_min }
WeekRecord { week_start, outcomes, budgets, tracked_min_per_goal,
             planned_min, tracked_min }     // written at review, immutable
```

Task changes (all optional, defaulted):

```text
Task {
  ...existing fields
  day: i64          // -1 = week list, -2 = someday, 0-6 = weekday
  estimate_min: u64 // 0 = no estimate
  outcome_id: u64   // 0 = none
  week_start: str   // week the task is committed to, "" = uncommitted
}
```

Notes:

- `day` becomes signed to hold the week list and someday without a new
  entity. Existing values 0-6 are unchanged.
- `week_start` on tasks and plans is what makes real week rollover and
  history possible; today the app only knows weekdays. This replaces
  the fixed sample `week_secs` over time.
- Capacity is derived, never stored: sum of estimates of week tasks
  plus tracked time, against `week_goal_h`.
- `WeekRecord` is append-only history for Review trends and learned
  capacity (average tracked hours of the last three reviewed weeks,
  the Linear capacity idea at personal scale).

## Interface direction

Step 2 will design this properly; the direction is fixed here.

- **Plan becomes the weekly surface.** No new top-level view. Plan
  gains the week list column on the left and a slim header strip:
  outcomes (three short lines with goal dots), capacity bar
  (planned vs. weekly goal), and budget chips per goal. The seven day
  columns stay as they are. Weekly planning is something you do in
  Plan, guided by the ritual, not a separate place.
- **Rituals are focused sheets**, one step per screen, large type,
  keyboard-first (Enter advances, Esc leaves and resumes later),
  progress shown as quiet dots. No eyebrows, no explanatory paragraphs;
  one short question per step.
- **Interactions:** add task inline in the week list with estimate
  chips; move between week list and days with the existing move keys
  and drag where the platform allows; prioritize by outcome link and
  order, not flags; capacity updates live as estimates change.
- **Visual language:** existing rules apply. Strokes at 10 percent
  opacity, no accent stripes, goal color as dot or pill, Iris
  (`#6E6BF2`) for the capacity bar and outcome markers, no pulsing
  indicators, no text walls. Overcapacity is shown by the bar passing
  its track end, in the same Iris, never alarm red.
- **Today** gets the outcomes line and the morning leftover row.
  **Review** gets planned-vs-actual and the review entry. **Calendar**
  only gains outcome markers. Navigation does not grow.

## Implementation steps

MVP (one coherent release):

1. Data model: signed `day`, `estimate_min`, `outcome_id`,
   `week_start`, `WeekPlan` in `Doc`, migration defaults, tests.
2. Week list column in Plan with add/move/estimate interactions.
3. Outcomes and budgets header in Plan, capacity bar.
4. Monday ritual (six steps) and Friday review (four steps) as guided
   sheets, resumable, skippable.
5. Carry-over decisions in both rituals; past-day leftovers surface.
6. Today outcomes line and morning leftover actions.
7. Review planned-vs-actual and `WeekRecord` writing.
8. Real week rollover based on `week_start`, replacing fixed sample
   week values for real data.

Later:

- Someday list UI (data field ships in MVP, surface can follow).
- Learned capacity suggestion from the last three reviewed weeks.
- Ideal-week templates (Morgen Frames at personal scale): recurring
  budget and placement presets per weekday.
- Next-week preview column in Plan from Thursday on.
- Estimate-vs-actual feedback per goal in Review.
- Optional suggestion pass ("place the week list") with preview and
  approval, never silent automation.

## Open questions for Philipp

1. Ritual timing: plan on Monday morning, Sunday evening, or Friday
   review flowing straight into next week's plan?
2. Outcomes: strictly three, or up to five? Linked to goals always, or
   free-standing allowed?
3. Budgets per goal in hours, or is one weekly capacity number enough?
4. Estimates: chips (15/30/60/90) or free minutes? Required or optional?
5. Week list column in Plan, or a separate Weekly view after all?
6. Someday: needed in the MVP, or is dropping enough?
7. Capacity source: the existing weekly goal hours, or a separate
   available-hours setting per weekday (work, school, free days)?
8. Review reflection text: one line per outcome, or no writing at all?


## Decisions

Philipp reviewed the open questions on 2027-01-01 and decided:

1. Ritual timing is a user setting (Monday morning, Sunday evening, or
   Friday review into next week), default Monday morning.
2. Up to five outcomes; restrictions can be relaxed in settings,
   including free-standing outcomes.
3. Budgets per goal and total capacity, mode selectable in settings.
4. Estimates are optional chips.
5. Week list is a column in Plan.
6. Someday is part of the MVP.
7. Capacity is customizable per weekday, weekly goal as the default.
8. One reflection line per outcome in the review.

Onboarding and tooltips were added to the scope: first-run guided setup
for the key settings, a short feature tour, one-time dismissible hints
for new features, and a restart option in settings.

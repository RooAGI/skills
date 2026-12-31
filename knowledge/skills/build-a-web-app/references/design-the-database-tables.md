# Design the database tables

Design a schema that enforces the data's rules in the database and makes the app's real queries fast.

## Workflow

1. **Collect requirements.** Get from the conversation or codebase, and ask only for what blocks the design:
   - Engine and version (default: PostgreSQL 18; check `docker-compose.yml`, ORM config, or Supabase project if present)
   - Entities and how they relate, in plain language
   - The 5-10 most frequent or most important queries, including filters and sort order
   - Volume and growth (rows per table per year), read/write mix
   - Tenancy (single app, multi-tenant by organization), retention, audit, and compliance needs (PII, deletion requests)
   - ORM or migration tool in use (Prisma, Drizzle, Rails, Django, Alembic, Supabase migrations, plain SQL)

2. **Model entities and relationships.** List entities, attributes, and cardinality (1:1, 1:N, N:M). Normalize to 3NF by default; denormalize only for a named query that needs it, and say which.

3. **Choose keys and types** using the PostgreSQL reference below. Defaults for Postgres: `bigint generated always as identity` or `uuid DEFAULT uuidv7()` primary keys, `text` over `varchar(n)`, `timestamptz` for every timestamp, `numeric` for money.

4. **Encode the rules as constraints.** `NOT NULL` wherever a value is required, `UNIQUE` for natural keys, `CHECK` for ranges and allowed values, foreign keys with a deliberate `ON DELETE` choice for each. Data rules that live only in app code get broken by the next script or admin fix.

5. **Derive indexes from the queries in step 1**, not from a checklist. For each query, name the index that serves it. Index every foreign key column you join or cascade on (Postgres does not do this automatically). Do not add an index a `UNIQUE` or primary key already provides.

6. **Write the deliverable**: DDL, ERD, index rationale, and migrations with rollback, using the full example below. Match the user's migration tool if they have one.

7. **Verify.** If a database is available (local Postgres, Docker `postgres:18`, a Supabase branch), run the DDL, insert a few rows, and `EXPLAIN` the key queries to confirm the planned indexes are used. Otherwise, walk each query from step 1 against the schema by hand. Then check the list below.

## Checks before delivering

- Every query from step 1 is served by a stated index or is explained as a scan that is fine at the expected size.
- Every foreign key has an explicit `ON DELETE` behavior and an index on the referencing column.
- No timestamp without time zone; no floating point for money; no `varchar(255)` by habit.
- `updated_at` actually updates: a `DEFAULT now()` only sets it on insert, so add a trigger or set it in the ORM.
- Uniqueness that should ignore case (emails, usernames) is enforced case-insensitively.
- Multi-tenant tables carry `tenant_id` (or `org_id`), include it in unique constraints and leading index columns, and have row-level security if the database is reachable from clients (always on Supabase).
- Migrations that touch large existing tables avoid long locks (see migration safety in the PostgreSQL reference below).
- Rollback scripts are real inverses, and destructive rollbacks (dropping a column with data) are called out.

## Worked example

Request: "Multi-tenant project tracker: orgs, users who can belong to several orgs, projects per org, tasks per project. The main screen lists a project's open tasks by due date."

- Entities: `orgs`, `users`, `org_members` (N:M between users and orgs with a `role`), `projects` (N:1 org), `tasks` (N:1 project, optional assignee).
- Key query: open tasks for one project ordered by due date, so a partial index `ON tasks (project_id, due_at) WHERE status <> 'done'`.
- Rules as constraints: `UNIQUE (org_id, user_id)` on `org_members`; `CHECK (role IN ('owner','admin','member'))`; `status` limited by `CHECK`; unique project name per org with `UNIQUE (org_id, name)`.
- Deletes: removing an org cascades to projects and tasks; deleting a user sets `tasks.assignee_id` to null instead of deleting tasks.
- Tenancy: `tasks` carries `org_id` so row-level security can check membership without a join through `projects`, and a composite foreign key `(project_id, org_id) -> projects (id, org_id)` keeps the two consistent.

The full DDL for this example is in the full example below.

## Failure modes

- Designing tables before knowing the queries, then indexing every column "just in case". Each index slows every write.
- Postgres `ENUM` types for values that will change. Adding a value is easy, but removing or renaming one is painful; a `CHECK` constraint or lookup table is easier to evolve.
- Soft deletes (`deleted_at`) added everywhere by default. They leak into every query and unique constraint. Use them where there is a real restore or audit need, and pair them with partial unique indexes.
- Polymorphic foreign keys (`commentable_type` + `commentable_id`) that the database cannot enforce. Prefer separate nullable FKs with a `CHECK` that exactly one is set, or separate tables.
- Storing structured, queried fields inside `jsonb`. JSON is for sparse or truly variable attributes; anything you filter, join, or constrain on deserves a column.

## PostgreSQL reference

Current major version: PostgreSQL 18. Features marked (18) need 18 or later; say so when the user's version is older.

## Contents
- Naming
- Primary keys
- Data types
- Constraints
- Indexes
- Newer features worth using
- Multi-tenancy and row-level security
- Partitioning and scale
- Migration safety

## Naming

- `snake_case`, plural table names (`users`, `order_items`), singular column names.
- Foreign keys: `<referenced_singular>_id` (`user_id`, `org_id`).
- Name constraints and indexes so errors are readable: `users_email_key`, `tasks_project_id_fkey`, `idx_tasks_project_due_open`.
- Avoid reserved words as names (`user`, `order`, `group`).

## Primary keys

| Choice | Use when | Notes |
|---|---|---|
| `bigint GENERATED ALWAYS AS IDENTITY` | Internal IDs, single database | Smallest and fastest. Prefer identity over `serial`, which is legacy. |
| `uuid DEFAULT uuidv7()` (18) | IDs exposed in URLs, generated across services, merged datasets | Time-ordered, so inserts stay local in the B-tree index, unlike random UUIDv4. On 17 or earlier, generate UUIDv7 in the app or use `gen_random_uuid()`. |
| Natural key | Stable codes such as ISO country codes | Rarely; natural keys change more than people expect. |

UUIDv7 embeds the creation time; do not use it where exposing that time is a problem.

## Data types

| Data | Use | Avoid |
|---|---|---|
| Text | `text`, with a `CHECK (char_length(x) <= n)` if a limit matters | `varchar(255)` by habit; there is no performance gain |
| Timestamps | `timestamptz` | `timestamp` without time zone |
| Dates only | `date` | Strings |
| Money | `numeric(12,2)` or integer minor units (`amount_cents bigint`) | `real`, `double precision`, `money` |
| Booleans | `boolean NOT NULL DEFAULT false` | Nullable booleans (three states by accident) |
| Allowed values | `text` + `CHECK (status IN (...))`, or a lookup table | `ENUM` types for lists that will change |
| Flexible attributes | `jsonb` (never `json`) | JSON for fields you filter or join on |
| Case-insensitive text | Unique index on `lower(email)`, or `citext` | Relying on the app to lowercase |
| IP addresses | `inet` | Text |
| Ranges | `tstzrange`, `daterange` | Two columns with no overlap protection |

## Constraints

- `NOT NULL` on every column that must have a value. Nullable should be a decision.
- `UNIQUE` for natural keys; in multi-tenant tables, scope it: `UNIQUE (org_id, slug)`.
- `CHECK` for ranges and allowed values: `CHECK (quantity > 0)`.
- Foreign keys with an explicit `ON DELETE`:
  - `CASCADE` for owned children (an order's line items)
  - `SET NULL` for optional references (a task's assignee)
  - `RESTRICT` / `NO ACTION` (default) for anything whose loss should block the delete
- Exclusion constraints for no-overlap rules (bookings): `EXCLUDE USING gist (room_id WITH =, during WITH &&)` (needs the `btree_gist` extension).

## Indexes

- Postgres does not index foreign key columns automatically. Index the referencing column whenever you join on it or delete parent rows, or cascades and joins will scan.
- `PRIMARY KEY` and `UNIQUE` already create an index; do not add a duplicate.
- Composite index order: equality columns first, then range or sort columns. `(project_id, due_at)` serves `WHERE project_id = $1 ORDER BY due_at`.
- Partial indexes for hot subsets: `... WHERE status <> 'done'`, `... WHERE deleted_at IS NULL`. Also the way to make uniqueness ignore soft-deleted rows.
- Expression indexes must match the query expression: `ON users (lower(email))` serves `WHERE lower(email) = $1`.
- Covering indexes with `INCLUDE (col)` enable index-only scans for small, hot reads.
- `jsonb`: a GIN index (`USING gin (attrs jsonb_path_ops)`) for containment queries (`@>`).
- Full-text: a generated `tsvector` column with a GIN index; trigram (`pg_trgm`) GIN for `ILIKE '%term%'`.
- BRIN for huge append-only tables ordered by time (logs, events).
- Skip scan (18): a multicolumn B-tree index can now serve queries that omit the leading column, when that column has few distinct values. It helps, but an index whose leading column matches the filter is still faster.
- Check usage later with `pg_stat_user_indexes` (`idx_scan = 0` means unused) and drop what is not used.

## Newer features worth using

- `uuidv7()` (18) - time-ordered UUID primary keys, see above.
- Virtual generated columns (18) - `GENERATED ALWAYS AS (expr)` is now virtual by default (computed on read, no storage). Virtual columns cannot be indexed; add `STORED` when you need an index on the column or read it constantly.
- Temporal constraints (18) - `PRIMARY KEY (id, valid_period WITHOUT OVERLAPS)` and `UNIQUE (... WITHOUT OVERLAPS)` on range columns, and `FOREIGN KEY (..., PERIOD valid_period)`, for versioned or effective-dated records (prices, contracts, assignments). Needs the `btree_gist` extension when the key mixes scalar and range columns.
- `RETURNING OLD.*, NEW.*` (18) - read before and after values in one `UPDATE`, useful for audit logging without triggers.
- `NULLS NOT DISTINCT` (15) - `UNIQUE NULLS NOT DISTINCT (a, b)` treats nulls as equal, so only one row with `b IS NULL` is allowed.
- `MERGE` (15) - standard upsert-and-delete in one statement; `INSERT ... ON CONFLICT` remains the simple upsert.

## Multi-tenancy and row-level security

- Shared tables with a `tenant_id` / `org_id` column suit most SaaS apps. Put the tenant column first in composite indexes and inside unique constraints.
- Denormalize `org_id` onto child tables that policies must check, and keep it consistent with a composite foreign key to the parent: `FOREIGN KEY (project_id, org_id) REFERENCES projects (id, org_id)` (the parent needs `UNIQUE (id, org_id)`).
- Row-level security: `ALTER TABLE t ENABLE ROW LEVEL SECURITY;` plus policies per operation. On Supabase, every table in an exposed schema needs RLS enabled and policies, because clients query it directly with the anon or authenticated key. Index the columns policies filter on.
- Wrap per-row function calls in policies in a subselect (`(select auth.uid())`) so they are evaluated once per query instead of once per row.

## Partitioning and scale

- Partition only when a table is large (roughly 100M+ rows or hundreds of GB) and queries or retention align with the partition key, usually time. Declarative range partitioning by month is the common case; dropping an old partition is far cheaper than `DELETE`.
- Primary keys and unique constraints on partitioned tables must include the partition key.
- Before partitioning, check that the right indexes and `VACUUM`/autovacuum settings are in place; most "big table" problems are index problems.

## Migration safety

On tables with real traffic:

- `CREATE INDEX CONCURRENTLY` (and `DROP INDEX CONCURRENTLY`) to avoid blocking writes. It cannot run inside a transaction block, so put it in its own migration and disable the tool's wrapping transaction.
- Adding a column with a constant default is instant. Adding `NOT NULL` to an existing column scans the table under a lock. Instead: on 18, `ADD CONSTRAINT x NOT NULL col NOT VALID`, backfill, then `VALIDATE CONSTRAINT x`; on older versions, add `CHECK (col IS NOT NULL) NOT VALID`, backfill, validate, then `SET NOT NULL` (the validated check lets Postgres skip the scan).
- Add foreign keys as `NOT VALID`, then `VALIDATE CONSTRAINT` in a separate step so the validation does not block writes.
- Set `lock_timeout` (for example `SET lock_timeout = '5s'`) so a migration waiting on a lock fails instead of queueing all traffic behind it.
- Rename and type changes break running app versions. Use expand and contract: add the new column, dual-write, backfill, switch reads, then drop the old column in a later release.

## Final checklist

- Keys: every table has a primary key; the type is deliberate.
- Types: `timestamptz`, `text`, `numeric` or integer cents, `jsonb` only for variable attributes.
- Constraints: `NOT NULL`, `UNIQUE`, `CHECK`, and foreign keys with explicit `ON DELETE`.
- Indexes: one per key query, foreign keys indexed, no duplicates of PK or unique indexes.
- `updated_at` maintained by a trigger or the ORM.
- Tenancy and RLS in place where clients can reach the database.
- Migrations reversible and safe for the table sizes involved.

## Full example

Tested on PostgreSQL 18. Adapt names and types to the domain; for PostgreSQL 17 or earlier, replace `uuidv7()` with `gen_random_uuid()` or an app-generated UUIDv7.

## Contents
- Worked example: multi-tenant project tracker (full DDL)
- Row-level security
- Text ERD
- Migration with rollback
- MongoDB collection with validation

## Worked example: multi-tenant project tracker

```sql
-- Shared trigger function: keep updated_at current on every UPDATE
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

CREATE TABLE orgs (
  id         uuid PRIMARY KEY DEFAULT uuidv7(),
  name       text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 200),
  slug       text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE users (
  id         uuid PRIMARY KEY DEFAULT uuidv7(),
  email      text NOT NULL,
  full_name  text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
-- Case-insensitive uniqueness; also serves lookups by lower(email)
CREATE UNIQUE INDEX users_email_lower_key ON users (lower(email));

CREATE TABLE org_members (
  org_id     uuid NOT NULL REFERENCES orgs (id) ON DELETE CASCADE,
  user_id    uuid NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  role       text NOT NULL DEFAULT 'member' CHECK (role IN ('owner', 'admin', 'member')),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, user_id)
);
-- The PK serves "members of an org"; this serves "orgs for a user"
CREATE INDEX idx_org_members_user ON org_members (user_id);

CREATE TABLE projects (
  id         uuid PRIMARY KEY DEFAULT uuidv7(),
  org_id     uuid NOT NULL REFERENCES orgs (id) ON DELETE CASCADE,
  name       text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (org_id, name),
  UNIQUE (id, org_id)          -- target for the composite FK from tasks
);

CREATE TABLE tasks (
  id          uuid PRIMARY KEY DEFAULT uuidv7(),
  org_id      uuid NOT NULL,
  project_id  uuid NOT NULL,
  assignee_id uuid REFERENCES users (id) ON DELETE SET NULL,
  title       text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 500),
  status      text NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done')),
  due_at      timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  -- Keeps tasks.org_id consistent with the project's org
  FOREIGN KEY (project_id, org_id) REFERENCES projects (id, org_id) ON DELETE CASCADE
);
-- Main screen: open tasks for a project by due date
CREATE INDEX idx_tasks_project_due_open ON tasks (project_id, due_at) WHERE status <> 'done';
-- "My tasks" view and the ON DELETE SET NULL from users
CREATE INDEX idx_tasks_assignee ON tasks (assignee_id) WHERE assignee_id IS NOT NULL;
-- RLS policies filter by org
CREATE INDEX idx_tasks_org ON tasks (org_id);

CREATE TRIGGER orgs_updated_at     BEFORE UPDATE ON orgs     FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER users_updated_at    BEFORE UPDATE ON users    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER tasks_updated_at    BEFORE UPDATE ON tasks    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
```

Query-to-index map for this schema:

| Query | Served by |
|---|---|
| Open tasks for a project by due date | `idx_tasks_project_due_open` (partial) |
| Tasks assigned to me | `idx_tasks_assignee` |
| Members of an org | `org_members` primary key `(org_id, user_id)` |
| Orgs a user belongs to | `idx_org_members_user` |
| Look up user by email | `users_email_lower_key` (query with `lower(email) = lower($1)`) |
| Project by name within an org | `UNIQUE (org_id, name)` |

## Row-level security

Needed whenever clients reach the database directly (always on Supabase).

```sql
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Members of the task's org can read and write its tasks.
-- current_setting('app.user_id') is set per request by the app; on Supabase use (select auth.uid()).
CREATE POLICY tasks_member_access ON tasks
  FOR ALL
  USING (EXISTS (
    SELECT 1 FROM org_members m
    WHERE m.org_id = tasks.org_id
      AND m.user_id = (select current_setting('app.user_id', true)::uuid)
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM org_members m
    WHERE m.org_id = tasks.org_id
      AND m.user_id = (select current_setting('app.user_id', true)::uuid)
  ));
```

Repeat for each tenant-scoped table. Policies that only allow reads need just `USING`; split `FOR ALL` into per-operation policies when roles differ (for example only `owner`/`admin` may delete).

## Text ERD

```
orgs  ──1:N──  projects  ──1:N──  tasks
orgs  ──N:M──  users     (via org_members, with role)
users ──1:N──  tasks     (assignee, optional)
```

Or as Mermaid, which renders on GitHub:

```mermaid
erDiagram
  orgs ||--o{ org_members : has
  users ||--o{ org_members : joins
  orgs ||--o{ projects : owns
  projects ||--o{ tasks : contains
  users |o--o{ tasks : "assigned to"
```

## Migration with rollback

Keep each migration small, and put `CONCURRENTLY` index builds in their own migration because they cannot run inside a transaction.

```sql
-- migrations/0007_add_task_priority.up.sql
BEGIN;
SET LOCAL lock_timeout = '5s';
ALTER TABLE tasks
  ADD COLUMN priority smallint NOT NULL DEFAULT 2 CHECK (priority BETWEEN 1 AND 4);
COMMIT;

-- migrations/0008_index_task_priority.up.sql  (no transaction)
CREATE INDEX CONCURRENTLY idx_tasks_project_priority_open
  ON tasks (project_id, priority) WHERE status <> 'done';
```

```sql
-- migrations/0008_index_task_priority.down.sql  (no transaction)
DROP INDEX CONCURRENTLY IF EXISTS idx_tasks_project_priority_open;

-- migrations/0007_add_task_priority.down.sql
-- Destructive: drops priority values. Back up first if they matter.
BEGIN;
SET LOCAL lock_timeout = '5s';
ALTER TABLE tasks DROP COLUMN IF EXISTS priority;
COMMIT;
```

If a `CREATE INDEX CONCURRENTLY` fails partway, it leaves an `INVALID` index; drop it and retry.

## MongoDB collection with validation

Design from access patterns: embed data read together and bounded in size, reference data that is shared or grows without limit.

```javascript
db.createCollection("tasks", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["orgId", "projectId", "title", "status", "createdAt"],
      properties: {
        orgId:     { bsonType: "objectId" },
        projectId: { bsonType: "objectId" },
        title:     { bsonType: "string", minLength: 1, maxLength: 500 },
        status:    { enum: ["todo", "in_progress", "done"] },
        assignee:  {  // embedded snapshot for list views; source of truth is users
          bsonType: "object",
          properties: { userId: { bsonType: "objectId" }, name: { bsonType: "string" } }
        },
        dueAt:     { bsonType: "date" },
        createdAt: { bsonType: "date" }
      }
    }
  }
});

// Equality, then sort, then range (the ESR rule)
db.tasks.createIndex({ projectId: 1, status: 1, dueAt: 1 });
db.tasks.createIndex({ "assignee.userId": 1, dueAt: 1 });
```

---

By OneWave-AI, MIT license. Original: https://github.com/OneWave-AI/claude-skills/tree/57e9c62bc97c0e941c79811f2a460bcb109bfa72/database-schema-designer Changes: New title and "Use this when" line. Removed or changed parts that need other files, tools or skills.

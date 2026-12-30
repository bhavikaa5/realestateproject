# Approach and algorithm choices

## Storage

Each Express application owns a JavaScript Map keyed by task ID. Three routes need a single task by ID. The Map lets each route retrieve the record directly, avoiding a scan through every task. It also preserves insertion order, which gives the default ascending ID order without sorting.

A counter generates IDs. If tasks 1, 2 and 3 exist and task 2 is deleted, the next task gets ID 4. Using the collection size plus one would overwrite task 3.

## Request handling

The server checks the optional writer credential before changing data. For PUT, it looks up the task and validates the full replacement before writing. A failed request leaves the previous task intact. The server generates IDs and timestamps so clients cannot overwrite either field.

## Listing tasks

The list route filters by completion status, sorts the matches and then returns the requested slice. Applying the filter first prevents unrelated tasks from occupying page slots. Sorting a separate array keeps other requests independent. Title comparison ignores case and uses ID to break ties. UTC timestamps have a consistent ISO format, so their string order follows time order.

## Complexity

Let n be the number of stored tasks, m the number of matches and k the number returned. Field sizes are bounded.

| Operation | Expected time | Additional space |
| --- | --- | --- |
| Create, fetch one, replace or delete | O(1) average | O(1) |
| List in ID order | O(n) | O(n) |
| Filter and sort by title or time | O(n + m log m) | O(n) |
| Serialize a page | O(k) | O(k) |

The Map holds O(n) records. Pagination limits response size, but the server still scans the collection. A restart clears all tasks and resets the counter. Separate server processes would have independent collections, so the demo uses a single local process.

## Verification

Seven automated tests cover the task lifecycle, validation, query handling, ordering and pagination, request parsing, write protection and unexpected errors. Eight curl checks exercise a running server. The final check requests a deleted task and expects 404. Both suites passed on Node.js 24.

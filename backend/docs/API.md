# Tasks API

Base URL — `http://127.0.0.1:4000`. Run the examples in order on a fresh server using Bash or Git Bash. The example timestamp will vary.

## 1. Create a task

```sh
curl -i http://127.0.0.1:4000/tasks -H 'Content-Type: application/json' -d '{"title":"Review","description":"Check layout"}'
```

**201 Created** with `Location: /tasks/1`

```json
{"id":1,"title":"Review","description":"Check layout","completed":false,"createdAt":"2026-12-30T16:02:21.655Z"}
```

Both POST and PUT require trimmed, nonempty strings for `title` (up to 150 characters) and `description` (up to 2,000). Optional `completed` must be a JSON boolean and defaults to false. Extra fields are rejected. The server assigns the numeric ID and UTC timestamp. The JSON body limit is 32 KiB.

## 2. List tasks

```sh
curl -i http://127.0.0.1:4000/tasks
curl -i 'http://127.0.0.1:4000/tasks?completed=false&sort=title&order=asc&page=1&limit=5'
```

Both examples return **200 OK** with `X-Total-Count: 1`, the number of matches before pagination.

```json
[{"id":1,"title":"Review","description":"Check layout","completed":false,"createdAt":"2026-12-30T16:02:21.655Z"}]
```

| Parameter | Accepted values | Default |
| --- | --- | --- |
| completed | true or false | Both |
| sort | id, title or createdAt | id |
| order | asc or desc | asc |
| page | Positive integer | 1 |
| limit | 1–100 | 20 when paginated |

Omit both page and limit to return all matches. A page beyond the results returns an empty array.

## 3. Retrieve one task

```sh
curl -i http://127.0.0.1:4000/tasks/1
```

**200 OK**

```json
{"id":1,"title":"Review","description":"Check layout","completed":false,"createdAt":"2026-12-30T16:02:21.655Z"}
```

## 4. Replace a task

```sh
curl -i -X PUT http://127.0.0.1:4000/tasks/1 -H 'Content-Type: application/json' -d '{"title":"Review","description":"Check layout","completed":true}'
```

**200 OK**. PUT preserves the ID and timestamp. Omitting completed resets it to false.

```json
{"id":1,"title":"Review","description":"Check layout","completed":true,"createdAt":"2026-12-30T16:02:21.655Z"}
```

## 5. Delete a task

```sh
curl -i -X DELETE http://127.0.0.1:4000/tasks/1
```

**204 No Content** with an empty body. Requesting the same ID again returns **404**.

```json
{"error":"Task not found."}
```

## Errors

For example, POST with only a title returns **400**.

```json
{"error":"description must contain 1 to 2000 characters."}
```

| Status | Reason |
| --- | --- |
| 400 | Invalid JSON, fields, positive integer ID or query |
| 401 | Missing or incorrect bearer token when write protection is enabled |
| 404 | Task or route does not exist |
| 413 | Request body exceeds 32 KiB |
| 415 | Incorrect content type or unsupported encoding |
| 500 | Unexpected server failure |

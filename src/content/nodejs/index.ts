import type { Category } from "../../types/technology";
import type { InterviewQuestion } from "../../types/question";

const entries = [
  [
    "what-is-nodejs",
    "What is Node.js, and how does it differ from JavaScript in a browser?",
    "Node.js is an open-source JavaScript runtime built on V8. It runs JavaScript outside a browser and provides server-side APIs such as file, network, and process access; browser JavaScript instead runs with web APIs and a page security model.",
    "Node.js embeds Google's V8 engine and adds runtime APIs such as node:fs, node:http, streams, and process. JavaScript is the language; Node.js is one environment that executes it. Browser environments provide DOM and window APIs, which are not built into Node.js. Both environments implement ECMAScript, though available APIs and release schedules differ.",
  ],
  [
    "nodejs-concurrency",
    "How does Node.js handle concurrent requests with a single main thread?",
    "Node.js runs JavaScript callbacks on one event-loop thread. Non-blocking I/O is delegated to the operating system or libuv; when operations complete, their callbacks are queued. CPU-heavy JavaScript can still block that thread.",
    "A request can wait for network or file I/O without occupying the JavaScript thread. The OS or libuv handles much of that work, then signals completion so the event loop can run its callback. Some APIs use libuv's worker pool. This supports many concurrent I/O operations, but does not make CPU-bound JavaScript parallel; use worker threads or separate processes for CPU-heavy work.",
  ],
  [
    "nodejs-event-loop",
    "What is the event loop, and what are its main phases?",
    "The event loop schedules callbacks as Node.js work becomes ready. Its main phases are timers, pending callbacks, idle/prepare, poll, check, and close callbacks; Promise microtasks and next-tick callbacks run between callback work.",
    "The loop advances through timers, pending callbacks, idle/prepare, poll, check, and close callbacks. Poll handles most I/O events and may wait when there is no work. setImmediate callbacks run in check; timer callbacks run when their thresholds have elapsed, not at an exact guaranteed time. Node also drains process.nextTick and Promise microtask queues between JavaScript callback turns.",
  ],
  [
    "call-stack-task-microtask",
    "What is the difference between the call stack, task queue, and microtask queue?",
    "The call stack holds JavaScript currently executing. Tasks (such as timer and I/O callbacks) wait for the stack to clear; microtasks (such as Promise handlers) are drained before the next task. Node.js also has its own nextTick queue.",
    "Synchronous code runs on the call stack. When it returns to empty, queued work can run. Promise reactions are microtasks and are drained before the next event-loop task; in Node.js, process.nextTick callbacks are processed before the regular Promise microtask queue. Exact ordering can depend on whether scheduling occurs at top level or within a callback.",
  ],
  [
    "callbacks-promises-async",
    "How do callbacks, Promises, and async/await differ?",
    "Callbacks pass a function to run later, Promises represent a future result with chaining, and async/await provides Promise-based syntax that reads sequentially. All can coordinate asynchronous work; async/await does not make it synchronous.",
    "Node-style callbacks conventionally receive an error first and a result second. Promises provide then, catch, and finally composition. An async function always returns a Promise, and await pauses that function until a Promise settles while the event loop can run other work. Choose Promises or async/await for composable flows and integrate callbacks at API boundaries.",
  ],
  [
    "callback-hell",
    "What is callback hell, and how can you avoid it?",
    "Callback hell is deeply nested asynchronous callbacks that make control flow and error handling difficult to follow. Use Promises or async/await, extract named functions, and handle errors at clear boundaries.",
    "Nested callbacks can obscure sequencing, duplicate error handling, and make cleanup hard to reason about. Promise-based APIs can be chained or used with async/await and try/catch. Convert legacy callback APIs with node:util's promisify where appropriate, and avoid wrapping an already Promise-based API unnecessarily.",
  ],
  [
    "nexttick-immediate-timeout",
    "What is the difference between process.nextTick(), setImmediate(), and setTimeout()?",
    "process.nextTick() runs after the current operation before the event loop continues; setImmediate() runs in the check phase; setTimeout() runs in the timers phase after at least its delay. Their relative order can vary by context.",
    "process.nextTick is a Node-specific high-priority queue and recursive use can starve I/O. setImmediate schedules work for the check phase, commonly after poll callbacks. setTimeout(fn, 0) schedules a timer whose actual delay is not exact. Avoid relying on a universal ordering between setImmediate and a zero-delay timer scheduled at top level.",
  ],
  [
    "nodejs-streams",
    "What are streams in Node.js, and when would you use them?",
    "Streams process data incrementally instead of buffering it all in memory. Readable, Writable, Duplex, and Transform streams suit large files, network transfers, and pipelines; backpressure helps balance producers and consumers.",
    "Readable streams supply chunks; Writable streams consume them; Duplex streams do both; Transform streams modify data as it passes through. Use stream.pipeline to connect stages and propagate errors and cleanup. Respect backpressure: a false return from write means wait for drain, or use pipeline rather than manually moving data.",
  ],
  [
    "nodejs-buffer",
    "What is a Buffer, and when is it useful?",
    "A Buffer is Node.js's fixed-length byte sequence for binary data. It is useful for files, sockets, and binary protocols; convert to text with an explicit encoding when appropriate.",
    "Buffers represent bytes rather than characters and are used throughout Node APIs for binary input and output. Create buffers with Buffer.from or Buffer.alloc; avoid deprecated unsafe allocation unless every byte is initialized before reading. Text conversion requires an encoding such as UTF-8, and binary data should not be treated as a null-terminated string.",
  ],
  [
    "commonjs-es-modules",
    "What is the difference between CommonJS and ES modules?",
    "CommonJS uses require and module.exports; ES modules use import and export with static module syntax. Node supports both, and package.json settings and file extensions affect how files are interpreted.",
    "CommonJS is Node's original module system, with synchronous require and module.exports. ECMAScript modules use import/export, support static analysis and top-level await, and have their own resolution rules. Use package.json type: module or .mjs for ESM; .cjs explicitly selects CommonJS. Check dependency compatibility when mixing systems.",
  ],
  [
    "nodejs-error-handling",
    "How do you handle errors in synchronous code, callbacks, Promises, and async/await?",
    "Use try/catch for synchronous throws, error-first callback checks for callback APIs, catch or rejection handling for Promises, and try/catch around awaited operations. Also handle errors emitted by streams and EventEmitters where required.",
    "Synchronous exceptions can be caught with try/catch. Node-style callbacks conventionally pass an error as the first argument. Promise chains should return work and end in an appropriate catch; awaited rejections can be caught with try/catch. A try/catch around callback registration does not catch a later callback throw. Handle stream and EventEmitter error events and avoid silently swallowing failures.",
  ],
  [
    "express-middleware",
    "What is middleware in Express, and how does middleware execution work?",
    "Middleware is a function in Express's request-response pipeline with access to req, res, and next. It can run logic, modify the request or response, end the response, or pass control onward; errors go to error-handling middleware.",
    "Express runs matching middleware in registration order. A middleware must either send/end the response or call next; next(err) skips regular middleware and enters error handlers. Mount paths and router order matter. In supported Express versions, rejected async handlers are forwarded to error handling; verify behavior for the version in use.",
  ],
  [
    "build-validate-rest-api",
    "How do you build and validate a REST API with Node.js?",
    "Define resource-oriented routes and HTTP semantics, validate untrusted input at the boundary, use appropriate status codes, and centralize error handling. Add authentication, authorization, logging, and tests as the API requires.",
    "Separate routing, request validation, business logic, and persistence so each can be tested. Validate path, query, and body data against explicit schemas before use; never trust client-provided fields. Use methods and status codes consistently, return a stable error shape, and test success, invalid input, missing resources, and unauthorized access.",
  ],
  [
    "authentication-authorization",
    "How do authentication and authorization differ, and how might you implement them in a Node.js API?",
    "Authentication establishes who a caller is; authorization decides what that identity may do. A Node.js API can verify a session or token, then check permissions for each resource and action.",
    "Authenticate credentials at a boundary using a maintained library and secure session cookies or correctly verified tokens. Authorization must be enforced server-side for each operation and resource, including ownership checks. Store secrets safely, use TLS, set cookie protections, expire or revoke sessions appropriately, and avoid treating possession of a decoded but unverified token as proof of identity.",
  ],
  [
    "configuration-secrets",
    "How do you manage configuration and secrets across environments?",
    "Keep environment-specific configuration outside source code, validate required values at startup, and provide secrets through a deployment secret manager or protected environment variables. Never commit credentials or expose server secrets to client bundles.",
    "Use a consistent configuration interface and validate required variables at startup so misconfiguration fails clearly. Local development can use an ignored env file; production secrets should come from the platform's secret store with least privilege and rotation. Avoid logging secret values and remember that public-prefixed frontend variables are bundled for clients.",
  ],
  [
    "dependencies-devdependencies",
    "What is the difference between dependencies and devDependencies in package.json?",
    "dependencies are packages needed to run the application in its deployed runtime. devDependencies support development, tests, linting, or builds and can often be omitted from a production-only install when the build output permits it.",
    "A runtime import generally belongs in dependencies; test runners and lint tools belong in devDependencies. Build-time packages may be needed during the build even if absent from the final runtime image. Use a lockfile and reproducible installs, and check how the deployment platform prunes packages before moving a dependency.",
  ],
  [
    "worker-threads-child-processes",
    "What are worker threads and child processes, and when would you use each?",
    "Worker threads run JavaScript in parallel within one process and can share memory; child processes have separate memory and communicate through IPC or streams. Workers suit CPU-heavy JavaScript, while child processes suit isolation or launching other programs.",
    "Worker threads can execute CPU-bound JavaScript without blocking the main event loop and can transfer or share data with coordination. Child processes provide stronger process isolation and can run a separate executable or Node process, at greater communication and memory cost. Neither should be spawned per request without resource limits; use a managed pool for sustained workloads.",
  ],
  [
    "nodejs-performance-scalability",
    "How do you improve the performance and scalability of a Node.js application?",
    "Measure first, then reduce slow I/O and database work, cache carefully, stream large payloads, and avoid blocking the event loop. Scale across cores or hosts and add backpressure, timeouts, and observability.",
    "Use profiling and latency metrics to identify bottlenecks. Optimize database queries and connection pooling, cache with clear invalidation, and stream large data. Keep event-loop callbacks short; move CPU-heavy tasks to a worker pool or background queue. Horizontal scaling needs stateless instances or shared state, plus limits and backpressure to protect dependencies.",
  ],
  [
    "secure-nodejs",
    "How do you secure a Node.js application against common vulnerabilities?",
    "Validate and encode untrusted input, use parameterized database queries, enforce authorization, protect secrets, and keep dependencies maintained. Add TLS, secure headers and cookies, rate limits, and safe error responses appropriate to the application.",
    "Treat every external input as untrusted and use parameterized queries to prevent injection. Enforce least privilege and per-resource authorization, use secure cookie flags and TLS, and apply limits to requests and payload sizes. Keep Node and dependencies patched, audit the dependency tree, avoid leaking stack traces or secrets, and configure browser-facing protections such as CORS deliberately.",
  ],
  [
    "test-debug-nodejs",
    "How do you test and debug a Node.js application?",
    "Use unit tests for isolated logic, integration tests for boundaries such as databases and HTTP, and end-to-end tests for important flows. Debug with Node's inspector, structured logs, and metrics while reproducing failures with focused tests.",
    "Keep tests deterministic and isolate external services behind test doubles or disposable environments. Cover error paths as well as successful behavior. Node's built-in test runner is one option; the inspector supports breakpoints and stepping. Prefer structured, redacted logs and request correlation IDs, and use profiling or tracing for production performance issues.",
  ],
] as const;

const examples = [
  `import { createServer } from "node:http";\ncreateServer((_req, res) => res.end("Hello" )).listen(3000);`,
  `import { readFile } from "node:fs/promises";\nconst pending = readFile("data.json", "utf8");\nconsole.log("other work can run");\nconst data = await pending;`,
  `setTimeout(() => console.log("timer"), 0);\nsetImmediate(() => console.log("check phase"));`,
  `console.log("stack");\nsetTimeout(() => console.log("task"), 0);\nPromise.resolve().then(() => console.log("microtask"));`,
  `import { readFile } from "node:fs/promises";\nconst text = await readFile("notes.txt", "utf8");`,
  `import { promisify } from "node:util";\nimport { readFile } from "node:fs";\nconst readFileAsync = promisify(readFile);\nconst text = await readFileAsync("notes.txt", "utf8");`,
  `process.nextTick(() => console.log("next tick"));\nsetImmediate(() => console.log("check"));\nsetTimeout(() => console.log("timer"), 0);`,
  `import { createReadStream, createWriteStream } from "node:fs";\nimport { pipeline } from "node:stream/promises";\nawait pipeline(createReadStream("in.log"), createWriteStream("out.log"));`,
  `const bytes = Buffer.from("hello", "utf8");\nconsole.log(bytes.length, bytes.toString("utf8"));`,
  `// CommonJS\nconst fs = require("node:fs");\nmodule.exports = fs;\n// ESM: import fs from "node:fs"; export default fs;`,
  `import { readFile } from "node:fs/promises";\ntry {\n  await readFile("config.json", "utf8");\n} catch (error) {\n  console.error(error);\n}`,
  `app.use((req, res, next) => {\n  req.requestId = crypto.randomUUID();\n  next();\n});`,
  `app.post("/users", validate(createUserSchema), async (req, res) => {\n  const user = await users.create(req.body);\n  res.status(201).json(user);\n});`,
  `const user = await authenticate(request);\nif (!user.permissions.includes("report:read")) throw new Error("Forbidden");`,
  `const port = Number(process.env.PORT ?? 3000);\nif (!Number.isInteger(port)) throw new Error("Invalid PORT");`,
  `// Runtime package: dependencies\n// Test and lint tools: devDependencies`,
  `import { Worker } from "node:worker_threads";\nconst worker = new Worker(new URL("./compute.js", import.meta.url));`,
  `import { monitorEventLoopDelay } from "node:perf_hooks";\nconst delay = monitorEventLoopDelay();\ndelay.enable();`,
  `import helmet from "helmet";\napp.use(helmet());\napp.use(express.json({ limit: "100kb" }));`,
  `import test from "node:test";\nimport assert from "node:assert/strict";\ntest("adds", () => assert.equal(1 + 1, 2));`,
] as const;

export const nodejsQuestions: readonly InterviewQuestion[] = entries.map(
  ([slug, title, shortAnswer, detailedAnswer], index) => ({
    id: `nodejs-${slug}`,
    slug: `nodejs-${slug}`,
    title,
    shortAnswer,
    detailedAnswer,
    keyPoints: [
      shortAnswer.split(". ")[0] + ".",
      "Apply the behavior in the context of the Node.js version and APIs in use.",
      "Handle failure paths and resource limits explicitly.",
    ],
    codeExamples: [
      {
        title: "A small Node.js example",
        language: "javascript",
        code: examples[index],
        explanation:
          "This illustrates the Node.js API or practice relevant to the question. Production code should add validation, error handling, and resource limits appropriate to its context.",
      },
    ],
    realWorldUseCases: [shortAnswer],
    commonMistakes: [
      "Assuming asynchronous APIs make CPU-heavy JavaScript non-blocking.",
      "Ignoring errors, input validation, or resource cleanup at asynchronous boundaries.",
    ],
    followUpQuestions: [
      {
        question: "What trade-off should you consider?",
        answer: detailedAnswer.split(". ").slice(0, 2).join(". ") + ".",
      },
      {
        question: "How would you verify this behavior?",
        answer:
          "Write a focused test for the success case and relevant failure or boundary cases, then observe the behavior on the Node.js version used in deployment.",
      },
      {
        question: "What should you monitor in production?",
        answer:
          "Track latency, errors, resource usage, and the relevant downstream dependency or event-loop behavior; avoid exposing sensitive values in logs.",
      },
    ],
    difficulty: index < 6 ? "beginner" : index < 16 ? "intermediate" : "advanced",
    categoryId: "nodejs-fundamentals",
    technologyId: "nodejs",
    tags: ["nodejs", slug],
    estimatedReadingTime: 4,
    relatedQuestionIds: [
      entries[(index + 1) % entries.length][0],
      entries[(index + entries.length - 1) % entries.length][0],
    ].map((relatedSlug) => `nodejs-${relatedSlug}`),
  }),
);

export const nodejsCategories: readonly Category[] = [
  {
    id: "nodejs-fundamentals",
    title: "Node.js Fundamentals",
    slug: "runtime-fundamentals",
    description: "Runtime behavior, asynchronous programming, APIs, security, and production practices.",
    technologyId: "nodejs",
    questionIds: nodejsQuestions.map((question) => question.id),
  },
];

---
name: performance-profiling
description: Use when code is slow, a latency/throughput/memory target is missed, optimizing hot paths, investigating CPU or memory regressions, choosing between implementations on speed, or before/after any change claimed to improve performance. Covers measurement, profiling (sampling, tracing, heap), bottleneck analysis, and proof of improvement. Do NOT use for correctness bugs with no performance symptom, premature micro-optimization of cold code, or capacity/cost planning without a measurable workload.
license: MIT
---

# Performance Profiling

Rule zero: **measure, don't guess.** Intuition about hot spots is wrong often enough that optimizing
without a profile gambles with readability.

## 1. Define the target before touching code

Write down, concretely:
- **Metric**: p50/p95/p99 latency, throughput (req/s, MB/s), CPU time, peak RSS, allocations/op,
  startup time. Pick the one users feel.
- **Workload**: exact input, size, and command reproducing the problem. "The API is slow" is not a
  workload; "`POST /search`, 10k docs, query X, p95 = 840 ms" is.
- **Budget**: the number that counts as fixed (e.g. p95 < 200 ms). Without it, you cannot know when
  to stop.

No reproducible workload? Building one *is* the first task.

## 2. Baseline measurement

- Multiple runs; report median and spread, not the best run. Warm up first (JIT, caches, lazy
  loading), then measure.
- Fix the environment: same machine, no parallel builds, note CPU count and flags. Compare like with
  like.
- Use a real harness: `hyperfine` (CLI), `pytest-benchmark`, `go test -bench`, JMH (JVM), Criterion
  (Rust), k6/wrk/hey (HTTP). Hand-rolled `time.time()` loops lie about overhead.

```bash
hyperfine --warmup 3 './app process input.json'
time -v ./app process input.json   # wall, user, sys, max RSS
```

Record baseline numbers in the commit/PR before changing anything — after the fix, nobody can
reconstruct them honestly.

## 3. Profile: where time/memory actually goes

Sampling profilers first (low overhead, whole-program view):
```bash
perf record -g -- ./app args && perf report        # Linux, any language
py-spy record -o flame.svg -- python app.py        # Python (or cProfile)
node --cpu-prof app.js                             # Node -> DevTools
go test -bench . -cpuprofile cpu.out && go tool pprof -top cpu.out
cargo flamegraph -- args                           # Rust
asprof -d 30 -f flame.html <pid>                   # JVM async-profiler
```

Memory needs heap tools, not CPU profilers: `valgrind --tool=massif`, `heaptrack`, `tracemalloc`
(Python), `--heap-prof` (Node), `pprof -alloc_space` (Go). Distinguish *leak* (unbounded growth),
*churn* (allocation rate → GC pressure), and *peak* (one big allocation).

Read top-down: widest flame frames / highest self-time are candidates. A function at 3% self-time
yields at most 3% — do the Amdahl arithmetic before optimizing it.

## 4. Diagnose the bottleneck class

- **Algorithmic**: O(n²), repeated linear scans, N+1 queries. Fix complexity first; constant-factor
  tuning on a quadratic is waste.
- **I/O-bound**: time in syscalls/network/disk (wall ≫ user+sys). Batch, cache, parallelize, stream
  instead of buffering.
- **Allocation/GC-bound**: high alloc rate. Reuse buffers, avoid copies, pool objects, use streaming
  parsers.
- **Contention**: time in lock primitives. Shrink critical sections, shard, or go async/lock-free.
- **External**: slow DB/downstream. `EXPLAIN ANALYZE`, tracing, per-call timings at the boundary.

State the hypothesis in one sentence before editing: "68% of time is JSON encoding in `encode()`;
streaming should roughly halve p95."

## 5. Optimize one thing, then re-measure

1. Smallest change addressing the diagnosed bottleneck.
2. Re-run the *same* workload/harness/conditions; compare the same statistic (median p95, not
  best-of). Gains inside noise are not gains.
3. Re-profile — the bottleneck moves. Continue only if the budget from step 1 is unmet and the next
  hot spot justifies it.
4. Run the full test suite: fast and wrong is a regression, not a win.

Preference order: better algorithm → less work (cache, batch, skip) → less allocation/copying →
parallelism → micro-optimizations (inlining, SIMD, data layout). Each step trades more readability
for less gain.

## 6. Guard against regressions

- Commit the benchmark (harness + workload fixture) so the next change can re-run it; one in your
  shell history protects nothing.
- CI benchmark with a generous threshold (fail at +20%) catches disasters without flaking on noise.

## Anti-patterns

- Optimizing from intuition without a profile ("this loop looks slow").
- Micro-benchmarking in isolation what only matters end-to-end, or claiming end-to-end wins from a
  micro-benchmark.
- One run before vs one after; cherry-picking best runs.
- Caching without invalidation analysis — perf bug becomes correctness bug.
- Parallelizing I/O-bound work as if CPU-bound; rewriting in a "faster" language before profiling.
- Sacrificing clarity for <5% on cold code; treating debug-build numbers as production truth.

## Checklist

- [ ] Metric, workload, budget written down; baseline with warmup + repeats (median/spread)
- [ ] Profile captured; top hot spots with % of total identified
- [ ] One change at a time, re-measured identically; tests pass; memory checked, not just speed
- [ ] Benchmark + baseline committed for regression detection

## Verification / proof

A performance claim needs reproducible numbers:
```
Workload:  ./app process input-10k.json (hyperfine, warmup 3, 20 runs)
Before:    median 842 ms ± 31 ms, peak RSS 410 MB
After:     median 213 ms ± 9 ms,  peak RSS 388 MB  (~4.0x faster)
Profile:   encode() self-time 68% -> 11%; new top: parse() 34%
Tests:     full suite green (214 passed)
```

Include exact command, environment notes, before/after with variance, profile evidence the targeted
hot spot shrank, and test results. If the gain is within noise or the budget wasn't met, say so —
"no measurable improvement" is a valid, valuable result.

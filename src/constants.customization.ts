/**
 * Compiled-in switches for this customized GitLens build.
 *
 * These are NOT settings — they cannot be changed at runtime, so a rebuild is required to flip one.
 * Each switch is the single source of truth for a removed feature area; the code that used to be
 * gated on a setting or on account/plan state consults these instead.
 *
 * Each is annotated `boolean` on purpose (rather than left as the literal `false`) so the guards
 * reading them stay reachable for the compiler.
 */

/**
 * GitKraken accounts, sign-in, plans, trials, and feature previews are removed.
 *
 * While `false`, nothing is gated by plan or repository visibility — every plus feature is always
 * allowed — and no sign-in, upgrade, or paywall surface is ever offered.
 */
// oxlint-disable-next-line no-inferrable-types -- must stay `boolean`, see the file header
export const accountsEnabled: boolean = false;

/** AI, coding agents, and the GitKraken MCP server are removed — no AI surface is ever offered. */
// oxlint-disable-next-line no-inferrable-types -- must stay `boolean`, see the file header
export const aiEnabled: boolean = false;

/**
 * The Commit Graph is removed: no webview panel, no sidebar view, no status bar item, and no
 * terminal-follow controller is ever created, so the graph cannot be opened or restored by anything.
 * Its commands stay registered as no-ops (see `registerGraphCommandStubs`) so the remaining call
 * sites elsewhere — deep links, the welcome page, the commits view — fail silently instead of
 * surfacing a "command not found" error.
 */
// oxlint-disable-next-line no-inferrable-types -- must stay `boolean`, see the file header
export const commitGraphEnabled: boolean = false;

/**
 * Whether a paused operation (merge/cherry-pick/revert conflicts, or a paused rebase) may auto-open
 * the Commit Graph. While `false`, conflicts resolve in the editor and only a paused rebase still
 * auto-opens its rebase editor. Irrelevant while `commitGraphEnabled` is false.
 */
// oxlint-disable-next-line no-inferrable-types -- must stay `boolean`, see the file header
export const autoOpenPausedOperationInGraph: boolean = false;

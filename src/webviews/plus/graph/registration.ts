import type { ViewColumn } from 'vscode';
import { Disposable, l10n, window } from 'vscode';
import type { GitReference } from '@gitlens/git/models/reference.js';
import type { SearchQuery } from '@gitlens/git/models/search.js';
import type { Source } from '../../../constants.telemetry.js';
import type { GlRepository } from '../../../git/models/repository.js';
import { registerCommand } from '../../../system/-webview/command.js';
import type { BranchNode } from '../../../views/nodes/branchNode.js';
import type { CommitFileNode } from '../../../views/nodes/commitFileNode.js';
import type { CommitNode } from '../../../views/nodes/commitNode.js';
import type { PullRequestNode } from '../../../views/nodes/pullRequestNode.js';
import type { StashNode } from '../../../views/nodes/stashNode.js';
import type { TagNode } from '../../../views/nodes/tagNode.js';
import type {
	GraphActionTarget,
	GraphCompareSeed,
	GraphComposeScopeSeed,
	GraphIntent,
	GraphScopeBranch,
	GraphScopeOrigin,
	GraphShowAction,
	GraphSidebarPanel,
	VisualizationMode,
} from './protocol.js';

// The Commit Graph itself is removed from this build (see `constants.customization.ts`). What remains
// here is the argument shapes the graph commands still accept — referenced by callers that outlived
// the graph (deep links, the terminal link provider, the commit formatter) — plus the inert command
// registrations below.

export type GraphWebviewShowingArgs = [
	| GlRepository
	| { ref: GitReference; source?: Source }
	/** `intent` is carried by the caller rather than sniffed in `onShowing`: once a `file:"…"`
	 *  search is a query string it is indistinguishable from a user-typed search, so the two
	 *  history commands tag themselves. */
	| { repository: GlRepository; search?: SearchQuery; intent?: GraphIntent; source?: Source }
	| { repository: GlRepository; compare: GraphCompareSeed; source?: Source }
	| { sidebarPanel: GraphSidebarPanel; source?: Source }
	| { visualization: VisualizationMode; repository?: GlRepository; source?: Source }
	/** Opens the Send Feedback dialog on the already-open graph (the panel's title-toolbar command). */
	| { feedback: true; source?: Source }
	| {
			action: GraphShowAction;
			target?: GraphActionTarget;
			source?: Source;
			composeInstructions?: string;
			composeScope?: GraphComposeScopeSeed;
			agentSessionId?: string;
			revealOnly?: boolean;
			followed?: boolean;
			scopeBranch?: GraphScopeBranch;
			scopeOrigin?: GraphScopeOrigin;
	  }
	| undefined,
];

export type ShowInCommitGraphCommandArgs =
	| { ref: GitReference; preserveFocus?: boolean; source?: Source; viewColumn?: ViewColumn }
	| {
			repository: GlRepository;
			search?: SearchQuery;
			/** See {@link GraphWebviewShowingArgs} — the history commands tag their own intent
			 *  because a `file:"…"` query is indistinguishable from a user-typed search. */
			intent?: GraphIntent;
			selectSha?: string;
			preserveFocus?: boolean;
			source?: Source;
			viewColumn?: ViewColumn;
	  }
	| {
			repository: GlRepository;
			compare: GraphCompareSeed;
			preserveFocus?: boolean;
			source?: Source;
			viewColumn?: ViewColumn;
	  }
	| GlRepository
	| BranchNode
	| CommitNode
	| CommitFileNode
	| PullRequestNode
	| StashNode
	| TagNode;

/**
 * Registers inert handlers for the Commit Graph entry points, for builds where the graph is removed
 * (`commitGraphEnabled === false`).
 *
 * The registrations are kept — rather than dropped along with the panel and the view — because
 * unrelated features still execute these commands: deep links, the welcome page, the commits view,
 * terminal commit links, and the release-notes message. A missing command would surface to the user
 * as a "command not found" error.
 */
export function registerGraphCommandStubs(): Disposable {
	// Say so rather than silently doing nothing: every remaining entry point that still points at the
	// graph — terminal links, the welcome page, Commit Details, deep links, the What's New message —
	// would otherwise look broken instead of removed.
	const notAvailable = (): void => {
		void window.showInformationMessage(l10n.t('The Commit Graph has been removed from this build.'));
	};

	return Disposable.from(
		registerCommand('gitlens.showGitHealth', notAvailable),
		registerCommand('gitlens.showGraph', notAvailable),
		registerCommand('gitlens.showGraphPage', notAvailable),
		// `gitlens.showGraphView` is intentionally absent: `ShowViewCommand` already registers it, and a
		// second registration throws "command already exists", aborting the rest of the command set.
		registerCommand('gitlens.showInCommitGraph', notAvailable),
		registerCommand('gitlens.showInCommitGraphView', notAvailable),
		registerCommand('gitlens.graph.refresh', notAvailable),
		registerCommand('gitlens.graph.sendFeedback', notAvailable),
		registerCommand('gitlens.graph.split', notAvailable),
		registerCommand('gitlens.graph.switchToEditorLayout', notAvailable),
		registerCommand('gitlens.graph.switchToPanelLayout', notAvailable),
		registerCommand('gitlens.openFileHistoryInGraph', notAvailable),
		registerCommand('gitlens.openFileHistoryInGraph:editor', notAvailable),
		registerCommand('gitlens.openFileHistoryInGraph:explorer', notAvailable),
		registerCommand('gitlens.openFileHistoryInGraph:scm', notAvailable),
		registerCommand('gitlens.openFolderHistoryInGraph', notAvailable),
		registerCommand('gitlens.openFolderHistoryInGraph:explorer', notAvailable),
		registerCommand('gitlens.openFolderHistoryInGraph:scm', notAvailable),
	);
}

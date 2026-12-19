import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import { fetchIssues } from "@/data/IssuesApi";

// Tests never call the real API. vi.mock swaps fetchIssues for a stand-in
// (vi.fn) in every test file, so no test needs the backend running.
// By default it hands back an empty list; a test that needs cards sets its own:
//   vi.mocked(fetchIssues).mockResolvedValue([openCard]);
vi.mock("@/data/IssuesApi", () => ({ fetchIssues: vi.fn() }));

beforeEach(() => {
    vi.mocked(fetchIssues).mockResolvedValue([]);
});

// jsdom (the pretend browser the tests run in) doesn't support
// <dialog>.showModal() or .close() yet, so we add simple versions.
// showModal opens the dialog. close shuts it and fires the "close" event,
// which is what makes a dialog's onClose prop run, like in a real browser.
HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
};
HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event("close"));
};

afterEach(() => {
    cleanup();
    localStorage.clear();
});

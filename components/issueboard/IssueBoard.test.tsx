import { expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { fetchIssues } from "@/data/IssuesApi";
import fieldData, { Turbine } from "@/data/Fleetdata";
import userEvent from "@testing-library/user-event";
import IssueBoard from "./IssueBoard";


// fetchIssues is a stand-in here (see vitest.setup.ts). Each test says what
// the "API" returns, and uses findBy... to wait for the board to finish loading.

const openCard: Turbine = {
  id: "test-1",
  title: "WT-100",
  equipment: "Loose bolts",
  priority: "low",
  type: "mechanical",
  status: "open",
  notes: "Check the torque",
  createdAt: "2026-10-01T10:00:00.000Z",
  updatedAt: "2026-10-01T10:00:00.000Z",
};


test("shows a card from the API", async () => {
  vi.mocked(fetchIssues).mockResolvedValue([openCard]);
  render(<IssueBoard />);

  expect(
    await screen.findByRole("heading", { name: openCard.title }),
  ).toBeInTheDocument();
});

test("shows a loading message until the issues arrive", async () => {
  vi.mocked(fetchIssues).mockResolvedValue([openCard]);
  render(<IssueBoard />);

  expect(screen.getByRole("status")).toHaveTextContent("One moment while Issues loads");
  await screen.findByRole("heading", { name: openCard.title });
  expect(screen.queryByText("One moment while Issues loads")).not.toBeInTheDocument();
});

test("shows test cards and an error message when the issues can't be loaded", async () => {
  vi.mocked(fetchIssues).mockRejectedValue(new Error("Server is down"));
  vi.spyOn(console, "error").mockImplementation(() => {});
  render(<IssueBoard />);

  expect(await screen.findByRole("alert")).toBeInTheDocument();
  expect(await screen.findByRole("heading", { name: fieldData[1].title, })).toBeInTheDocument();
  expect(screen.queryByText("One moment while Issues loads")).not.toBeInTheDocument();
});

test("User changes card status, dropdown changes to selected value, dashboard counts update", async () => {
  vi.mocked(fetchIssues).mockResolvedValue([openCard]);
  render(<IssueBoard />);
  const user = userEvent.setup();
  const dropdown = await screen.findByRole("combobox", { name: "Status:" });

  await user.selectOptions(dropdown, "resolved");

  expect(dropdown).toHaveValue("resolved");
  expect(screen.getByText("Open: 0")).toBeInTheDocument();
  expect(screen.getByText("Resolved: 1")).toBeInTheDocument();
});

test("Displays cards that match search query while retaining card count displayed on dashboard", async () => {
  const resolvedCard: Turbine = {...openCard,
    id: "test-2",
    title: "WT-200",
    status: "resolved"
  };
  vi.mocked(fetchIssues).mockResolvedValue([openCard, resolvedCard]);
  render(<IssueBoard/>);
  const user = userEvent.setup();
  await screen.findByRole("heading", { name: resolvedCard.title });
  const searchbox = screen.getByRole("searchbox", {name: "Search:"});
  await user.type(searchbox, "WT-100")

 expect(screen.getByRole("heading", {name: openCard.title})).toBeInTheDocument();
 expect(screen.queryByRole("heading", { name: resolvedCard.title})).not.toBeInTheDocument();
 expect(screen.getByText("Open: 1")).toBeInTheDocument();
 expect(screen.getByText("Resolved: 1")).toBeInTheDocument();

});

test("Checks that the homepage has a title that screenreaders can see", async () => {
  // Arrange:
  render(<IssueBoard />);

  // Assert:
  const title = await screen.findByRole("heading", {name: "Welcome, Technician - Issue board", level: 1 });

  // Assert:
  expect(title).toBeInTheDocument();
});

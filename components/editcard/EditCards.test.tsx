import { expect, test, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { fetchIssues } from "@/data/IssuesApi";
import { Turbine } from "@/data/Fleetdata";
import IssueBoard from "@/components/issueboard/IssueBoard";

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

test("Edits a card and shows the new title in place of the old one", async () => {
  // Arrange: the "API" returns one card, and we wait for it to load
  vi.mocked(fetchIssues).mockResolvedValue([openCard]);
  render(<IssueBoard />);
  await screen.findByRole("heading", { name: openCard.title });
  const user = userEvent.setup();

  // Act: click the card's edit button to open the Edit Card form
  await user.click(
    screen.getByRole("button", {
      name: `Edit ${openCard.title}: ${openCard.equipment}`,
    }),
  );
  const form = within(screen.getByRole("dialog", { name: "Edit Card" }));

  // Act: replace the title, then save
  const titleBox = form.getByLabelText("Title:");
  await user.clear(titleBox);
  await user.type(titleBox, "WT-999");
  await user.click(form.getByRole("button", { name: "Save Changes" }));

  // Assert: the new title shows, the old one is gone, and it's still one card
  expect(screen.getByRole("heading", { name: "WT-999" })).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: openCard.title }),
  ).not.toBeInTheDocument();
  expect(screen.getByText("Open: 1")).toBeInTheDocument();
});

test("User saves edited card with empty title and error message appears", async () => {
  // Arrange:
  vi.mocked(fetchIssues).mockResolvedValue([openCard]);
  render(<IssueBoard />);
  await screen.findByRole("heading", { name: openCard.title });
  const user = userEvent.setup();

  // Act:
  await user.click(
    screen.getByRole("button", {
      name: `Edit ${openCard.title}: ${openCard.equipment}`,
    }),
  );
  const form = within(screen.getByRole("dialog", { name: "Edit Card" }));
  const titleBox = form.getByLabelText("Title:");
  await user.clear(titleBox);
  await user.click(screen.getByRole("button", { name: "Save Changes" }));
  
  // Assert:
  expect(screen.getByRole("alert")).toBeInTheDocument();
  expect(titleBox).toHaveAccessibleDescription(
    "Error: Enter a turbine number, Example: WT-037",
  );
});

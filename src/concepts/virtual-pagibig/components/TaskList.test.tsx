import { render, screen } from "@testing-library/react";
import { CreditCard } from "lucide-react";
import { MemoryRouter } from "react-router";
import { expect, it } from "vite-plus/test";
import { TaskList, TaskRow } from "./TaskList.tsx";

it("makes the whole row one link named by its title", () => {
  render(
    <TaskList>
      <TaskRow
        href="/pay"
        icon={CreditCard}
        title="Pay contributions and loans"
        description="Regular savings, MP2, housing loan"
      />
    </TaskList>,
    { wrapper: MemoryRouter },
  );
  const link = screen.getByRole("link", { name: /pay contributions and loans/i });
  expect(link.getAttribute("href")).toBe("/pay");
  expect(screen.getAllByRole("link")).toHaveLength(1);
});

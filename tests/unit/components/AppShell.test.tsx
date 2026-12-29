import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AppShell } from "@/components/app/AppShell";
import { AppStateProvider } from "@/components/app/AppStateProvider";

vi.mock("next/navigation", () => ({
  usePathname: () => "/settings/",
}));

describe("AppShell", () => {
  it("provides the Contribute link with a complete accessible name", () => {
    render(
      <AppStateProvider>
        <AppShell>
          <main>Shell content</main>
        </AppShell>
      </AppStateProvider>,
    );

    const repositoryLink = screen.getByRole("link", {
      name: "Contribute to the Fretarium repository on GitHub",
    });

    expect(repositoryLink).toHaveTextContent("Contribute");
    expect(repositoryLink).toHaveAttribute(
      "href",
      "https://github.com/jayjayjimjamm/fretarium",
    );
  });
});

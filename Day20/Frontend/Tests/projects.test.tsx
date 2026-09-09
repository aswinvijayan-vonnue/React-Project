import { describe, vi, it, expect } from "vitest";
import ProjectContainer from "../src/components/projectCard/projectCardContainer";
import useProject from "../src/hooks/useProjectHook";
import { screen, render } from "@testing-library/react";
import { type ProjectRenderType } from "../src/types/types";
vi.mock("../src/hooks/useProjectHook.tsx");
describe("Testing rendering project", () => {
  it("Rendering empty projects", () => {
    vi.mocked(useProject).mockReturnValue({
      projects: [],
      isLoading: false,
      error: null,
    });
    render(<ProjectContainer />);
    const emptyMessage = screen.getByText("No Issues Found.....");
    expect(emptyMessage).toBeInTheDocument();
  });
  it("rendering projects more than 0", () => {
    const data: ProjectRenderType[] = [
      {
        id: "cs-101",
        projectTitle: "Project 1",
        description: "Project 1 description",
        status: "ACTIVE",
        owner: "amal",
      },
    ];
    vi.mocked(useProject).mockReturnValue({
      projects: data,
      isLoading: false,
      error: null,
    });
    render(<ProjectContainer />);
    const projectTitle = screen.getByText("Project 1");
    expect(projectTitle).toBeInTheDocument();
  });
  it("rendering projects by throwing rendering error", () => {
    vi.mocked(useProject).mockReturnValue({
      projects: [],
      isLoading: false,
      error: "Custom made error",
    });
    render(<ProjectContainer />);
    const errorDiv = screen.getByText("Error:Custom made error");
    expect(errorDiv).toBeInTheDocument();
  });
});

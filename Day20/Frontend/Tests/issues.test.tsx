import { describe, vi, it, expect } from "vitest";
import { IssueCard } from "../src/components/issueCard/issueCard";
import {
  IssueCardContainer,
  type IssueDataType,
} from "../src/components/issueCard/issueCardContainer";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});
describe("Issue card", () => {
  it("Renders issue card", () => {
    render(
      <IssueCard
        title="Server down"
        priority="HIGH"
        status="IN_PROGRESS"
        assignee="Ram"
        dueDate="2026-12-12"
        project="React-project"
        description="sometimes server will not responding"
        onClick={vi.fn()}
        onEdit={vi.fn()}
      />,
    );
    const headerSection = screen.getByRole("heading", { name: /server down/i });
    expect(headerSection).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /edit/i })).toBeInTheDocument();
    const alertEl = screen.queryByRole("img", { name: /alert icon/i });
    expect(alertEl).not.toBeInTheDocument();
  });
  it("Renders issue card when due date is a past date to check whether it shows overdue indicator", () => {
    render(
      <IssueCard
        title="Server down"
        priority="HIGH"
        status="IN_PROGRESS"
        assignee="Ram"
        dueDate="2026-06-10"
        project="React-project"
        description="sometimes server will not responding"
        onClick={vi.fn()}
        onEdit={vi.fn()}
      />,
    );
    expect(
      screen.getByRole("img", { name: /alert icon/i }),
    ).toBeInTheDocument();
  });
  it("Testing edit button functionality", async () => {
    const mockOnEditFunction = vi.fn();
    render(
      <IssueCard
        title="Server down"
        priority="HIGH"
        status="IN_PROGRESS"
        assignee="Ram"
        dueDate="2026-06-10"
        project="React-project"
        description="sometimes server will not responding"
        onClick={vi.fn()}
        onEdit={mockOnEditFunction}
      />,
    );
    const editBut = screen.getByRole("button", { name: /edit/i });
    expect(editBut).toBeInTheDocument();
    await userEvent.click(editBut);
    expect(mockOnEditFunction).toHaveBeenCalledTimes(1);
  });
});

describe("Testing issues page and testing it component functionality", () => {
  it("Testing issue create button functionality", async () => {
    const handleCreateMock = vi.fn();
    render(
      <IssueCardContainer
        issues={[] as IssueDataType[]}
        handleCreate={handleCreateMock}
        handleSelect={vi.fn()}
        handleSubmit={vi.fn()}
        setSearchVal={vi.fn()}
      />,
    );
    const createButton = screen.getByRole("button", { name: /create/i });
    expect(createButton).toBeInTheDocument();
    await userEvent.click(createButton);
    const formElement = screen.getByRole("form", { name: /create-form/i });
    expect(formElement).toBeInTheDocument();
  });
  it("testing search field ", async () => {
    const mockSetSearchVal = vi.fn();
    render(
      <IssueCardContainer
        issues={[] as IssueDataType[]}
        handleCreate={vi.fn()}
        handleSelect={vi.fn()}
        handleSubmit={vi.fn()}
        setSearchVal={mockSetSearchVal}
      />,
    );
    const searchField = screen.getByRole("form", { name: "search-field" });
    expect(searchField).toBeInTheDocument();
    const inputField = screen.getByRole("textbox", { name: /search/i });
    expect(inputField).toBeInTheDocument();
    await userEvent.type(inputField, "dark");
    expect(mockSetSearchVal).toHaveBeenCalled();
  });
  it("testing search button functionalities ", async () => {
    const mockSetSearchVal = vi.fn();
    render(
      <IssueCardContainer
        issues={[] as IssueDataType[]}
        handleCreate={vi.fn()}
        handleSelect={vi.fn()}
        handleSubmit={vi.fn()}
        setSearchVal={mockSetSearchVal}
      />,
    );
    const searchBut = screen.getByRole("button", { name: /search/i });
    const clearBut = screen.getByRole("button", { name: /clear/i });
    expect(searchBut).toBeInTheDocument();
    expect(clearBut).toBeInTheDocument();
    await userEvent.click(clearBut);
    expect(mockSetSearchVal).toHaveBeenCalledTimes(1);
  });
   it("Testing sorting by  due first", async () => {
    const mockHandleSelect=vi.fn();
    render(
      <IssueCardContainer
        issues={[]}
        handleCreate={vi.fn()}
        handleSelect={mockHandleSelect}
        handleSubmit={vi.fn()}
        setSearchVal={vi.fn()}
      />,
    );
    const selectBox=screen.getByRole("combobox");
    expect(selectBox).toBeInTheDocument();
    expect(selectBox).toHaveValue("DUE");
    await userEvent.selectOptions(selectBox,"PRIORITY:HIGH-LOW");
    expect(selectBox).toHaveValue("PRIORITY:HIGH-LOW");
    expect(mockHandleSelect).toHaveBeenCalledTimes(1);
  });
});
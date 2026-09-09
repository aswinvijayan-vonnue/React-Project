import { expect, it, vi } from "vitest";
import { Header } from "../src/components/layouts/header/headerComponent";
import { render, screen } from "@testing-library/react";
import useAuth from "../src/hooks/sessionHook";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import ProfilePage from "../src/pages/profilePage";
import GetUserInfo from "../src/hooks/userProfileInfoHook";

function renderRoute(initial: string) {
  render(
    <MemoryRouter initialEntries={[initial]}>
      <Routes>
        <Route path="/issues" element={<Header />}></Route>
        <Route path="/profile" element={<ProfilePage />}></Route>
      </Routes>
    </MemoryRouter>,
  );
}
vi.mock("../src/hooks/userProfileInfoHook", () => ({
  default: vi.fn(),
}));
vi.mock("../src/hooks/userProfileInfoHook", () => ({
  default: vi.fn(),
}));
vi.mock("../src/hooks/sessionHook", () => ({
  default: vi.fn(),
}));

it("Navigates to profile page", async () => {
  vi.mocked(useAuth).mockReturnValue({
    isAuthenticated: true,
    token: "fake",
    isLoading: false,
    handleLogin: vi.fn(),
    handleRemoveToken: vi.fn(),
  });
  vi.mocked(GetUserInfo).mockReturnValue({
    user: { id: 20, name: "Amal", email: "amal@gmail.com", role: "Manager" },
    isLoading: false,
    error: "",
  });
  renderRoute("/issues");

  const profileLink = screen.getByRole("link", { name: /user/i });
  expect(profileLink).toBeInTheDocument();
  await userEvent.click(profileLink);
  const headerEvent = screen.getByRole("heading", { name: /profile/i });
  expect(headerEvent).toBeInTheDocument();
});

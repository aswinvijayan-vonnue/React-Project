import ProfilePage from "../src/pages/profilePage";
import ProtctedRoute from "../src/components/protectedRoute/protctedRoute";
import useAuth from "../src/hooks/sessionHook";
import GetUserInfo from "../src/hooks/userProfileInfoHook";
import { describe, vi, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";

vi.mock("../src/hooks/sessionHook", () => ({
  default: vi.fn(),
}));

vi.mock("../src/hooks/userProfileInfoHook", () => ({
  default: vi.fn(),
}));

const renderWithRoute = (initial: string) => {
  render(
    <MemoryRouter initialEntries={[initial]}>
      <Routes>
        <Route path="/login" element={<h1>Login Page</h1>} />
        <Route element={<ProtctedRoute />}>
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
};

describe("Protcted route", () => {
  it("redirects to login when not authenticated", () => {
    vi.mocked(useAuth).mockReturnValue({
      isAuthenticated: false,
      token: null,
      isLoading: false,
      handleLogin: vi.fn(),
      handleRemoveToken: vi.fn(),
    });
    renderWithRoute("/profile");
    const loginHead=screen.getByRole('heading',{name:/login/i});
    expect(loginHead).toBeInTheDocument();
  });
  it("redirects to login when not authenticated", () => {
    vi.mocked(useAuth).mockReturnValue({
      isAuthenticated: true,
      token: "fake",
      isLoading: false,
      handleLogin: vi.fn(),
      handleRemoveToken: vi.fn(),
    });
    vi.mocked(GetUserInfo).mockReturnValue({
        user:{id:20,name:'Amal',email:'amal@gmail.com',role:'Manager'},
        isLoading:false,
        error:""
    })
    renderWithRoute("/profile");
    const loginHead=screen.getByRole('heading',{name:/profile/i});
    expect(loginHead).toBeInTheDocument();
  });
});

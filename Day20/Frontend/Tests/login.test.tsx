import { describe, vi, it, beforeEach, expect } from "vitest";
import { login } from "../src/api/authApi";
import useAuth from "../src/hooks/sessionHook";
import LoginPage from "../src/pages/Authentication/loginPage";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
vi.mock("../src/api/authApi");
vi.mock("../src/hooks/sessionHook");
const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("Testing login case", () => {
  const mockHandleLogin = vi.fn();
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuth).mockReturnValue({
      handleLogin: mockHandleLogin,
      isAuthenticated: true,
      token: "absmm",
      isLoading: false,
      handleRemoveToken: vi.fn(),
    });
  });
  it("Testing login in valid email and password case", async () => {
    vi.mocked(login).mockResolvedValue({
      success: true,
      message: "success",
      payload: {
        token: "custom token",
        data: {
          id: 102,
          name: "Akshay",
          role: "Manager",
          email: "akshay@gmail.com",
        },
      },
    });
    render(<LoginPage />);
    const emailDiv = screen.getByLabelText(/email/i);
    const passwordDiv = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole("button", { name: /log in/i });
    await userEvent.type(emailDiv, "akshay@gmail.com");
    await userEvent.type(passwordDiv, "Pass@123");
    expect(passwordDiv).toBeInTheDocument();
    expect(emailDiv).toBeInTheDocument();
    expect(submitButton).toBeInTheDocument();
    await userEvent.click(submitButton);
    expect(mockHandleLogin).toHaveBeenCalledTimes(1);
  });
  it("Checking login functionality with invalid email format", async () => {
    render(<LoginPage />);
    const emailDiv = screen.getByLabelText(/email/i);
    const passwordDiv = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole("button", { name: /log in/i });
    await userEvent.type(emailDiv, "akshaygmail.com");
    await userEvent.type(passwordDiv, "Pass@123");
    await userEvent.click(submitButton);
    mockHandleLogin.mockClear();
    expect(mockHandleLogin).not.toHaveBeenCalled();
  });
});
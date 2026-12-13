import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  render,
  screen,
  waitFor,
  fireEvent,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../src/App";
import { AuthProvider } from "../src/context/AuthContext";
import { ThemeProvider } from "../src/context/ThemeContext";
import Exercises from "../src/pages/Exercises";

function renderApp(initialRoute = "/home") {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <ThemeProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>,
  );
}

const wgerMockPayload = {
  results: [
    {
      id: 101,
      category: { name: "Legs" },
      muscles: [{ name_en: "Quadriceps" }],
      equipment: [{ name: "Barbell" }],
      translations: [
        {
          language: 2,
          name: "Barbell Squat",
          description: "<p>Lower body compound strength movement.</p>",
        },
      ],
    },
    {
      id: 102,
      category: { name: "Chest" },
      muscles: [{ name_en: "Pectoralis major" }],
      equipment: [{ name: "Bench" }],
      translations: [
        {
          language: 2,
          name: "Bench Press",
          description: "<p>Upper body horizontal press exercise.</p>",
        },
      ],
    },
  ],
};

describe("THE VYBE React UI", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("renders home, dynamic program detail, guest profile, not-found route, and toggles theme", async () => {
    const user = userEvent.setup();
    renderApp("/home");

    expect(
      await screen.findByRole("heading", {
        name: /FITNESS CLUB FOR EVERY GOAL/i,
      }),
    ).toBeInTheDocument();

    const toggle = screen.getByRole("button", {
      name: /toggle dark and light mode/i,
    });
    expect(document.documentElement.getAttribute("data-theme")).toBeNull();
    await user.click(toggle);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    await user.click(toggle);
    expect(document.documentElement.getAttribute("data-theme")).toBeNull();
  });

  it("supports dynamic program routes, guest profile fallback, and 404 route", async () => {
    renderApp("/programs/strength-training");
    expect(
      await screen.findByRole("heading", { name: /STRENGTH TRAINING/i }),
    ).toBeInTheDocument();

    renderApp("/profile");
    expect(
      await screen.findByRole("heading", { name: /ATHLETE ACCESS REQUIRED/i }),
    ).toBeInTheDocument();

    renderApp("/non-existent-route");
    expect(
      await screen.findByRole("heading", { name: /PAGE NOT FOUND/i }),
    ).toBeInTheDocument();
  });

  it("validates controlled Register and Login forms and signs in with demo credentials", async () => {
    const user = userEvent.setup();
    renderApp("/register");

    await user.type(await screen.findByLabelText(/Full Name/i), "Sam Athlete");
    await user.type(screen.getByLabelText(/Email Address/i), "sam@example.com");
    await user.type(screen.getByLabelText(/^Password$/i), "StrongPass123!");
    await user.type(screen.getByLabelText(/Confirm Password/i), "WrongPass!");
    await user.click(screen.getByRole("button", { name: /CREATE ACCOUNT/i }));

    expect(await screen.findByText(/Passwords do not match/i)).toBeVisible();

    await user.clear(screen.getByLabelText(/Confirm Password/i));
    await user.type(
      screen.getByLabelText(/Confirm Password/i),
      "StrongPass123!",
    );
    await user.click(screen.getByRole("button", { name: /CREATE ACCOUNT/i }));

    expect(
      await screen.findByRole("heading", { name: /SIGN IN TO THE VYBE/i }),
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Email Address/i), "sam@example.com");
    await user.type(screen.getByLabelText(/^Password$/i), "bad-password");
    await user.click(screen.getByRole("button", { name: /^SIGN IN$/i }));

    expect(
      await screen.findByText(/Incorrect email or password/i),
    ).toBeVisible();

    await user.clear(screen.getByLabelText(/^Password$/i));
    await user.type(screen.getByLabelText(/^Password$/i), "StrongPass123!");
    await user.click(screen.getByRole("button", { name: /^SIGN IN$/i }));

    expect(
      await screen.findByRole("heading", { name: /Sam Athlete/i }),
    ).toBeInTheDocument();
  });

  it("handles Contact form validation and inline success state", async () => {
    const user = userEvent.setup();
    renderApp("/contact");

    const nameInput = await screen.findByLabelText(/Full Name/i);
    await user.type(nameInput, "Alex Morgan");
    await user.type(screen.getByLabelText(/Email Address/i), "invalid-email");
    await user.type(screen.getByLabelText(/Phone Number/i), "+91 98765 43210");
    await user.type(
      screen.getByLabelText(/Your Message/i),
      "Looking for coaching.",
    );

    fireEvent.submit(document.getElementById("contactForm"));
    expect(
      await screen.findByText(/Please enter a valid email address/i),
    ).toBeVisible();

    await user.clear(screen.getByLabelText(/Email Address/i));
    await user.type(
      screen.getByLabelText(/Email Address/i),
      "alex@example.com",
    );
    await user.click(screen.getByRole("button", { name: /SEND MESSAGE/i }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      /Thank you, Alex Morgan! Your inquiry has been saved on this device/i,
    );
  });

  it("handles Exercises REST API loading, success, filtering, and empty states", async () => {
    const user = userEvent.setup();
    let resolveFetch;
    globalThis.fetch = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        }),
    );

    render(<Exercises />);
    expect(screen.getByRole("status")).toHaveTextContent(
      /Loading live exercises/i,
    );

    resolveFetch({
      ok: true,
      json: async () => wgerMockPayload,
    });

    expect(await screen.findByText("Barbell Squat")).toBeInTheDocument();
    expect(screen.getByText("Bench Press")).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText(/Search exercises/i), "Squat");
    expect(screen.getByText("Barbell Squat")).toBeInTheDocument();
    expect(screen.queryByText("Bench Press")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Chest" }));
    expect(screen.getByText(/No exercises found/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Reset Filters/i }));
    expect(screen.getByText("Barbell Squat")).toBeInTheDocument();
    expect(screen.getByText("Bench Press")).toBeInTheDocument();
  });

  it("handles Exercises REST API error and empty-API recovery via Retry", async () => {
    const user = userEvent.setup();
    globalThis.fetch = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 503 })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ results: [] }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => wgerMockPayload,
      });

    render(<Exercises />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /Unable to load exercises \(HTTP 503\)/i,
    );

    await user.click(screen.getByRole("button", { name: /Retry/i }));
    await waitFor(() =>
      expect(
        screen.getByText(/The API returned no exercises right now/i),
      ).toBeInTheDocument(),
    );

    await user.click(screen.getByRole("button", { name: /Refresh/i }));
    expect(await screen.findByText("Barbell Squat")).toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { BrowserRouter } from "react-router-dom";
import { Context } from "../context/Context";
import About from "../pages/about/About";
import avatar from "../avatar/avatar.jpg";

// Helper to render with context and router
const renderWithContext = (ui, { providerProps }) => {
  return render(
    <Context.Provider {...providerProps}>
      <BrowserRouter>{ui}</BrowserRouter>
    </Context.Provider>
  );
};

const fullUser = {
  username: "Arya Shewde",
  email: "arya@example.com",
  bio: "Independent tech and engineering editorial.",
  profilePic: "test.jpg",
  createdAt: "2024-01-15T10:30:00.000Z",
  Facebook: "https://facebook.com",
  Twitter: "https://twitter.com",
  LinkedIn: "https://linkedin.com",
  Instagram: "https://instagram.com",
};

describe("About Component", () => {
  test("renders the About heading and Edit Profile button", () => {
    renderWithContext(<About />, {
      providerProps: { value: { user: null } },
    });
    expect(screen.getByText("About", { exact: true })).toBeInTheDocument();
    expect(screen.getByText(/Edit Profile/i)).toBeInTheDocument();
  });

  test("shows the user's profile image when it exists", () => {
    renderWithContext(<About />, {
      providerProps: { value: { user: fullUser } },
    });
    expect(screen.getByAltText("User Avatar")).toHaveAttribute("src", "test.jpg");
  });

  test("shows the default avatar when there is no user or no profile picture", () => {
    renderWithContext(<About />, {
      providerProps: { value: { user: null } },
    });
    expect(screen.getByAltText("Default Avatar")).toHaveAttribute("src", avatar);
  });

  test("displays the username and email", () => {
    renderWithContext(<About />, {
      providerProps: { value: { user: fullUser } },
    });
    expect(screen.getByText("Arya Shewde")).toBeInTheDocument();
    expect(screen.getByText("arya@example.com")).toBeInTheDocument();
  });

  test("shows only the social icons the user provided", () => {
    renderWithContext(<About />, {
      providerProps: {
        value: { user: { ...fullUser, Twitter: "", LinkedIn: "" } },
      },
    });
    expect(screen.getByTitle("Facebook")).toBeInTheDocument();
    expect(screen.getByTitle("Instagram")).toBeInTheDocument();
    expect(screen.queryByTitle("Twitter (X)")).not.toBeInTheDocument();
    expect(screen.queryByTitle("LinkedIn")).not.toBeInTheDocument();
  });

  test("hides the whole social section when no social links are set", () => {
    renderWithContext(<About />, {
      providerProps: {
        value: {
          user: {
            username: "NoSocials",
            Facebook: "",
            Twitter: "",
            LinkedIn: "",
            Instagram: "",
          },
        },
      },
    });
    expect(screen.queryByText(/Connect With/i)).not.toBeInTheDocument();
  });

  test("shows a placeholder note when no bio is set", () => {
    renderWithContext(<About />, {
      providerProps: { value: { user: { username: "NoBio" } } },
    });
    expect(screen.getByText(/No bio added yet/i)).toBeInTheDocument();
  });

  test("drops unsafe (non-http/https) social URLs to prevent javascript: XSS", () => {
    renderWithContext(<About />, {
      providerProps: {
        value: {
          user: {
            username: "Unsafe",
            Facebook: "javascript:alert(1)",
            Twitter: "https://twitter.com",
          },
        },
      },
    });
    expect(screen.queryByTitle("Facebook")).not.toBeInTheDocument();
    expect(screen.getByTitle("Twitter (X)")).toBeInTheDocument();
  });
});

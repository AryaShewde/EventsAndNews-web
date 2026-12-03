import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { BrowserRouter } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { ContactUs } from "../components/contact/Contact";

jest.mock("@emailjs/browser", () => ({
  sendForm: jest.fn(() => Promise.resolve({ text: "OK" })),
}));

// The Contact page uses react-router navigation (Back/Cancel), so render it
// inside a Router.
const renderWithRouter = (ui) =>
  render(<BrowserRouter>{ui}</BrowserRouter>);

describe("ContactUs Component", () => {
  test("renders all form fields correctly", () => {
    renderWithRouter(<ContactUs />);

    expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Message/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /send message/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Contact Us/i)).toBeInTheDocument();
  });

  test("success message is not visible initially", () => {
    renderWithRouter(<ContactUs />);
    expect(
      screen.queryByText(/Message sent successfully/i)
    ).not.toBeInTheDocument();
  });

  test("submits the form and shows success message", async () => {
    renderWithRouter(<ContactUs />);

    fireEvent.change(screen.getByLabelText(/Name/i), {
      target: { value: "Arya" },
    });
    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: "arya@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: "Hello!" },
    });

    fireEvent.submit(screen.getByTestId("contact-form"));

    // Wait for success message to appear after React update
    await waitFor(() =>
      expect(
        screen.getByText(/Message sent successfully/i)
      ).toBeInTheDocument()
    );

    expect(emailjs.sendForm).toHaveBeenCalled();
  });
});

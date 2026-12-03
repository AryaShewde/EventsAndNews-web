import { useContext } from "react";
import { render, act } from "@testing-library/react";
import { Context, ContextProvider } from "../context/Context";

// These tests guard the fix for the stale-session bug: the user object must be
// written to localStorage *synchronously* when a user-changing action is
// dispatched, because Login/Logout/Settings immediately follow the dispatch
// with a full-page reload (window.location.replace). If the write only happens
// in a post-render effect, the reload wins the race and the app reads the old
// value on load (stuck logged out after logging in to a new account).

const makeProbe = () => {
  let ctx = null;
  function Probe() {
    ctx = useContext(Context);
    return null;
  }
  return { Probe, getCtx: () => ctx };
};

describe("Context user persistence", () => {
  afterEach(() => {
    localStorage.removeItem("user");
  });

  test("LOGIN_SUCCESS writes the new user to localStorage before the reload", () => {
    localStorage.setItem("user", JSON.stringify(null)); // logged-out state

    const { Probe, getCtx } = makeProbe();
    render(
      <ContextProvider>
        <Probe />
      </ContextProvider>
    );

    act(() => {
      getCtx().dispatch({
        type: "LOGIN_SUCCESS",
        payload: { _id: "abc", username: "arya" },
      });
      // Synchronous: even before React flushes effects, storage must already
      // hold the new user — a reload right now would restore this account.
      expect(JSON.parse(localStorage.getItem("user"))).toEqual({
        _id: "abc",
        username: "arya",
      });
    });
  });

  test("LOGOUT clears the stored user immediately", () => {
    localStorage.setItem(
      "user",
      JSON.stringify({ _id: "abc", username: "arya" })
    );

    const { Probe, getCtx } = makeProbe();
    render(
      <ContextProvider>
        <Probe />
      </ContextProvider>
    );

    act(() => {
      getCtx().dispatch({ type: "LOGOUT" });
      // Synchronous: storage must hold the cleared value right away so the
      // reload performed by the logout button starts a clean session.
      expect(localStorage.getItem("user")).toBe("null");
    });
  });
});

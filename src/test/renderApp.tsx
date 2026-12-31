import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";

import App from "../App";

/** Opens the site at an address. `getAddress` says where the visitor is now. */
export function renderApp(address: string) {
  let current = "";
  function Address() {
    current = useLocation().pathname;
    return null;
  }

  render(
    <MemoryRouter initialEntries={[address]}>
      <App />
      <Address />
    </MemoryRouter>,
  );
  return { user: userEvent.setup(), getAddress: () => current };
}

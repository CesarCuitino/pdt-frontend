import { describe, it, expect } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Login from "@/presentation/pages/login/Login";
import { Provider } from "react-redux";
import store from "@/application/store/store";
import { BrowserRouter } from "react-router-dom";
import { ApplicationProvider } from "@/presentation/context/ApplicationContext.tsx";
import { FakeAuthRepository as ApiAuthRepository } from "@/modules/autenticacion/infrastructure/FakeAuthRepository";
import { ApiUserRepository } from "@/modules/usuarios/infrastructure/ApiUserRepository";
import { SnackbarProvider } from "notistack";
import { SnackbarUtilitiesConfigurator } from "@/shared/utils/snackbarManager.tsx";

const createDependencies = () => ({
  authRepository: ApiAuthRepository,
  userRepository: ApiUserRepository,
});

const renderLoginPage = () => {
  render(
    <ApplicationProvider dependencies={createDependencies()}>
      <Provider store={store}>
        <SnackbarProvider>
          <SnackbarUtilitiesConfigurator />
          <BrowserRouter>
            <Login />
          </BrowserRouter>
        </SnackbarProvider>
      </Provider>
    </ApplicationProvider>
  );
};

describe("Test ==> Login Form:", () => {
  // TEST 1
  it("Validar campos en blanco (client side)", async () => {
    renderLoginPage();
    const submitButton = screen.getByRole("button");

    fireEvent.click(submitButton);

    await waitFor(() => {
      const emailError = screen.getByText("Ingrese su email");
      const passError = screen.getByText("Ingrese su password");

      expect(emailError).toBeInTheDocument();
      expect(passError).toBeInTheDocument();
    });
  });

  // TEST 2

  it("Credenciales incorrectas", async () => {
    renderLoginPage();

    //const emailInput = screen.getByLabelText("username:");
    const emailInput = screen.getByPlaceholderText("Email");
    const passwordInput = screen.getByPlaceholderText("Password");
    const submitButton = screen.getByRole("button");

    fireEvent.change(emailInput, { target: { value: "test@test.com" } });
    fireEvent.change(passwordInput, { target: { value: "password" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      const invalidMessage = screen.getByText("Credenciales incorrectas");
      expect(invalidMessage).toBeInTheDocument();
    });
  });
});

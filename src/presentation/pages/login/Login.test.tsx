import { describe, it, expect } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Login from "@/presentation/pages/login/Login";
import { BrowserRouter } from "react-router-dom";
import { SnackbarProvider } from "notistack";
import { SnackbarUtilitiesConfigurator } from "@/shared/utils/snackbarManager.tsx";
import { Routes, Route } from "react-router-dom";
import PublicLayout from "@/presentation/components/PublicLayout";

const renderLoginPage = () => {
  render(
    <SnackbarProvider>
      <SnackbarUtilitiesConfigurator />
      <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
        <Route path="/" element={<Login />} />
        </Route>
        </Routes>
      </BrowserRouter>
    </SnackbarProvider>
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
/*
  it("Credenciales incorrectas", async () => {
    renderLoginPage();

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
  });*/
});

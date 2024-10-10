import { beforeAll, afterEach, afterAll, vi } from "vitest";
import "@testing-library/jest-dom";

/*
Este código es un mock o simulación de la función window.matchMedia en un entorno de pruebas como Vitest. La función matchMedia se utiliza para determinar si el dispositivo cumple con un determinado media query.
*/
global.window.matchMedia = (query) => {
  return {
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  };
};
/*
import type { TestingLibraryMatchers } from "@testing-library/jest-dom/matchers";
import matchers from "@testing-library/jest-dom/matchers";
import { expect } from "vitest";

declare module "vitest" {
  interface Assertion<T = any>
    extends jest.Matchers<void, T>,
      TestingLibraryMatchers<T, void> {}
}

expect.extend(matchers);
*/
import { server } from "./src/mocks/node";

beforeAll(() => {
  global.BASE_URL = 'http://localhost:5173';
  server.listen()});
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

// @vitest-environment jsdom

import { screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithProviders } from "test-utils/render-with-providers";
import { expectBlockValue } from "test-utils/widget-assertions";

const { useWidgetAPI } = vi.hoisted(() => ({ useWidgetAPI: vi.fn() }));
vi.mock("utils/proxy/use-widget-api", () => ({ default: useWidgetAPI }));

import Component from "./component";

describe("widgets/readeck/component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders placeholders while loading", () => {
    useWidgetAPI.mockReturnValue({ data: undefined, error: undefined });

    const { container } = renderWithProviders(<Component service={{ widget: { type: "readeck" } }} />, {
      settings: { hideErrors: false },
    });

    expect(container.querySelectorAll(".service-block")).toHaveLength(3);
    expect(screen.getByText("readeck.bookmarks")).toBeInTheDocument();
    expect(screen.getByText("readeck.collections")).toBeInTheDocument();
    expect(screen.getByText("readeck.labels")).toBeInTheDocument();
  });

  it("renders error UI when either endpoint errors", () => {
    useWidgetAPI.mockImplementation((_widget, endpoint) => {
      if (endpoint === "labels") return { data: undefined, error: { message: "nope" } };
      return { data: undefined, error: undefined };
    });

    renderWithProviders(<Component service={{ widget: { type: "readeck" } }} />, {
      settings: { hideErrors: false },
    });

    expect(screen.getAllByText(/widget\.api_error/i).length).toBeGreaterThan(0);
    expect(screen.getByText("nope")).toBeInTheDocument();
  });

  it("computes totals from collections + labels arrays", async () => {
    useWidgetAPI.mockImplementation((_widget, endpoint) => {
      if (endpoint === "collections") {
        return {
          data: [{ _count: { bookmarks: 2 } }, { _count: { bookmarks: 3 } }],
          error: undefined,
        };
      }

      if (endpoint === "labels") {
        return { data: [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }], error: undefined };
      }

      return { data: undefined, error: undefined };
    });

    const { container } = renderWithProviders(<Component service={{ widget: { type: "readeck" } }} />, {
      settings: { hideErrors: false },
    });

    expectBlockValue(container, "readeck.bookmarks", 5);
    expectBlockValue(container, "readeck.collections", 2);
    expectBlockValue(container, "readeck.labels", 4);
  });
});

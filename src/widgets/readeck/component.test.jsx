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

    expect(container.querySelectorAll(".service-block")).toHaveLength(4);
    expect(screen.getByText("readeck.unread")).toBeInTheDocument();
    expect(screen.getByText("readeck.bookmarks")).toBeInTheDocument();
    expect(screen.getByText("readeck.favorites")).toBeInTheDocument();
    expect(screen.getByText("readeck.highlights")).toBeInTheDocument();
  });

  it("renders error UI when either endpoint errors", () => {
    useWidgetAPI.mockImplementation((_widget, endpoint) => {
      if (endpoint === "favorites") return { data: undefined, error: { message: "nope" } };
      return { data: undefined, error: undefined };
    });

    renderWithProviders(<Component service={{ widget: { type: "readeck" } }} />, {
      settings: { hideErrors: false },
    });

    expect(screen.getAllByText(/widget\.api_error/i).length).toBeGreaterThan(0);
    expect(screen.getByText("nope")).toBeInTheDocument();
  });

  it("renders Readeck counts when loaded", async () => {
    useWidgetAPI.mockImplementation((_widget, endpoint) => {
      switch (endpoint) {
        case "unread":
          return {
            data: { count: 14 },
            error: undefined,
          };
        case "bookmarks":
          return {
            data: { count: 123 },
            error: undefined,
          };
        case "favorites":
          return {
            data: { count: 7 },
            error: undefined,
          };
        case "highlights":
          return {
            data: { count: 13 },
            error: undefined,
          };
        default:
          return { data: undefined, error: undefined };
      }
    });

    const { container } = renderWithProviders(<Component service={{ widget: { type: "readeck" } }} />, {
      settings: { hideErrors: false },
    });

    expectBlockValue(container, "readeck.unread", 14);
    expectBlockValue(container, "readeck.bookmarks", 123);
    expectBlockValue(container, "readeck.favorites", 7);
    expectBlockValue(container, "readeck.highlights", 13);
  });
});

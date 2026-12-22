import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import init from "../src/init.jsx";

describe("init", () => {
  it("accepts socket and returns markup", async () => {
    const socket = { on: vi.fn() };
    const markup = renderToString(await init(socket));

    expect(markup).toContain("Hexlet Chat");
    expect(socket.on).toHaveBeenCalled();
  });
});

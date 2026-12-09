// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { GrowthContent } from "./GrowthContent";
import { ClientInquiry } from "./ClientInquiry";
import {
  inquiryDraft,
  applyGrowthMetadata,
  APP_STORE_URL,
  PLANNER_URL,
} from "../lib/growth";

afterEach(() => {
  document.body.innerHTML = "";
  document.head.innerHTML = "";
  vi.unstubAllGlobals();
});
describe("BTB growth release", () => {
  it("offers real product destinations without invented testimonials or active subscriptions", () => {
    const html = renderToStaticMarkup(createElement(GrowthContent));
    document.body.innerHTML = html;
    const hero = document.querySelector(".growth-hero")!;
    expect(hero.querySelector("h1")?.textContent).toBe(
      "Build your firstconsistent week."
    );
    expect(hero.textContent).toContain("7-day plan for adults");
    const actions = hero.querySelectorAll(".growth-actions a");
    expect(actions[0].getAttribute("href")).toBe("/7-day-starter");
    expect(actions[0].className).toBe("growth-action");
    expect(actions[1].getAttribute("href")).toBe("/exercises");
    expect(actions[1].className).toBe("growth-secondary");
    expect(hero.textContent).toContain("No account or email signup");
    expect(html).toContain("Own the form.");
    expect(html).toContain("Download Free Chapter 1 (PDF)");
    const guides = hero.nextElementSibling!;
    expect(guides.getAttribute("aria-labelledby")).toBe(
      "beginner-guides-title"
    );
    expect(
      Array.from(
        guides.querySelectorAll("a"),
        link => link.querySelector(".growth-kicker")?.textContent
      )
    ).toEqual(["01 / GYM", "02 / HOME", "03 / MEAL PREP"]);
    expect(guides.nextElementSibling?.id).toBe("exercise-preview");
    expect(hero.querySelector('a[href="/BTB_Chapter_1.pdf"]')).toBeNull();
    const closingAction = document.querySelector(
      ".growth-final .growth-action"
    )!;
    expect(closingAction.getAttribute("href")).toBe(
      actions[0].getAttribute("href")
    );
    expect(closingAction.textContent).toBe(actions[0].textContent);
    for (const href of [
      PLANNER_URL,
      APP_STORE_URL,
      "/exercises#exercise-results",
      "/workouts",
      "/wod",
      "/nutrition/meal-prep",
      "/learn",
      "/blog",
      "/workouts/groups",
      "/instagram",
    ]) {
      expect(document.querySelector(`a[href="${href}"]`), href).not.toBeNull();
    }
    expect(
      renderToStaticMarkup(createElement(GrowthContent, { page: "start" }))
    ).toContain("/downloads/btb-weekly-starter.html");
    expect(html).not.toContain("Trusted by thousands");
    const plus = renderToStaticMarkup(
      createElement(GrowthContent, { page: "plus" })
    );
    expect(plus).toContain("Research stage—not a paid offer.");
    expect(plus).toContain("No subscription is available here.");
  });
  it("scrolls to the app section after rendering a Start page hash destination", async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    window.history.replaceState({}, "", "/start#btb-app");
    const previousRaf = window.requestAnimationFrame;
    const previousCancelRaf = window.cancelAnimationFrame;
    const descriptor = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "scrollIntoView"
    );
    const scrollIntoView = vi.fn();
    window.requestAnimationFrame = callback => {
      callback(0);
      return 1;
    };
    window.cancelAnimationFrame = () => {};
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: scrollIntoView,
    });
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    try {
      await act(async () =>
        root.render(createElement(GrowthContent, { page: "start" }))
      );
      expect(host.querySelector("#btb-app")).not.toBeNull();
      expect(scrollIntoView).toHaveBeenCalledWith({
        behavior: "auto",
        block: "start",
      });
      await act(async () => root.unmount());
    } finally {
      window.requestAnimationFrame = previousRaf;
      window.cancelAnimationFrame = previousCancelRaf;
      if (descriptor)
        Object.defineProperty(
          HTMLElement.prototype,
          "scrollIntoView",
          descriptor
        );
      else
        delete (HTMLElement.prototype as { scrollIntoView?: unknown })
          .scrollIntoView;
    }
  });
  it("validates and encodes a draft rather than claiming delivery", () => {
    expect(() =>
      inquiryDraft({ name: "", email: "x", topic: "x", message: "" })
    ).toThrow();
    expect(() =>
      inquiryDraft({ name: "Sam", email: "bad", topic: "x", message: "Hello" })
    ).toThrow("valid email");
    const draft = inquiryDraft({
      name: "Sam",
      email: "sam@example.com",
      topic: "Future BTB Plus membership",
      message: "What is next? & details",
    });
    expect(draft.href).toContain("mailto:btbfitnessandhealth@yahoo.com");
    expect(draft.href).toContain("%26%20details");
    expect(draft.text).toContain("Reply email: sam@example.com");
  });
  it("restores canonical and social metadata on navigation", () => {
    document.head.innerHTML =
      '<link rel="canonical" href="https://example.com/old"><meta name="description" content="old">';
    document.title = "Previous";
    const dispose = applyGrowthMetadata("plus");
    expect(document.title).toContain("BTB Plus");
    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute("href")
    ).toBe("https://www.btbfitnessandhealth.com/plus");
    dispose();
    expect(document.title).toBe("Previous");
    expect(
      document
        .querySelector('meta[name="description"]')
        ?.getAttribute("content")
    ).toBe("old");
    expect(document.querySelector('meta[property="og:url"]')).toBeNull();
  });
  it("shows a prepared draft and invalidates it if the user edits the payload", async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    await act(async () => root.render(createElement(ClientInquiry)));
    const change = async (selector: string, value: string) => {
      const element = host.querySelector<
        HTMLInputElement | HTMLTextAreaElement
      >(selector)!;
      const proto =
        element.tagName === "TEXTAREA"
          ? HTMLTextAreaElement.prototype
          : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(proto, "value")!.set!.call(
        element,
        value
      );
      await act(async () =>
        element.dispatchEvent(new Event("input", { bubbles: true }))
      );
    };
    await change("#inquiry-name", "Sam");
    await change("#inquiry-email", "sam@example.com");
    await change("#inquiry-message", "Help with meal prep");
    await act(async () =>
      host
        .querySelector("form")!
        .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }))
    );
    expect(host.textContent).toContain("Draft ready—not yet sent.");
    expect(host.querySelector('a[href^="mailto:"]')).not.toBeNull();
    await change("#inquiry-message", "Revised request");
    expect(host.querySelector("pre")).toBeNull();
    await act(async () => root.unmount());
  });
});

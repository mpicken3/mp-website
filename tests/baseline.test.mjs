import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import { createRequire } from "node:module";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);

// Transpile small domain modules in memory using the installed compiler; this
// is not an application loader or a type-check.
function loadStandaloneModule(relativePath) {
  const filename = new URL(relativePath, import.meta.url);
  const source = readFileSync(filename, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  });
  const exports = {};
  const runtimeRequire = (specifier) => {
    if (specifier === "react/jsx-runtime") return require(specifier);
    if (specifier === "@/content/portfolio") return loadStandaloneModule("../content/portfolio.ts");
    throw new Error(`Unsupported standalone dependency: ${specifier}`);
  };
  runInNewContext(outputText, { exports, require: runtimeRequire }, { filename: filename.pathname });
  return exports;
}

const typing = loadStandaloneModule("../lib/utils/typing.ts");
const { projects } = loadStandaloneModule("../lib/data/projects.ts");
const { portfolio } = loadStandaloneModule("../content/portfolio.ts");
const { toPublicPortfolio } = loadStandaloneModule("../content/publicPortfolio.ts");
const { JsonDocument } = loadStandaloneModule("../components/mobile/JsonDocument.tsx");

test("JSON document preserves serialized text and only links supported URL schemes", () => {
  const value = { title: 'A "quoted" title\nwith a newline', education: [], count: 2, ready: false, resume: null,
    links: ["https://example.com/?a=1&b=2", "http://example.com", "mailto:person@example.com", "javascript:alert(1)", "/relative"] };
  const markup = renderToStaticMarkup(JsonDocument({ value }));
  assert.equal((markup.match(/<a /g) ?? []).length, 3);
  assert.ok(markup.includes('href="mailto:person@example.com"'));
  assert.ok(!markup.includes('href="javascript:'));
  const text = markup.replace(/<[^>]*>/g, "").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  assert.equal(text, JSON.stringify(value, null, 2));
});

test("public portfolio includes supplied education without manufacturing entries", () => {
  assert.equal(toPublicPortfolio(portfolio).education.length, 0);
  const education = ["Owner-supplied education"];
  assert.equal(toPublicPortfolio({ ...portfolio, education }).education, education);
});
const { applicationRegistry, getApplication } = loadStandaloneModule("../components/monitor/appRegistry.ts");
const { createDesktopState, desktopReducer } = loadStandaloneModule("../components/monitor/desktopState.ts");
const { createExperienceState, experienceReducer, transitionProgress, smoothTransition, shouldRequestExit } =
  loadStandaloneModule("../components/experience/experienceState.ts");
const { sceneConfig, getFocusedPosition, getPointerLook } = loadStandaloneModule("../components/3d/sceneConfig.ts");

const enter = (state) => experienceReducer(state, { type: "ENTER" });
const exit = (state) => experienceReducer(state, { type: "EXIT" });
const arrive = (state) => experienceReducer(state, { type: "ARRIVED", revision: state.revision });

test("experience enters only after camera arrival and retreats back to ROOM", () => {
  let state = createExperienceState();
  assert.equal(state.phase, "ROOM");
  state = enter(state);
  assert.equal(state.phase, "APPROACH");
  state = arrive(state);
  assert.equal(state.phase, "FOCUSED");
  state = exit(state);
  assert.equal(state.phase, "RETREAT");
  assert.equal(arrive(state).phase, "ROOM");
});

test("all redundant or invalid entry/exit/arrival requests are ignored", () => {
  const room = createExperienceState();
  const approach = enter(room);
  const focused = arrive(approach);
  const retreat = exit(focused);
  assert.equal(exit(room), room);
  assert.equal(arrive(room), room);
  assert.equal(arrive(focused), focused);
  for (const state of [approach, focused, retreat]) {
    for (let i = 0; i < 20; i++) assert.equal(enter(state), state);
  }
  assert.equal(exit(retreat), retreat);
});

test("exit during APPROACH reverses once; stale approach arrivals cannot finish retreat", () => {
  const approach = enter(createExperienceState());
  const retreat = exit(approach);
  assert.equal(retreat.phase, "RETREAT");
  assert.equal(experienceReducer(retreat, { type: "ARRIVED", revision: approach.revision }), retreat);
  assert.equal(exit(retreat), retreat);
  assert.equal(arrive(retreat).phase, "ROOM");
});

test("an old arrival cannot complete a later approach", () => {
  const first = enter(createExperienceState());
  const second = enter(arrive(exit(first)));
  assert.equal(second.phase, "APPROACH");
  assert.equal(experienceReducer(second, { type: "ARRIVED", revision: first.revision }), second);
});

test("reset from every phase invalidates arrival tokens; a new mount starts in ROOM", () => {
  const room = createExperienceState();
  const approach = enter(room);
  const focused = arrive(approach);
  for (const state of [room, approach, focused, exit(focused)]) {
    const reset = experienceReducer(state, { type: "RESET" });
    assert.equal(reset.phase, "ROOM");
    const next = enter(reset);
    assert.equal(experienceReducer(next, { type: "ARRIVED", revision: state.revision }), next);
  }
  assert.equal(createExperienceState().phase, "ROOM");
  assert.equal(createExperienceState().revision, 0);
});

test("reduced motion completes travel immediately but retains each semantic state", () => {
  let state = enter(createExperienceState());
  assert.equal(state.phase, "APPROACH");
  assert.equal(transitionProgress(0, 1, true), 1);
  state = arrive(state);
  assert.equal(state.phase, "FOCUSED");
  state = exit(state);
  assert.equal(state.phase, "RETREAT");
  assert.equal(transitionProgress(0, 1, true), 1);
  assert.equal(arrive(state).phase, "ROOM");
});

test("travel progress depends on elapsed time, clamps, and supports preference changes", () => {
  for (const fps of [30, 60, 144]) {
    const elapsed = Array.from({ length: fps / 2 }, () => 1 / fps).reduce((a, b) => a + b, 0);
    assert.ok(Math.abs(transitionProgress(elapsed, 1, false) - 0.5) < 1e-10);
  }
  assert.equal(transitionProgress(-1, 1, false), 0);
  assert.equal(transitionProgress(2, 1, false), 1);
  assert.equal(transitionProgress(0.2, 0.8, true), 1);
  assert.equal(smoothTransition(0), 0);
  assert.equal(smoothTransition(0.5), 0.5);
  assert.equal(smoothTransition(1), 1);
});

test("Escape respects child consumption, composition, repeat and legal phases", () => {
  const key = { key: "Escape", defaultPrevented: false, isComposing: false, repeat: false };
  for (const phase of ["APPROACH", "FOCUSED"]) {
    assert.equal(shouldRequestExit(phase, key), true);
    for (const flag of ["defaultPrevented", "isComposing", "repeat"]) {
      assert.equal(shouldRequestExit(phase, { ...key, [flag]: true }), false);
    }
  }
  for (const phase of ["ROOM", "RETREAT"]) assert.equal(shouldRequestExit(phase, key), false);
  assert.equal(shouldRequestExit("FOCUSED", { ...key, key: "Enter" }), false);
  assert.equal(shouldRequestExit("FOCUSED", { ...key, key: " " }), false);
});

test("focused poses clear the screen/near plane and fit the bezel across aspect ratios", () => {
  const { camera, monitor } = sceneConfig;
  for (const aspect of [16 / 9, 4 / 3, 1, 9 / 16]) {
    const position = getFocusedPosition(aspect);
    const distance = position[2] - monitor.surface.position[2];
    assert.ok(distance > camera.near);
    const height = 2 * distance * Math.tan(camera.fov * Math.PI / 360);
    assert.ok(height >= monitor.bezel.size[1] * monitor.scale * camera.framingMargin - 1e-10);
    assert.ok(height * aspect >= monitor.bezel.size[0] * monitor.scale * camera.framingMargin - 1e-10);
  }
  assert.ok(getFocusedPosition(16 / 9)[2] < camera.seatedPosition[2]);
  const surfaceHeight = monitor.surface.height * monitor.surface.scale * monitor.surface.distanceFactor / 400;
  assert.ok(Math.abs(surfaceHeight - monitor.glass.size[1] * monitor.scale) < 1e-10);
});

test("pointer look reaches useful limits before the viewport edge", () => {
  const look = sceneConfig.camera.look;
  const centered = getPointerLook(0, 0);
  const interior = getPointerLook(0.72, -0.72);
  assert.equal(centered.x, 0);
  assert.equal(centered.y, 0);
  assert.ok(Math.abs(interior.y) >= look.yawLimit * 0.99);
  assert.ok(interior.x >= look.pitchUpLimit * 0.99);
  assert.equal(getPointerLook(1, -1).x, interior.x);
  assert.equal(getPointerLook(1, -1).y, getPointerLook(0.72, -0.72).y);
});

test("approach and retreat use the tuned sub-second duration", () => {
  assert.equal(sceneConfig.camera.transition.approachSeconds, 0.8);
  assert.equal(sceneConfig.camera.transition.retreatSeconds, 0.8);
});

test("WPM is zero when no time has elapsed", () => {
  assert.equal(typing.calculateWpm(250, 0), 0);
});

test("empty input has zero WPM and full accuracy", () => {
  assert.equal(typing.calculateWpm(0, 60), 0);
  assert.equal(typing.calculateAccuracy(0, 0), 100);
});

test("a known one-minute result uses correct characters for WPM and accuracy", () => {
  const result = typing.summarizeTypingResult({
    startTime: 1000,
    endTime: 61000,
    totalCharacters: 250,
    correctCharacters: 200,
  });
  assert.equal(result.elapsedSeconds, 60);
  assert.equal(result.wpm, 40);
  assert.equal(result.accuracy, 80);
});

test("projects have nonempty, unique slugs for public detail routes", () => {
  assert.ok(projects.length > 0);
  const slugs = projects.map((project) => project.slug);
  for (const slug of slugs) {
    assert.equal(typeof slug, "string");
    assert.ok(slug.trim().length > 0);
  }
  assert.equal(new Set(slugs).size, slugs.length);
});

test("canonical portfolio content has stable public boundaries", () => {
  assert.equal(portfolio.status, "provisional");
  assert.ok(portfolio.person.name.trim().length > 0);
  assert.equal(new Set(portfolio.projects.map((project) => project.id)).size, portfolio.projects.length);
  assert.equal(new Set(portfolio.projects.map((project) => project.slug)).size, portfolio.projects.length);
  for (const project of portfolio.projects) {
    assert.ok(project.name.trim().length > 0);
    assert.ok(project.summary.trim().length > 0);
    assert.ok(project.links.length > 0);
  }
  assert.equal(portfolio.resume.href, null);
  assert.equal(portfolio.resume.isAvailable, false);
  assert.equal(portfolio.experience.length, 0);
});

test("public portfolio transform excludes placeholder links and private app details", () => {
  const publicPortfolio = toPublicPortfolio(portfolio);
  assert.equal(publicPortfolio.person.name, portfolio.person.name);
  assert.equal(publicPortfolio.links.length, 0);
  assert.equal(publicPortfolio.projects.length, portfolio.projects.length);
  for (const project of publicPortfolio.projects) {
    assert.equal("componentKey" in project, false);
    assert.equal("windowGeometry" in project, false);
    assert.equal(project.links.length, 0);
  }
});

test("the MP/OS registry contains unique, resolvable required applications", () => {
  const requiredIds = ["about", "experience", "projects", "resume", "contact", "terminal"];
  const ids = applicationRegistry.map((application) => application.id);
  assert.equal(ids.length, requiredIds.length);
  for (const requiredId of requiredIds) assert.ok(ids.includes(requiredId));
  assert.equal(new Set(ids).size, ids.length);
  for (const application of applicationRegistry) {
    assert.ok(application.displayName.trim().length > 0);
    assert.ok(application.componentKey.trim().length > 0);
    assert.equal(getApplication(application.id).id, application.id);
  }
  assert.equal(getApplication("unknown-application"), undefined);
});

test("desktop window state opens, reuses, closes, and resets one active application", () => {
  let state = createDesktopState();
  assert.equal(state.activeApplicationId, null);
  state = desktopReducer(state, { type: "OPEN", applicationId: "about" });
  assert.equal(state.activeApplicationId, "about");
  const reused = desktopReducer(state, { type: "OPEN", applicationId: "about" });
  assert.equal(reused, state);
  state = desktopReducer(state, { type: "OPEN", applicationId: "projects" });
  assert.equal(state.activeApplicationId, "projects");
  state = desktopReducer(state, { type: "CLOSE" });
  assert.equal(state.activeApplicationId, null);
  state = desktopReducer(state, { type: "OPEN", applicationId: "resume" });
  assert.equal(desktopReducer(state, { type: "RESET" }).activeApplicationId, null);
});

"use client";

import { useRef, useState } from "react";
import { tokenize, type Lang } from "@/components/ui/code-block";
import { CopyButton } from "@/components/ui/copy-button";
import { releaseManifest } from "@/lib/release-manifest";
import { cn } from "@/lib/utils";

// Interactive SDK showcase: the same connect-then-query flow in each published client, so a
// developer can see their own language without leaving the page. Switching a tab answers a
// click with a quick crossfade — motion that confirms an action, not decoration.
//
// Every version and install coordinate is interpolated from the canonical manifest
// (@/lib/release-manifest), so these can never drift from what is published; the guard in
// scripts/check-versions.mjs sees no literal version in the source. The record examples address
// apps and collections by numeric id, matching the real SDKs (and the claim guard).
const rm = releaseManifest;

type Entry = {
  key: string;
  label: string;
  meta: string;
  install: string;
  installLang: Lang;
  code: string;
  codeLang: Lang | "plain";
};

const ENTRIES: Entry[] = [
  {
    key: "js",
    label: "JavaScript",
    meta: `${rm.sdks.javascript.name} ${rm.sdks.javascript.version} · npm`,
    install: `npm install ${rm.sdks.javascript.name}@${rm.sdks.javascript.version}`,
    installLang: "sh",
    code: `import { Mozia } from '${rm.sdks.javascript.name}';

const mozia = new Mozia({
  serverURL: 'https://mozia.your-domain.com',
  appKey: 'YOUR_PUBLIC_CLIENT_KEY', // public key only
});

const { data } = await mozia.auth.login(appId, {
  email: 'user@example.com', password: 'secret',
});
const client = mozia.withSession(data.session_token);

const open = await client.records.query(appId, collectionId, {
  where: { done: false }, order: '-priority',
});`,
    codeLang: "js",
  },
  {
    key: "react-native",
    label: "React Native",
    meta: `${rm.sdks.reactNative.name} ${rm.sdks.reactNative.version} · npm`,
    install: `npm install ${rm.sdks.reactNative.name}@${rm.sdks.reactNative.version} ${rm.sdks.javascript.name}@${rm.sdks.javascript.version}`,
    installLang: "sh",
    code: `import { MoziaProvider, useMozia } from '${rm.sdks.reactNative.name}';

// Wrap your tree in <MoziaProvider config={...}> once,
// then read the client anywhere with useMozia().
const mozia = useMozia();

const { data } = await mozia.auth.login(appId, {
  email: 'user@example.com', password: 'secret',
});
const client = mozia.withSession(data.session_token);

const open = await client.records.query(appId, collectionId, {
  where: { done: false }, order: '-priority',
});`,
    codeLang: "js",
  },
  {
    key: "flutter",
    label: "Flutter",
    meta: `${rm.sdks.flutter.name} ${rm.sdks.flutter.version} · ${rm.sdks.flutter.registry}`,
    install: `flutter pub add ${rm.sdks.flutter.name}`,
    installLang: "sh",
    code: `import 'package:${rm.sdks.flutter.name}/${rm.sdks.flutter.name}.dart';

final mozia = Mozia(
  config: const MoziaConfig(
    serverURL: 'https://mozia.your-domain.com',
    appKey: 'YOUR_PUBLIC_CLIENT_KEY',
  ),
);

final auth = await mozia.auth.login(
  appId,
  const LoginParams(email: 'user@example.com', password: 'secret'),
);
final client = mozia.withSession(auth.data.sessionToken);

final page = await client.records.query(
  appId, collectionId,
  const QueryParams(where: {'done': false}, order: '-priority'),
);`,
    codeLang: "plain",
  },
  {
    key: "swift",
    label: "Swift / iOS",
    meta: `${rm.sdks.ios.name} ${rm.sdks.ios.version} · ${rm.sdks.ios.registry}`,
    install: `.package(url: "https://github.com/Mozia-Platform/mozia-ios.git", from: "${rm.sdks.ios.version}")`,
    installLang: "sh",
    code: `import Mozia

let mozia = Mozia(config: MoziaConfig(
    serverURL: "https://mozia.your-domain.com",
    appKey: "YOUR_PUBLIC_CLIENT_KEY"
))

let auth = try await mozia.auth.login(
    appId: appId,
    params: LoginParams(email: "user@example.com", password: "secret")
)
let client = mozia.withSession(auth.data.sessionToken)

let page = try await client.records.query(
    appId: appId, collectionId: collectionId,
    params: QueryParams(where: ["done": false], order: "-priority")
)`,
    codeLang: "plain",
  },
  {
    key: "kotlin",
    label: "Kotlin / Android",
    meta: `${rm.sdks.android.name} ${rm.sdks.android.version} · ${rm.sdks.android.registry}`,
    install: `implementation("${rm.sdks.android.name}:${rm.sdks.android.version}")`,
    installLang: "sh",
    code: `import io.mozia.sdk.Mozia
import io.mozia.sdk.MoziaConfig

val mozia = Mozia(MoziaConfig(
    serverURL = "https://mozia.your-domain.com",
    appKey = "YOUR_PUBLIC_CLIENT_KEY",
))

val auth = mozia.auth.login(
    appId,
    LoginParams(email = "user@example.com", password = "secret"),
)
val client = mozia.withSession(auth.data.sessionToken)

val page = client.records.query(
    appId, collectionId,
    QueryParams(where = mapOf("done" to false), order = "-priority"),
)`,
    codeLang: "plain",
  },
  {
    key: "cli",
    label: "CLI",
    meta: `${rm.cli.name} ${rm.cli.version} · ${rm.cli.registry}`,
    install: `npm install -g ${rm.cli.name}@${rm.cli.version}`,
    installLang: "sh",
    code: `mozia login --server https://mozia.your-domain.com
mozia apps list
mozia collections create --app 1 --name notes
mozia records query --app 1 --collection 1`,
    codeLang: "sh",
  },
];

/** Code with syntax colour where we have a highlighter for the language, plain otherwise. */
function CodeBody({ code, lang }: { code: string; lang: Lang | "plain" }) {
  if (lang === "plain") return <>{code}</>;
  return (
    <>
      {tokenize(code, lang).map((t, i) =>
        t.cls ? (
          <span key={i} className={t.cls}>
            {t.text}
          </span>
        ) : (
          <span key={i}>{t.text}</span>
        ),
      )}
    </>
  );
}

export function SdkShowcase() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const entry = ENTRIES[active];

  // Roving arrow-key navigation across the tablist (WAI-ARIA tabs pattern).
  const onTabKeyDown = (e: React.KeyboardEvent) => {
    const last = ENTRIES.length - 1;
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-code-bg">
      <div
        role="tablist"
        aria-label="Example by client"
        onKeyDown={onTabKeyDown}
        className="flex flex-wrap gap-1 border-b border-white/8 p-1.5"
      >
        {ENTRIES.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`sdk-tab-${t.key}`}
              aria-selected={selected}
              aria-controls={`sdk-panel-${t.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "rounded-sm px-3 py-1.5 text-[0.8125rem] font-medium transition-colors duration-150 ease-out",
                selected ? "bg-white/8 text-ink-1" : "text-ink-3 hover:bg-white/5 hover:text-ink-2",
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`sdk-panel-${entry.key}`}
        aria-labelledby={`sdk-tab-${entry.key}`}
        tabIndex={0}
      >
        <div className="flex min-h-11 items-center justify-between gap-3 border-b border-white/8 py-1.5 pr-1.5 pl-4">
          <span className="truncate font-mono text-[0.8125rem] text-ink-3">{entry.meta}</span>
          <CopyButton
            text={`${entry.install}\n\n${entry.code}`}
            label={`the ${entry.label} install and example`}
          />
        </div>

        {/* key changes on tab switch, remounting the panel so the CSS fade-in replays (globals.css
            .mz-tab-panel). A quick crossfade that confirms the click; disabled under reduced motion. */}
        <div key={entry.key} className="mz-tab-panel">
            <div className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-5">
              <span className="font-mono text-[0.6875rem] tracking-wide text-ink-3 uppercase">
                Install
              </span>
            </div>
            <pre className="overflow-x-auto px-4 pb-3 font-mono text-[0.8125rem] leading-[1.7] text-[var(--mz-code-text)] sm:px-5">
              <code>
                <CodeBody code={entry.install} lang={entry.installLang} />
              </code>
            </pre>
            <div className="border-t border-white/8 px-4 pt-3 sm:px-5">
              <span className="font-mono text-[0.6875rem] tracking-wide text-ink-3 uppercase">
                Connect and query
              </span>
            </div>
            <pre className="overflow-x-auto p-4 pt-2 font-mono text-[0.8125rem] leading-[1.7] text-[var(--mz-code-text)] sm:p-5 sm:pt-2 sm:text-[0.875rem]">
              <code>
                <CodeBody code={entry.code} lang={entry.codeLang} />
              </code>
            </pre>
        </div>
      </div>
    </div>
  );
}

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

test("assetlinks.json names the Android package and the founder debug SHA-256", () => {
  const raw = readFileSync(join(root, "public/.well-known/assetlinks.json"), "utf8");
  const parsed = JSON.parse(raw);
  assert.equal(parsed.length, 1);
  assert.deepEqual(parsed[0].relation, [
    "delegate_permission/common.handle_all_urls",
  ]);
  assert.equal(parsed[0].target.namespace, "android_app");
  assert.equal(parsed[0].target.package_name, "com.conjuno.conjuno_app_2");
  assert.deepEqual(parsed[0].target.sha256_cert_fingerprints, [
    "96:E9:3B:71:C2:28:0F:B4:80:E0:44:90:58:9A:DB:00:9C:C3:6E:11:58:03:00:64:31:7F:D2:55:09:5F:C8:EA",
  ]);
});

test("apple-app-site-association opens only /abrir for the confirmed iOS app", () => {
  const raw = readFileSync(
    join(root, "public/.well-known/apple-app-site-association"),
    "utf8",
  );
  const parsed = JSON.parse(raw);
  const detail = parsed.applinks.details[0];
  assert.equal(detail.appID, "BMWK2K72KC.com.conjuno.conjunoApp2");
  assert.deepEqual(detail.appIDs, ["BMWK2K72KC.com.conjuno.conjunoApp2"]);
  assert.deepEqual(detail.paths, ["/abrir", "/abrir/"]);
  assert.deepEqual(
    detail.components.map((item) => item["/"]),
    ["/abrir", "/abrir/"],
  );
  assert.equal(raw.includes("password/reset"), false);
  assert.equal(detail.paths.includes("/"), false);
  assert.equal(detail.paths.includes("*"), false);
  assert.throws(
    () =>
      readFileSync(
        join(root, "public/.well-known/apple-app-site-association.json"),
        "utf8",
      ),
    { code: "ENOENT" },
  );
});

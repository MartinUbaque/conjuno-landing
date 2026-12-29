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

test("the landing does not publish apple-app-site-association", () => {
  assert.throws(
    () =>
      readFileSync(
        join(root, "public/.well-known/apple-app-site-association"),
        "utf8",
      ),
    { code: "ENOENT" },
  );
});

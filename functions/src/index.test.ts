import assert from "node:assert/strict";
import { test } from "node:test";
import { sendOnce } from "./index.js";

test("one email per address, and a failed send can be tried again", async () => {
  const claimed = new Set<string>();
  const claim = async (id: string) => !claimed.has(id) && Boolean(claimed.add(id));
  const release = async (id: string) => {
    claimed.delete(id);
  };
  let sent = 0;
  const ok = async () => {
    sent++;
  };
  const fail = async () => {
    throw new Error("daily quota exceeded");
  };

  await assert.rejects(sendOnce("ada@example.com", claim, fail, release));
  assert.equal(await sendOnce(" Ada@Example.com", claim, ok, release), true);
  assert.equal(await sendOnce("ada@example.com", claim, ok, release), false);
  assert.equal(sent, 1);
});

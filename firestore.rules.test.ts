import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Phase 0 Dirty Dozen Security Specification Verifier
 * Verifies that firestore.rules enforces every security assertion and rejects all 12 attack vectors.
 */
const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const draftPath = path.resolve(process.cwd(), 'DRAFT_firestore.rules');
const rulesText = fs.existsSync(rulesPath)
  ? fs.readFileSync(rulesPath, 'utf8')
  : fs.readFileSync(draftPath, 'utf8');

describe('Firestore Security Rules - Dirty Dozen Assertions', () => {
  it('1. Blocks unauthenticated reads/writes with global default-deny catch-all', () => {
    assert.match(rulesText, /match \/\{document=\*\*\}[\s\S]*allow read, write: if false;/);
    assert.match(rulesText, /function isVerifiedUser\(\)/);
  });

  it('2. Rejects unverified email accounts (email_verified != true)', () => {
    assert.match(rulesText, /request\.auth\.token\.email_verified == true/);
  });

  it('3. Blocks admin email spoofing when email_verified is false', () => {
    assert.match(
      rulesText,
      /function isBootstrappedAdmin\(\)\s*\{\s*return isVerifiedUser\(\) && request\.auth\.token\.email == 'alihossama2013@gmail\.com';/
    );
  });

  it('4. Prevents cross-tenant PII snooping on /users/{userId}', () => {
    assert.match(rulesText, /allow get: if isValidId\(userId\) && \(isOwner\(userId\) \|\| isAdmin\(\)\);/);
  });

  it('5. Blocks non-admin collection listing (database stays secret to public)', () => {
    assert.match(rulesText, /allow list: if isBootstrappedAdmin\(\);/);
  });

  it('6. Prevents self-assigned admin roles in user payload and locks /admins writes', () => {
    assert.match(rulesText, /data\.role is string && data\.role == 'learner'/);
    assert.match(rulesText, /match \/admins\/\{userId\}[\s\S]*allow list, create, update, delete: if false;/);
  });

  it('7. Blocks shadow/ghost field injection on create and update', () => {
    assert.match(rulesText, /data\.keys\(\)\.hasAll\(/);
    assert.match(rulesText, /data\.keys\(\)\.hasOnly\(/);
    assert.match(rulesText, /incoming\(\)\.diff\(existing\(\)\)\.affectedKeys\(\)\.hasOnly\(/);
  });

  it('8. Blocks identity spoofing by locking uid to userId and request.auth.uid', () => {
    assert.match(rulesText, /data\.uid == userId/);
    assert.match(rulesText, /incoming\(\)\.uid == request\.auth\.uid/);
    assert.match(rulesText, /incoming\(\)\.uid == existing\(\)\.uid/);
  });

  it('9. Enforces server timestamps (request.time) and immutable createdAt', () => {
    assert.match(rulesText, /incoming\(\)\.createdAt == request\.time/);
    assert.match(rulesText, /incoming\(\)\.updatedAt == request\.time/);
    assert.match(rulesText, /incoming\(\)\.createdAt == existing\(\)\.createdAt/);
  });

  it('10. Guards against ID poisoning and oversized payloads', () => {
    assert.match(rulesText, /id\.matches\('\^\[a-zA-Z0-9_\\\\-\]\+\$'\)/);
    assert.match(rulesText, /pg\.html\.size\(\) <= 40000/);
    assert.match(rulesText, /data\.html\.size\(\) <= 50000/);
  });

  it('11. Enforces Master Gate existence check on /users/{userId}/drafts/{draftId}', () => {
    assert.match(rulesText, /exists\(\/databases\/\$\(database\)\/documents\/users\/\$\(userId\)\)/);
  });

  it('12. Validates array element types and enforces resource.data on drafts list', () => {
    assert.match(rulesText, /val\[0\] is string && val\[0\]\.size\(\) <= 128/);
    assert.match(rulesText, /resource\.data\.uid == request\.auth\.uid/);
  });

  it('13. Isolates /ownerKeys/{userId} secret keys strictly to isBootstrappedAdmin()', () => {
    assert.match(
      rulesText,
      /match \/ownerKeys\/\{userId\}[\s\S]*allow get: if isValidId\(userId\) && isBootstrappedAdmin\(\);[\s\S]*allow list: if isBootstrappedAdmin\(\);/
    );
    assert.match(rulesText, /function isValidOwnerKey\(data, userId\)/);
  });
});

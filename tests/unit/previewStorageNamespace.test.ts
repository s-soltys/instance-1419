import { describe, expect, it } from 'vitest';
import { storageKeyPrefixForPath } from '../../src/platform/PlatformAdapter';

describe('PR preview storage namespace', () => {
  it('keeps the main site on unprefixed keys', () => {
    expect(storageKeyPrefixForPath('/instance-1419/')).toBe('');
    expect(storageKeyPrefixForPath('/instance-1419/index.html')).toBe('');
    expect(storageKeyPrefixForPath('/')).toBe('');
  });

  it('gives each PR preview its own prefix', () => {
    expect(storageKeyPrefixForPath('/instance-1419/pr-preview/pr-13/')).toBe('pr-preview-13:');
    expect(storageKeyPrefixForPath('/instance-1419/pr-preview/pr-13/index.html')).toBe('pr-preview-13:');
    expect(storageKeyPrefixForPath('/instance-1419/pr-preview/pr-7')).toBe('pr-preview-7:');
  });

  it('isolates branch builds even when their readable slugs match', () => {
    const prefix = '/instance-1419/pr-preview/branch-preview-optics-';
    expect(storageKeyPrefixForPath(prefix + '9ef27445de34/index.html')).toBe('branch-preview-optics-9ef27445de34:');
    expect(storageKeyPrefixForPath(prefix + '123456789abc/')).toBe('branch-preview-optics-123456789abc:');
    expect(storageKeyPrefixForPath(prefix + '123456789abcdef/')).toBe('');
  });

  it('ignores look-alike paths', () => {
    expect(storageKeyPrefixForPath('/instance-1419/pr-preview/')).toBe('');
    expect(storageKeyPrefixForPath('/instance-1419/pr-preview/pr-13abc/')).toBe('');
  });
});

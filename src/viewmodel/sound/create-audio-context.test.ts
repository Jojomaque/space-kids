import { afterEach, describe, expect, it, mock } from 'bun:test';
import { createAudioContext } from './create-audio-context';

const original = globalThis.AudioContext;

afterEach(() => {
  globalThis.AudioContext = original;
});

describe('createAudioContext', () => {
  it('returns null where the browser has no AudioContext', () => {
    // @ts-expect-error simulating an unsupported browser
    globalThis.AudioContext = undefined;
    expect(createAudioContext()).toBeNull();
  });

  it('creates a context where the browser supports it', () => {
    const instance = {} as AudioContext;
    globalThis.AudioContext = mock(() => instance) as unknown as typeof AudioContext;
    expect(createAudioContext()).toBe(instance);
  });
});

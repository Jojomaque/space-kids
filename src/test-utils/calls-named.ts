import type { FakeContext, RecordedCall } from './types';

export const callsNamed = (fake: FakeContext, name: string): RecordedCall[] =>
  fake.calls.filter((call) => call.name === name);

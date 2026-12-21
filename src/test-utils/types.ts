export type RecordedCall = { name: string; args: unknown[] };

export type RecordedSet = { name: string; value: unknown };

export type FakeContext = {
  ctx: CanvasRenderingContext2D;
  calls: RecordedCall[];
  sets: RecordedSet[];
};

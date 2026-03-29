import { describe, expect, it } from 'vitest';

import { toCreateFolioInput } from './useQuoteEntryViewModel';

describe('toCreateFolioInput', () => {
  it('omits empty idempotency keys after trimming', () => {
    expect(toCreateFolioInput({ idempotencyKey: '   ' })).toEqual({});
  });

  it('keeps a non-empty idempotency key', () => {
    expect(toCreateFolioInput({ idempotencyKey: 'folio-seed-01' })).toEqual({
      idempotencyKey: 'folio-seed-01'
    });
  });
});
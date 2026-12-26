import { describe, it, expect } from 'vitest';
import { execSyncProcess } from '../src/utils/process.ts';

describe('Test common util functions', () => {
  describe('Assert execSyncProcess() function', () => {
    it('should return Foo Bar', () => {
      const result = execSyncProcess("echo 'Foo Bar!' ");
      expect(result).to.equal('Foo Bar!');
    });
  });
});

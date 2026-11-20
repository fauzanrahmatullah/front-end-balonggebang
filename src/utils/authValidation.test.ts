import test from 'node:test';
import assert from 'node:assert/strict';
import { validateLoginInput, validateRegisterInput } from './authValidation';

test('validateLoginInput rejects empty username or password', () => {
  assert.equal(validateLoginInput({ username: '', password: 'secret' }).valid, false);
  assert.equal(validateLoginInput({ username: 'warga', password: '   ' }).valid, false);
  assert.equal(validateLoginInput({ username: 'warga', password: 'balonggebang' }).valid, true);
});

test('validateRegisterInput validates all required citizen fields', () => {
  const validPayload = {
    namaLengkap: 'Budi Santoso',
    nik: '3518042508930002',
    nomorHp: '081234567890',
    dusun: 'Dusun Balonggebang Krajan',
    username: 'budisantoso',
    password: 'password123',
  };

  assert.equal(validateRegisterInput(validPayload).valid, true);

  assert.equal(
    validateRegisterInput({ ...validPayload, namaLengkap: 'AB' }).valid,
    false
  );
  assert.equal(
    validateRegisterInput({ ...validPayload, nik: '351804' }).valid,
    false
  );
  assert.equal(
    validateRegisterInput({ ...validPayload, nomorHp: '12345' }).valid,
    false
  );
  assert.equal(
    validateRegisterInput({ ...validPayload, dusun: '' }).valid,
    false
  );
  assert.equal(
    validateRegisterInput({ ...validPayload, username: 'ab c' }).valid,
    false
  );
  assert.equal(
    validateRegisterInput({ ...validPayload, password: '1234567' }).valid,
    false
  );
});

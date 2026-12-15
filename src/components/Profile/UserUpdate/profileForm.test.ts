import { profileSchema, passwordFields } from './profileForm';

const CURRENT_EMAIL = 'maria@example.com';

const form = {
  email: CURRENT_EMAIL,
  oldPassword: '',
  newPassword: '',
  confirmNewPassword: '',
};

const errorFields = async (data: object) => {
  try {
    await profileSchema(CURRENT_EMAIL).validate(data, { abortEarly: false });
    return [];
  } catch (err) {
    return err.inner.map((error: { path: string }) => error.path);
  }
};

describe('profile form', () => {
  it('saves other data without asking for a password', async () => {
    expect(await errorFields(form)).toEqual([]);
    expect(passwordFields(form)).toEqual({});
  });

  it('asks for the current password to set a new one', async () => {
    const data = {
      ...form,
      newPassword: 'nova123',
      confirmNewPassword: 'nova123',
    };

    expect(await errorFields(data)).toEqual(['oldPassword']);
  });

  it('asks for the current password to change the e-mail', async () => {
    const data = { ...form, email: 'novo@example.com' };

    expect(await errorFields(data)).toEqual(['oldPassword']);
  });

  it('sends the current password with a new e-mail', async () => {
    const data = { ...form, email: 'novo@example.com', oldPassword: 'atual1' };

    expect(await errorFields(data)).toEqual([]);
    expect(passwordFields(data)).toEqual({ old_password: 'atual1' });
  });

  it('sends the current password with a new one', async () => {
    const data = {
      ...form,
      oldPassword: 'atual1',
      newPassword: 'nova123',
      confirmNewPassword: 'nova123',
    };

    expect(await errorFields(data)).toEqual([]);
    expect(passwordFields(data)).toEqual({
      old_password: 'atual1',
      password: 'nova123',
      password_confirmation: 'nova123',
    });
  });

  it.each(['curta', 'senha-longa-demais'])(
    'rejects a new password outside 6 to 15 characters (%s)',
    async newPassword => {
      const data = {
        ...form,
        oldPassword: 'atual1',
        newPassword,
        confirmNewPassword: newPassword,
      };

      expect(await errorFields(data)).toEqual(['newPassword']);
    },
  );

  it('rejects a confirmation that does not match', async () => {
    const data = {
      ...form,
      oldPassword: 'atual1',
      newPassword: 'nova123',
      confirmNewPassword: 'outra12',
    };

    expect(await errorFields(data)).toEqual(['confirmNewPassword']);
  });

  it('requires the confirmation of a new password', async () => {
    const data = { ...form, oldPassword: 'atual1', newPassword: 'nova123' };

    expect(await errorFields(data)).toContain('confirmNewPassword');
  });
});

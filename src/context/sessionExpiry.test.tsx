import React from 'react';
import { act, render } from '@testing-library/react';
import { toast } from 'react-toastify';

import api from '../services/api';
import { AuthProvider, useAuth } from './AuthContext';

const tokenFor = (subject: string): string => {
  const payload = { sub: subject, exp: Math.floor(Date.now() / 1000) + 3600 };
  return `header.${btoa(JSON.stringify(payload))}.signature`;
};

const rejectWith = (status: number) => {
  api.defaults.adapter = config =>
    Promise.reject(
      Object.assign(new Error(`status ${status}`), {
        config,
        response: { status },
      }),
    );
};

const Session: React.FC = () => {
  const { userAuth } = useAuth();
  return <p>{userAuth ? 'logado' : 'deslogado'}</p>;
};

const renderLoggedIn = () => {
  localStorage.setItem('@TriunfoDigital:token', tokenFor('maria'));
  localStorage.setItem('@TriunfoDigital:user', JSON.stringify({ id: 'maria' }));
  return render(
    <AuthProvider>
      <Session />
    </AuthProvider>,
  );
};

const request = async (headers?: object) => {
  let error: any;
  await act(async () => {
    error = await api.get('/sale', { headers }).catch(err => err);
  });
  return error;
};

describe('when the API refuses the session', () => {
  let toastError: jest.SpyInstance;

  const { adapter } = api.defaults;

  beforeEach(() => {
    localStorage.clear();
    delete api.defaults.headers.authorization;
    toastError = jest.spyOn(toast, 'error').mockImplementation(() => 1);
  });

  afterEach(() => {
    api.defaults.adapter = adapter;
    toastError.mockRestore();
  });

  it('sends the user back to login, with one message', async () => {
    const screen = renderLoggedIn();
    rejectWith(401);

    await act(async () => {
      await Promise.all(
        [1, 2].map(() => api.get('/sale').catch(error => error)),
      );
    });

    screen.getByText('deslogado');
    expect(localStorage.getItem('@TriunfoDigital:token')).toBeNull();
    expect(localStorage.getItem('@TriunfoDigital:user')).toBeNull();
    expect(api.defaults.headers.authorization).toBeUndefined();
    expect(toastError).toHaveBeenCalledTimes(1);
  });

  it('still hands the error to the screen that made the request', async () => {
    renderLoggedIn();
    rejectWith(401);

    await act(async () => {
      await expect(api.get('/sale')).rejects.toMatchObject({
        response: { status: 401 },
      });
    });
  });

  it.each([400, 403, 500])('keeps the session on a %i', async status => {
    const screen = renderLoggedIn();
    rejectWith(status);

    await request();

    screen.getByText('logado');
    expect(toastError).not.toHaveBeenCalled();
  });

  it('ignores a late answer to a request from an earlier session', async () => {
    const screen = renderLoggedIn();
    rejectWith(401);

    await request({ authorization: `Bearer ${tokenFor('earlier')}` });

    screen.getByText('logado');
    expect(toastError).not.toHaveBeenCalled();
  });

  it('says nothing about the session on a refused login', async () => {
    render(
      <AuthProvider>
        <Session />
      </AuthProvider>,
    );
    rejectWith(401);

    await api.post('/sessions', {}).catch(error => error);

    expect(toastError).not.toHaveBeenCalled();
  });
});

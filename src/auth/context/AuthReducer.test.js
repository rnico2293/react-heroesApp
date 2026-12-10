import { AuthReducer } from './AuthReducer';
import { types } from '../types/types';

const user = { ID: '123', name: 'Nicolas' };

describe('AuthReducer', () => {

    test('login sets the user as logged in', () => {
        const state = AuthReducer({ logged: false, user: null }, { type: types.login, payload: user });

        expect(state).toEqual({ logged: true, user });
    });

    test('logout clears the user', () => {
        const state = AuthReducer({ logged: true, user }, { type: types.logout });

        expect(state).toEqual({ logged: false, user: null });
    });

    test('an unknown action returns the same state', () => {
        const state = { logged: true, user };

        expect(AuthReducer(state, { type: 'unknown' })).toBe(state);
    });
});

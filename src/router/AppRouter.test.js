import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HeroesApp } from '../HeroesApp';

const renderApp = (path) => render(
    <MemoryRouter initialEntries={[ path ]}>
        <HeroesApp />
    </MemoryRouter>
);

const clickLogin = () => fireEvent.click( screen.getByRole('button', { name: 'Login' }) );
const clickLogout = () => fireEvent.click( screen.getByRole('button', { name: 'Logout' }) );

describe('lastPath', () => {

    beforeEach(() => localStorage.clear());

    test('login goes to /marvel when there is no last path', () => {
        renderApp('/login');
        clickLogin();

        expect(screen.getByRole('heading', { name: 'Marvel Page' })).toBeInTheDocument();
    });

    test('saves the private route while navigating and returns to it after logging in again', () => {
        renderApp('/login');
        clickLogin();
        fireEvent.click( screen.getByRole('link', { name: 'DC' }) );
        expect(localStorage.getItem('lastPath')).toBe('/dc');

        clickLogout();
        expect(localStorage.getItem('lastPath')).toBe('/dc');

        clickLogin();
        expect(screen.getByRole('heading', { name: 'Dc Page' })).toBeInTheDocument();
    });

    test('keeps the query string of a private link opened without being logged in', () => {
        renderApp('/search?q=batman');
        expect(localStorage.getItem('lastPath')).toBe('/search?q=batman');

        clickLogin();

        expect(screen.getByRole('heading', { name: 'Batman' })).toBeInTheDocument();
    });

    test('visiting "/" logged out does not overwrite the last path', () => {
        localStorage.setItem('lastPath', '/dc');
        renderApp('/');
        clickLogin();

        expect(screen.getByRole('heading', { name: 'Dc Page' })).toBeInTheDocument();
    });
});

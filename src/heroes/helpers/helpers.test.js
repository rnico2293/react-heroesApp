import { heroes } from '../data/heroes';
import { getHeroById, getHeroesByName, getHeroesByPublisher } from '.';

describe('getHeroesByName', () => {

    test('returns the heroes whose name contains the text', () => {
        const names = getHeroesByName('man').map( hero => hero.superhero );

        expect(names).toEqual(expect.arrayContaining(['Batman', 'Superman']));
        expect(names).not.toContain('Flash');
    });

    test('ignores case and surrounding spaces', () => {
        expect(getHeroesByName('  BATMAN ')).toEqual([
            expect.objectContaining({ id: 'dc-batman' })
        ]);
    });

    test.each([[''], ['   '], [undefined]])('returns an empty array for %p', (name) => {
        expect(getHeroesByName(name)).toEqual([]);
    });

    test('returns an empty array when there are no matches', () => {
        expect(getHeroesByName('zzz')).toEqual([]);
    });
});

describe('getHeroesByPublisher', () => {

    test.each([['DC Comics'], ['Marvel Comics']])('returns only heroes from %s', (publisher) => {
        const result = getHeroesByPublisher(publisher);

        expect(result.length).toBeGreaterThan(0);
        expect(result.every( hero => hero.publisher === publisher )).toBe(true);
    });

    test('every hero belongs to one of the two publishers', () => {
        const total = getHeroesByPublisher('DC Comics').length + getHeroesByPublisher('Marvel Comics').length;

        expect(total).toBe(heroes.length);
    });

    test('throws an error for an invalid publisher', () => {
        expect(() => getHeroesByPublisher('Image Comics')).toThrow('Image Comics');
    });
});

describe('getHeroById', () => {

    test('returns the hero with that id', () => {
        expect(getHeroById('dc-batman')).toMatchObject({ superhero: 'Batman', publisher: 'DC Comics' });
    });

    test('returns undefined when the id does not exist', () => {
        expect(getHeroById('nope')).toBeUndefined();
    });
});

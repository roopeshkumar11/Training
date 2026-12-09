import {
  getDiningVenueById,
  getInRoomDishById,
  IN_ROOM_DISHES,
  RESTAURANT_VENUES,
} from '../src/data/dining';
import {
  EXPERIENCE_ITEMS,
  getExperienceById,
} from '../src/data/experiences';

describe('Data lookup helpers', () => {
  describe('getDiningVenueById', () => {
    test('returns matching venue when a valid id is provided', () => {
      const target = RESTAURANT_VENUES[1];
      const result = getDiningVenueById(target.id);

      expect(result).toEqual(target);
    });

    test('falls back to the first venue when id is missing or unknown', () => {
      expect(getDiningVenueById()).toEqual(RESTAURANT_VENUES[0]);
      expect(getDiningVenueById('unknown-venue')).toEqual(RESTAURANT_VENUES[0]);
    });
  });

  describe('getInRoomDishById', () => {
    test('returns matching dish when a valid id is provided', () => {
      const target = IN_ROOM_DISHES[2];
      const result = getInRoomDishById(target.id);

      expect(result.id).toBe(target.id);
      expect(result.title).toBe(target.title);
    });

    test('falls back to the first dish when id is missing or unknown', () => {
      expect(getInRoomDishById()).toEqual(IN_ROOM_DISHES[0]);
      expect(getInRoomDishById('non-existent-dish')).toEqual(IN_ROOM_DISHES[0]);
    });
  });

  describe('getExperienceById', () => {
    test('returns matching experience when a valid id is provided', () => {
      const target = EXPERIENCE_ITEMS[2];
      const result = getExperienceById(target.id);

      expect(result).toEqual(target);
    });

    test('falls back to the first experience when id is missing or unknown', () => {
      expect(getExperienceById()).toEqual(EXPERIENCE_ITEMS[0]);
      expect(getExperienceById('unknown-experience')).toEqual(
        EXPERIENCE_ITEMS[0],
      );
    });
  });
});

import { registerTeacher } from '@/src/application/register-teacher';
import { InputParseError, NotFoundError } from '@/src/entities/errors/common';

describe('registerTeacher', () => {
  it('should create a valid teacher', () => {
    const result = registerTeacher({
      name: 'Profe Juan',
      email: 'profjuan@gmail.com',
      school_id: 3,
    });

    expect(result).toHaveProperty('id');
    expect(result.email).toBe('profjuan@gmail.com');
  });

  it('should fail with invalid email', () => {
    expect(() =>
      registerTeacher({
        name: 'John Doe',
        email: 'profjuan.com',
        school_id: 2,
      }),
    ).toThrow(InputParseError);
  });

  it('should fail with invalid school_id', () => {
    expect(() =>
      registerTeacher({
        name: 'John Doe',
        email: 'john@test.com',
        school_id: 4,
      }),
    ).toThrow(NotFoundError);
  });
});

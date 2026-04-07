import { InputParseError, NotFoundError } from '../entities/errors/common';
type Input = {
  name: string;
  email: string;
  school_id: number;
};

export function registerTeacher(input: Input) {
  const { name, email, school_id } = input;

  // Basic validation
  if (!name || !email || !school_id) {
    throw new InputParseError('All fields are required');
  }

  if (!email.includes('@')) {
    throw new InputParseError('Invalid email');
  }

  //Letś simulate database, because it is LATEEEEEEEE
  if (school_id !== 1 && school_id !== 2 && school_id !== 3) {
    throw new NotFoundError('Invalid school_id');
  }
  // Simulate persistence (later DB)
  return {
    id: 1,
    name,
    email,
    school_id,
  };
}

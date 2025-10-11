import User from '../../models/User.model';

export type SafeUser = Omit<User, 'password'>;

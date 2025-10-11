import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import User from '../models/User.model';
import { comparePassword } from '../utils/helpers/password.helper';

passport.serializeUser((user: any, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id: number, done) => {
    try {
        const user = await User.findByPk(id);
        if (!user) throw new Error('User not found');

        const plainUser = user.get({ plain: true });

        done(null, plainUser);
    } catch (error) {
        done(error, null);
    }
});

export default passport.use(
    new LocalStrategy(
        { usernameField: 'email', passwordField: 'password' },
        async (email, password, done) => {
            try {
                const user = await User.findOne({ where: { email } });
                if (!user) throw new Error('User not found.');

                const isMatch = comparePassword(password, user.password);
                if (!isMatch) throw new Error('Invalid password.');

                const plainUser = user.get({ plain: true });
                delete plainUser.password;

                done(null, plainUser);
            } catch (error) {
                return done(error);
            }
        },
    ),
);

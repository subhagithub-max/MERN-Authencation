import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as GitHubStrategy } from 'passport-github2';
import User from '../models/User.js';

const handleSocialLogin = async (provider, profile, done) => {
    try {
        let user = await User.findOne({ socialId: profile.id, authProvider: provider });
        
        if (user) {
            return done(null, user);
        }

        const email = profile.emails && profile.emails.length > 0 ? profile.emails[0].value : null;
        if (email) {
            user = await User.findOne({ email });
            if (user) {
                user.socialId = profile.id;
                user.authProvider = provider;
                await user.save();
                return done(null, user);
            }
        }

        user = await User.create({
            name: profile.displayName || (profile.name ? `${profile.name.givenName} ${profile.name.familyName}` : 'User'),
            email: email || `${profile.id}@${provider}.local`,
            socialId: profile.id,
            authProvider: provider
        });

        done(null, user);
    } catch (error) {
        done(error, null);
    }
};

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID || 'mock_client_id',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'mock_client_secret',
    callbackURL: '/api/auth/google/callback'
}, (accessToken, refreshToken, profile, done) => handleSocialLogin('google', profile, done)));

passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID || 'mock_client_id',
    clientSecret: process.env.GITHUB_CLIENT_SECRET || 'mock_client_secret',
    callbackURL: '/api/auth/github/callback',
    scope: ['user:email']
}, (accessToken, refreshToken, profile, done) => handleSocialLogin('github', profile, done)));

export default passport;

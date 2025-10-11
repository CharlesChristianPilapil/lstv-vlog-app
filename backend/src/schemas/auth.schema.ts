import * as z from 'zod';

export const registerSchema = z.object({
    username: z
        .string()
        .nonempty('Please enter your username.')
        .max(15, 'Username cannot exceed 15 characters.'),
    email: z
        .email('Must be a valid email address.')
        .nonempty('Please enter your email.'),
    password: z
        .string()
        .nonempty('Password is required.')
        .min(8, 'Password must be at least 8 characters.')
        .max(64, 'Password cannot exceed 64 characters.')
        .regex(/\d/, 'Password must contain at least one number')
        .regex(
            /[!@#$%^&*]/,
            'Password must contain at least one special character',
        ),
});

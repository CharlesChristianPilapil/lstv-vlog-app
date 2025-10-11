import * as z from 'zod';

export const vlogSchema = z.object({
    title: z
        .string()
        .nonempty('Title is required.')
        .max(250, 'Username cannot exceed 250 characters.'),
    description: z
        .string()
        .nonempty('Please enter your email.')
        .max(1000, 'Description cannot exceed 1000 characters.'),
    thumbnail: z.string().nullable(),
    content: z.string().nonempty('Content is required.'),
});

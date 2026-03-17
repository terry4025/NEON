export const film = {
    name: "film",
    title: "Film",
    type: "document",
    fields: [
        {
            name: "title",
            title: "Title",
            type: "string",
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: "director",
            title: "Director",
            type: "string",
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: "posterImage",
            title: "Poster Image (Grid View)",
            type: "image",
            options: {
                hotspot: true,
            },
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: "backdropImage",
            title: "Backdrop Image (Detail/Horizontal View)",
            type: "image",
            options: {
                hotspot: true,
            },
        },
        {
            name: "slug",
            title: "Slug",
            type: "slug",
            options: {
                source: "title",
                maxLength: 96,
            },
        },
    ],
};

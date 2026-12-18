import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: "UniverseStudio Wiki",
    description: "The wiki for all UniverseStudio public projects",
    themeConfig: {
        // https://vitepress.dev/reference/default-theme-config
        nav: [
            { text: 'Home', link: '/' },
            { text: 'Space Machines', link: '/space-machines' },
            { text: 'About', link: '/about' },
        ],

        sidebar: {
            '/space-machines': [
                {
                    text: 'Space Machines',
                    items: [
                        { text: '🏠 Read Me', link: '/space-machines' },
                        { text: '🖼️ Texture Pack', link: '/space-machines/texture-pack' },
                        { text: '🪵 Materials', link: '/space-machines/materials' },
                        { text: '⛓️ Components', link: '/space-machines/components' },
                        { text: '🔨 Tools', link: '/space-machines/tools' },
                        { text: '🧥 Armors', link: '/space-machines/armors' },
                        { text: '⚡ Generators', link: '/space-machines/generators' },
                        { text: '📦 Machines', link: '/space-machines/machines' },
                        { text: '🪴 Decorative Blocks', link: '/space-machines/decorative-blocks' },
                    ],
                }
            ],
        },

        socialLinks: [
            { icon: 'github', link: 'https://github.com/UniverseStudio-FRANCE' }
        ]
    },
    head: [
        ['link', { rel: 'icon', href: '/favicon.ico' }]
    ],
    cleanUrls: true,
    markdown: {
        theme: {
            light: "catppuccin-mocha",
            dark: "catppuccin-mocha",
        },
    },
});

<script setup lang="ts">
import CategoryLandingPage from '../components/news/CategoryLandingPage.vue'

const featured = {
    title: 'The new voices finding fresh ways to tell familiar stories',
    summary:
        'A sample look at the artists, performers and storytellers making space for new perspectives in culture.',
}

const latest = [
    {
        title: 'Independent filmmakers find an audience for local stories',
        summary: 'Small production teams share the creative choices behind their latest projects.',
    },
    {
        title: 'Music communities build new spaces for collaboration',
        summary: 'Artists and organizers explore what can happen when different sounds meet.',
    },
    {
        title: 'A weekend guide to exhibitions, food and live events',
        summary: 'A few ideas for discovering the people and places shaping the cultural calendar.',
    },
]

const stories = [
    {
        title: 'Designers bring traditional craft into contemporary spaces',
        summary: 'Makers discuss the details, materials and stories that inform their work.',
    },
    {
        title: 'The readers turning to books for a new perspective',
        summary: 'Book clubs and independent shops are creating welcoming spaces for conversation.',
    },
    {
        title: 'Behind the scenes with a new generation of performers',
        summary: 'Artists share how practice, community and curiosity shape their work.',
    },
    {
        title: 'Food stories that connect memory, place and identity',
        summary: 'Home cooks and chefs reflect on the traditions they choose to carry forward.',
    },
    {
        title: 'How local galleries are making room for emerging artists',
        summary: 'Curators and creators discuss ways to make the arts more visible and accessible.',
    },
    {
        title: 'The creative teams building an audience one story at a time',
        summary: 'Independent publishers explore how thoughtful work can find its readers.',
    },
]

const mostRead = [
    'The culture guide: what to watch, hear and explore',
    'Meet the artists building new creative communities',
    'Why local stories continue to inspire new work',
]

const topics = ['Film', 'Music', 'Arts', 'Food', 'Books & ideas']
</script>

<template>
    <CategoryLandingPage
        category="Entertainment & Culture"
        initials="EC"
        description="Stories about the artists, ideas and experiences shaping how we see and share culture."
        :featured="featured"
        :latest="latest"
        :stories="stories"
        :most-read="mostRead"
        :topics="topics"
    />
</template>

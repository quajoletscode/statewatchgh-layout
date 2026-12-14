<script setup lang="ts">
import CategoryLandingPage from '../components/news/CategoryLandingPage.vue'

const featured = {
    title: 'Local businesses find new ways to grow and adapt',
    summary:
        'A sample look at the people, practical ideas and changing customer needs shaping Ghana’s business landscape.',
}

const latest = [
    {
        title: 'Small businesses rethink how they reach new customers',
        summary:
            'Independent retailers explore fresh ways to build lasting relationships with their communities.',
    },
    {
        title: 'Young entrepreneurs turn everyday challenges into ideas',
        summary: 'Meet founders testing thoughtful solutions to familiar needs.',
    },
    {
        title: 'A closer look at the changing world of work',
        summary: 'Workers and employers consider the skills and flexibility tomorrow may require.',
    },
]

const stories = [
    {
        title: 'Local makers bring new energy to neighborhood markets',
        summary: 'Small producers are finding ways to share their craft with more people.',
    },
    {
        title: 'What customer trust means for growing brands',
        summary:
            'Business owners discuss consistency, service and listening to the people they serve.',
    },
    {
        title: 'Creative partnerships help independent teams do more',
        summary: 'Collaboration can open doors to new skills, audiences and opportunities.',
    },
    {
        title: 'A practical guide to planning for a new business season',
        summary:
            'Simple questions can help teams prioritize, adapt and prepare for what comes next.',
    },
    {
        title: 'Women-led ventures share lessons from the first years',
        summary: 'Founders reflect on building networks and finding room to test new ideas.',
    },
    {
        title: 'How digital tools are changing the customer experience',
        summary:
            'Businesses weigh convenience, personal service and responsible use of technology.',
    },
]

const mostRead = [
    'How to make a first business plan more useful',
    'The questions small businesses are asking about growth',
    'Five local enterprise ideas readers are following',
]

const topics = ['Enterprise', 'Markets', 'Technology', 'Work', 'Personal finance']
</script>

<template>
    <CategoryLandingPage
        category="Business"
        initials="BU"
        description="Ideas, enterprise and practical perspectives on the forces shaping work and opportunity."
        :featured="featured"
        :latest="latest"
        :stories="stories"
        :most-read="mostRead"
        :topics="topics"
    />
</template>

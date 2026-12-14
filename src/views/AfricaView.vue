<script setup lang="ts">
import CategoryLandingPage from '../components/news/CategoryLandingPage.vue'

const featured = {
    title: 'How regional trade is opening new possibilities across Africa',
    summary:
        'A sample look at the partnerships, local businesses and fresh ideas connecting communities across the continent.',
}

const latest = [
    {
        title: 'Cities explore new approaches to public transport',
        summary:
            'Local planners and residents consider what more connected urban travel could look like.',
    },
    {
        title: 'Young founders build new paths into the digital economy',
        summary:
            'A new generation of entrepreneurs is finding creative ways to turn ideas into opportunity.',
    },
    {
        title: 'Creative festivals bring audiences together across borders',
        summary: 'Artists and organizers share how collaboration can help culture travel further.',
    },
]

const stories = [
    {
        title: 'Communities share ideas for expanding local energy access',
        summary:
            'A closer look at practical projects designed around the needs of local neighborhoods.',
    },
    {
        title: 'Education initiatives focus on skills for a changing workplace',
        summary: 'Teachers, learners and employers discuss new ways to prepare for the future.',
    },
    {
        title: 'Conservation groups look for new ways to protect local habitats',
        summary:
            'Community-led approaches are part of a wider conversation about a resilient environment.',
    },
    {
        title: 'Arts collectives connect emerging voices across the continent',
        summary:
            'Independent spaces are creating opportunities for artists to learn and work together.',
    },
    {
        title: 'Local tourism operators develop community-led experiences',
        summary:
            'Small businesses share ideas for welcoming visitors while celebrating local knowledge.',
    },
    {
        title: 'Public health teams share lessons from neighborhood programs',
        summary: 'Frontline perspectives help shape conversations about access, trust and care.',
    },
]

const mostRead = [
    'What regional cooperation could mean for local businesses',
    'Five emerging voices shaping conversations across Africa',
    'A reader’s guide to the ideas behind sustainable cities',
]

const topics = ['Regional trade', 'Cities', 'Culture', 'Innovation', 'Community']
</script>

<template>
    <CategoryLandingPage
        category="Africa"
        initials="AF"
        description="People, ideas and developments connecting communities across the African continent."
        :featured="featured"
        :latest="latest"
        :stories="stories"
        :most-read="mostRead"
        :topics="topics"
    />
</template>

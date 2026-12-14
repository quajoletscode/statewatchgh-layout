<script setup lang="ts">
import CategoryLandingPage from '../components/news/CategoryLandingPage.vue'

const featured = {
    title: 'Understanding the global shifts shaping tomorrow',
    summary:
        'A sample guide to the ideas, people and international developments that may influence our shared future.',
}

const latest = [
    {
        title: 'Cities around the world rethink how public spaces work',
        summary:
            'Planners and residents consider the small changes that can make places more welcoming.',
    },
    {
        title: 'The conversations shaping a new era of global cooperation',
        summary:
            'A look at how shared challenges are bringing different perspectives to the table.',
    },
    {
        title: 'Technology and daily life: questions readers are asking',
        summary:
            'Experts and communities weigh the opportunities and trade-offs of a connected world.',
    },
]

const stories = [
    {
        title: 'What a changing climate means for the places we call home',
        summary:
            'Communities share practical questions about preparedness and long-term resilience.',
    },
    {
        title: 'A fresh look at the future of learning across borders',
        summary:
            'Educators explore how access, curiosity and new tools can support lifelong learning.',
    },
    {
        title: 'The people building stronger connections between communities',
        summary:
            'Meet the organizers creating opportunities for exchange and mutual understanding.',
    },
    {
        title: 'How global culture travels through music and film',
        summary: 'Creators discuss the stories and sounds that help audiences find common ground.',
    },
    {
        title: 'Explaining the big questions behind the world economy',
        summary: 'A clear introduction to the terms and trends readers are hearing about.',
    },
    {
        title: 'Small ideas with the potential to make a wider difference',
        summary: 'Local projects offer fresh perspectives on challenges shared across regions.',
    },
]

const mostRead = [
    'The global stories readers are following this week',
    'A clear guide to the ideas behind international cooperation',
    'What changing technology could mean for everyday life',
]

const topics = ['Global affairs', 'Climate', 'Technology', 'Culture', 'Explainers']
</script>

<template>
    <CategoryLandingPage
        category="World"
        initials="WO"
        description="Context and perspectives on the international stories, ideas and changes shaping our world."
        :featured="featured"
        :latest="latest"
        :stories="stories"
        :most-read="mostRead"
        :topics="topics"
    />
</template>

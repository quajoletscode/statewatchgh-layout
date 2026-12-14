<script setup lang="ts">
import CategoryLandingPage from '../components/news/CategoryLandingPage.vue'

const featured = {
    title: 'The people and preparation behind every big sporting moment',
    summary:
        'A sample look beyond the final score at the teamwork, discipline and community support that make sport matter.',
}

const latest = [
    {
        title: 'Young athletes find new motivation in community leagues',
        summary: 'Coaches and players share what makes a welcoming place to learn and compete.',
    },
    {
        title: 'A closer look at the work that happens between matches',
        summary: 'Training, recovery and teamwork all play a part in an athlete’s preparation.',
    },
    {
        title: 'Women’s sport continues to build new audiences',
        summary: 'Supporters and organizers discuss visibility, access and the next generation.',
    },
]

const stories = [
    {
        title: 'Local clubs create more opportunities for young players',
        summary: 'Community organizers talk about the value of safe, consistent places to play.',
    },
    {
        title: 'What makes a strong team culture last beyond the season',
        summary: 'Players and coaches reflect on trust, communication and shared goals.',
    },
    {
        title: 'The volunteers helping grassroots sport thrive',
        summary: 'Meet the people giving their time to keep local programs moving.',
    },
    {
        title: 'Fans bring their own stories to match day',
        summary: 'For many supporters, sport is about belonging as much as the result.',
    },
    {
        title: 'Building healthier habits through everyday movement',
        summary: 'Small steps and supportive spaces can help make activity part of daily life.',
    },
    {
        title: 'The next generation of Ghanaian sports commentators',
        summary: 'New voices are finding ways to bring thoughtful analysis to more fans.',
    },
]

const mostRead = [
    'The moments that make a team feel like a community',
    'A beginner’s guide to following local sports',
    'How young athletes balance practice, school and rest',
]

const topics = ['Football', 'Athletics', 'Community sport', 'Fitness', 'Profiles']
</script>

<template>
    <CategoryLandingPage
        category="Sports"
        initials="SP"
        description="The people, performances and communities that make sport part of everyday life."
        :featured="featured"
        :latest="latest"
        :stories="stories"
        :most-read="mostRead"
        :topics="topics"
    />
</template>

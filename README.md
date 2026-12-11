# CSCI 5117 Fall 2026 -- Module 2 Homework


Instructions can be [found on canvas](https://canvas.umn.edu/courses/579310/pages/homework-2)

Please fill out all of the following sections to help us grade your submission:

## Student (to be completed individually)

* Qiwen Pang, pang0161@umn.edu

## Link to Site

[developing-the-interactive-web-home-lilac.vercel.app](https://developing-the-interactive-web-home-lilac.vercel.app/)

## Local Development

1. Create a `.env` file in the project root.
2. Set these environment variables:

   * `BETTER_AUTH_SECRET`
   * `BETTER_AUTH_URL` (for local development, `http://localhost:5173`)
   * `MONGODB_URI`
   * `MONGODB_DB_NAME`

3. Install dependencies and start the app:

   ```text
   npm install
   npm run dev
   ```

The app uses Better Auth email/password authentication. Better Auth user and session data, to-do items, and categories are persisted in MongoDB. Each to-do and category query includes the current user's ID.

## Challenge Task

* I started the challenge task: [yes]
* I completed the challenge task: [yes]


## Any Extra Notes?

Fill in this with anything else you would like us to know about your submission.

A really useful video that let me understand the betterauth h[ttps://www.bilibili.com/video/BV12JnkzwEUd/?spm_id_from=333.337.search-card.all.click&vd_source=f8a12e0022460283544a05e76bdfb9a7](https://www.bilibili.com/video/BV12JnkzwEUd/?spm_id_from=333.337.search-card.all.click&vd_source=f8a12e0022460283544a05e76bdfb9a7)

This was an unexpected discovery! I came across it while adding the previous tutorial video. I found this perspective really interesting. Unfortunately, the video is in Chinese; otherwise, I would definitely share it on Slack.[https://www.bilibili.com/video/BV1ekTZzsEj8/?spm_id_from=333.788.recommend_more_video.2&trackid=web_related_0.router-related-2589621-tj4lz.1796953575897.552&vd_source=f8a12e0022460283544a05e76bdfb9a7](https://www.bilibili.com/video/BV1ekTZzsEj8/?spm_id_from=333.788.recommend_more_video.2&trackid=web_related_0.router-related-2589621-tj4lz.1796953575897.552&vd_source=f8a12e0022460283544a05e76bdfb9a7)

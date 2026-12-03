"use client";

import { GrainGradient, MeshGradient } from "@/components/ambient/shaders";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteNav from "@/components/layout/SiteNav";
import { useState } from "react";

import styles from "./page.module.css";

const INITIAL_CARD_COUNT = 4;

const youtubeVideos = [
  {
    title: "Women's Wellness Conversation",
    description:
      "Dr. Jennifer Berman discusses common questions and personalized care.",
    href: "https://www.youtube.com/watch?v=FRgN_4WWqU0",
  },
  {
    title: "Menopause & Hormone Health",
    description:
      "An overview of menopause symptoms and hormone therapy options.",
    href: "https://www.youtube.com/watch?v=WGLgV7sliUo",
  },
  {
    title: "Sexual Health, Without the Stigma",
    description:
      "A physician-led conversation about intimacy and women's health.",
    href: "https://www.youtube.com/watch?v=uHyuYkxKvJk",
  },
  {
    title: "Berman Women's Wellness",
    description:
      "Meet Dr. Jennifer Berman and learn about the Beverly Hills practice.",
    href: "https://www.youtube.com/watch?v=bR2XJhIvAgY",
  },
  {
    title: "Understanding Pelvic Wellness",
    description:
      "A conversation about pelvic and urinary health at every stage of life.",
    href: "https://www.youtube.com/watch?v=JJAZqDSa93o&t=21s",
  },
  {
    title: "A Physician's Perspective on Intimacy",
    description:
      "Dr. Berman shares a thoughtful, medical perspective on sexual health.",
    href: "https://www.youtube.com/watch?v=kVkRcqY0T5A",
  },
  {
    title: "Aesthetic & Regenerative Care",
    description:
      "Learn about the practice's approach to regenerative wellness.",
    href: "https://www.youtube.com/watch?v=K4X1F43p_Yo",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=0hlWlvAcg4s",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=ObqCZTACp4k",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=tADIMVwu9HU",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=3182prk9EUM",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=RPSi6fKJEuo",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=tKMSn31W3N8",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=-AjL_y7hNWQ",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=0cacozvITm0&t=34s",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=IqBGdXKnp1c",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=CdtvKmDUSRE",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=SImyvwpWSj8",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=vjyARnTx-tM",
  },
  {
    title: "Questions About Women's Health",
    description: "Answers to questions women often hesitate to ask.",
    href: "https://www.youtube.com/watch?v=vs1bZapyZmE",
  },
];

const instagramPosts = [
  {
    title: "Hormone health",
    caption: "Helpful guidance for navigating changing hormones and symptoms.",
    href: "https://urldefense.proofpoint.com/v2/url?u=https-3A__www.instagram.com_p_DfDIltJTt-5Fh_&d=DwMF-g&c=euGZstcaTDllvimEN8b7jXrwqOf-v5A_CdpgnVfiiMM&r=W3VAs3WN8HvLPqSeXqeIwqsWAr3LAsAIanyNbF3xg9U&m=_1v_zZTllyYo9Yp0D0OIkLeaWfMDhZ6WumHd5tPu-ddQ3NWIa_olAupwfAiyXbp9&s=qwejyIXmPfQkXO48CrZbwEY_ngCuJ8n2KD0l2tJsQKc&e=",
  },
  // {
  //   title: "Women's wellness",
  //   caption: "A closer look at whole-person, physician-led women's care.",
  //   href: "https://www.instagram.com/p/berman-dummy-2/",
  // },
  // {
  //   title: "Pelvic health",
  //   caption:
  //     "Education about pelvic and urinary concerns, with compassionate support.",
  //   href: "https://www.instagram.com/p/berman-dummy-3/",
  // },
  // {
  //   title: "From the practice",
  //   caption:
  //     "Practice updates and wellness resources from Dr. Jennifer Berman.",
  //   href: "https://www.instagram.com/p/berman-dummy-4/",
  // },
  // {
  //   title: "Menopause support",
  //   caption: "Personalized care and support through the menopause transition.",
  //   href: "https://www.instagram.com/p/berman-dummy-5/",
  // },
  // {
  //   title: "Everyday wellbeing",
  //   caption: "Small steps and thoughtful guidance for feeling your best.",
  //   href: "https://www.instagram.com/p/berman-dummy-6/",
  // },
  // {
  //   title: "A closer look at care",
  //   caption: "What physician-led, compassionate women's care can look like.",
  //   href: "https://www.instagram.com/p/berman-dummy-7/",
  // },
  // {
  //   title: "Your questions answered",
  //   caption: "A welcoming space for conversations about women's health.",
  //   href: "https://www.instagram.com/p/berman-dummy-8/",
  // },
];

export default function MediaClient() {
  const [visibleVideos, setVisibleVideos] = useState(INITIAL_CARD_COUNT);
  const [visiblePosts, setVisiblePosts] = useState(INITIAL_CARD_COUNT);

  return (
    <section className="wf" data-id="E">
      <MeshGradient
        aria-hidden="true"
        colors={["#fff5f1", "#ffeae0", "#f4d4d4", "#f4a3aa"]}
        speed={0.6}
        distortion={0.6}
        swirl={0.4}
        width="100vw"
        height="100vh"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <div className={`${styles.hero} e-rounded-section`}>
        <SiteNav />
        <GrainGradient
          colors={["#ffeae0", "#f4d4d4", "#f4a3aa"]}
          colorBack="#fff5f1"
          shape="sphere"
          speed={0.9}
          scale={0.6}
          noise={0.4}
          softness={0.85}
          intensity={0.35}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Media</p>
          <h1>
            Watch. Learn.
            <br />
            <em>Feel informed.</em>
          </h1>
          <p className={styles.introduction}>
            Explore videos and social posts from Dr. Jennifer Berman on
            menopause, sexual health, pelvic wellness, and women&apos;s
            wellness.
          </p>
        </div>
      </div>

      <div className={styles.content}>
        <section className={styles.section} aria-labelledby="youtube-heading">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.kicker}>YouTube</p>
              <h2 id="youtube-heading">Video conversations</h2>
            </div>
            <a
              className={styles.viewAll}
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
            >
              View YouTube
            </a>
          </div>
          <div className={styles.videoGrid} id="youtube-videos">
            {youtubeVideos.slice(0, visibleVideos).map((video, index) => (
              <a
                className={styles.videoCard}
                href={video.href}
                target="_blank"
                rel="noreferrer"
                key={video.title}
              >
                <div className={styles.videoPreview}>
                  <span className={styles.videoNumber}>0{index + 1}</span>
                  <span className={styles.playButton} aria-hidden="true">
                    <span />
                  </span>
                </div>
                <div className={styles.cardCopy}>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                  <span className={styles.watchLink}>Watch video &rarr;</span>
                </div>
              </a>
            ))}
          </div>
          {visibleVideos < youtubeVideos.length ? (
            <button
              className={styles.loadMore}
              type="button"
              aria-controls="youtube-videos"
              onClick={() =>
                setVisibleVideos((count) =>
                  Math.min(count + INITIAL_CARD_COUNT, youtubeVideos.length),
                )
              }
            >
              View more videos
              <span aria-hidden="true">↓</span>
            </button>
          ) : null}
        </section>

        <section className={styles.section} aria-labelledby="instagram-heading">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.kicker}>Instagram</p>
              <h2 id="instagram-heading">From the feed</h2>
            </div>
            <a
              className={styles.viewAll}
              href="https://www.instagram.com/jenbermanmd/"
              target="_blank"
              rel="noreferrer"
            >
              Follow @jenbermanmd
            </a>
          </div>
          <div className={styles.instagramGrid} id="instagram-posts">
            {instagramPosts.slice(0, visiblePosts).map((post, index) => (
              <a
                className={styles.instagramCard}
                href={post.href}
                target="_blank"
                rel="noreferrer"
                key={post.title}
              >
                <div className={styles.instagramPreview}>
                  <div className={styles.instagramMeta}>
                    <span className={styles.avatar}>JB</span>
                    <span>
                      <strong>jenbermanmd</strong>
                      <small>Beverly Hills, California</small>
                    </span>
                  </div>
                  <div className={styles.postArtwork}>
                    <span>BERMAN</span>
                    <strong>{post.title}</strong>
                    <small>0{index + 1}</small>
                  </div>
                </div>
                <div className={styles.cardCopy}>
                  <h3>{post.title}</h3>
                  <p>{post.caption}</p>
                  <span className={styles.watchLink}>View post &rarr;</span>
                </div>
              </a>
            ))}
          </div>
          {visiblePosts < instagramPosts.length ? (
            <button
              className={styles.loadMore}
              type="button"
              aria-controls="instagram-posts"
              onClick={() =>
                setVisiblePosts((count) =>
                  Math.min(count + INITIAL_CARD_COUNT, instagramPosts.length),
                )
              }
            >
              View more posts
              <span aria-hidden="true">↓</span>
            </button>
          ) : null}
        </section>
      </div>

      <SiteFooter />
    </section>
  );
}

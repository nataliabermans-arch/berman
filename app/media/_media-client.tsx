"use client";

import { GrainGradient, MeshGradient } from "@/components/ambient/shaders";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteNav from "@/components/layout/SiteNav";

import styles from "./page.module.css";

const youtubeVideos = [
  {
    title: "Women's Wellness Conversation",
    description: "Dr. Jennifer Berman discusses common questions and personalized care.",
    href: "https://www.youtube.com/watch?v=berman-media-1",
  },
  {
    title: "Menopause & Hormone Health",
    description: "An overview of menopause symptoms and hormone therapy options.",
    href: "https://www.youtube.com/watch?v=berman-media-2",
  },
  {
    title: "Sexual Health, Without the Stigma",
    description: "A physician-led conversation about intimacy and women's health.",
    href: "https://www.youtube.com/watch?v=berman-media-3",
  },
  {
    title: "Berman Women's Wellness",
    description: "Meet Dr. Jennifer Berman and learn about the Beverly Hills practice.",
    href: "https://www.youtube.com/watch?v=berman-media-4",
  },
];

const instagramPosts = [
  { title: "Hormone health", caption: "Helpful guidance for navigating changing hormones and symptoms.", href: "https://www.instagram.com/p/berman-dummy-1/" },
  { title: "Women's wellness", caption: "A closer look at whole-person, physician-led women's care.", href: "https://www.instagram.com/p/berman-dummy-2/" },
  { title: "Pelvic health", caption: "Education about pelvic and urinary concerns, with compassionate support.", href: "https://www.instagram.com/p/berman-dummy-3/" },
  { title: "From the practice", caption: "Practice updates and wellness resources from Dr. Jennifer Berman.", href: "https://www.instagram.com/p/berman-dummy-4/" },
];

export default function MediaClient() {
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
          <h1>Watch. Learn.<br /><em>Feel informed.</em></h1>
          <p className={styles.introduction}>
            Explore videos and social posts from Dr. Jennifer Berman on
            menopause, sexual health, pelvic wellness, and women's wellness.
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
            <a className={styles.viewAll} href="https://www.youtube.com/" target="_blank" rel="noreferrer">View YouTube</a>
          </div>
          <div className={styles.videoGrid}>
            {youtubeVideos.map((video, index) => (
              <a className={styles.videoCard} href={video.href} target="_blank" rel="noreferrer" key={video.title}>
                <div className={styles.videoPreview}>
                  <span className={styles.videoNumber}>0{index + 1}</span>
                  <span className={styles.playButton} aria-hidden="true"><span /></span>
                </div>
                <div className={styles.cardCopy}>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                  <span className={styles.watchLink}>Watch video &rarr;</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="instagram-heading">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.kicker}>Instagram</p>
              <h2 id="instagram-heading">From the feed</h2>
            </div>
            <a className={styles.viewAll} href="https://www.instagram.com/jenbermanmd/" target="_blank" rel="noreferrer">Follow @jenbermanmd</a>
          </div>
          <div className={styles.instagramGrid}>
            {instagramPosts.map((post, index) => (
              <a className={styles.instagramCard} href={post.href} target="_blank" rel="noreferrer" key={post.title}>
                <div className={styles.instagramPreview}>
                  <div className={styles.instagramMeta}>
                    <span className={styles.avatar}>JB</span>
                    <span><strong>jenbermanmd</strong><small>Beverly Hills, California</small></span>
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
        </section>
      </div>

      <SiteFooter />
    </section>
  );
}

/**
 * Service catalog — seven clinical specialties + the overview spreads.
 * Source of truth for /services and /services/[slug].
 *
 * Italic-emphasis convention: the `italicWord` of each headline is the noun/verb
 * the sentence is about. Renderer wraps it in <em> with rose-gradient text-clip.
 */

export type ServiceSlug =
  | "menopause-hormones"
  | "sexual-health"
  | "pelvic-urinary"
  | "vaginal-rejuvenation"
  | "aesthetic-regenerative"
  | "body-contouring"
  | "peptide-therapy";

export interface AtAGlance {
  consultation: string;
  followUp: string;
  setting: string;
  insurance: string;
}

export interface SymptomTile {
  ix: string;
  title: string;
  italicWord: string;
  body: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  italicWord: string;
  body: string;
}

export interface TimelineItem {
  when: string;
  title: string;
  body: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface SpecialtyContent {
  slug: ServiceSlug;
  /** When true, the service is retired: hidden from nav, carousel, hub, and
   *  sitemap, and its /services/<slug>/ route is not generated (redirected). */
  hidden?: boolean;
  /** Display name used in nav, footer, breadcrumbs, and the overview index. */
  name: string;
  /** Order number (01–06) for index + breadcrumb. */
  num: string;
  /** Eyebrow tag, uppercase. e.g., "Sexual Health · 02 of 06" */
  eyebrowTag: string;
  /** Hero copy. Headline split into pre + italicWord; sub is the lede paragraph. */
  hero: {
    headline: string;
    italicWord: string;
    sub: string;
  };
  /** Short local-search support line rendered under the service lede. */
  seoSupport?: { text: string; italicWord: string };
  /** Stat card on hero right. */
  atAGlance: AtAGlance;
  /** Section H2 — "Six clusters of symptoms that <em>most clinicians don't ask about</em>." */
  treatsHeading: { text: string; italicWord: string };
  /** Section intro paragraph (overview spread + treats heading lede). */
  spreadLede: string;
  /** Treatment chips for the overview-page spread. */
  treatmentChips: string[];
  /** Symptom grid — 6 tiles. */
  symptoms: SymptomTile[];
  /** Process steps — 4. */
  processHeading: { text: string; italicWord: string };
  process: ProcessStep[];
  /** Expect timeline — 5 items. */
  expectHeading: { text: string; italicWord: string };
  expect: TimelineItem[];
  /** FAQ. */
  faqHeading: { text: string; italicWord: string };
  faqs: FaqItem[];
  /** Final CTA copy. */
  finalCta: { headline: string; italicWord: string; sub: string };
  /** Hero image; pulled from /public/images/services/. Used as decorative photo. */
  heroImage: string;
  /** Path to a representative photo for the overview-page spread. */
  spreadImage: string;
  /** SEO metadata. */
  seo: { title: string; description: string };
  /** JSON-LD MedicalProcedure type code. */
  procedureType: "MedicalProcedure" | "MedicalTherapy" | "TherapeuticProcedure";
}

const sharedFaqs = {
  insurance: {
    q: "Do you take insurance?",
    a: "No, we operate fully out-of-network. However, Berman Women's Wellness provides detailed superbills for our Beverly Hills appointments and nationwide telehealth consultations, which you can submit to your provider for partial reimbursement. We also gladly accept HSA and FSA cards.",
  },
  whoYouSee: {
    q: "Will I see Dr. Berman herself, or a nurse practitioner?",
    a: "You will see Dr. Berman directly. Every initial comprehensive consultation at Berman Women's Wellness is conducted by Dr. Berman herself, whether in-person at our Beverly Hills clinic or via telehealth. Follow-ups may involve our specialized clinical team, but Dr. Berman remains the direct supervising physician for every single patient's protocol.",
  },
};

export const SERVICES: SpecialtyContent[] = [
  {
    slug: "menopause-hormones",
    name: "Menopause & Hormone Therapy",
    num: "01",
    eyebrowTag: "Menopause & Hormones · 01 of 07",
    hero: {
      headline: "Menopause &\nhormone therapy.",
      italicWord: "hormone therapy",
      sub: "Hot flashes, sleep loss, brain fog, mood, libido, weight changes — all downstream of one diagnosable, treatable system. We test it. We read the labs in the room. We write a real plan.",
    },
    seoSupport: {
      text: "Menopause, perimenopause, HRT and BHRT care in Beverly Hills for greater Los Angeles patients.",
      italicWord: "HRT and BHRT",
    },
    atAGlance: {
      consultation: "60–90 min",
      followUp: "4–6 wks",
      setting: "In-person + telehealth",
      insurance: "Out-of-network",
    },
    treatsHeading: {
      text: "Six clusters of symptoms most clinicians dismiss as “normal aging.”",
      italicWord: "“normal aging.”",
    },
    spreadLede:
      "Bioidentical hormone replacement, perimenopause workups, and full hormone panels — for women whose primary-care visit ended in “your labs are fine.”",
    treatmentChips: [
      "BHRT",
      "Perimenopause workup",
      "Hormone panel",
      "Hot flashes & night sweats",
      "Sleep & mood",
      "Hair, skin, weight",
    ],
    symptoms: [
      {
        ix: "01",
        title: "Hot flashes & night sweats",
        italicWord: "night sweats",
        body: "Vasomotor symptoms — frequent, disruptive, often months or years before periods change. Treatable with hormonal and non-hormonal protocols.",
      },
      {
        ix: "02",
        title: "Sleep loss",
        italicWord: "Sleep",
        body: "3 a.m. wake-ups, fragmented sleep, daytime fatigue. Often the first perimenopause symptom — and the one most ignored.",
      },
      {
        ix: "03",
        title: "Mood & anxiety shifts",
        italicWord: "Mood",
        body: "New-onset anxiety, low mood, irritability, panic in your forties or fifties. Hormonal — not “just stress.”",
      },
      {
        ix: "04",
        title: "Brain fog",
        italicWord: "Brain fog",
        body: "Word-finding trouble, concentration loss, executive function changes. Estradiol-mediated and reversible in most cases.",
      },
      {
        ix: "05",
        title: "Libido & arousal",
        italicWord: "Libido",
        body: "Reduced desire and arousal that started with perimenopause, postpartum, or after stopping contraception. Testosterone and estradiol both matter.",
      },
      {
        ix: "06",
        title: "Skin, hair, weight",
        italicWord: "weight",
        body: "Thinning hair, dry skin, abdominal weight gain, body composition changes — measurable changes with measurable causes.",
      },
    ],
    processHeading: {
      text: "A real diagnostic process, not a sales funnel.",
      italicWord: "diagnostic process,",
    },
    process: [
      {
        num: "01",
        title: "Intake & history",
        italicWord: "Intake",
        body: "60–90 min first appointment with Dr. Berman. Detailed reproductive, surgical, medication, and symptom history.",
      },
      {
        num: "02",
        title: "Diagnostics",
        italicWord: "Diagnostics",
        body: "Comprehensive hormone panel — estradiol, progesterone, testosterone (total + free), DHEA, thyroid, cortisol, vitamin D. Symptom-mapped, not boilerplate.",
      },
      {
        num: "03",
        title: "Treatment plan",
        italicWord: "Treatment plan",
        body: "Bioidentical estradiol, progesterone, testosterone where indicated. Delivery method matched to your physiology — patch, gel, pellet, or oral. Non-hormonal options if needed.",
      },
      {
        num: "04",
        title: "Follow-up",
        italicWord: "Follow-up",
        body: "Re-evaluation at 4–6 weeks, then quarterly. Plans adjust based on labs, symptom response, and patient preference.",
      },
    ],
    expectHeading: {
      text: "The first ninety days, in honest detail.",
      italicWord: "first ninety days,",
    },
    expect: [
      {
        when: "Week 0",
        title: "Booking & intake",
        body: "Detailed health intake (~30 min) submitted online before the first visit so the appointment isn’t spent paperwork-ing.",
      },
      {
        when: "Week 1",
        title: "Initial consultation",
        body: "60–90 min in-person or telehealth. Full history, hormone panel ordered, treatment plan drafted on the spot.",
      },
      {
        when: "Week 2–3",
        title: "Lab review",
        body: "Brief virtual review once labs are back. First prescriptions written and dosing protocol started.",
      },
      {
        when: "Week 6",
        title: "First follow-up",
        body: "Symptom review. Lab recheck where applicable. Adjustments to dosing, modality, or delivery method.",
      },
      {
        when: "Week 12",
        title: "Plan optimization",
        body: "By this point most patients have a clear sense of what’s working. Focus shifts to maintenance and long-term plan.",
      },
    ],
    faqHeading: {
      text: "Questions most patients ask.",
      italicWord: "most patients ask.",
    },
    faqs: [
      {
        q: "Do you offer HRT or BHRT for women in Los Angeles?",
        a: "Yes. The Beverly Hills office sees women from across greater Los Angeles for HRT, BHRT, bioidentical hormone replacement, perimenopause treatment, and hormone-panel review when clinically appropriate.",
      },
      {
        q: "What is included in a perimenopause workup?",
        a: "The workup starts with a detailed symptom and medical history, then may include estradiol, progesterone, testosterone, DHEA, thyroid markers, cortisol, vitamin D, and related labs so the plan is mapped to the patient instead of a generic age range.",
      },
      {
        q: "Is bioidentical hormone therapy safe?",
        a: "Bioidentical estradiol and progesterone, prescribed appropriately and monitored, have a strong safety profile for most women. The Women’s Health Initiative findings have been substantially re-evaluated and the modern indication-based approach is well-supported. We discuss your specific risk profile in the first visit.",
      },
      {
        q: "Will hormones cause weight gain?",
        a: "No — the opposite is more often true. Untreated estradiol decline is associated with abdominal weight gain and body composition changes. Properly dosed BHRT is generally weight-neutral or weight-favorable.",
      },
      sharedFaqs.insurance,
      sharedFaqs.whoYouSee,
      {
        q: "How long until I feel different?",
        a: "Sleep and vasomotor symptoms often improve within 2–4 weeks. Mood and energy at 4–8 weeks. Skin, libido, and body composition shift over 3–6 months. Dosing adjustments are normal at every check-in.",
      },
    ],
    finalCta: {
      headline: "Most of what your body is doing has a name. And a treatment.",
      italicWord: "name.",
      sub: "The first appointment is the diagnostic conversation. No commitment to a plan, no pressure on the day.",
    },
    heroImage: "/images/services/menopause-perimenopause.jpg",
    spreadImage: "/images/services/menopause-perimenopause.jpg",
    seo: {
      title: "Menopause & Hormone Therapy Beverly Hills | HRT & BHRT",
      description:
        "Perimenopause treatment, HRT, BHRT, bioidentical hormone replacement, and hormone panels with Dr. Jennifer Berman in Beverly Hills for greater Los Angeles patients.",
    },
    procedureType: "MedicalTherapy",
  },
  {
    slug: "sexual-health",
    name: "Sexual Health & Intimacy",
    num: "02",
    eyebrowTag: "Sexual Health · 02 of 07",
    hero: {
      headline: "Female sexual\ndysfunction.",
      italicWord: "dysfunction.",
      sub: "Low desire. Painful sex. Difficulty with arousal or orgasm. These are medical symptoms with measurable physiological causes — and they are treatable.",
    },
    seoSupport: {
      text: "Treatment for painful sex, low libido, vaginismus and dyspareunia in Beverly Hills & nationwide via Telehealth.",
      italicWord: "painful sex",
    },
    atAGlance: {
      consultation: "60–90 min",
      followUp: "4–6 wks",
      setting: "In-person + telehealth",
      insurance: "Out-of-network",
    },
    treatsHeading: {
      text: "Six clusters of symptoms that most clinicians don’t ask about.",
      italicWord: "most clinicians don’t ask about.",
    },
    spreadLede:
      "Female sexual dysfunction is a medical diagnosis with measurable causes. We do the workup most practices skip — hormonal, vascular, neurological — and write a treatment plan from it.",
    treatmentChips: [
      "Low libido (HSDD)",
      "Painful intercourse",
      "Arousal & orgasmic disorders",
      "Vulvodynia",
      "Vaginismus",
      "PSAD",
      "PRP/PRF",
    ],
    symptoms: [
      {
        ix: "01",
        title: "Low desire",
        italicWord: "desire",
        body: "Hypoactive sexual desire disorder (HSDD). • Reduced libido after pregnancy, perimenopause, antidepressants, or hormonal contraception managed in-clinic or nationwide via telehealth.",
      },
      {
        ix: "02",
        title: "Arousal difficulty",
        italicWord: "Arousal",
        body: "Reduced genital sensitivity, lubrication issues, vascular insufficiency. Diagnostic workup includes hormonal panel and in-person physical exam at our Beverly Hills practice.",
      },
      {
        ix: "03",
        title: "Painful intercourse",
        italicWord: "intercourse",
        body: "Dyspareunia, vaginismus, vulvodynia. Causes range from atrophy to pelvic floor dysfunction to nerve hypersensitivity.",
      },
      {
        ix: "04",
        title: "Orgasmic disorder",
        italicWord: "Orgasmic",
        body: "Difficulty reaching orgasm, delayed orgasm, or anorgasmia is often hormonal, neurological, or pharmacologically induced. Personalized treatments are available in-clinic or nationwide via telehealth.",
      },
      {
        ix: "05",
        title: "Postpartum changes",
        italicWord: "changes",
        body: "Persistent symptoms 6+ months after delivery — laxity, sensation changes, scar tissue, hormonally driven libido shifts. In-person tissue restoration available at our Beverly Hills center.",
      },
      {
        ix: "06",
        title: "Post-treatment recovery",
        italicWord: "recovery",
        body: "Sexual dysfunction following cancer treatment, hysterectomy, or chronic medication use. Comprehensive women's sexual dysfunction treatment tailored to your history.",
      },
    ],
    processHeading: {
      text: "A real diagnostic process, not a sales funnel.",
      italicWord: "diagnostic process,",
    },
    process: [
      {
        num: "01",
        title: "Intake & history",
        italicWord: "Intake",
        body: "A comprehensive first appointment with Dr. Berman at our Beverly Hills clinic (60–90 min) or via secure telehealth (45 min). Detailed medical, hormonal, surgical, sexual, and pharmacological history.",
      },
      {
        num: "02",
        title: "Diagnostics",
        italicWord: "Diagnostics",
        body: "Comprehensive hormone panel. In-person pelvic exam at our Los Angeles practice where indicated. Vascular and neurological assessment. Medication review.",
      },
      {
        num: "03",
        title: "Treatment plan",
        italicWord: "Treatment plan",
        body: "A written, individualized female sexual dysfunction treatment plan covering pharmacological, regenerative, device, hormonal, and behavioral options with rationale for each.",
      },
      {
        num: "04",
        title: "Follow-up",
        italicWord: "Follow-up",
        body: "Re-evaluation at 4–6 weeks (in-clinic or nationwide via telehealth), then quarterly. Plans adjust based on labs, symptom response, and patient preference.",
      },
    ],
    expectHeading: {
      text: "The first ninety days, in honest detail.",
      italicWord: "first ninety days,",
    },
    expect: [
      {
        when: "Week 0",
        title: "Booking & intake forms",
        body: "Detailed health intake (~30 min) submitted online before the first appointment so the visit isn’t spent paperwork-ing.",
      },
      {
        when: "Week 1",
        title: "Initial consultation",
        body: "• 60–90 min in-person at our Beverly Hills practice or 45 min via secure telehealth. History, exam where indicated, lab orders, and a treatment plan drafted on the spot.",
      },
      {
        when: "Week 2–3",
        title: "Lab results review",
        body: "Brief virtual review once labs are back. Plan refined. First prescriptions or in-office procedures scheduled in Los Angeles.",
      },
      {
        when: "Week 6",
        title: "First follow-up",
        body: "Symptom review. Lab recheck where applicable. Adjustments to dosing, modality, or protocol.",
      },
      {
        when: "Week 12",
        title: "Plan optimization",
        body: "By this point most patients have a clear sense of what’s working. Focus shifts to maintenance and a long-term women's sexual dysfunction treatment​ plan.",
      },
    ],
    faqHeading: {
      text: "Questions most patients ask.",
      italicWord: "most patients ask.",
    },
    faqs: [
      {
        q: "Do you treat pain during sex, vaginismus, vulvodynia, and dyspareunia?",
        a: "Yes. At Berman Women's Wellness in Beverly Hills, Dr. Berman evaluates pain during sex, painful intercourse, vaginismus, vulvodynia, dyspareunia, vaginal dryness, and related pelvic or hormonal drivers as medical symptoms with treatable causes. Specialized care is available both in-person at our practice and nationwide via secure telehealth.",
      },
      {
        q: "Can low libido in women be hormonal?",
        a: "Often, yes. Low libido can be related to perimenopause, postpartum changes, medications, hormone shifts, pain, arousal difficulty, stress physiology, or several factors at once. According to the National Institutes of Health (NIH) and clinical consensus, a decline in hormones like estrogen and testosterone is a primary driver of female sexual interest disorders. The point of our comprehensive workup at Berman Women's Wellness in Beverly Hills is to find the exact pattern before recommending a tailored treatment plan, available in-person or nationwide via telehealth.",
      },
      {
        q: "Is female sexual dysfunction really a medical diagnosis?",
        a: "Yes, absolutely. According to the National Institutes of Health (NIH), major diagnostic systems like the DSM-5 and ICD-10 formally classify female sexual dysfunction (FSD) subtypes including HSDD and genito-pelvic pain. The challenge is that most traditional clinicians lack specialized training to evaluate them. At Berman Women's Wellness in Beverly Hills, we provide comprehensive women's sexual dysfunction treatment both in-person and nationwide via telehealth.",
      },
      sharedFaqs.insurance,
      sharedFaqs.whoYouSee,
      {
        q: "Can this be done over telehealth?",
        a: "Yes, largely. Initial consultations and most follow-ups at Berman Women's Wellness can be conducted via nationwide secure telehealth. However, specific clinical procedures such as Emsella, MonaLisa Touch, O-Shot, and comprehensive pelvic exams require an in-person visit to our Beverly Hills clinic.",
      },
      {
        q: "How long until I see results?",
        a: "It depends on the treatment modality. At Berman Women's Wellness, hormonal protocols usually show measurable change in 4–8 weeks, while targeted peptides can work much faster. For energy devices at our Beverly Hills clinic (like Emsella or MonaLisa Touch), patients typically notice improvements after the third session, with full effects appearing at three months whether managed in-person or via telehealth follow-ups.",
      },
      {
        q: "How are Dr. Berman’s protocols different from standard wellness center programs?",
        a: "Our protocols are purely root-cause and clinical. At Berman Women's Wellness, we do not follow generic online health trends. Dr. Berman combines decades of peer-reviewed clinical research frequently cited in major medical publications and her books with precise diagnostics. Every targeted women's sexual dysfunction treatment is customized to your exact lab work, whether you visit our Beverly Hills practice or consult nationwide via secure telehealth.",
      },
      {
        q: "Where do I get my diagnostic lab work done if I live outside of Los Angeles?",
        a: "You can complete your labs anywhere in the U.S. While local patients visit our Beverly Hills clinic or Los Angeles partner networks, remote patients receive direct orders for major national labs (like Quest Diagnostics or Labcorp) near their home. Dr. Berman then evaluates your results during a comprehensive telehealth consultation to build your custom clinical protocol.",
      },
    ],
    finalCta: {
      headline: "Most of what your body is doing has a name. And a treatment.",
      italicWord: "name.",
      sub: "The first appointment is the diagnostic conversation. No commitment to a plan, no pressure on the day.",
    },
    heroImage: "/images/services/labiaplasty.jpg",
    spreadImage: "/images/services/labiaplasty.jpg",
    seo: {
      title: "Female Sexual Health Doctor Beverly Hills | Dr. Jennifer Berman",
      description:
        "Medical care for low libido, pain during sex, vaginismus, dyspareunia, vulvodynia, arousal difficulty, and orgasm concerns with Dr. Jennifer Berman.",
    },
    procedureType: "MedicalTherapy",
  },
  {
    slug: "pelvic-urinary",
    name: "Pelvic Floor & Urinary Health",
    num: "03",
    eyebrowTag: "Pelvic & Urinary · 03 of 07",
    hero: {
      headline: "Pelvic floor &\nurinary health.",
      italicWord: "urinary health.",
      sub: "Leaks. Urgency. Pelvic pressure or pain. Prolapse symptoms. These are not the price of childbirth or aging — they are diagnosable conditions with treatments most patients never get offered.",
    },
    seoSupport: {
      text: "Overactive bladder treatment, stress incontinence care, urinary urgency, pelvic pain, and Emsella support in Beverly Hills for greater Los Angeles patients.",
      italicWord: "Overactive bladder treatment",
    },
    atAGlance: {
      consultation: "60–90 min",
      followUp: "4–6 wks",
      setting: "In-person + telehealth",
      insurance: "Out-of-network",
    },
    treatsHeading: {
      text: "Six clusters of pelvic-floor symptoms that get dismissed as “normal.”",
      italicWord: "“normal.”",
    },
    spreadLede:
      "Incontinence, urgency, prolapse, pelvic pain — diagnosed properly and treated with Emsella, pelvic floor therapy, hormonal optimization, and surgical referral when indicated.",
    treatmentChips: [
      "Stress & urge incontinence",
      "Urgency / frequency",
      "Prolapse",
      "Pelvic pain",
      "Emsella",
      "Pelvic floor therapy",
    ],
    symptoms: [
      {
        ix: "01",
        title: "Stress incontinence",
        italicWord: "Stress",
        body: "Leaks with cough, sneeze, run, or jump. Postpartum, post-menopause, or age-related. Often resolved with Emsella + targeted therapy.",
      },
      {
        ix: "02",
        title: "Urge incontinence",
        italicWord: "Urge",
        body: "Sudden, hard-to-defer urge with leakage. Overactive bladder. Treatable with combined behavioral, pharmacological, and device protocols.",
      },
      {
        ix: "03",
        title: "Frequency & urgency",
        italicWord: "urgency",
        body: "Going more than 8× a day, waking 2+ times a night, urgency without leakage. Often hormonal, sometimes neurological.",
      },
      {
        ix: "04",
        title: "Pelvic prolapse",
        italicWord: "prolapse",
        body: "Pressure, bulge, dragging sensation. Cystocele, rectocele, uterine prolapse. Diagnosed by exam; treated medically or surgically based on grade.",
      },
      {
        ix: "05",
        title: "Pelvic pain",
        italicWord: "pain",
        body: "Chronic pelvic pain, painful intercourse, pelvic floor hypertonicity. Multidisciplinary workup — gynecology, urology, neurology, PT.",
      },
      {
        ix: "06",
        title: "Recurrent UTIs",
        italicWord: "UTIs",
        body: "Three or more documented infections in twelve months. Hormonal evaluation, vaginal estradiol, prophylactic protocols, behavioral changes.",
      },
    ],
    processHeading: {
      text: "A real diagnostic process, not a sales funnel.",
      italicWord: "diagnostic process,",
    },
    process: [
      {
        num: "01",
        title: "Intake & history",
        italicWord: "Intake",
        body: "Detailed obstetric, surgical, and urological history. Symptom diary and bladder diary review.",
      },
      {
        num: "02",
        title: "Diagnostics",
        italicWord: "Diagnostics",
        body: "Pelvic exam, prolapse staging, post-void residual, urinalysis, hormone panel. Imaging or urodynamics when indicated.",
      },
      {
        num: "03",
        title: "Treatment plan",
        italicWord: "Treatment plan",
        body: "Emsella sessions, pelvic floor PT referral, vaginal estradiol, surgical referral, or pessary fitting — chosen based on diagnosis, not catalog.",
      },
      {
        num: "04",
        title: "Follow-up",
        italicWord: "Follow-up",
        body: "Re-evaluation at 4–6 weeks, then quarterly. Symptom score retake, regimen tuning, escalation only when warranted.",
      },
    ],
    expectHeading: {
      text: "The first ninety days, in honest detail.",
      italicWord: "first ninety days,",
    },
    expect: [
      {
        when: "Week 0",
        title: "Booking & intake",
        body: "Health intake + bladder diary submitted online before the first appointment.",
      },
      {
        when: "Week 1",
        title: "Initial consultation",
        body: "60–90 min in-person. Pelvic exam, prolapse staging, treatment plan drafted on the spot.",
      },
      {
        when: "Week 2–4",
        title: "Treatment start",
        body: "First Emsella sessions begin (typical course is 6 sessions, twice weekly), or hormonal/medication protocol initiated.",
      },
      {
        when: "Week 6",
        title: "First follow-up",
        body: "Symptom score retake. Therapy adjustments. Pelvic floor PT progress review.",
      },
      {
        when: "Week 12",
        title: "Plan optimization",
        body: "Most patients see meaningful symptom reduction by this point. Focus shifts to maintenance protocol and long-term plan.",
      },
    ],
    faqHeading: {
      text: "Questions most patients ask.",
      italicWord: "most patients ask.",
    },
    faqs: [
      {
        q: "Do you treat overactive bladder and urinary urgency?",
        a: "Yes. The pelvic and urinary health evaluation covers overactive bladder, urinary urgency, frequency, stress incontinence, urge incontinence, recurrent UTIs, pelvic pain, and prolapse symptoms.",
      },
      {
        q: "Do I need a urogynecologist, female urologist, or pelvic floor treatment?",
        a: "Many Los Angeles patients search those terms when they have bladder leakage, urgency, prolapse symptoms, or pelvic pain. Dr. Berman is a urologist and women's wellness physician; she evaluates the medical picture and coordinates pelvic floor therapy, Emsella, medication, hormones, or surgical referral when needed.",
      },
      {
        q: "What is Emsella and does it actually work?",
        a: "Emsella is a high-intensity focused electromagnetic (HIFEM) device that contracts the pelvic floor muscles thousands of times per session — the equivalent of an intensive Kegel workout, while you stay clothed and seated. Published trials show meaningful improvement in stress and urge incontinence in about 75% of women across a 6-session course.",
      },
      {
        q: "Will I need surgery?",
        a: "Most pelvic-floor patients do not. Surgery is reserved for advanced prolapse or refractory cases. We refer to highly vetted surgical urogynecologists when surgery is clearly indicated — and only then.",
      },
      sharedFaqs.insurance,
      sharedFaqs.whoYouSee,
      {
        q: "How long until I see results?",
        a: "Emsella patients often notice change after the third session, with full effect at 3 months. Pelvic floor PT is generally 8–12 weeks. Hormonal protocols 4–8 weeks.",
      },
    ],
    finalCta: {
      headline: "Most of what your body is doing has a name. And a treatment.",
      italicWord: "name.",
      sub: "The first appointment is the diagnostic conversation. No commitment to a plan, no pressure on the day.",
    },
    heroImage: "/images/services/menopause-perimenopause.jpg",
    spreadImage: "/images/services/menopause-perimenopause.jpg",
    seo: {
      title: "Pelvic & Urinary Health Beverly Hills | Emsella & Incontinence",
      description:
        "Treatment for stress incontinence, overactive bladder, urgency, pelvic pain, prolapse symptoms, and Emsella care with Dr. Jennifer Berman in Beverly Hills.",
    },
    procedureType: "MedicalProcedure",
  },
  {
    slug: "vaginal-rejuvenation",
    name: "Vaginal Rejuvenation",
    num: "04",
    eyebrowTag: "Vaginal Rejuvenation · 04 of 07",
    hero: {
      headline: "Vaginal\nrejuvenation.",
      italicWord: "rejuvenation.",
      sub: "Atrophy. Dryness. Postpartum laxity. Discomfort during intimacy. Energy-based, regenerative, and hormonal options — tailored to your physiology and monitored over time through in-clinic care or nationwide telehealth consultations.",
    },
    seoSupport: {
      text: "Comprehensive vaginal rejuvenation and MonaLisa Touch treatments in Beverly Hills for greater Los Angeles patients, with virtual hormonal and medical consultations available nationwide via telehealth.",
      italicWord: "MonaLisa Touch",
    },
    atAGlance: {
      consultation: "60–90 min",
      followUp: "4–6 wks",
      setting: "In-person",
      insurance: "Out-of-network",
    },
    treatsHeading: {
      text: "Six conditions where regenerative medicine actually moves the needle.",
      italicWord: "actually moves the needle.",
    },
    spreadLede:
      "MonaLisa Touch CO2 laser, PRP/PRF, exosomes, peptides, and topical hormonal therapy — combined into protocols that treat the underlying tissue, not just the symptom.",
    treatmentChips: [
      "MonaLisa Touch",
      "CO2 laser",
      "PRP / PRF",
      "Exosomes & peptides",
      "Atrophy",
      "Vaginal dryness",
    ],
    symptoms: [
      {
        ix: "01",
        title: "Vaginal atrophy",
        italicWord: "atrophy",
        body: "Genitourinary syndrome of menopause (GSM). Thinning, dryness, burning, and painful intercourse. Treatable via nationwide telehealth hormonal plans and in-clinic energy device protocols in Beverly Hills.",
      },
      {
        ix: "02",
        title: "Vaginal dryness",
        italicWord: "dryness",
        body: "Postpartum, perimenopause, post-cancer treatment, or contraception-related. Topical estradiol and DHEA via telehealth, plus in-office MonaLisa Touch and PRP vaginal rejuvenation.",
      },
      {
        ix: "03",
        title: "Postpartum laxity",
        italicWord: "laxity",
        body: "Tissue stretching, sensation changes, and structural shifts after vaginal delivery. In-person CO2 laser and PRP treatments at our Beverly Hills center restore tone and sensitivity.",
      },
      {
        ix: "04",
        title: "Painful intercourse",
        italicWord: "intercourse",
        body: "Tissue-driven dyspareunia from atrophy, scarring, or atrophic vaginitis. In-office MonaLisa Touch in Los Angeles combined with topical hormonal therapy is first-line in most cases.",
      },
      {
        ix: "05",
        title: "Recurrent infections",
        italicWord: "infections",
        body: "Chronic UTIs, BV, and yeast — often downstream of GSM. Treating the underlying tissue through personalized care or nationwide telehealth prevents the recurrence cycle.",
      },
      {
        ix: "06",
        title: "Sensation & responsiveness",
        italicWord: "responsiveness",
        body: "Reduced genital sensation, arousal difficulty, and post-treatment changes. Our Beverly Hills vaginal rejuvenation protocols with PRP and exosomes target underlying neurovascular tissue.",
      },
    ],
    processHeading: {
      text: "A real diagnostic process, not a sales funnel.",
      italicWord: "diagnostic process,",
    },
    process: [
      {
        num: "01",
        title: "Intake & history",
        italicWord: "Intake",
        body: "Detailed reproductive, hormonal, surgical, and sexual history — conducted in-clinic or nationwide via telehealth to align priorities and outcome targets.",
      },
      {
        num: "02",
        title: "Examination",
        italicWord: "Examination",
        body: "In-person pelvic exam at our Beverly Hills clinic, tissue assessment, and hormonal evaluation. Vaginal pH and mucosal scoring where appropriate.",
      },
      {
        num: "03",
        title: "Treatment plan",
        italicWord: "Treatment plan",
        body: "Personalized vaginal rejuvenation plan in Los Angeles: MonaLisa Touch (3 sessions), PRP/PRF, exosomes, and topical hormonal optimization combined as warranted.",
      },
      {
        num: "04",
        title: "Maintenance",
        italicWord: "Maintenance",
        body: "Annual MonaLisa Touch maintenance, ongoing topical hormonal therapy, periodic PRP boost. Long-term tissue health is the goal.",
      },
    ],
    expectHeading: {
      text: "The first ninety days, in honest detail.",
      italicWord: "first ninety days,",
    },
    expect: [
      {
        when: "Week 0",
        title: "Booking & intake",
        body: "Detailed health intake + symptom severity scoring submitted online before the first appointment.",
      },
      {
        when: "Week 1",
        title: "Initial consultation",
        body: "60–90 min in-person at our Beverly Hills clinic (or 45 min via telehealth for hormone-only plans). Pelvic exam, treatment plan, and scheduling for your first vaginal rejuvenation session.",
      },
      {
        when: "Week 2–6",
        title: "Treatment course",
        body: "MonaLisa Touch: 3 sessions, 4–6 weeks apart at our Los Angeles center. Brief, in-office, topical anesthetic. Most patients return to normal activity the same day.",
      },
      {
        when: "Week 8",
        title: "Mid-course check",
        body: "Symptom score retake and tissue assessment (or nationwide telehealth review for hormonal protocols). Topical regimen adjusted as needed.",
      },
      {
        when: "Week 12",
        title: "Outcome review",
        body: "Full symptom reassessment. Most patients report substantial improvement in dryness, comfort, and sensation. Maintenance plan written.",
      },
    ],
    faqHeading: {
      text: "Questions most patients ask.",
      italicWord: "most patients ask.",
    },
    faqs: [
      {
        q: "Is MonaLisa Touch the same as vaginal rejuvenation?",
        a: "No, MonaLisa Touch is one specific type of vaginal rejuvenation. At Berman Women’s Wellness in Beverly Hills, your personalized plan may combine MonaLisa Touch CO2 laser with PRP/PRF, exosomes, peptides, or topical hormonal therapy available in-clinic or nationwide via telehealth depending on your exam and symptoms.",
      },
      {
        q: "Can vaginal rejuvenation help dryness and painful intercourse?",
        a: "Yes, for the right patient. Vaginal dryness, atrophy, GSM, and painful intercourse often improve significantly when the underlying tissue, hormones, and inflammation are treated together. We offer comprehensive vaginal rejuvenation protocols at our Los Angeles practice alongside supportive hormonal care via nationwide telehealth.",
      },
      {
        q: "Is MonaLisa Touch painful?",
        a: "No, MonaLisa Touch is generally not painful. Before your in-office treatment at our Beverly Hills clinic, we apply a topical anesthetic, so most patients only feel a brief, mild internal vibration. The session takes under 10 minutes with zero downtime, allowing you to return to normal activities the same day.",
      },
      {
        q: "Is it safe after breast or gynecologic cancer?",
        a: "Yes, in many cases it is a safe, non-hormonal option. Because MonaLisa Touch CO2 laser does not rely on systemic estradiol, it is well-suited for breast or gynecologic cancer survivors. Dr. Berman works closely with your oncology team—whether you visit us in Beverly Hills or consult from out of state—to confirm safety and coordinate your care.",
      },
            {
        q: "Can I start vaginal rejuvenation treatment via telehealth if I live outside Los Angeles?",
        a: " Yes, you can begin your care from anywhere in the U.S. via secure telehealth. Dr. Berman conducts comprehensive 45-minute virtual consultations to evaluate your symptoms, order hormone labs, and prescribe targeted topical or systemic therapies nationwide. If your personalized plan requires in-office procedures like MonaLisa Touch or PRP, our concierge team can coordinate a streamlined visit to our Beverly Hills clinic.",
      },
      sharedFaqs.insurance,
      sharedFaqs.whoYouSee,
      {
        q: "How long do results last?",
        a: "Results typically last between 9 and 18 months, depending on the treatment. A 3-session MonaLisa Touch course at our Los Angeles clinic generally holds for 12–18 months with annual maintenance, while PRP and exosome benefits last 9–12 months. Combining procedures with ongoing topical hormonal therapy—managed in-clinic or via telehealth—helps maintain durable, long-term relief.",
      },
    ],
    finalCta: {
      headline: "Most of what your body is doing has a name. And a treatment.",
      italicWord: "name.",
      sub: "The first appointment is the diagnostic conversation. No commitment to a plan, no pressure on the day.",
    },
    heroImage: "/images/services/labiaplasty.jpg",
    spreadImage: "/images/services/labiaplasty.jpg",
    seo: {
      title: "Vaginal Rejuvenation Beverly Hills | MonaLisa Touch",
      description:
        "MonaLisa Touch, CO2 laser, PRP/PRF, and regenerative vaginal rejuvenation protocols for dryness, atrophy, painful intercourse, and tissue health in Beverly Hills.",
    },
    procedureType: "MedicalProcedure",
  },
  {
    slug: "aesthetic-regenerative",
    name: "Aesthetic & Regenerative Medicine",
    num: "05",
    eyebrowTag: "Aesthetic & Regenerative · 05 of 07",
    hero: {
      headline: "Aesthetic &\nregenerative medicine.",
      italicWord: "regenerative medicine.",
      sub: "Dermal filler. PRP and PRF. Peptides. Skin tightening. Regenerative protocols. Practiced as medicine — restrained, indication-led, and tuned to look like you on a better day, not someone else.",
    },
    atAGlance: {
      consultation: "60–90 min",
      followUp: "8–12 wks",
      setting: "In-person",
      insurance: "Out-of-network",
    },
    treatsHeading: {
      text: "Six concerns we treat with measured intervention.",
      italicWord: "measured intervention.",
    },
    spreadLede:
      "Dermal filler done with restraint. PRP/PRF, peptides, exosomes, and skin tightening for genuinely regenerative results. The plan is what most patients want — to look like themselves, rested.",
    treatmentChips: [
      "Peptide therapy",
      "Dermal filler",
      "PRP / PRF",
      "Morpheus 8",
      "Skin tightening",
      "Regenerative protocols",
    ],
    symptoms: [
      {
        ix: "01",
        title: "Fine lines & skin quality",
        italicWord: "skin quality",
        body: "Early lines, dullness, and lax texture from age and sun. Morpheus 8 resurfacing, microneedling with PRP, and regenerative peptide protocols — restoring skin quality gradually and naturally.",
      },
      {
        ix: "02",
        title: "Volume loss",
        italicWord: "Volume",
        body: "Midface, temple, and tear trough volume loss with age. Hyaluronic acid filler placed structurally — not in the lips, in the support architecture.",
      },
      {
        ix: "03",
        title: "Skin laxity",
        italicWord: "laxity",
        body: "Mild-to-moderate facial and neck skin laxity. Forma RF skin tightening, microneedling with PRP, regenerative protocols.",
      },
      {
        ix: "04",
        title: "Texture & tone",
        italicWord: "Texture",
        body: "Sun damage, post-inflammatory pigmentation, dull skin, large pores. Microneedling with PRP, peels, topical regimen.",
      },
      {
        ix: "05",
        title: "Hair thinning",
        italicWord: "Hair thinning",
        body: "Female-pattern hair thinning, diffuse loss, postpartum or hormonal. PRP/PRF scalp protocols, hormonal evaluation, peptides.",
      },
      {
        ix: "06",
        title: "Recovery & repair",
        italicWord: "Recovery",
        body: "Post-procedure recovery, post-injury repair, regenerative tissue support. Exosomes, peptides, PRP-assisted recovery.",
      },
    ],
    processHeading: {
      text: "A consultation, not a sales pitch.",
      italicWord: "consultation,",
    },
    process: [
      {
        num: "01",
        title: "Consultation",
        italicWord: "Consultation",
        body: "60–90 min consultation. We talk about what bothers you, what you want, and what we recommend. No pressure, no upsell.",
      },
      {
        num: "02",
        title: "Plan",
        italicWord: "Plan",
        body: "A written plan with rationale for each suggested treatment, sequence, and expected outcome. Cost transparency up front.",
      },
      {
        num: "03",
        title: "Treatment",
        italicWord: "Treatment",
        body: "Treatment performed by Dr. Berman or a vetted, supervised injector on the team. Conservative, measured, photographed.",
      },
      {
        num: "04",
        title: "Follow-up",
        italicWord: "Follow-up",
        body: "Re-evaluation at 2–4 weeks for any injection-based treatment. Long-term plan reviewed quarterly. Adjustments as you change.",
      },
    ],
    expectHeading: {
      text: "What the first appointments look like.",
      italicWord: "first appointments",
    },
    expect: [
      {
        when: "Week 0",
        title: "Booking & intake",
        body: "Health intake submitted online. Photo upload optional.",
      },
      {
        when: "Week 1",
        title: "Consultation",
        body: "60–90 min in-person consultation. Plan written same day. First treatment scheduled if you want to proceed.",
      },
      {
        when: "Week 2–3",
        title: "First treatment",
        body: "Initial filler / Morpheus 8 / PRP performed. Aftercare instructions, photo documentation, recovery expectations.",
      },
      {
        when: "Week 4",
        title: "Two-week check",
        body: "Touch-up evaluation for any injection-based treatment. Photo retake. Adjustment to dosing if indicated.",
      },
      {
        when: "Month 3",
        title: "Plan review",
        body: "Quarterly review of long-term plan. Maintenance schedule confirmed. Next-step recommendations.",
      },
    ],
    faqHeading: {
      text: "Questions most patients ask.",
      italicWord: "most patients ask.",
    },
    faqs: [
      {
        q: "Will I look “done”?",
        a: "Not in this practice. The aesthetic philosophy is restraint — we place filler structurally rather than in the lips, keep regenerative and resurfacing protocols conservative, and refuse to overfill. The goal is that nobody can tell, but they notice you look rested.",
      },
      {
        q: "How is the regenerative side different from a med spa?",
        a: "We use PRP, PRF, exosomes, and peptides as part of a full medical plan — coordinated with hormonal, nutritional, and surgical considerations. The protocols are evidence-based and the plan is written by a physician, not a technician.",
      },
      sharedFaqs.insurance,
      sharedFaqs.whoYouSee,
      {
        q: "How long do results last?",
        a: "Filler: 9–18 months depending on type and area. PRP: 9–12 months. Morpheus 8 and Forma RF: typically 12–18 months with maintenance. Peptide protocols are ongoing and reviewed at each visit. We build a maintenance schedule into your plan.",
      },
    ],
    finalCta: {
      headline: "Look like yourself, rested. Not someone else.",
      italicWord: "rested.",
      sub: "The first appointment is a real consultation. No commitment, no pressure on the day.",
    },
    heroImage: "/images/services/anti-aging-regenerative.jpg",
    spreadImage: "/images/services/anti-aging-regenerative.jpg",
    seo: {
      title: "Aesthetic & Regenerative Medicine — Dr. Jennifer Berman",
      description:
        "Dermal filler, PRP/PRF, peptides, Morpheus 8, microneedling, and skin tightening — regenerative aesthetic medicine practiced with restraint and tuned to look like you on a better day.",
    },
    procedureType: "MedicalProcedure",
  },
  {
    slug: "body-contouring",
    hidden: true, // retired — Dr. Berman no longer offers body contouring
    name: "Body Contouring & Weight Loss",
    num: "06",
    eyebrowTag: "Body Contouring · 06 of 07",
    hero: {
      headline: "Body contouring &\nweight loss.",
      italicWord: "weight loss.",
      sub: "Emsculpt NEO, Forma, Cellutone, Contoura, and a medically supervised weight-loss program — used together, the way they were meant to be.",
    },
    seoSupport: {
      text: "Body contouring Beverly Hills patients can pair Emsculpt NEO, body sculpting, cellulite treatment, and physician-led medical weight loss.",
      italicWord: "Emsculpt NEO",
    },
    atAGlance: {
      consultation: "60 min",
      followUp: "4–6 wks",
      setting: "In-person",
      insurance: "Out-of-network",
    },
    treatsHeading: {
      text: "Six body concerns we address with combined protocols.",
      italicWord: "combined protocols.",
    },
    spreadLede:
      "Non-invasive contouring devices — Emsculpt NEO, Forma, Cellutone — and a physician-led weight-loss program, combined into a plan, not sold a la carte.",
    treatmentChips: [
      "Emsculpt NEO",
      "Forma",
      "Cellutone",
      "Contoura",
      "Medical weight loss",
    ],
    symptoms: [
      {
        ix: "01",
        title: "Stubborn fat",
        italicWord: "Stubborn fat",
        body: "Diet- and exercise-resistant pockets. Abdomen, flanks, thighs, arms. Emsculpt NEO plus targeted non-invasive device protocols, with surgical referral where indicated.",
      },
      {
        ix: "02",
        title: "Muscle definition",
        italicWord: "definition",
        body: "Muscle mass and tone loss with age, postpartum, or post-surgery. Emsculpt NEO induces both fat reduction and measurable muscle gain.",
      },
      {
        ix: "03",
        title: "Skin laxity",
        italicWord: "Skin laxity",
        body: "Body skin laxity post-weight-loss or post-pregnancy. Forma for non-invasive tightening; surgical referral when indicated.",
      },
      {
        ix: "04",
        title: "Cellulite",
        italicWord: "Cellulite",
        body: "Dimpling and texture irregularity. Cellutone, RF, and combined protocols. Reasonable expectations are a part of the plan.",
      },
      {
        ix: "05",
        title: "Weight loss",
        italicWord: "Weight loss",
        body: "Medically supervised weight loss with hormonal optimization, metabolic workup, and pharmacological support where appropriate.",
      },
      {
        ix: "06",
        title: "Post-procedure recovery",
        italicWord: "Recovery",
        body: "Recovery support after surgical procedures or body contouring. Lymphatic, regenerative, and tissue-support protocols.",
      },
    ],
    processHeading: {
      text: "A consultation, then a real plan.",
      italicWord: "real plan.",
    },
    process: [
      {
        num: "01",
        title: "Consultation",
        italicWord: "Consultation",
        body: "60-min consultation. Body assessment, goals discussion, baseline measurements, photos.",
      },
      {
        num: "02",
        title: "Workup",
        italicWord: "Workup",
        body: "Where weight loss is in scope: hormonal panel, metabolic markers, body composition. Where contouring only: targeted plan and device selection.",
      },
      {
        num: "03",
        title: "Treatment course",
        italicWord: "Treatment course",
        body: "Combined device protocol (Emsculpt NEO is typically 4 sessions, twice weekly). Weight-loss program ongoing.",
      },
      {
        num: "04",
        title: "Maintenance",
        italicWord: "Maintenance",
        body: "Maintenance Emsculpt sessions every 3–6 months. Annual review. Weight-loss patients followed long-term.",
      },
    ],
    expectHeading: {
      text: "What the first ninety days look like.",
      italicWord: "ninety days",
    },
    expect: [
      {
        when: "Week 0",
        title: "Booking & intake",
        body: "Health intake + goals submitted online. Photo upload optional.",
      },
      {
        when: "Week 1",
        title: "Consultation",
        body: "60-min in-person consultation. Body composition, baseline photos, measurements. Plan written same day.",
      },
      {
        when: "Week 2–4",
        title: "Treatment start",
        body: "Emsculpt NEO course begins (4 sessions, twice weekly). Weight-loss medications initiated if indicated.",
      },
      {
        when: "Week 6",
        title: "First check",
        body: "Body composition retake. Photos. Plan adjustments. Forma or other adjunct protocols added as warranted.",
      },
      {
        when: "Week 12",
        title: "Outcome review",
        body: "Full body composition, photo, and goals review. Maintenance schedule confirmed.",
      },
    ],
    faqHeading: {
      text: "Questions most patients ask.",
      italicWord: "most patients ask.",
    },
    faqs: [
      {
        q: "Is Emsculpt NEO body contouring or weight loss?",
        a: "Emsculpt NEO is body contouring: it is designed to build muscle and reduce fat in treated areas. Weight-loss care is a separate physician-led medical program that may include metabolic and hormonal evaluation when appropriate.",
      },
      {
        q: "How is physician-led medical weight loss different from a med spa program?",
        a: "The plan starts with medical history, body composition, metabolic context, hormones where relevant, and follow-up. The goal is durable health and body-composition change, not a one-size-fits-all package.",
      },
      {
        q: "Does Emsculpt NEO actually build muscle?",
        a: "Yes — published trials show measurable muscle gain (about 25%) and fat reduction (about 30%) over a 4-session course. It’s the only device cleared for both fat and muscle. The patient stays clothed and seated; the session is 30 minutes.",
      },
      sharedFaqs.insurance,
      sharedFaqs.whoYouSee,
      {
        q: "Will the weight stay off?",
        a: "Long-term outcome correlates more with the supporting plan — hormonal, metabolic, behavioral — than with any single intervention. The medical weight-loss program is built for durability, not a number on a scale.",
      },
    ],
    finalCta: {
      headline: "Treat the body you have, not the catalog.",
      italicWord: "the body you have,",
      sub: "The first appointment is a real consultation. No commitment to a plan, no pressure on the day.",
    },
    heroImage: "/images/services/body-sculpting.jpg",
    spreadImage: "/images/services/body-sculpting.jpg",
    seo: {
      title: "Body Contouring Beverly Hills & Medical Weight Loss",
      description:
        "Emsculpt NEO, body contouring, body sculpting, cellulite treatment, and physician-led medical weight loss in Beverly Hills with Dr. Jennifer Berman.",
    },
    procedureType: "MedicalProcedure",
  },
  {
    slug: "peptide-therapy",
    name: "Peptide Therapy",
    num: "07",
    eyebrowTag: "Peptide Therapy · 07 of 07",
    hero: {
      headline: "Peptide\ntherapy.",
      italicWord: "therapy.",
      sub: "Targeted signaling molecules for libido, skin, hair, recovery, and metabolic health — prescribed as medicine, dosed to your labs, and supervised by a physician in-clinic or via nationwide telehealth. Not a wellness trend, a protocol.",
    },
    seoSupport: {
      text: "Physician-supervised peptide therapy in Beverly Hills — offering PT-141, GHK-Cu, and personalized regenerative protocols for greater Los Angeles patients and nationwide via secure telehealth.",
      italicWord: "peptide therapy",
    },
    atAGlance: {
      consultation: "60–90 min",
      followUp: "4–6 wks",
      setting: "In-person + telehealth",
      insurance: "Out-of-network",
    },
    treatsHeading: {
      text: "Six ways targeted peptides do what a generic supplement can’t.",
      italicWord: "targeted peptides",
    },
    spreadLede:
      "PT-141 for desire, GHK-Cu for skin and hair, GLP-based support for metabolic health, and regenerative peptide protocols for recovery — matched to your labs and goals, not sold off a shelf.",
    treatmentChips: [
      "PT-141",
      "GHK-Cu",
      "Libido & arousal",
      "Skin & hair",
      "Recovery",
      "Metabolic support",
    ],
    symptoms: [
      {
        ix: "01",
        title: "Low libido & arousal",
        italicWord: "libido",
        body: "PT-141 (bremelanotide) works on the central desire pathway rather than blood flow alone — available via nationwide telehealth for women whose low desire hasn't responded to hormones.",
      },
      {
        ix: "02",
        title: "Skin quality & aging",
        italicWord: "Skin quality",
        body: "GHK-Cu copper peptides support collagen, tone, and repair — paired with in-office Morpheus 8 and microneedling at our Beverly Hills clinic for skin that looks rested, not reworked.",
      },
      {
        ix: "03",
        title: "Hair thinning",
        italicWord: "Hair thinning",
        body: "Female-pattern thinning and diffuse shedding. Regenerative peptide therapy and in-clinic PRP scalp protocols in Los Angeles, paired with a hormonal workup to treat the root cause.",
      },
      {
        ix: "04",
        title: "Recovery & repair",
        italicWord: "Recovery",
        body: "Support for tissue recovery after procedures, injury, or training. Physician-monitored peptide protocols tailored in-clinic or via telehealth — never generic blends ordered online.",
      },
      {
        ix: "05",
        title: "Energy, sleep & vitality",
        italicWord: "vitality",
        body: "Fatigue, poor sleep, and low drive that persist after hormones are optimized. Peptides are layered onto — never instead of — a real hormonal and metabolic workup.",
      },
      {
        ix: "06",
        title: "Metabolic & weight support",
        italicWord: "Metabolic",
        body: "GLP-based peptides for appetite and metabolic health, prescribed through our Beverly Hills practice or nationwide telehealth with full labs, follow-up, and a plan for holding results.",
      },
    ],
    processHeading: {
      text: "A real workup, then a protocol — not a peptide off a shelf.",
      italicWord: "a protocol",
    },
    process: [
      {
        num: "01",
        title: "Intake & history",
        italicWord: "Intake",
        body: "A 60–90 min consultation in Beverly Hills (or 45 min via telehealth) reviewing symptoms, goals, medications, and what you’ve already tried.",
      },
      {
        num: "02",
        title: "Diagnostics",
        italicWord: "Diagnostics",
        body: "Hormone panel and metabolic labs ordered locally or nationwide via telehealth, so peptides are prescribed to a clear picture — not a guess.",
      },
      {
        num: "03",
        title: "Protocol",
        italicWord: "Protocol",
        body: "A written peptide therapy protocol in Los Angeles — detailing molecule, dose, route, and duration — aligned with your hormonal and aesthetic plan.",
      },
      {
        num: "04",
        title: "Follow-up",
        italicWord: "Follow-up",
        body: "Re-evaluation at 4–6 weeks. Response reviewed, dosing tuned, protocols added or stopped based on how you actually respond.",
      },
    ],
    expectHeading: {
      text: "The first ninety days, in honest detail.",
      italicWord: "first ninety days,",
    },
    expect: [
      {
        when: "Week 0",
        title: "Booking & intake",
        body: "Health intake and goals submitted online before the first appointment, so the visit is spent on you and not paperwork.",
      },
      {
        when: "Week 1",
        title: "Consultation",
        body: "60–90 min in-person at our Beverly Hills clinic or 45 min via telehealth. Detailed history, labs ordered where indicated, and your initial peptide protocol outlined.",
      },
      {
        when: "Week 2–3",
        title: "Protocol start",
        body: "Once labs are reviewed, your personalized peptide therapy begins—whether you are in Los Angeles or consulting nationwide via telehealth—with dosing, administration, and expectations walked through in full.",
      },
      {
        when: "Week 6",
        title: "First follow-up",
        body: "Response review. Dosing adjustments. Additional support added only where it earns its place.",
      },
      {
        when: "Week 12",
        title: "Plan optimization",
        body: "By now most patients know what’s working. Focus shifts to a sustainable maintenance protocol.",
      },
    ],
    faqHeading: {
      text: "Questions most patients ask.",
      italicWord: "most patients ask.",
    },
    faqs: [
      {
        q: "What is peptide therapy?",
        a: "Peptide therapy is a physician-supervised medical treatment using targeted amino acid chains to regulate specific biological functions. At Berman Women’s Wellness in Beverly Hills and nationwide via telehealth, we prescribe clinical-grade peptides—such as PT-141 for sexual desire or GHK-Cu for skin repair—tailored to your lab work rather than relying on generic supplements.",
      },
      {
        q: "Is peptide therapy safe?",
        a: "Yes, when prescribed and monitored by a qualified physician with proper lab work, peptide protocols have a strong safety profile. Most risks stem from unregulated, self-sourced online products—which is why our Los Angeles practice manages peptide therapy strictly as personalized medicine, either in-clinic or via secure telehealth with ongoing medical oversight.",
      },
      {
        q: "Can peptides help with low libido?",
        a: "Yes, for many women, targeted peptides like PT-141 (bremelanotide) can significantly improve low libido. Unlike treatments that only target blood flow, PT-141 activates central nervous system desire pathways—making it an effective option when low desire hasn't responded to hormones alone. Dr. Berman evaluates whether it fits your medical profile during a Beverly Hills or telehealth consultation.",
      },
      sharedFaqs.insurance,
      sharedFaqs.whoYouSee,
      {
        q: "Do peptides replace hormone therapy?",
        a: "No, peptides complement hormone therapy rather than replace it. At our Beverly Hills clinic and through nationwide telehealth programs, we always start with a comprehensive hormonal and metabolic workup first, then layer peptides onto your plan where they offer unique benefits that hormones alone cannot achieve.",
      },
      {
        q: "Can I get peptide therapy prescribed via telehealth if I live outside California?",
        a: "Yes, you can start physician-supervised peptide therapy from anywhere in the U.S. via secure telehealth. Following a 45-minute virtual consultation with Dr. Berman and a review of your local lab results, eligible prescriptions are compounded by licensed U.S. pharmacies and shipped directly to your door—subject to state-specific prescribing regulations.",
      },
      {
        q: "How long does it take to see results from peptide therapy?",
        a: "Timelines vary by peptide, ranging from a few hours to several weeks. For example, PT-141 for sexual arousal works within hours of administration, whereas regenerative and metabolic peptides like GHK-Cu or GLP-based protocols typically show noticeable improvements in skin quality, energy, or body composition over 4 to 8 weeks of consistent use.",
      },
    ],
    finalCta: {
      headline: "The right peptide, for the right reason, with a doctor watching the labs.",
      italicWord: "the right reason,",
      sub: "The first appointment is the diagnostic conversation. No commitment to a protocol, no pressure on the day.",
    },
    heroImage: "/images/services/anti-aging-regenerative.jpg",
    spreadImage: "/images/services/anti-aging-regenerative.jpg",
    seo: {
      title: "Peptide Therapy Beverly Hills | PT-141, GHK-Cu & Regenerative",
      description:
        "Physician-supervised peptide therapy with Dr. Jennifer Berman in Beverly Hills — PT-141 for libido, GHK-Cu for skin and hair, and regenerative and metabolic peptide protocols for greater Los Angeles patients.",
    },
    procedureType: "MedicalTherapy",
  },
];

export const SERVICE_BY_SLUG: Record<ServiceSlug, SpecialtyContent> =
  SERVICES.reduce(
    (acc, s) => {
      acc[s.slug] = s;
      return acc;
    },
    {} as Record<ServiceSlug, SpecialtyContent>,
  );

export const VISIBLE_SERVICES: SpecialtyContent[] = SERVICES.filter(
  (s) => !s.hidden,
);

export const SERVICE_SLUGS: ServiceSlug[] = VISIBLE_SERVICES.map((s) => s.slug);

/** Overview-page intro/lede content. */
export const OVERVIEW_HERO = {
  eyebrow: "Beverly Hills women's wellness treatments",
  headline: "Care designed for the way women’s bodies actually work.",
  italicWord: "women’s bodies",
  sub: "Menopause and hormone therapy, female sexual medicine, pelvic and urinary health, vaginal rejuvenation, aesthetic regenerative care, body contouring, and peptide therapy — one physician-led plan for Beverly Hills and greater Los Angeles patients.",
};

export const OVERVIEW_INTRO = {
  eyebrow: "One practice",
  headline: "Women's wellness treatments in Beverly Hills, built around one physician-led plan.",
  italicWord: "physician-led plan.",
  sub: "The clinical surface area most clinics split into a stack of referrals — menopause, hormones, sexual health, pelvic medicine, regenerative care, body composition, and peptide therapy — done in one practice, by one physician, with one plan that crosses specialties.",
};

export const OVERVIEW_APPROACH = {
  eyebrow: "How we work",
  headline:
    "A real workup, a written plan, a doctor who reads the labs in the room.",
  italicWord: "in the room.",
  steps: [
    {
      num: "01",
      title: "Intake",
      italicWord: "Intake",
      body: "A 60–90 minute first appointment. Detailed history, symptom mapping, priorities.",
    },
    {
      num: "02",
      title: "Workup",
      italicWord: "Workup",
      body: "Hormone panel, exam where indicated, imaging or device assessment as warranted. The diagnostic depth most practices skip.",
    },
    {
      num: "03",
      title: "Conversation",
      italicWord: "Conversation",
      body: "We read the labs together in the room. You leave understanding what’s happening — not waiting on a portal message.",
    },
    {
      num: "04",
      title: "Plan",
      italicWord: "Plan",
      body: "A written plan covering pharmacological, regenerative, device, hormonal, and behavioral options — with rationale for each.",
    },
  ],
};

export const OVERVIEW_QUOTE = {
  body: "If your doctor doesn’t have an answer, that doesn’t mean there isn’t one. It means you need a different doctor.",
  attribution: "— Dr. Berman, on The Oprah Show",
  accentPhrases: ["an answer", "different doctor"],
};

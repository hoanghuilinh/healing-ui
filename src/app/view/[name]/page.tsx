import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { PageDirection } from "@/components/PageDirection"
import { BLOCKS, isFullPage } from "@/lib/blocks"
import Settings01 from "@/registry/healing/blocks/settings-01/page"
import Cta01 from "@/registry/healing/blocks/cta-01/page"
import Cta02 from "@/registry/healing/blocks/cta-02/page"
import CtaLeft from "@/registry/healing/blocks/cta-03/page"
import CtaCardCentered from "@/registry/healing/blocks/cta-04/page"
import CtaLogos from "@/registry/healing/blocks/cta-05/page"
import CtaLogosSplit from "@/registry/healing/blocks/cta-06/page"
import CtaIphone from "@/registry/healing/blocks/cta-07/page"
import CtaIphoneNotifications from "@/registry/healing/blocks/cta-08/page"
import CtaIphones from "@/registry/healing/blocks/cta-09/page"
import CtaIphoneCard from "@/registry/healing/blocks/cta-10/page"
import CtaScreen from "@/registry/healing/blocks/cta-11/page"
import CtaScreenIphone from "@/registry/healing/blocks/cta-12/page"
import CtaScreenCentered from "@/registry/healing/blocks/cta-13/page"
import CtaScreenCard from "@/registry/healing/blocks/cta-14/page"
import CtaAbstractImages from "@/registry/healing/blocks/cta-15/page"
import CtaSplitImage from "@/registry/healing/blocks/cta-16/page"
import CtaSplitImageColumns from "@/registry/healing/blocks/cta-17/page"
import CtaSplitImageCentered from "@/registry/healing/blocks/cta-18/page"
import CtaSplitImageCard from "@/registry/healing/blocks/cta-19/page"
import CtaSplitImageQuote from "@/registry/healing/blocks/cta-20/page"
import CtaSplitImageQuoteColumns from "@/registry/healing/blocks/cta-21/page"
import CtaSplitImageQuoteReverse from "@/registry/healing/blocks/cta-22/page"
import CtaSplitImageQuoteColumnsReverse from "@/registry/healing/blocks/cta-23/page"
import Faq01 from "@/registry/healing/blocks/faq-01/page"
import Newsletter01 from "@/registry/healing/blocks/newsletter-01/page"
import Newsletter02 from "@/registry/healing/blocks/newsletter-02/page"
import NewsletterLeft from "@/registry/healing/blocks/newsletter-03/page"
import NewsletterCardCentered from "@/registry/healing/blocks/newsletter-04/page"
import NewsletterIphone from "@/registry/healing/blocks/newsletter-05/page"
import NewsletterIphoneNotifications from "@/registry/healing/blocks/newsletter-06/page"
import NewsletterIphones from "@/registry/healing/blocks/newsletter-07/page"
import NewsletterIphoneCard from "@/registry/healing/blocks/newsletter-08/page"
import NewsletterScreen from "@/registry/healing/blocks/newsletter-09/page"
import NewsletterScreenIphone from "@/registry/healing/blocks/newsletter-10/page"
import NewsletterScreenCentered from "@/registry/healing/blocks/newsletter-11/page"
import NewsletterScreenCard from "@/registry/healing/blocks/newsletter-12/page"
import PromoBanner01 from "@/registry/healing/blocks/promo-banner-01/page"
import PromoBanner02 from "@/registry/healing/blocks/promo-banner-02/page"
import PromoBanner03 from "@/registry/healing/blocks/promo-banner-03/page"
import PromoBanner04 from "@/registry/healing/blocks/promo-banner-04/page"
import Metrics01 from "@/registry/healing/blocks/metrics-01/page"
import MetricsCentered from "@/registry/healing/blocks/metrics-02/page"
import MetricsMinimal from "@/registry/healing/blocks/metrics-03/page"
import MetricsCard from "@/registry/healing/blocks/metrics-04/page"
import MetricsActions from "@/registry/healing/blocks/metrics-05/page"
import MetricsIcons from "@/registry/healing/blocks/metrics-06/page"
import MetricsSplitImage from "@/registry/healing/blocks/metrics-07/page"
import MetricsImageLeft from "@/registry/healing/blocks/metrics-08/page"
import MetricsImageCards from "@/registry/healing/blocks/metrics-09/page"
import MetricsBrandImageCards from "@/registry/healing/blocks/metrics-10/page"
import Header01 from "@/registry/healing/blocks/header-01/page"
import Header02 from "@/registry/healing/blocks/header-02/page"
import Header03 from "@/registry/healing/blocks/header-03/page"
import Header04 from "@/registry/healing/blocks/header-04/page"
import Header05 from "@/registry/healing/blocks/header-05/page"
import Header06 from "@/registry/healing/blocks/header-06/page"
import Header07 from "@/registry/healing/blocks/header-07/page"
import Contact01 from "@/registry/healing/blocks/contact-01/page"
import Contact02 from "@/registry/healing/blocks/contact-02/page"
import Contact03 from "@/registry/healing/blocks/contact-03/page"
import Contact04 from "@/registry/healing/blocks/contact-04/page"
import Contact05 from "@/registry/healing/blocks/contact-05/page"
import Contact06 from "@/registry/healing/blocks/contact-06/page"
import Contact07 from "@/registry/healing/blocks/contact-07/page"
import Contact08 from "@/registry/healing/blocks/contact-08/page"
import Contact09 from "@/registry/healing/blocks/contact-09/page"
import Contact10 from "@/registry/healing/blocks/contact-10/page"
import Contact11 from "@/registry/healing/blocks/contact-11/page"
import Contact12 from "@/registry/healing/blocks/contact-12/page"
import Contact13 from "@/registry/healing/blocks/contact-13/page"
import Contact14 from "@/registry/healing/blocks/contact-14/page"
import Contact15 from "@/registry/healing/blocks/contact-15/page"
import Contact16 from "@/registry/healing/blocks/contact-16/page"
import Contact17 from "@/registry/healing/blocks/contact-17/page"
import Contact18 from "@/registry/healing/blocks/contact-18/page"
import Contact19 from "@/registry/healing/blocks/contact-19/page"
import Contact20 from "@/registry/healing/blocks/contact-20/page"
import Contact21 from "@/registry/healing/blocks/contact-21/page"
import Contact22 from "@/registry/healing/blocks/contact-22/page"
import Contact23 from "@/registry/healing/blocks/contact-23/page"
import Contact24 from "@/registry/healing/blocks/contact-24/page"
import Contact25 from "@/registry/healing/blocks/contact-25/page"
import Contact26 from "@/registry/healing/blocks/contact-26/page"
import Contact27 from "@/registry/healing/blocks/contact-27/page"
import Contact28 from "@/registry/healing/blocks/contact-28/page"
import Footer01 from "@/registry/healing/blocks/footer-01/page"
import FooterSimpleLinks from "@/registry/healing/blocks/footer-02/page"
import FooterMinimal from "@/registry/healing/blocks/footer-03/page"
import FooterSocialRow from "@/registry/healing/blocks/footer-04/page"
import FooterSubscribe from "@/registry/healing/blocks/footer-05/page"
import FooterRatings from "@/registry/healing/blocks/footer-06/page"
import FooterAppLinks from "@/registry/healing/blocks/footer-07/page"
import FooterNewsletterColumns from "@/registry/healing/blocks/footer-08/page"
import FooterAppRow from "@/registry/healing/blocks/footer-09/page"
import FooterNewsletterRow from "@/registry/healing/blocks/footer-10/page"
import FooterCentered from "@/registry/healing/blocks/footer-11/page"
import FooterCenteredSubscribe from "@/registry/healing/blocks/footer-12/page"
import FooterNewsletterBand from "@/registry/healing/blocks/footer-13/page"
import FooterLaunchBand from "@/registry/healing/blocks/footer-14/page"
import FooterCta from "@/registry/healing/blocks/footer-15/page"
import FooterTagline from "@/registry/healing/blocks/footer-16/page"
import FooterNewsletterGrid from "@/registry/healing/blocks/footer-17/page"
import FooterCtaGrid from "@/registry/healing/blocks/footer-18/page"
import FooterTrialSplit from "@/registry/healing/blocks/footer-19/page"
import FooterCtaApp from "@/registry/healing/blocks/footer-20/page"
import Features01 from "@/registry/healing/blocks/features-01/page"
import FeaturesTrio from "@/registry/healing/blocks/features-02/page"
import FeaturesLinks from "@/registry/healing/blocks/features-03/page"
import FeaturesSideText from "@/registry/healing/blocks/features-04/page"
import FeaturesIconCards from "@/registry/healing/blocks/features-05/page"
import FeaturesSideCards from "@/registry/healing/blocks/features-06/page"
import FeaturesIntegrationsSplit from "@/registry/healing/blocks/features-07/page"
import FeaturesIntegrationsGrid from "@/registry/healing/blocks/features-08/page"
import FeaturesIntegrationsList from "@/registry/healing/blocks/features-09/page"
import FeaturesIntegrationsCards from "@/registry/healing/blocks/features-10/page"
import FeaturesLaptopGrid from "@/registry/healing/blocks/features-11/page"
import FeaturesImageList from "@/registry/healing/blocks/features-12/page"
import FeaturesVideoBand from "@/registry/healing/blocks/features-13/page"
import FeaturesImageBand from "@/registry/healing/blocks/features-14/page"
import FeaturesAlternatingChecks from "@/registry/healing/blocks/features-15/page"
import FeaturesAlternatingActions from "@/registry/healing/blocks/features-16/page"
import FeaturesAlternatingImages from "@/registry/healing/blocks/features-17/page"
import FeaturesDevicesGrid from "@/registry/healing/blocks/features-18/page"
import FeaturesPhoneList from "@/registry/healing/blocks/features-19/page"
import FeaturesPhonesList from "@/registry/healing/blocks/features-20/page"
import FeaturesPhoneCenter from "@/registry/healing/blocks/features-21/page"
import FeaturesChartCenter from "@/registry/healing/blocks/features-22/page"
import FeaturesCreditCardsFan from "@/registry/healing/blocks/features-23/page"
import FeaturesCreditCardsStack from "@/registry/healing/blocks/features-24/page"
import FeaturesCreditCardsSpread from "@/registry/healing/blocks/features-25/page"
import FeaturesAlternatingMockups from "@/registry/healing/blocks/features-26/page"
import FeaturesTabsScreen from "@/registry/healing/blocks/features-27/page"
import FeaturesTabsPhones from "@/registry/healing/blocks/features-28/page"
import FeaturesTabsPhone from "@/registry/healing/blocks/features-29/page"
import FeaturesTabsNotifications from "@/registry/healing/blocks/features-30/page"
import FeaturesTabsSideScreen from "@/registry/healing/blocks/features-31/page"
import FeaturesTabsSidePhone from "@/registry/healing/blocks/features-32/page"
import FeaturesTabsSideLaptop from "@/registry/healing/blocks/features-33/page"
import FeaturesTabsSideBleed from "@/registry/healing/blocks/features-34/page"
import FeaturesTabsSidePhones from "@/registry/healing/blocks/features-35/page"
import FeaturesTabsSideCardsFan from "@/registry/healing/blocks/features-36/page"
import FeaturesTabsSideCardsStack from "@/registry/healing/blocks/features-37/page"
import FeaturesTabsSideCardsSpread from "@/registry/healing/blocks/features-38/page"
import FeaturesCenterMockupScreen from "@/registry/healing/blocks/features-39/page"
import FeaturesCenterMockupDevices from "@/registry/healing/blocks/features-40/page"
import FeaturesLargeScreenModern from "@/registry/healing/blocks/features-41/page"
import FeaturesLargeScreenPlain from "@/registry/healing/blocks/features-42/page"
import Pricing01 from "@/registry/healing/blocks/pricing-01/page"
import Testimonial01 from "@/registry/healing/blocks/testimonial-01/page"
import TestimonialLogo from "@/registry/healing/blocks/testimonial-02/page"
import TestimonialLogos from "@/registry/healing/blocks/testimonial-03/page"
import TestimonialImage from "@/registry/healing/blocks/testimonial-04/page"
import TestimonialCard from "@/registry/healing/blocks/testimonial-05/page"
import TestimonialCardVideo from "@/registry/healing/blocks/testimonial-06/page"
import TestimonialSplitImage from "@/registry/healing/blocks/testimonial-07/page"
import TestimonialImagePanel from "@/registry/healing/blocks/testimonial-08/page"
import TestimonialImageRight from "@/registry/healing/blocks/testimonial-09/page"
import TestimonialAbstractImage from "@/registry/healing/blocks/testimonial-10/page"
import TestimonialLogoCards from "@/registry/healing/blocks/testimonial-11/page"
import TestimonialWall from "@/registry/healing/blocks/testimonial-12/page"
import TestimonialMasonry from "@/registry/healing/blocks/testimonial-13/page"
import TestimonialGlassCards from "@/registry/healing/blocks/testimonial-14/page"
import TestimonialGlassGrid from "@/registry/healing/blocks/testimonial-15/page"
import TestimonialCaseStudies from "@/registry/healing/blocks/testimonial-16/page"
import Team01 from "@/registry/healing/blocks/team-01/page"
import TeamCentered from "@/registry/healing/blocks/team-02/page"
import TeamGrid from "@/registry/healing/blocks/team-03/page"
import TeamCards from "@/registry/healing/blocks/team-04/page"
import TeamImageCards from "@/registry/healing/blocks/team-05/page"
import TeamImageGrid from "@/registry/healing/blocks/team-06/page"
import TeamImageLeft from "@/registry/healing/blocks/team-07/page"
import TeamCarousel from "@/registry/healing/blocks/team-08/page"
import TeamGlassCards from "@/registry/healing/blocks/team-09/page"
import TeamGlassGrid from "@/registry/healing/blocks/team-10/page"
import TeamGlassSplit from "@/registry/healing/blocks/team-11/page"
import TeamGlassCarousel from "@/registry/healing/blocks/team-12/page"
import TeamCollage from "@/registry/healing/blocks/team-13/page"
import TeamCollageSplit from "@/registry/healing/blocks/team-14/page"
import Blog01 from "@/registry/healing/blocks/blog-01/page"
import Hero01 from "@/registry/healing/blocks/hero-01/page"
import Hero02 from "@/registry/healing/blocks/hero-02/page"
import Hero03 from "@/registry/healing/blocks/hero-03/page"
import Hero04 from "@/registry/healing/blocks/hero-04/page"
import Hero05 from "@/registry/healing/blocks/hero-05/page"
import Hero06 from "@/registry/healing/blocks/hero-06/page"
import Hero07 from "@/registry/healing/blocks/hero-07/page"
import Hero08 from "@/registry/healing/blocks/hero-08/page"
import Hero09 from "@/registry/healing/blocks/hero-09/page"
import Hero10 from "@/registry/healing/blocks/hero-10/page"
import Hero11 from "@/registry/healing/blocks/hero-11/page"
import Hero12 from "@/registry/healing/blocks/hero-12/page"
import Hero13 from "@/registry/healing/blocks/hero-13/page"
import Hero14 from "@/registry/healing/blocks/hero-14/page"
import Hero15 from "@/registry/healing/blocks/hero-15/page"
import Hero16 from "@/registry/healing/blocks/hero-16/page"
import Hero17 from "@/registry/healing/blocks/hero-17/page"
import Hero18 from "@/registry/healing/blocks/hero-18/page"
import Hero19 from "@/registry/healing/blocks/hero-19/page"
import Hero20 from "@/registry/healing/blocks/hero-20/page"
import Hero21 from "@/registry/healing/blocks/hero-21/page"
import Hero22 from "@/registry/healing/blocks/hero-22/page"
import Hero23 from "@/registry/healing/blocks/hero-23/page"
import Hero24 from "@/registry/healing/blocks/hero-24/page"
import Hero25 from "@/registry/healing/blocks/hero-25/page"
import Hero26 from "@/registry/healing/blocks/hero-26/page"
import Hero27 from "@/registry/healing/blocks/hero-27/page"
import Hero28 from "@/registry/healing/blocks/hero-28/page"
import Hero29 from "@/registry/healing/blocks/hero-29/page"
import Hero30 from "@/registry/healing/blocks/hero-30/page"
import Hero31 from "@/registry/healing/blocks/hero-31/page"
import Hero32 from "@/registry/healing/blocks/hero-32/page"
import Hero33 from "@/registry/healing/blocks/hero-33/page"
import Hero34 from "@/registry/healing/blocks/hero-34/page"
import Hero35 from "@/registry/healing/blocks/hero-35/page"
import Hero36 from "@/registry/healing/blocks/hero-36/page"
import Hero37 from "@/registry/healing/blocks/hero-37/page"
import Hero38 from "@/registry/healing/blocks/hero-38/page"
import Hero39 from "@/registry/healing/blocks/hero-39/page"
import Hero40 from "@/registry/healing/blocks/hero-40/page"
import Hero41 from "@/registry/healing/blocks/hero-41/page"
import Hero42 from "@/registry/healing/blocks/hero-42/page"
import Hero43 from "@/registry/healing/blocks/hero-43/page"
import Hero44 from "@/registry/healing/blocks/hero-44/page"
import Navbar01 from "@/registry/healing/blocks/navbar-01/page"
import Navbar02 from "@/registry/healing/blocks/navbar-02/page"
import Navbar03 from "@/registry/healing/blocks/navbar-03/page"
import Navbar04 from "@/registry/healing/blocks/navbar-04/page"
import Navbar05 from "@/registry/healing/blocks/navbar-05/page"
import Navbar06 from "@/registry/healing/blocks/navbar-06/page"
import Navbar07 from "@/registry/healing/blocks/navbar-07/page"
import Navbar08 from "@/registry/healing/blocks/navbar-08/page"
import Navbar09 from "@/registry/healing/blocks/navbar-09/page"
import Navbar10 from "@/registry/healing/blocks/navbar-10/page"
import Navbar11 from "@/registry/healing/blocks/navbar-11/page"
import Navbar12 from "@/registry/healing/blocks/navbar-12/page"
import Navbar13 from "@/registry/healing/blocks/navbar-13/page"
import Navbar14 from "@/registry/healing/blocks/navbar-14/page"
import Navbar15 from "@/registry/healing/blocks/navbar-15/page"
import Navbar16 from "@/registry/healing/blocks/navbar-16/page"
import Navbar17 from "@/registry/healing/blocks/navbar-17/page"
import Navbar18 from "@/registry/healing/blocks/navbar-18/page"
import Navbar19 from "@/registry/healing/blocks/navbar-19/page"
import Navbar20 from "@/registry/healing/blocks/navbar-20/page"
import Careers01 from "@/registry/healing/blocks/careers-01/page"
import Careers02 from "@/registry/healing/blocks/careers-02/page"
import Careers03 from "@/registry/healing/blocks/careers-03/page"
import Careers04 from "@/registry/healing/blocks/careers-04/page"
import Careers05 from "@/registry/healing/blocks/careers-05/page"
import Careers06 from "@/registry/healing/blocks/careers-06/page"
import Careers07 from "@/registry/healing/blocks/careers-07/page"
import Careers08 from "@/registry/healing/blocks/careers-08/page"
import InlineCta01 from "@/registry/healing/blocks/inline-cta-01/page"
import InlineCta02 from "@/registry/healing/blocks/inline-cta-02/page"
import InlineCta03 from "@/registry/healing/blocks/inline-cta-03/page"
import InlineCta04 from "@/registry/healing/blocks/inline-cta-04/page"
import InlineCta05 from "@/registry/healing/blocks/inline-cta-05/page"
import InlineCta06 from "@/registry/healing/blocks/inline-cta-06/page"
import InlineCta07 from "@/registry/healing/blocks/inline-cta-07/page"
import BulkActionBar01 from "@/registry/healing/blocks/bulk-action-bar-01/page"
import DataTable01 from "@/registry/healing/blocks/data-table-01/page"
import DataTable02 from "@/registry/healing/blocks/data-table-02/page"
import DataTable03 from "@/registry/healing/blocks/data-table-03/page"
import DataTable04 from "@/registry/healing/blocks/data-table-04/page"
import DataTable05 from "@/registry/healing/blocks/data-table-05/page"
import MetricCard01 from "@/registry/healing/blocks/metric-card-01/page"
import MetricCard02 from "@/registry/healing/blocks/metric-card-02/page"
import MetricCard03 from "@/registry/healing/blocks/metric-card-03/page"
import MetricCard04 from "@/registry/healing/blocks/metric-card-04/page"
import MetricCard05 from "@/registry/healing/blocks/metric-card-05/page"
import MetricCard06 from "@/registry/healing/blocks/metric-card-06/page"
import MetricCard07 from "@/registry/healing/blocks/metric-card-07/page"
import MetricCard08 from "@/registry/healing/blocks/metric-card-08/page"
import MetricCard09 from "@/registry/healing/blocks/metric-card-09/page"
import ActivityFeed01 from "@/registry/healing/blocks/activity-feed-01/page"
import ActivityFeed02 from "@/registry/healing/blocks/activity-feed-02/page"
import ActivityFeed03 from "@/registry/healing/blocks/activity-feed-03/page"
import FilterBar01 from "@/registry/healing/blocks/filter-bar-01/page"
import FilterBar02 from "@/registry/healing/blocks/filter-bar-02/page"
import FilterBar03 from "@/registry/healing/blocks/filter-bar-03/page"
import FilterBar04 from "@/registry/healing/blocks/filter-bar-04/page"
import FilterBar05 from "@/registry/healing/blocks/filter-bar-05/page"
import FilterBar06 from "@/registry/healing/blocks/filter-bar-06/page"
import FilterBar07 from "@/registry/healing/blocks/filter-bar-07/page"
import FilterBar08 from "@/registry/healing/blocks/filter-bar-08/page"
import FormSection01 from "@/registry/healing/blocks/form-section-01/page"
import FormSection02 from "@/registry/healing/blocks/form-section-02/page"
import Chat01 from "@/registry/healing/blocks/chat-01/page"
import Chat02 from "@/registry/healing/blocks/chat-02/page"
import Chat03 from "@/registry/healing/blocks/chat-03/page"
import Assistant01 from "@/registry/healing/blocks/assistant-01/page"
import Assistant02 from "@/registry/healing/blocks/assistant-02/page"
import Content01 from "@/registry/healing/blocks/content-01/page"
import Content02 from "@/registry/healing/blocks/content-02/page"
import Content03 from "@/registry/healing/blocks/content-03/page"
import Content04 from "@/registry/healing/blocks/content-04/page"
import Content05 from "@/registry/healing/blocks/content-05/page"
import Content06 from "@/registry/healing/blocks/content-06/page"
import Content07 from "@/registry/healing/blocks/content-07/page"
import Content08 from "@/registry/healing/blocks/content-08/page"
import Content09 from "@/registry/healing/blocks/content-09/page"
import Content10 from "@/registry/healing/blocks/content-10/page"
import Pricing02 from "@/registry/healing/blocks/pricing-02/page"
import Pricing03 from "@/registry/healing/blocks/pricing-03/page"
import Pricing04 from "@/registry/healing/blocks/pricing-04/page"
import Pricing05 from "@/registry/healing/blocks/pricing-05/page"
import Pricing06 from "@/registry/healing/blocks/pricing-06/page"
import Pricing07 from "@/registry/healing/blocks/pricing-07/page"
import Pricing08 from "@/registry/healing/blocks/pricing-08/page"
import Pricing09 from "@/registry/healing/blocks/pricing-09/page"
import Pricing10 from "@/registry/healing/blocks/pricing-10/page"
import Pricing11 from "@/registry/healing/blocks/pricing-11/page"
import Pricing12 from "@/registry/healing/blocks/pricing-12/page"
import Pricing13 from "@/registry/healing/blocks/pricing-13/page"
import Pricing14 from "@/registry/healing/blocks/pricing-14/page"
import Pricing15 from "@/registry/healing/blocks/pricing-15/page"
import Pricing16 from "@/registry/healing/blocks/pricing-16/page"
import Pricing17 from "@/registry/healing/blocks/pricing-17/page"
import Pricing18 from "@/registry/healing/blocks/pricing-18/page"
import Pricing19 from "@/registry/healing/blocks/pricing-19/page"
import Pricing20 from "@/registry/healing/blocks/pricing-20/page"
import Blog02 from "@/registry/healing/blocks/blog-02/page"
import Blog03 from "@/registry/healing/blocks/blog-03/page"
import Blog04 from "@/registry/healing/blocks/blog-04/page"
import Blog05 from "@/registry/healing/blocks/blog-05/page"
import Blog06 from "@/registry/healing/blocks/blog-06/page"
import Blog07 from "@/registry/healing/blocks/blog-07/page"
import Blog08 from "@/registry/healing/blocks/blog-08/page"
import Blog09 from "@/registry/healing/blocks/blog-09/page"
import Blog10 from "@/registry/healing/blocks/blog-10/page"
import Blog11 from "@/registry/healing/blocks/blog-11/page"
import Blog12 from "@/registry/healing/blocks/blog-12/page"
import Blog13 from "@/registry/healing/blocks/blog-13/page"
import Blog14 from "@/registry/healing/blocks/blog-14/page"
import Blog15 from "@/registry/healing/blocks/blog-15/page"
import Blog16 from "@/registry/healing/blocks/blog-16/page"
import Blog17 from "@/registry/healing/blocks/blog-17/page"
import Blog18 from "@/registry/healing/blocks/blog-18/page"
import Blog19 from "@/registry/healing/blocks/blog-19/page"
import Blog20 from "@/registry/healing/blocks/blog-20/page"
import Blog21 from "@/registry/healing/blocks/blog-21/page"
import Blog22 from "@/registry/healing/blocks/blog-22/page"
import Blog23 from "@/registry/healing/blocks/blog-23/page"
import Blog24 from "@/registry/healing/blocks/blog-24/page"
import BlogPost01 from "@/registry/healing/blocks/blog-post-01/page"
import BlogPost02 from "@/registry/healing/blocks/blog-post-02/page"
import BlogPost03 from "@/registry/healing/blocks/blog-post-03/page"
import BlogPostSimple from "@/registry/healing/blocks/blog-post-04/page"
import BlogPostSidebar from "@/registry/healing/blocks/blog-post-05/page"
import BlogPostSplit from "@/registry/healing/blocks/blog-post-06/page"
import BlogPostStory from "@/registry/healing/blocks/blog-post-07/page"
import BlogPostSplitFramed from "@/registry/healing/blocks/blog-post-08/page"
import BlogPostToc from "@/registry/healing/blocks/blog-post-09/page"
import BlogPostStickyImage from "@/registry/healing/blocks/blog-post-10/page"
import BlogPostFeatured from "@/registry/healing/blocks/blog-post-11/page"
import BlogPostBrand from "@/registry/healing/blocks/blog-post-12/page"
import FaqCards from "@/registry/healing/blocks/faq-02/page"
import FaqSplit from "@/registry/healing/blocks/faq-03/page"
import FaqSplitCards from "@/registry/healing/blocks/faq-04/page"
import FaqGrid from "@/registry/healing/blocks/faq-05/page"
import FaqIconGridCentered from "@/registry/healing/blocks/faq-06/page"
import FaqIconGrid from "@/registry/healing/blocks/faq-07/page"
import FaqIconListImage from "@/registry/healing/blocks/faq-08/page"
import SocialProof01 from "@/registry/healing/blocks/social-proof-01/page"
import SocialProofCards from "@/registry/healing/blocks/social-proof-02/page"
import SocialProofMasked from "@/registry/healing/blocks/social-proof-03/page"
import SocialProofDual from "@/registry/healing/blocks/social-proof-04/page"
import SocialProofCard from "@/registry/healing/blocks/social-proof-05/page"
import Press01 from "@/registry/healing/blocks/press-01/page"
import NotFound01 from "@/registry/healing/blocks/not-found-01/page"
import NotFound02 from "@/registry/healing/blocks/not-found-02/page"
import NotFound03 from "@/registry/healing/blocks/not-found-03/page"
import NotFound04 from "@/registry/healing/blocks/not-found-04/page"
import NotFound05 from "@/registry/healing/blocks/not-found-05/page"
import NotFound06 from "@/registry/healing/blocks/not-found-06/page"
import NotFound07 from "@/registry/healing/blocks/not-found-07/page"
import NotFound08 from "@/registry/healing/blocks/not-found-08/page"
import NotFound09 from "@/registry/healing/blocks/not-found-09/page"
import NotFound10 from "@/registry/healing/blocks/not-found-10/page"
import NotFound11 from "@/registry/healing/blocks/not-found-11/page"
import NotFound12 from "@/registry/healing/blocks/not-found-12/page"
import NotFound13 from "@/registry/healing/blocks/not-found-13/page"
import NotFound14 from "@/registry/healing/blocks/not-found-14/page"
import AppShell01 from "@/registry/healing/blocks/app-shell-01/page"
import Dashboard01 from "@/registry/healing/blocks/dashboard-01/page"
import Dashboard02 from "@/registry/healing/blocks/dashboard-02/page"
import Dashboard03 from "@/registry/healing/blocks/dashboard-03/page"
import Sidebar01 from "@/registry/healing/blocks/sidebar-01/page"
import Sidebar02 from "@/registry/healing/blocks/sidebar-02/page"
import Sidebar03 from "@/registry/healing/blocks/sidebar-03/page"
import Sidebar04 from "@/registry/healing/blocks/sidebar-04/page"
import Sidebar05 from "@/registry/healing/blocks/sidebar-05/page"
import Sidebar06 from "@/registry/healing/blocks/sidebar-06/page"
import SidebarCard01 from "@/registry/healing/blocks/sidebar-card-01/page"
import SidebarCard02 from "@/registry/healing/blocks/sidebar-card-02/page"
import SidebarCard03 from "@/registry/healing/blocks/sidebar-card-03/page"
import SidebarCard04 from "@/registry/healing/blocks/sidebar-card-04/page"
import SidebarCard05 from "@/registry/healing/blocks/sidebar-card-05/page"
import SidebarCard06 from "@/registry/healing/blocks/sidebar-card-06/page"
import SidebarCard07 from "@/registry/healing/blocks/sidebar-card-07/page"
import SidebarCard08 from "@/registry/healing/blocks/sidebar-card-08/page"
import SidebarCard09 from "@/registry/healing/blocks/sidebar-card-09/page"
import SidebarCard10 from "@/registry/healing/blocks/sidebar-card-10/page"
import SidebarCard11 from "@/registry/healing/blocks/sidebar-card-11/page"
import SidebarCard12 from "@/registry/healing/blocks/sidebar-card-12/page"
import SidebarCard13 from "@/registry/healing/blocks/sidebar-card-13/page"
import AppHeader01 from "@/registry/healing/blocks/app-header-01/page"
import AppHeader02 from "@/registry/healing/blocks/app-header-02/page"
import AppHeader03 from "@/registry/healing/blocks/app-header-03/page"
import AppHeader04 from "@/registry/healing/blocks/app-header-04/page"
import EmailVerification01 from "@/registry/healing/blocks/email-verification-01/page"
import EmailTemplate01 from "@/registry/healing/blocks/email-template-01/page"
import EmailTemplate02 from "@/registry/healing/blocks/email-template-02/page"
import EmailTemplate06 from "@/registry/healing/blocks/email-template-06/page"
import EmailTemplate07 from "@/registry/healing/blocks/email-template-07/page"
import EmailTemplate09 from "@/registry/healing/blocks/email-template-09/page"
import EmailTemplate08 from "@/registry/healing/blocks/email-template-08/page"
import EmailTemplate10 from "@/registry/healing/blocks/email-template-10/page"
import EmailTemplate03 from "@/registry/healing/blocks/email-template-03/page"
import EmailTemplate04 from "@/registry/healing/blocks/email-template-04/page"
import EmailTemplate05 from "@/registry/healing/blocks/email-template-05/page"
import ForgotPassword01 from "@/registry/healing/blocks/forgot-password-01/page"
import ForgotPassword02 from "@/registry/healing/blocks/forgot-password-02/page"
import LogIn01 from "@/registry/healing/blocks/log-in-01/page"
import LogIn02 from "@/registry/healing/blocks/log-in-02/page"
import LogIn03 from "@/registry/healing/blocks/log-in-03/page"
import LogIn04 from "@/registry/healing/blocks/log-in-04/page"
import LogIn05 from "@/registry/healing/blocks/log-in-05/page"
import LogIn06 from "@/registry/healing/blocks/log-in-06/page"
import LogIn07 from "@/registry/healing/blocks/log-in-07/page"
import LogIn08 from "@/registry/healing/blocks/log-in-08/page"
import LogIn09 from "@/registry/healing/blocks/log-in-09/page"
import LogIn10 from "@/registry/healing/blocks/log-in-10/page"
import LogIn11 from "@/registry/healing/blocks/log-in-11/page"
import LogIn12 from "@/registry/healing/blocks/log-in-12/page"
import LogIn13 from "@/registry/healing/blocks/log-in-13/page"
import LogIn14 from "@/registry/healing/blocks/log-in-14/page"
import LogIn15 from "@/registry/healing/blocks/log-in-15/page"
import LogIn16 from "@/registry/healing/blocks/log-in-16/page"
import SignUp01 from "@/registry/healing/blocks/sign-up-01/page"
import SignUp02 from "@/registry/healing/blocks/sign-up-02/page"
import SignUp03 from "@/registry/healing/blocks/sign-up-03/page"
import SignUp04 from "@/registry/healing/blocks/sign-up-04/page"
import SignUp05 from "@/registry/healing/blocks/sign-up-05/page"
import SignUp06 from "@/registry/healing/blocks/sign-up-06/page"
import SignUp07 from "@/registry/healing/blocks/sign-up-07/page"
import SignUp08 from "@/registry/healing/blocks/sign-up-08/page"
import SignUp09 from "@/registry/healing/blocks/sign-up-09/page"
import SignUp10 from "@/registry/healing/blocks/sign-up-10/page"
import SignUp11 from "@/registry/healing/blocks/sign-up-11/page"
import SignUp12 from "@/registry/healing/blocks/sign-up-12/page"
import SignUp13 from "@/registry/healing/blocks/sign-up-13/page"
import SignUp14 from "@/registry/healing/blocks/sign-up-14/page"
import SignUp15 from "@/registry/healing/blocks/sign-up-15/page"
import SignUp16 from "@/registry/healing/blocks/sign-up-16/page"
import SignUp17 from "@/registry/healing/blocks/sign-up-17/page"
import SignUp18 from "@/registry/healing/blocks/sign-up-18/page"
import SignUp19 from "@/registry/healing/blocks/sign-up-19/page"
import SignUp20 from "@/registry/healing/blocks/sign-up-20/page"
import SignUp21 from "@/registry/healing/blocks/sign-up-21/page"

// Trang xem riêng một block (không có thanh trên của site): iframe trong /blocks và nút "Mở tab mới".
const BLOCK_PAGES: Record<string, React.ComponentType> = {
  "log-in-01": LogIn01,
  "log-in-02": LogIn02,
  "log-in-03": LogIn03,
  "log-in-04": LogIn04,
  "log-in-05": LogIn05,
  "log-in-06": LogIn06,
  "log-in-07": LogIn07,
  "log-in-08": LogIn08,
  "log-in-09": LogIn09,
  "log-in-10": LogIn10,
  "log-in-11": LogIn11,
  "log-in-12": LogIn12,
  "log-in-13": LogIn13,
  "log-in-14": LogIn14,
  "log-in-15": LogIn15,
  "log-in-16": LogIn16,
  "sign-up-01": SignUp01,
  "sign-up-02": SignUp02,
  "sign-up-03": SignUp03,
  "sign-up-04": SignUp04,
  "sign-up-05": SignUp05,
  "sign-up-06": SignUp06,
  "sign-up-07": SignUp07,
  "sign-up-08": SignUp08,
  "sign-up-09": SignUp09,
  "sign-up-10": SignUp10,
  "sign-up-11": SignUp11,
  "sign-up-12": SignUp12,
  "sign-up-13": SignUp13,
  "sign-up-14": SignUp14,
  "sign-up-15": SignUp15,
  "sign-up-16": SignUp16,
  "sign-up-17": SignUp17,
  "sign-up-18": SignUp18,
  "sign-up-19": SignUp19,
  "sign-up-20": SignUp20,
  "sign-up-21": SignUp21,
  "forgot-password-01": ForgotPassword01,
  "forgot-password-02": ForgotPassword02,
  "email-verification-01": EmailVerification01,
  "email-template-01": EmailTemplate01,
  "email-template-02": EmailTemplate02,
  "email-template-06": EmailTemplate06,
  "email-template-07": EmailTemplate07,
  "email-template-09": EmailTemplate09,
  "email-template-08": EmailTemplate08,
  "email-template-10": EmailTemplate10,
  "email-template-03": EmailTemplate03,
  "email-template-04": EmailTemplate04,
  "email-template-05": EmailTemplate05,
  "cta-01": Cta01,
  "cta-02": Cta02,
  "cta-03": CtaLeft,
  "cta-04": CtaCardCentered,
  "cta-05": CtaLogos,
  "cta-06": CtaLogosSplit,
  "cta-07": CtaIphone,
  "cta-08": CtaIphoneNotifications,
  "cta-09": CtaIphones,
  "cta-10": CtaIphoneCard,
  "cta-11": CtaScreen,
  "cta-12": CtaScreenIphone,
  "cta-13": CtaScreenCentered,
  "cta-14": CtaScreenCard,
  "cta-15": CtaAbstractImages,
  "cta-16": CtaSplitImage,
  "cta-17": CtaSplitImageColumns,
  "cta-18": CtaSplitImageCentered,
  "cta-19": CtaSplitImageCard,
  "cta-20": CtaSplitImageQuote,
  "cta-21": CtaSplitImageQuoteColumns,
  "cta-22": CtaSplitImageQuoteReverse,
  "cta-23": CtaSplitImageQuoteColumnsReverse,
  "faq-01": Faq01,
  "newsletter-01": Newsletter01,
  "newsletter-02": Newsletter02,
  "newsletter-03": NewsletterLeft,
  "newsletter-04": NewsletterCardCentered,
  "newsletter-05": NewsletterIphone,
  "newsletter-06": NewsletterIphoneNotifications,
  "newsletter-07": NewsletterIphones,
  "newsletter-08": NewsletterIphoneCard,
  "newsletter-09": NewsletterScreen,
  "newsletter-10": NewsletterScreenIphone,
  "newsletter-11": NewsletterScreenCentered,
  "newsletter-12": NewsletterScreenCard,
  "promo-banner-01": PromoBanner01,
  "promo-banner-02": PromoBanner02,
  "promo-banner-03": PromoBanner03,
  "promo-banner-04": PromoBanner04,
  "metrics-01": Metrics01,
  "metrics-02": MetricsCentered,
  "metrics-03": MetricsMinimal,
  "metrics-04": MetricsCard,
  "metrics-05": MetricsActions,
  "metrics-06": MetricsIcons,
  "metrics-07": MetricsSplitImage,
  "metrics-08": MetricsImageLeft,
  "metrics-09": MetricsImageCards,
  "metrics-10": MetricsBrandImageCards,
  "header-01": Header01,
  "header-02": Header02,
  "header-03": Header03,
  "header-04": Header04,
  "header-05": Header05,
  "header-06": Header06,
  "header-07": Header07,
  "contact-01": Contact01,
  "contact-02": Contact02,
  "contact-03": Contact03,
  "contact-04": Contact04,
  "contact-05": Contact05,
  "contact-06": Contact06,
  "contact-07": Contact07,
  "contact-08": Contact08,
  "contact-09": Contact09,
  "contact-10": Contact10,
  "contact-11": Contact11,
  "contact-12": Contact12,
  "contact-13": Contact13,
  "contact-14": Contact14,
  "contact-15": Contact15,
  "contact-16": Contact16,
  "contact-17": Contact17,
  "contact-18": Contact18,
  "contact-19": Contact19,
  "contact-20": Contact20,
  "contact-21": Contact21,
  "contact-22": Contact22,
  "contact-23": Contact23,
  "contact-24": Contact24,
  "contact-25": Contact25,
  "contact-26": Contact26,
  "contact-27": Contact27,
  "contact-28": Contact28,
  "footer-01": Footer01,
  "footer-02": FooterSimpleLinks,
  "footer-03": FooterMinimal,
  "footer-04": FooterSocialRow,
  "footer-05": FooterSubscribe,
  "footer-06": FooterRatings,
  "footer-07": FooterAppLinks,
  "footer-08": FooterNewsletterColumns,
  "footer-09": FooterAppRow,
  "footer-10": FooterNewsletterRow,
  "footer-11": FooterCentered,
  "footer-12": FooterCenteredSubscribe,
  "footer-13": FooterNewsletterBand,
  "footer-14": FooterLaunchBand,
  "footer-15": FooterCta,
  "footer-16": FooterTagline,
  "footer-17": FooterNewsletterGrid,
  "footer-18": FooterCtaGrid,
  "footer-19": FooterTrialSplit,
  "footer-20": FooterCtaApp,
  "features-01": Features01,
  "features-02": FeaturesTrio,
  "features-03": FeaturesLinks,
  "features-04": FeaturesSideText,
  "features-05": FeaturesIconCards,
  "features-06": FeaturesSideCards,
  "features-07": FeaturesIntegrationsSplit,
  "features-08": FeaturesIntegrationsGrid,
  "features-09": FeaturesIntegrationsList,
  "features-10": FeaturesIntegrationsCards,
  "features-11": FeaturesLaptopGrid,
  "features-12": FeaturesImageList,
  "features-13": FeaturesVideoBand,
  "features-14": FeaturesImageBand,
  "features-15": FeaturesAlternatingChecks,
  "features-16": FeaturesAlternatingActions,
  "features-17": FeaturesAlternatingImages,
  "features-18": FeaturesDevicesGrid,
  "features-19": FeaturesPhoneList,
  "features-20": FeaturesPhonesList,
  "features-21": FeaturesPhoneCenter,
  "features-22": FeaturesChartCenter,
  "features-23": FeaturesCreditCardsFan,
  "features-24": FeaturesCreditCardsStack,
  "features-25": FeaturesCreditCardsSpread,
  "features-26": FeaturesAlternatingMockups,
  "features-27": FeaturesTabsScreen,
  "features-28": FeaturesTabsPhones,
  "features-29": FeaturesTabsPhone,
  "features-30": FeaturesTabsNotifications,
  "features-31": FeaturesTabsSideScreen,
  "features-32": FeaturesTabsSidePhone,
  "features-33": FeaturesTabsSideLaptop,
  "features-34": FeaturesTabsSideBleed,
  "features-35": FeaturesTabsSidePhones,
  "features-36": FeaturesTabsSideCardsFan,
  "features-37": FeaturesTabsSideCardsStack,
  "features-38": FeaturesTabsSideCardsSpread,
  "features-39": FeaturesCenterMockupScreen,
  "features-40": FeaturesCenterMockupDevices,
  "features-41": FeaturesLargeScreenModern,
  "features-42": FeaturesLargeScreenPlain,
  "pricing-01": Pricing01,
  "testimonial-01": Testimonial01,
  "testimonial-02": TestimonialLogo,
  "testimonial-03": TestimonialLogos,
  "testimonial-04": TestimonialImage,
  "testimonial-05": TestimonialCard,
  "testimonial-06": TestimonialCardVideo,
  "testimonial-07": TestimonialSplitImage,
  "testimonial-08": TestimonialImagePanel,
  "testimonial-09": TestimonialImageRight,
  "testimonial-10": TestimonialAbstractImage,
  "testimonial-11": TestimonialLogoCards,
  "testimonial-12": TestimonialWall,
  "testimonial-13": TestimonialMasonry,
  "testimonial-14": TestimonialGlassCards,
  "testimonial-15": TestimonialGlassGrid,
  "testimonial-16": TestimonialCaseStudies,
  "team-01": Team01,
  "team-02": TeamCentered,
  "team-03": TeamGrid,
  "team-04": TeamCards,
  "team-05": TeamImageCards,
  "team-06": TeamImageGrid,
  "team-07": TeamImageLeft,
  "team-08": TeamCarousel,
  "team-09": TeamGlassCards,
  "team-10": TeamGlassGrid,
  "team-11": TeamGlassSplit,
  "team-12": TeamGlassCarousel,
  "team-13": TeamCollage,
  "team-14": TeamCollageSplit,
  "blog-01": Blog01,
  "hero-01": Hero01,
  "hero-02": Hero02,
  "hero-03": Hero03,
  "hero-04": Hero04,
  "hero-05": Hero05,
  "hero-06": Hero06,
  "hero-07": Hero07,
  "hero-08": Hero08,
  "hero-09": Hero09,
  "hero-10": Hero10,
  "hero-11": Hero11,
  "hero-12": Hero12,
  "hero-13": Hero13,
  "hero-14": Hero14,
  "hero-15": Hero15,
  "hero-16": Hero16,
  "hero-17": Hero17,
  "hero-18": Hero18,
  "hero-19": Hero19,
  "hero-20": Hero20,
  "hero-21": Hero21,
  "hero-22": Hero22,
  "hero-23": Hero23,
  "hero-24": Hero24,
  "hero-25": Hero25,
  "hero-26": Hero26,
  "hero-27": Hero27,
  "hero-28": Hero28,
  "hero-29": Hero29,
  "hero-30": Hero30,
  "hero-31": Hero31,
  "hero-32": Hero32,
  "hero-33": Hero33,
  "hero-34": Hero34,
  "hero-35": Hero35,
  "hero-36": Hero36,
  "hero-37": Hero37,
  "hero-38": Hero38,
  "hero-39": Hero39,
  "hero-40": Hero40,
  "hero-41": Hero41,
  "hero-42": Hero42,
  "hero-43": Hero43,
  "hero-44": Hero44,
  "navbar-01": Navbar01,
  "navbar-02": Navbar02,
  "navbar-03": Navbar03,
  "navbar-04": Navbar04,
  "navbar-05": Navbar05,
  "navbar-06": Navbar06,
  "navbar-07": Navbar07,
  "navbar-08": Navbar08,
  "navbar-09": Navbar09,
  "navbar-10": Navbar10,
  "navbar-11": Navbar11,
  "navbar-12": Navbar12,
  "navbar-13": Navbar13,
  "navbar-14": Navbar14,
  "navbar-15": Navbar15,
  "navbar-16": Navbar16,
  "navbar-17": Navbar17,
  "navbar-18": Navbar18,
  "navbar-19": Navbar19,
  "navbar-20": Navbar20,
  "careers-01": Careers01,
  "careers-02": Careers02,
  "careers-03": Careers03,
  "careers-04": Careers04,
  "careers-05": Careers05,
  "careers-06": Careers06,
  "careers-07": Careers07,
  "careers-08": Careers08,
  "inline-cta-01": InlineCta01,
  "inline-cta-02": InlineCta02,
  "inline-cta-03": InlineCta03,
  "inline-cta-04": InlineCta04,
  "inline-cta-05": InlineCta05,
  "inline-cta-06": InlineCta06,
  "inline-cta-07": InlineCta07,
  "bulk-action-bar-01": BulkActionBar01,
  "data-table-01": DataTable01,
  "data-table-02": DataTable02,
  "data-table-03": DataTable03,
  "data-table-04": DataTable04,
  "data-table-05": DataTable05,
  "metric-card-01": MetricCard01,
  "metric-card-02": MetricCard02,
  "metric-card-03": MetricCard03,
  "metric-card-04": MetricCard04,
  "metric-card-05": MetricCard05,
  "metric-card-06": MetricCard06,
  "metric-card-07": MetricCard07,
  "metric-card-08": MetricCard08,
  "metric-card-09": MetricCard09,
  "activity-feed-01": ActivityFeed01,
  "activity-feed-02": ActivityFeed02,
  "activity-feed-03": ActivityFeed03,
  "filter-bar-01": FilterBar01,
  "filter-bar-02": FilterBar02,
  "filter-bar-03": FilterBar03,
  "filter-bar-04": FilterBar04,
  "filter-bar-05": FilterBar05,
  "filter-bar-06": FilterBar06,
  "filter-bar-07": FilterBar07,
  "filter-bar-08": FilterBar08,
  "form-section-01": FormSection01,
  "form-section-02": FormSection02,
  "chat-01": Chat01,
  "chat-02": Chat02,
  "chat-03": Chat03,
  "assistant-01": Assistant01,
  "assistant-02": Assistant02,
  "content-01": Content01,
  "content-02": Content02,
  "content-03": Content03,
  "content-04": Content04,
  "content-05": Content05,
  "content-06": Content06,
  "content-07": Content07,
  "content-08": Content08,
  "content-09": Content09,
  "content-10": Content10,
  "pricing-02": Pricing02,
  "pricing-03": Pricing03,
  "pricing-04": Pricing04,
  "pricing-05": Pricing05,
  "pricing-06": Pricing06,
  "pricing-07": Pricing07,
  "pricing-08": Pricing08,
  "pricing-09": Pricing09,
  "pricing-10": Pricing10,
  "pricing-11": Pricing11,
  "pricing-12": Pricing12,
  "pricing-13": Pricing13,
  "pricing-14": Pricing14,
  "pricing-15": Pricing15,
  "pricing-16": Pricing16,
  "pricing-17": Pricing17,
  "pricing-18": Pricing18,
  "pricing-19": Pricing19,
  "pricing-20": Pricing20,
  "blog-02": Blog02,
  "blog-03": Blog03,
  "blog-04": Blog04,
  "blog-05": Blog05,
  "blog-06": Blog06,
  "blog-07": Blog07,
  "blog-08": Blog08,
  "blog-09": Blog09,
  "blog-10": Blog10,
  "blog-11": Blog11,
  "blog-12": Blog12,
  "blog-13": Blog13,
  "blog-14": Blog14,
  "blog-15": Blog15,
  "blog-16": Blog16,
  "blog-17": Blog17,
  "blog-18": Blog18,
  "blog-19": Blog19,
  "blog-20": Blog20,
  "blog-21": Blog21,
  "blog-22": Blog22,
  "blog-23": Blog23,
  "blog-24": Blog24,
  "blog-post-01": BlogPost01,
  "blog-post-02": BlogPost02,
  "blog-post-03": BlogPost03,
  "blog-post-04": BlogPostSimple,
  "blog-post-05": BlogPostSidebar,
  "blog-post-06": BlogPostSplit,
  "blog-post-07": BlogPostStory,
  "blog-post-08": BlogPostSplitFramed,
  "blog-post-09": BlogPostToc,
  "blog-post-10": BlogPostStickyImage,
  "blog-post-11": BlogPostFeatured,
  "blog-post-12": BlogPostBrand,
  "faq-02": FaqCards,
  "faq-03": FaqSplit,
  "faq-04": FaqSplitCards,
  "faq-05": FaqGrid,
  "faq-06": FaqIconGridCentered,
  "faq-07": FaqIconGrid,
  "faq-08": FaqIconListImage,
  "social-proof-01": SocialProof01,
  "social-proof-02": SocialProofCards,
  "social-proof-03": SocialProofMasked,
  "social-proof-04": SocialProofDual,
  "social-proof-05": SocialProofCard,
  "press-01": Press01,
  "not-found-01": NotFound01,
  "not-found-02": NotFound02,
  "not-found-03": NotFound03,
  "not-found-04": NotFound04,
  "not-found-05": NotFound05,
  "not-found-06": NotFound06,
  "not-found-07": NotFound07,
  "not-found-08": NotFound08,
  "not-found-09": NotFound09,
  "not-found-10": NotFound10,
  "not-found-11": NotFound11,
  "not-found-12": NotFound12,
  "not-found-13": NotFound13,
  "not-found-14": NotFound14,
  "app-shell-01": AppShell01,
  "settings-01": Settings01,
  "dashboard-01": Dashboard01,
  "dashboard-02": Dashboard02,
  "dashboard-03": Dashboard03,
  "sidebar-01": Sidebar01,
  "sidebar-02": Sidebar02,
  "sidebar-03": Sidebar03,
  "sidebar-04": Sidebar04,
  "sidebar-05": Sidebar05,
  "sidebar-06": Sidebar06,
  "sidebar-card-01": SidebarCard01,
  "sidebar-card-02": SidebarCard02,
  "sidebar-card-03": SidebarCard03,
  "sidebar-card-04": SidebarCard04,
  "sidebar-card-05": SidebarCard05,
  "sidebar-card-06": SidebarCard06,
  "sidebar-card-07": SidebarCard07,
  "sidebar-card-08": SidebarCard08,
  "sidebar-card-09": SidebarCard09,
  "sidebar-card-10": SidebarCard10,
  "sidebar-card-11": SidebarCard11,
  "sidebar-card-12": SidebarCard12,
  "sidebar-card-13": SidebarCard13,
  "app-header-01": AppHeader01,
  "app-header-02": AppHeader02,
  "app-header-03": AppHeader03,
  "app-header-04": AppHeader04,
}

export const dynamicParams = false

export function generateStaticParams() {
  return BLOCKS.map((b) => ({ name: b.name }))
}

export async function generateMetadata({
  params,
}: PageProps<"/view/[name]">): Promise<Metadata> {
  const { name } = await params
  const block = BLOCKS.find((b) => b.name === name)
  return { title: block?.title ?? name, robots: { index: false } }
}

export default async function BlockViewPage({
  params,
}: PageProps<"/view/[name]">) {
  const { name } = await params
  const Block = BLOCK_PAGES[name]
  const block = BLOCKS.find((b) => b.name === name)
  if (!Block || !block) notFound()
  return (
    <PageDirection>
      {/* Đổi chiều trước khi vẽ, nên mở link có ?dir=rtl không thấy trang lật qua lại. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            'if(new URLSearchParams(location.search).get("dir")==="rtl")document.documentElement.dir="rtl"',
        }}
      />
      {/* Khung xem trên trang /blocks và script blocks:heights đo chiều cao của khung bọc này. */}
      <div id="block">
        {isFullPage(block) ? (
          <Block />
        ) : (
          <main>
            <Block />
          </main>
        )}
      </div>
    </PageDirection>
  )
}

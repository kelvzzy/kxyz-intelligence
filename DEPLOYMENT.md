# Strategic Digital Identity Platform - Deployment Guide

## Overview

This document outlines the deployment process for the Strategic Digital Identity Platform, designed to position Kamaji as a multi-domain strategist and movement architect.

## Prerequisites

- Vercel account with Pro plan (recommended for custom domains)
- Custom domain configured (kamaji.io or kiyke.click)
- Environment variables configured
- SSL certificate (handled automatically by Vercel)

## Deployment Steps

### 1. Vercel Project Setup

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from project root
cd strategic-digital-identity
vercel --prod
```

### 2. Environment Variables Configuration

Configure the following environment variables in Vercel dashboard:

**Required Variables:**
- `NEXT_PUBLIC_SITE_URL`: Your production domain (e.g., https://kamaji.io)
- `NEXT_PUBLIC_CONTACT_EMAIL`: Contact email address
- `NEXT_PUBLIC_CALENDLY_URL`: Calendly booking URL
- `NEXT_PUBLIC_LINKEDIN_URL`: LinkedIn profile URL

**Optional Variables:**
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp Business number
- `NEXT_PUBLIC_VERCEL_ANALYTICS_ID`: Vercel Analytics ID
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`: Plausible Analytics domain

### 3. Custom Domain Configuration

1. Go to Vercel Dashboard → Project → Settings → Domains
2. Add your custom domain (kamaji.io or kiyke.click)
3. Configure DNS records as instructed by Vercel
4. Wait for SSL certificate provisioning (automatic)

### 4. Performance Optimization

The platform is configured for optimal performance:

- **Target Metrics:**
  - Lighthouse Performance Score: 90+
  - First Contentful Paint: < 1.5s
  - Largest Contentful Paint: < 2.5s
  - Cumulative Layout Shift: < 0.1

- **Optimizations Included:**
  - Next.js 14+ with App Router
  - Automatic image optimization
  - Service Worker caching
  - Static generation where possible
  - Optimized bundle splitting

### 5. Security Configuration

Security headers are automatically configured via `vercel.json`:

- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: Restrictive camera/microphone/geolocation

### 6. Analytics Setup

**Vercel Analytics (Recommended):**
1. Enable Vercel Analytics in project settings
2. Add `NEXT_PUBLIC_VERCEL_ANALYTICS_ID` environment variable

**Alternative - Plausible Analytics:**
1. Create Plausible account and add domain
2. Add `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` environment variable

### 7. NFC/QR System Configuration

The platform includes NFC and QR code integration:

- **Base URLs:** Configure `NEXT_PUBLIC_NFC_BASE_URL` and `NEXT_PUBLIC_QR_BASE_URL`
- **Access Codes:** Generate unique codes for different audience types
- **Analytics:** All NFC/QR interactions are tracked automatically

**Example NFC/QR URLs:**
- Investor Access: `https://kamaji.io/enter?code=INV2024&audience=investor&source=nfc`
- Client Access: `https://kamaji.io/enter?code=CLI2024&audience=client&source=qr`
- Partner Access: `https://kamaji.io/enter?code=PAR2024&audience=partner&source=nfc`

### 8. Content Management

**Strategic Positioning Updates:**
- Hero section: Edit `src/components/HeroSection.tsx`
- Domain expertise: Update `src/data/domains.ts`
- Case studies: Modify `src/data/caseStudies.ts`
- Partners: Update `src/data/partners.ts`

**Contact System Updates:**
- Calendly URL: Update environment variable
- WhatsApp integration: Configure business number
- Email routing: Update contact email

### 9. Monitoring and Maintenance

**Performance Monitoring:**
- Vercel Analytics dashboard
- Core Web Vitals tracking
- Custom event analytics

**Regular Maintenance:**
- Monthly dependency updates
- Quarterly performance audits
- Content freshness reviews
- Security header validation

### 10. Backup and Recovery

**Automated Backups:**
- Git repository (primary backup)
- Vercel deployment history
- Environment variables documentation

**Recovery Procedures:**
1. Redeploy from Git repository
2. Restore environment variables
3. Reconfigure custom domain if needed
4. Validate all functionality

## Post-Deployment Checklist

- [ ] Custom domain resolves correctly
- [ ] SSL certificate is active
- [ ] All environment variables configured
- [ ] Analytics tracking functional
- [ ] Contact forms working
- [ ] NFC/QR access system tested
- [ ] Performance metrics meet targets
- [ ] Security headers validated
- [ ] Mobile responsiveness confirmed
- [ ] Accessibility compliance verified

## Troubleshooting

**Common Issues:**

1. **Build Failures:**
   - Check TypeScript errors: `npm run type-check`
   - Validate dependencies: `npm audit`
   - Review build logs in Vercel dashboard

2. **Performance Issues:**
   - Run Lighthouse audit
   - Check bundle analyzer: `npm run analyze`
   - Review Core Web Vitals in Vercel Analytics

3. **Analytics Not Working:**
   - Verify environment variables
   - Check browser console for errors
   - Validate tracking code implementation

4. **Contact System Issues:**
   - Test Calendly integration
   - Verify email routing
   - Check WhatsApp Business API

## Support and Updates

For technical support or feature updates:
- Review deployment logs in Vercel dashboard
- Check GitHub repository for latest updates
- Monitor performance metrics regularly
- Update content based on strategic positioning evolution

## Security Considerations

- Regular security audits
- Dependency vulnerability scanning
- Environment variable rotation
- SSL certificate monitoring
- Access log review for NFC/QR system

---

**Deployment Target:** Production-ready Strategic Digital Identity Platform
**Performance Goal:** 90+ Lighthouse Score, < 2.5s Load Time
**Security Level:** Enterprise-grade with comprehensive headers
**Scalability:** Designed for high-value audience engagement
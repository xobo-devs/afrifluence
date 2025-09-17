-- CreateEnum
CREATE TYPE "public"."UserRole" AS ENUM ('USER', 'ADMIN', 'SUPER_ADMIN');

-- CreateEnum
CREATE TYPE "public"."ContentStyle" AS ENUM ('COMEDY', 'EDUCATIONAL', 'LIFESTYLE', 'FITNESS', 'BEAUTY', 'TECH', 'FOOD', 'TRAVEL', 'MUSIC', 'FASHION', 'GAMING', 'NEWS', 'BUSINESS');

-- CreateEnum
CREATE TYPE "public"."VideoStyle" AS ENUM ('SHORT_FORM', 'LONG_FORM', 'LIVE_STREAM', 'STORY_FORMAT', 'TUTORIAL', 'REVIEW', 'VLOG');

-- CreateEnum
CREATE TYPE "public"."CampaignStatus" AS ENUM ('DRAFT', 'ACTIVE', 'PAUSED', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "public"."ApplicationStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'COMPLETED');

-- CreateEnum
CREATE TYPE "public"."CollaborationType" AS ENUM ('ONE_TIME', 'CAMPAIGN', 'AMBASSADORSHIP', 'EVENT');

-- CreateEnum
CREATE TYPE "public"."CollaborationStatus" AS ENUM ('IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'DISPUTED');

-- CreateEnum
CREATE TYPE "public"."PaymentStatus" AS ENUM ('PENDING', 'PAID', 'REFUNDED', 'DISPUTED');

-- CreateTable
CREATE TABLE "public"."users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "phone" TEXT,
    "avatar" TEXT,
    "role" "public"."UserRole" NOT NULL DEFAULT 'USER',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "lastLogin" TIMESTAMP(3),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."influencers" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "displayName" TEXT NOT NULL,
    "bio" TEXT,
    "country" TEXT NOT NULL,
    "city" TEXT,
    "languages" TEXT[],
    "categories" TEXT[],
    "businessPhone" TEXT NOT NULL,
    "businessEmail" TEXT,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "profileComplete" BOOLEAN NOT NULL DEFAULT false,
    "contentStyle" "public"."ContentStyle"[],
    "videoStyle" "public"."VideoStyle"[],
    "postingFrequency" TEXT,
    "instagramHandle" TEXT,
    "instagramFollowers" INTEGER NOT NULL DEFAULT 0,
    "instagramEngagement" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "instagramVerified" BOOLEAN NOT NULL DEFAULT false,
    "instagramUrl" TEXT,
    "tiktokHandle" TEXT,
    "tiktokFollowers" INTEGER NOT NULL DEFAULT 0,
    "tiktokEngagement" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "tiktokVerified" BOOLEAN NOT NULL DEFAULT false,
    "tiktokUrl" TEXT,
    "youtubeHandle" TEXT,
    "youtubeSubscribers" INTEGER NOT NULL DEFAULT 0,
    "youtubeViews" INTEGER NOT NULL DEFAULT 0,
    "youtubeEngagement" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "youtubeVerified" BOOLEAN NOT NULL DEFAULT false,
    "youtubeUrl" TEXT,
    "facebookHandle" TEXT,
    "facebookFollowers" INTEGER NOT NULL DEFAULT 0,
    "facebookEngagement" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "facebookVerified" BOOLEAN NOT NULL DEFAULT false,
    "facebookUrl" TEXT,
    "twitterHandle" TEXT,
    "twitterFollowers" INTEGER NOT NULL DEFAULT 0,
    "twitterEngagement" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "twitterVerified" BOOLEAN NOT NULL DEFAULT false,
    "twitterUrl" TEXT,
    "linkedinHandle" TEXT,
    "linkedinFollowers" INTEGER NOT NULL DEFAULT 0,
    "linkedinEngagement" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "linkedinVerified" BOOLEAN NOT NULL DEFAULT false,
    "linkedinUrl" TEXT,
    "snapchatHandle" TEXT,
    "snapchatFollowers" INTEGER NOT NULL DEFAULT 0,
    "snapchatEngagement" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "snapchatUrl" TEXT,
    "twitchHandle" TEXT,
    "twitchFollowers" INTEGER NOT NULL DEFAULT 0,
    "twitchViews" INTEGER NOT NULL DEFAULT 0,
    "twitchUrl" TEXT,
    "pinterestHandle" TEXT,
    "pinterestFollowers" INTEGER NOT NULL DEFAULT 0,
    "pinterestEngagement" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "pinterestUrl" TEXT,
    "totalFollowers" INTEGER NOT NULL DEFAULT 0,
    "averageEngagement" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "totalReach" INTEGER NOT NULL DEFAULT 0,
    "instagramPostPrice" DOUBLE PRECISION,
    "instagramStoryPrice" DOUBLE PRECISION,
    "tiktokVideoPrice" DOUBLE PRECISION,
    "youtubeVideoPrice" DOUBLE PRECISION,
    "youtubeShortPrice" DOUBLE PRECISION,
    "facebookPostPrice" DOUBLE PRECISION,
    "twitterPostPrice" DOUBLE PRECISION,
    "linkedinPostPrice" DOUBLE PRECISION,
    "eventPrice" DOUBLE PRECISION,
    "ambassadorshipPrice" DOUBLE PRECISION,
    "liveStreamPrice" DOUBLE PRECISION,
    "acceptBrandDeals" BOOLEAN NOT NULL DEFAULT true,
    "acceptEvents" BOOLEAN NOT NULL DEFAULT true,
    "acceptLongTerm" BOOLEAN NOT NULL DEFAULT true,
    "workingRegions" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "lastMetricsUpdate" TIMESTAMP(3),

    CONSTRAINT "influencers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."brands" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "industry" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "city" TEXT,
    "website" TEXT,
    "description" TEXT,
    "logo" TEXT,
    "businessPhone" TEXT NOT NULL,
    "businessEmail" TEXT,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "monthlyBudget" DOUBLE PRECISION,
    "preferredCategories" TEXT[],
    "targetRegions" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "brands_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."campaigns" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "budget" DOUBLE PRECISION NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "status" "public"."CampaignStatus" NOT NULL DEFAULT 'DRAFT',
    "targetCountries" TEXT[],
    "targetCategories" TEXT[],
    "targetPlatforms" TEXT[],
    "minFollowers" INTEGER,
    "maxFollowers" INTEGER,
    "minEngagement" DOUBLE PRECISION,
    "collaborationType" "public"."CollaborationType" NOT NULL,
    "deliverables" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "brandId" TEXT NOT NULL,

    CONSTRAINT "campaigns_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."applications" (
    "id" TEXT NOT NULL,
    "message" TEXT,
    "proposedPrice" DOUBLE PRECISION,
    "deliverables" TEXT[],
    "timeline" TEXT,
    "status" "public"."ApplicationStatus" NOT NULL DEFAULT 'PENDING',
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "campaignId" TEXT NOT NULL,
    "influencerId" TEXT NOT NULL,

    CONSTRAINT "applications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."collaborations" (
    "id" TEXT NOT NULL,
    "campaignId" TEXT,
    "brandId" TEXT NOT NULL,
    "influencerId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "budget" DOUBLE PRECISION NOT NULL,
    "status" "public"."CollaborationStatus" NOT NULL DEFAULT 'IN_PROGRESS',
    "deliverables" TEXT[],
    "completedDeliverables" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "paymentStatus" "public"."PaymentStatus" NOT NULL DEFAULT 'PENDING',
    "paymentDate" TIMESTAMP(3),
    "brandRating" DOUBLE PRECISION,
    "influencerRating" DOUBLE PRECISION,
    "brandFeedback" TEXT,
    "influencerFeedback" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "collaborations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "public"."users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "influencers_userId_key" ON "public"."influencers"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "influencers_username_key" ON "public"."influencers"("username");

-- CreateIndex
CREATE UNIQUE INDEX "brands_userId_key" ON "public"."brands"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "applications_campaignId_influencerId_key" ON "public"."applications"("campaignId", "influencerId");

-- AddForeignKey
ALTER TABLE "public"."influencers" ADD CONSTRAINT "influencers_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."brands" ADD CONSTRAINT "brands_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."campaigns" ADD CONSTRAINT "campaigns_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "public"."brands"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."applications" ADD CONSTRAINT "applications_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "public"."campaigns"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."applications" ADD CONSTRAINT "applications_influencerId_fkey" FOREIGN KEY ("influencerId") REFERENCES "public"."influencers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."collaborations" ADD CONSTRAINT "collaborations_influencerId_fkey" FOREIGN KEY ("influencerId") REFERENCES "public"."influencers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- CreateTable
CREATE TABLE `User` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(255) NULL,
    `password` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Property` (
    `id` VARCHAR(191) NOT NULL,
    `title` TEXT NULL,
    `type` TEXT NULL,
    `price` DOUBLE NOT NULL,
    `location` TEXT NULL,
    `city` TEXT NULL,
    `bedrooms` INTEGER NOT NULL,
    `bathrooms` INTEGER NOT NULL,
    `area` DOUBLE NOT NULL,
    `mainImage` TEXT NULL,
    `images` TEXT NULL,
    `description` TEXT NULL,
    `featured` BOOLEAN NOT NULL DEFAULT false,
    `apartmentFeatures` TEXT NULL,
    `buildingFeatures` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SiteSettings` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `logoUrl` TEXT NULL,
    `primaryColor` TEXT NULL,
    `contactEmail` TEXT NULL,
    `phone` TEXT NULL,
    `address` TEXT NULL,
    `facebookUrl` TEXT NULL,
    `instagramUrl` TEXT NULL,
    `linkedinUrl` TEXT NULL,
    `updatedAt` DATETIME(3) NOT NULL,
    `navItemsVisibility` TEXT NULL,
    `homeTitle` TEXT NULL,
    `homeSubtitle` TEXT NULL,
    `homeBackgroundUrl` TEXT NULL,
    `aboutMission` TEXT NULL,
    `aboutVision` TEXT NULL,
    `aboutHistory` TEXT NULL,
    `contactWebhookUrl` TEXT NULL,
    `aboutHeaderImageUrl` TEXT NULL,
    `aboutHistoryImageUrl` TEXT NULL,
    `homeMainImageUrl` TEXT NULL,
    `homeWelcomeText` TEXT NULL,
    `homeFeatures` TEXT NULL,
    `homeCallToAction` TEXT NULL,
    `contactFormFields` TEXT NULL,
    `contactFormTitle` TEXT NULL,
    `contactFormSubtitle` TEXT NULL,
    `contactFormSuccessMessage` TEXT NULL,
    `contactFormErrorMessage` TEXT NULL,
    `secondaryColor` TEXT NULL,
    `fontFamily` TEXT NULL,
    `fontSize` TEXT NULL,
    `buttonRadius` TEXT NULL,
    `animationSpeed` TEXT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PrivacyPolicy` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `content` TEXT NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BlogPost` (
    `id` VARCHAR(191) NOT NULL,
    `title` TEXT NULL,
    `author` TEXT NULL,
    `date` TEXT NULL,
    `excerpt` TEXT NULL,
    `imageUrl` TEXT NULL,
    `content` TEXT NULL,
    `published` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Testimonial` (
    `id` VARCHAR(191) NOT NULL,
    `quote` TEXT NULL,
    `author` VARCHAR(255) NULL,
    `location` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Testimonial_author_key`(`author`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TeamMember` (
    `id` VARCHAR(191) NOT NULL,
    `name` TEXT NULL,
    `role` TEXT NULL,
    `imageUrl` TEXT NULL,
    `order` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Service` (
    `id` VARCHAR(191) NOT NULL,
    `title` TEXT NULL,
    `description` TEXT NULL,
    `imageUrl` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Insertar usuario administrador inicial
INSERT INTO `User` (`id`, `email`, `password`, `createdAt`, `updatedAt`) VALUES
(1, 'admin@kaluconstruye.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', NOW(), NOW());

-- Insertar configuración inicial de SiteSettings
INSERT INTO `SiteSettings` (`id`, `primaryColor`, `secondaryColor`, `fontFamily`, `animationSpeed`, `navItemsVisibility`, `updatedAt`) VALUES
(1, '#2563eb', '#1e40af', 'Inter', '300ms', '{"home": true, "properties": true, "about": true, "services": true, "blog": true, "contact": true}', NOW());

-- CreateTable
CREATE TABLE `UploadedFile` (
    `id` VARCHAR(191) NOT NULL,
    `filename` TEXT NULL,
    `originalName` TEXT NULL,
    `mimetype` TEXT NULL,
    `size` INTEGER NOT NULL,
    `path` TEXT NULL,
    `url` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

